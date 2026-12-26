#!/bin/sh
# Makes Sofa.app from a built program and zips it:
#   sh scripts/mac-app.sh target/release/sofa dist/Sofa-mac.zip
set -eu
root=$(cd "$(dirname "$0")/.." && pwd)
version=$(sed -n 's/^version = "\(.*\)"/\1/p' "$root/Cargo.toml" | head -1)
work=$(mktemp -d)
app=$work/Sofa.app/Contents
mkdir -p "$app/MacOS" "$app/Resources"
install -m 755 "$1" "$app/MacOS/Sofa"
cp "$root/scripts/Sofa.icns" "$app/Resources/Sofa.icns"
cat > "$app/Info.plist" <<P
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleName</key><string>Sofa</string>
<key>CFBundleIdentifier</key><string>life.shivansh.sofa</string>
<key>CFBundleExecutable</key><string>Sofa</string>
<key>CFBundleIconFile</key><string>Sofa</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleShortVersionString</key><string>$version</string>
<key>CFBundleVersion</key><string>$version</string>
<key>LSMinimumSystemVersion</key><string>12.0</string>
<key>LSUIElement</key><true/>
<key>NSLocalNetworkUsageDescription</key><string>Your phone controls the TV over your Wi-Fi.</string>
</dict></plist>
P
codesign --force --sign - "$work/Sofa.app"
mkdir -p "$(dirname "$2")"
out=$(cd "$(dirname "$2")" && pwd)/$(basename "$2")
rm -f "$out"
ditto -c -k --keepParent "$work/Sofa.app" "$out"
rm -r "$work"
