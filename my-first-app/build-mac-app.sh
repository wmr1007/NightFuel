#!/bin/bash
# Builds the Mac app from index.html.
#   ./build-mac-app.sh                -> dist/My Planner.app (+ a .zip copy to share)
#   ./build-mac-app.sh "Ryan's Life"  -> dist/Ryan's Life.app
# Your planner data is stored separately, so rebuilding never erases it.
set -euo pipefail
cd "$(dirname "$0")"

NAME="${1:-My Planner}"
APP="dist/$NAME.app"
PLIST="$APP/Contents/Info.plist"
PB=/usr/libexec/PlistBuddy

mkdir -p dist
rm -rf "$APP" "dist/$NAME.zip"

osacompile -l JavaScript -s -o "$APP" mac/app.js
cp index.html "$APP/Contents/Resources/planner.html"
cp -R vendor "$APP/Contents/Resources/vendor"   # PDF reader

# App icon: built once from mac/icon.svg and reused.
if [ ! -f mac/AppIcon.icns ]; then
  TMP="$(mktemp -d)"
  qlmanage -t -s 1024 -o "$TMP" mac/icon.svg >/dev/null 2>&1
  mkdir "$TMP/AppIcon.iconset"
  for s in 16 32 128 256 512; do
    sips -z $s $s "$TMP/icon.svg.png" --out "$TMP/AppIcon.iconset/icon_${s}x${s}.png" >/dev/null
    sips -z $((s*2)) $((s*2)) "$TMP/icon.svg.png" --out "$TMP/AppIcon.iconset/icon_${s}x${s}@2x.png" >/dev/null
  done
  iconutil -c icns "$TMP/AppIcon.iconset" -o mac/AppIcon.icns
fi
cp mac/AppIcon.icns "$APP/Contents/Resources/applet.icns"

set_key() { $PB -c "Set :$1 $3" "$PLIST" 2>/dev/null || $PB -c "Add :$1 $2 $3" "$PLIST"; }
set_key CFBundleName string "$NAME"
set_key CFBundleDisplayName string "$NAME"
set_key CFBundleIdentifier string "local.planner.$(printf %s "$NAME" | tr -cd '[:alnum:]' | tr '[:upper:]' '[:lower:]')"
set_key NSHighResolutionCapable bool true

codesign --force --deep --sign - "$APP" 2>/dev/null
ditto -c -k --keepParent "$APP" "dist/$NAME.zip"
echo "Built: $APP"
