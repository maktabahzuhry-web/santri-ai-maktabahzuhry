#!/usr/bin/env python3
import os, xml.etree.ElementTree as ET

manifest_path = os.path.join("android", "app", "src", "main", "AndroidManifest.xml")
if not os.path.exists(manifest_path):
    print("AndroidManifest.xml not found, skipping.")
    raise SystemExit(0)

ET.register_namespace("android", "http://schemas.android.com/apk/res/android")
ANDROID = "{http://schemas.android.com/apk/res/android}"

tree = ET.parse(manifest_path)
root = tree.getroot()

needed_perms = [
    "android.permission.INTERNET",
    "android.permission.ACCESS_NETWORK_STATE",
    "android.permission.RECORD_AUDIO",
    "android.permission.MODIFY_AUDIO_SETTINGS",
    "android.permission.CAMERA",
    "android.permission.POST_NOTIFICATIONS",
]

existing = {el.attrib.get(ANDROID + "name") for el in root.findall("uses-permission")}
for perm in needed_perms:
    if perm not in existing:
        el = ET.Element("uses-permission", {ANDROID + "name": perm})
        root.insert(0, el)

app_el = root.find("application")
if app_el is not None:
    app_el.set(ANDROID + "usesCleartextTraffic", "true")
    app_el.set(ANDROID + "hardwareAccelerated", "true")

tree.write(manifest_path, encoding="utf-8", xml_declaration=True)
print("Patched AndroidManifest.xml successfully.")

gradle_path = os.path.join("android", "app", "build.gradle")
if os.path.exists(gradle_path):
    with open(gradle_path, "r", encoding="utf-8") as gf:
        g = gf.read()
    dep = '    implementation "androidx.browser:browser:1.8.0"'
    if "androidx.browser:browser" not in g and "dependencies {" in g:
        g = g.replace("dependencies {", "dependencies {\n" + dep, 1)
        with open(gradle_path, "w", encoding="utf-8") as gf:
            gf.write(g)
        print("Added androidx.browser:browser:1.8.0 to android/app/build.gradle.")

# Apply Auto Version & Permanent Keystore (if PK_KEYSTORE_PATH env is set)
if os.path.exists(gradle_path):
    with open(gradle_path, "r", encoding="utf-8") as gf:
        g = gf.read()
    vcode = os.environ.get("PK_VERSION_CODE", "").strip()
    vname = os.environ.get("PK_VERSION_NAME", "").strip()
    if vcode.isdigit():
        import re as _re
        g = _re.sub(r"versionCode\s+\d+", f"versionCode {vcode}", g)
    if vname:
        import re as _re
        g = _re.sub(r'versionName\s+"[^"]+"', f'versionName "{vname}"', g)

    if os.environ.get("PK_KEYSTORE_PATH") and "pkPermanent" not in g:
        signing_block = """
    signingConfigs {
        pkPermanent {
            if (System.getenv("PK_KEYSTORE_PATH")) {
                storeFile file(System.getenv("PK_KEYSTORE_PATH"))
                storePassword System.getenv("PK_KEYSTORE_PASSWORD")
                keyAlias System.getenv("PK_KEY_ALIAS")
                keyPassword System.getenv("PK_KEY_PASSWORD")
            }
        }
    }
    buildTypes {
        debug {
            if (System.getenv("PK_KEYSTORE_PATH")) {
                signingConfig signingConfigs.pkPermanent
            }
        }
"""
        if "    buildTypes {" in g:
            g = g.replace("    buildTypes {", signing_block, 1)
            print("Injected pkPermanent signingConfig into android/app/build.gradle.")
    with open(gradle_path, "w", encoding="utf-8") as gf:
        gf.write(g)
