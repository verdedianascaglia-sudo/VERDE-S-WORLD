#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const appId = 'com.verdesworld.app';
const manifestPath = path.join(root, 'android/app/src/main/AndroidManifest.xml');
const javaPath = path.join(root, 'android/app/src/main/java', ...appId.split('.'), 'MainActivity.java');

if (!fs.existsSync(manifestPath)) {
  throw new Error('AndroidManifest.xml non trovato: ' + manifestPath);
}

fs.mkdirSync(path.dirname(javaPath), { recursive: true });
if (!fs.existsSync(javaPath)) {
  fs.writeFileSync(javaPath, [
    'package ' + appId + ';',
    '',
    'import com.getcapacitor.BridgeActivity;',
    '',
    'public class MainActivity extends BridgeActivity {}',
    ''
  ].join('\\n'));
}

let xml = fs.readFileSync(manifestPath, 'utf8');
const launcherFilter = /<intent-filter>[\\s\\S]*?<action\\s+android:name="android\\.intent\\.action\\.MAIN"\\s*\\/>[\\s\\S]*?<category\\s+android:name="android\\.intent\\.category\\.LAUNCHER"\\s*\\/>[\\s\\S]*?<\\/intent-filter>/;
if (!launcherFilter.test(xml)) {
  const activityBlock = [
    '        <activity',
    '            android:name="com.verdesworld.app.MainActivity"',
    '            android:exported="true"',
    '            android:launchMode="singleTask"',
    '            android:label="VERDE\'S WORLD"',
    '            android:theme="@style/AppTheme.NoActionBarLaunch"',
    '            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode|navigation">',
    '            <intent-filter>',
    '                <action android:name="android.intent.action.MAIN" />',
    '                <category android:name="android.intent.category.LAUNCHER" />',
    '            </intent-filter>',
    '        </activity>'
  ].join('\\n');
  if (/<\\/application>/.test(xml)) {
    xml = xml.replace(/<\\/application>/, activityBlock + '\\n    </application>');
  } else {
    throw new Error('Tag application non trovato nel manifest Android.');
  }
  fs.writeFileSync(manifestPath, xml);
}
console.log('Launcher Android verificato:', javaPath);
