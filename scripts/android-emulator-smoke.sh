#!/usr/bin/env bash
set -Eeuo pipefail

ROOT="${GITHUB_WORKSPACE:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)}"
APK="$ROOT/android/app/build/outputs/apk/debug/app-debug.apk"
LOG="$ROOT/android-emulator-logcat.txt"
RESULT="$ROOT/android-launch-result.txt"
PACKAGE="com.verdesworld.app"
ACTIVITY=".MainActivity"

mkdir -p "$ROOT"
trap 'adb logcat -d -t 5000 > "$LOG" 2>/dev/null || true' EXIT

echo "Workspace: $ROOT"
echo "Checking APK: $APK"
test -s "$APK"
ls -lh "$APK"

# A cold CI emulator can report sys.boot_completed before PackageManager and
# ActivityManager are fully responsive. Wait for both services and retry a
# transient ADB/package-service disconnect instead of treating it as an app bug.
ready=false
for attempt in $(seq 1 30); do
  adb wait-for-device
  package_ready="$(adb shell service check package 2>/dev/null || true)"
  activity_ready="$(adb shell service check activity 2>/dev/null || true)"
  if echo "$package_ready" | grep -q "found" && echo "$activity_ready" | grep -q "found"; then
    ready=true
    echo "Android package and activity services are ready (attempt $attempt/30)."
    break
  fi
  sleep 2
done
if [ "$ready" != true ]; then
  echo "Android system services did not become ready after emulator boot."
  adb shell getprop sys.boot_completed || true
  adb shell service list | grep -E 'package|activity' || true
  exit 1
fi

installed=false
for attempt in $(seq 1 5); do
  if adb install -r "$APK"; then
    installed=true
    break
  fi
  echo "APK installation hit a transient emulator/ADB error (attempt $attempt/5); reconnecting."
  adb reconnect || true
  adb wait-for-device
  sleep $((attempt * 3))
done
if [ "$installed" != true ]; then
  echo "APK installation failed after five attempts."
  adb shell service check package || true
  exit 1
fi
adb shell am force-stop "$PACKAGE" || true

# Do not use "am start -W": it waits synchronously for ActivityManager's
# launch-complete signal and can time out on a cold, heavily loaded CI emulator
# even after the package was installed successfully. Launch asynchronously,
# then verify both a live app process and the foreground activity.
adb shell am start -n "$PACKAGE/$ACTIVITY" | tee "$RESULT"

launched=false
for attempt in $(seq 1 60); do
  if adb shell pidof "$PACKAGE" >/dev/null 2>&1; then
    if adb shell dumpsys activity activities | grep -E 'mResumedActivity|topResumedActivity' | grep -F "$PACKAGE" >/dev/null; then
      launched=true
      echo "App process is running and MainActivity is in the foreground (attempt $attempt/60)."
      break
    fi
  fi
  sleep 2
done

if [ "$launched" != true ]; then
  echo "Android app did not reach the foreground within 120 seconds."
  adb shell dumpsys activity activities | tail -n 100 || true
  adb shell dumpsys package "$PACKAGE" | grep -E 'versionName|versionCode|firstInstallTime' || true
  exit 1
fi

adb shell pidof "$PACKAGE"
adb shell dumpsys package "$PACKAGE" | grep -E 'versionName|versionCode|firstInstallTime'
adb logcat -d -t 5000 > "$LOG"
echo "Android emulator install and launch smoke test passed."
