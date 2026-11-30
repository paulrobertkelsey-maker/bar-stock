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

for ARCH in arm64 x86_64; do
  swiftc "$ROOT_DIR/main.swift" \
    -target "$ARCH-apple-macosx12.0" \
    -framework Cocoa -framework WebKit \
    -o "$BUILD_DIR/$EXEC_NAME-$ARCH"
done
lipo -create "$BUILD_DIR/$EXEC_NAME-arm64" "$BUILD_DIR/$EXEC_NAME-x86_64" -output "$MACOS_DIR/$EXEC_NAME"

cp "$WEB_DIR/index.html" "$WEB_DIR/script.js" "$WEB_DIR/styles.css" "$RESOURCES_DIR/web/"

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
  <string>2.0</string>
  <key>CFBundleVersion</key>
  <string>2</string>
  <key>LSMinimumSystemVersion</key>
  <string>12.0</string>
  <key>NSHighResolutionCapable</key>
  <true/>
</dict>
</plist>
PLIST

chmod +x "$MACOS_DIR/$EXEC_NAME"
codesign --force --deep --sign - "$APP_DIR"

echo "Built app: $APP_DIR"
