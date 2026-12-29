#!/usr/bin/env bash
# Builds InfinityCalculator.apk with the Android SDK tools only (no downloads).
set -euo pipefail
VERSION=${1:-1}
BT=$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1)
PLAT=$(ls -d "$ANDROID_HOME"/platforms/android-* | sort -V | tail -1)/android.jar
rm -rf out && mkdir -p out/assets out/classes out/dex

cp assets/index.html out/assets/index.html

"$BT/aapt2" compile --dir res -o out/res.zip
"$BT/aapt2" link -o out/base.apk -I "$PLAT" --manifest AndroidManifest.xml -A out/assets --java out/gen \
  --min-sdk-version 23 --target-sdk-version 34 --version-code "$VERSION" --version-name "1.$VERSION" out/res.zip
javac -source 8 -target 8 -classpath "$PLAT" -d out/classes src/MainActivity.java $(find out/gen -name R.java)
"$BT/d8" --release --lib "$PLAT" --min-api 23 --output out/dex $(find out/classes -name '*.class')
(cd out/dex && zip -q ../base.apk classes.dex)
"$BT/zipalign" -f 4 out/base.apk out/aligned.apk
# The signing key is never stored in this public repository. With the SIGNING_KEY secret set, every
# build is signed alike (updates install over the app); without it a one-off key is made for this build.
if [ -n "${SIGNING_KEY:-}" ]; then
  printf '%s' "$SIGNING_KEY" | base64 -d > out/signing.jks
else
  echo "No SIGNING_KEY secret: using a one-off key"
  keytool -genkeypair -keystore out/signing.jks -storetype PKCS12 -storepass infinitycalc -keypass infinitycalc -alias calc -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Infinity Calculator"
fi
"$BT/apksigner" sign --ks out/signing.jks --ks-pass pass:infinitycalc --key-pass pass:infinitycalc --out out/InfinityCalculator.apk out/aligned.apk
"$BT/apksigner" verify --verbose out/InfinityCalculator.apk
"$BT/aapt2" dump badging out/InfinityCalculator.apk | head -5 || true
ls -l out/InfinityCalculator.apk
