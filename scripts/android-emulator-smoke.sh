#!/usr/bin/env bash
set -Eeuo pipefail

ROOT="${GITHUB_WORKSPACE:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)}"
APK="$ROOT/android/app/build/outputs/apk/debug/app-debug.apk"
LOG="$ROOT/android-emulator-logcat.txt"
RESULT="$ROOT/android-launch-result.txt"

mkdir -p "$ROOT"
trap 'adb logcat -d -t 3000 > "$LOG" 2>/dev/null || true' EXIT

echo "Workspace: $ROOT"
echo "Checking APK: $APK"
test -s "$APK"
ls -lh "$APK"

adb install -r "$APK"
adb shell am force-stop com.verdesworld.app || true
adb shell am start -W -n com.verdesworld.app/com.verdesworld.app.MainActivity | tee "$RESULT"
grep -q 'Status: ok' "$RESULT"
sleep 8
adb shell pidof com.verdesworld.app
adb shell dumpsys activity activities | grep -E 'mResumedActivity|topResumedActivity' | grep -F 'com.verdesworld.app'
adb shell dumpsys package com.verdesworld.app | grep -E 'versionName|versionCode|firstInstallTime'
adb logcat -d -t 3000 > "$LOG"
echo "Android emulator install and launch smoke test passed."
