#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
AND_DIR="$ROOT_DIR/android"
OUT_APK="${1:-$ROOT_DIR/releases/lumiere-stageA-debug.apk}"

SDK="/opt/android-sdk"
BT="$SDK/build-tools/35.0.0"
PLATFORM="$SDK/platforms/android-34/android.jar"
BUILD="$AND_DIR/build"

rm -rf "$BUILD"
mkdir -p "$BUILD/gen" "$BUILD/obj" "$BUILD/dex" "$BUILD/assets/www" "$ROOT_DIR/releases"

# Copy built Vite web bundle into APK assets
cp -r "$ROOT_DIR/dist/"* "$BUILD/assets/www/"

# Compile resources (icon) and link AndroidManifest.xml
"$BT/aapt2" compile --dir "$AND_DIR/res" -o "$BUILD/res.zip"
"$BT/aapt2" link \
  -o "$BUILD/unaligned.apk" \
  -I "$PLATFORM" \
  --manifest "$AND_DIR/AndroidManifest.xml" \
  -A "$BUILD/assets" \
  --java "$BUILD/gen" \
  --auto-add-overlay \
  "$BUILD/res.zip"

# Compile Java sources targeting Java 11 bytecode for clean d8 compatibility
javac -source 11 -target 11 \
  -classpath "$PLATFORM" \
  -d "$BUILD/obj" \
  "$AND_DIR/src/com/lumiere/f1/MainActivity.java" \
  "$BUILD/gen/com/lumiere/f1/R.java"

# Convert JVM bytecode to Dalvik DEX
"$BT/d8" --min-api 26 --lib "$PLATFORM" --output "$BUILD/dex" $(find "$BUILD/obj" -name '*.class')

# Add classes.dex to APK (uncompressed/deflated)
(cd "$BUILD/dex" && zip -q "$BUILD/unaligned.apk" classes.dex)

# Align APK for Android 11+
"$BT/zipalign" -f -p 4 "$BUILD/unaligned.apk" "$BUILD/aligned.apk"

# Create local debug keystore if needed & sign APK
KEYSTORE="$HOME/.android/debug.keystore"
if [ ! -f "$KEYSTORE" ]; then
  mkdir -p "$HOME/.android"
  keytool -genkeypair -v \
    -keystore "$KEYSTORE" \
    -storepass android \
    -alias androiddebugkey \
    -keypass android \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=Android Debug,O=Android,C=US" >/dev/null 2>&1
fi

"$BT/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-pass pass:android \
  --ks-key-alias androiddebugkey \
  --key-pass pass:android \
  --out "$OUT_APK" \
  "$BUILD/aligned.apk"

"$BT/apksigner" verify "$OUT_APK"
ls -lh "$OUT_APK"
