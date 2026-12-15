#!/bin/sh
# Gera o mazzukoke.apk (Ubuntu: apt install aapt apksigner zipalign dalvik-exchange android-sdk-platform-23 default-jdk)
set -e
cd "$(dirname "$0")"
JAR=/usr/lib/android-sdk/platforms/android-23/android.jar
B=build; rm -rf $B; mkdir -p $B/gen $B/classes
aapt package -f -m -J $B/gen -M AndroidManifest.xml -S res -I $JAR
javac -source 8 -target 8 -bootclasspath $JAR -classpath $JAR -d $B/classes $B/gen/br/mazzuka/koke/org/R.java src/br/mazzuka/koke/org/*.java 2>/dev/null || \
javac --release 8 -classpath $JAR -d $B/classes $B/gen/br/mazzuka/koke/org/R.java src/br/mazzuka/koke/org/*.java
dalvik-exchange --dex --output=$B/classes.dex $B/classes
aapt package -f -M AndroidManifest.xml -S res -I $JAR -F $B/unsigned.apk
(cd $B && aapt add unsigned.apk classes.dex >/dev/null)
zipalign -f 4 $B/unsigned.apk $B/aligned.apk
[ -f ../app-android/mazzukoke.keystore ] || keytool -genkeypair -keystore ../app-android/mazzukoke.keystore -storepass mazzukoke -keypass mazzukoke \
  -alias mazzukoke -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Mazzukoke" >/dev/null 2>&1
apksigner sign --ks ../app-android/mazzukoke.keystore --ks-pass pass:mazzukoke --key-pass pass:mazzukoke --out ../mazzukoke-org.apk $B/aligned.apk
rm -rf $B
echo "pronto: mazzukoke-org.apk"
