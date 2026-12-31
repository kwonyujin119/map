#!/bin/bash
# MAP 안드로이드 앱 빌드: ANDROID=<build-tools 와 platform 을 푼 폴더> KEY=<서명 파일> PASS=<비밀번호> VER=<정수> android/build.sh
# 서명 파일은 저장소에 두지 않는다(공개 저장소).
set -e; cd "$(dirname "$0")"; BT=$ANDROID/android-16; JAR=$ANDROID/android-36/android.jar; O=${OUT:-/tmp/map-apk}; rm -rf "$O"; mkdir -p "$O/gen" "$O/cls"
"$BT/aapt2" compile --dir res -o "$O/res.zip"
"$BT/aapt2" link -o "$O/a.apk" -I "$JAR" --manifest AndroidManifest.xml -A assets --java "$O/gen" --min-sdk-version 29 --target-sdk-version 35 --version-code "$VER" --version-name "1.$VER" -0 bin "$O/res.zip"
javac -nowarn --release 17 -cp "$JAR" -d "$O/cls" $(find src "$O/gen" -name '*.java') 2>&1 | grep -v 'JAVA_TOOL\|warning\|^Note' || true
"$BT/d8" --release --min-api 29 --lib "$JAR" --output "$O" $(find "$O/cls" -name '*.class')
(cd "$O" && zip -q a.apk classes.dex); "$BT/zipalign" -f -p 4 "$O/a.apk" "$O/b.apk"
"$BT/apksigner" sign --ks "$KEY" --ks-pass "pass:$PASS" --out "$O/map.apk" "$O/b.apk"; "$BT/apksigner" verify --print-certs "$O/map.apk" | grep -i 'sha-256' ; ls -la "$O/map.apk"
