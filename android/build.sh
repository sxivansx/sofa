#!/bin/sh
# Builds the Android app with nothing but the Android SDK and Java 17 or newer:
#   sh android/build.sh dist/Sofa.apk
# Signs with the debug key unless SOFA_KEYSTORE and SOFA_KEYSTORE_PASS say otherwise.
set -eu
cd "$(dirname "$0")"
out=${1:-../dist/Sofa.apk}
case $out in /*) ;; *) out=$(cd .. && pwd)/$out ;; esac
sdk=${ANDROID_HOME:-$HOME/Library/Android/sdk}
tools=$(ls -d "$sdk"/build-tools/3[5-9]* | sort | tail -1)
lib=$sdk/platforms/android-36/android.jar
if [ -z "${JAVA_HOME:-}" ] && [ -d "/Applications/Android Studio.app/Contents/jbr/Contents/Home" ]; then
  JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
fi
export JAVA_HOME
PATH=$JAVA_HOME/bin:$PATH
version=$(sed -n 's/^version = "\(.*\)"/\1/p' ../Cargo.toml | head -1)
number=$(echo "$version" | awk -F. '{ print $1 * 10000 + $2 * 100 + $3 }')
work=$(mktemp -d)
mkdir "$work/classes" "$work/gen"
"$tools/aapt2" compile --dir res -o "$work/res.zip"
"$tools/aapt2" link -I "$lib" --manifest AndroidManifest.xml --java "$work/gen" -o "$work/raw.apk" \
  --min-sdk-version 26 --target-sdk-version 35 --version-name "$version" --version-code "$number" "$work/res.zip"
find java "$work/gen" -name '*.java' > "$work/files"
javac -Xlint:all,-options,-deprecation -Werror --release 17 -classpath "$lib" -d "$work/classes" @"$work/files"
find "$work/classes" -name '*.class' > "$work/compiled"
"$tools/d8" --release --min-api 26 --lib "$lib" --output "$work" @"$work/compiled"
(cd "$work" && zip -q raw.apk classes.dex)
"$tools/zipalign" -f 4 "$work/raw.apk" "$work/ready.apk"
mkdir -p "$(dirname "$out")"
if [ -n "${SOFA_KEYSTORE:-}" ]; then
  "$tools/apksigner" sign --ks "$SOFA_KEYSTORE" --ks-pass env:SOFA_KEYSTORE_PASS --out "$out" "$work/ready.apk"
else
  "$tools/apksigner" sign --ks "$HOME/.android/debug.keystore" --ks-pass pass:android --out "$out" "$work/ready.apk"
fi
echo "$out"
