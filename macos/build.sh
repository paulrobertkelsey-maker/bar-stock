#!/bin/zsh
set -euo pipefail

APP_NAME="Bar Stock App"
BUNDLE_ID="com.paulkelsey.barstockapp"
ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
WEB_DIR="$(cd "$ROOT_DIR/../web" && pwd)"
BUILD_DIR="$ROOT_DIR/build"
APP_DIR="$BUILD_DIR/$APP_NAME.app"
CONTENTS_DIR="$APP_DIR/Contents"
MACOS_DIR="$CONTENTS_DIR/MacOS"
RESOURCES_DIR="$CONTENTS_DIR/Resources"
EXEC_NAME="bar-stock-app"
ICON_PATH="$ROOT_DIR/AppIcon.icns"

rm -rf "$APP_DIR"
mkdir -p "$MACOS_DIR" "$RESOURCES_DIR/web"

swiftc "$ROOT_DIR/main.swift" \
  -framework Cocoa \
  -framework WebKit \
  -o "$MACOS_DIR/$EXEC_NAME"

cp "$WEB_DIR/index.html" "$RESOURCES_DIR/web/index.html"
cp "$WEB_DIR/script.js" "$RESOURCES_DIR/web/script.js"
cp "$WEB_DIR/styles.css" "$RESOURCES_DIR/web/styles.css"
if [ -f "$ICON_PATH" ]; then
  cp "$ICON_PATH" "$RESOURCES_DIR/AppIcon.icns"
fi

cat > "$CONTENTS_DIR/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key>
  <string>$APP_NAME</string>
  <key>CFBundleDisplayName</key>
  <string>$APP_NAME</string>
  <key>CFBundleIdentifier</key>
  <string>$BUNDLE_ID</string>
  <key>CFBundleExecutable</key>
  <string>$EXEC_NAME</string>
  <key>CFBundlePackageType</key>
  <string>APPL</string>
  <key>CFBundleIconFile</key>
  <string>AppIcon</string>
  <key>CFBundleShortVersionString</key>
  <string>1.0</string>
  <key>CFBundleVersion</key>
  <string>1</string>
  <key>LSMinimumSystemVersion</key>
  <string>12.0</string>
  <key>NSHighResolutionCapable</key>
  <true/>
</dict>
</plist>
PLIST

chmod +x "$MACOS_DIR/$EXEC_NAME"

DEST_DESKTOP="$HOME/Desktop/$APP_NAME.app"
DEST_APPS="/Applications/$APP_NAME.app"

rm -rf "$DEST_DESKTOP"
cp -R "$APP_DIR" "$DEST_DESKTOP"

if [ -d "/Applications" ]; then
  rm -rf "$DEST_APPS"
  cp -R "$APP_DIR" "$DEST_APPS"
fi

echo "Built app: $DEST_DESKTOP"
echo "Installed app: $DEST_APPS"
