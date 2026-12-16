#!/usr/bin/env bash
# Compile l'APK de debug sans Gradle. Usage (Git Bash sous Windows) : bash build.sh
set -euo pipefail
cd "$(dirname "$0")"

SDK="${ANDROID_HOME:-${LOCALAPPDATA:-}/Android/Sdk}"
BT="$SDK/build-tools/${BUILD_TOOLS:-36.0.0}"
JAR="$SDK/platforms/android-${COMPILE_SDK:-36}/android.jar"
EXE="" BAT=""
case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) EXE=".exe" BAT=".bat" ;; esac

[ -f "$JAR" ] || { echo "SDK Android introuvable : $JAR (voir README.md)" >&2; exit 1; }
[ -x "$BT/aapt2$EXE" ] || { echo "Build-tools introuvables : $BT (voir README.md)" >&2; exit 1; }
command -v javac >/dev/null || { echo "JDK introuvable (javac)" >&2; exit 1; }

KS="$HOME/.android/debug.keystore"
if [ ! -f "$KS" ]; then
    mkdir -p "$HOME/.android"
    keytool -genkeypair -keystore "$KS" -storepass android -keypass android \
        -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 \
        -dname "CN=Android Debug,O=Android,C=US"
fi

rm -rf build && mkdir -p build/gen build/classes build/dex

"$BT/aapt2$EXE" compile --dir res -o build/res.zip
"$BT/aapt2$EXE" link -I "$JAR" --manifest AndroidManifest.xml --java build/gen \
    -o build/unaligned.apk build/res.zip
javac --release 17 -encoding UTF-8 -classpath "$JAR" -d build/classes \
    $(find src build/gen -name '*.java')
"$BT/d8$BAT" --min-api 26 --lib "$JAR" --output build/dex $(find build/classes -name '*.class')
(cd build/dex && jar uf ../unaligned.apk classes.dex)
"$BT/zipalign$EXE" -f 4 build/unaligned.apk build/aligned.apk
"$BT/apksigner$BAT" sign --ks "$KS" --ks-pass pass:android \
    --out build/app.apk build/aligned.apk
echo "OK : build/app.apk"
