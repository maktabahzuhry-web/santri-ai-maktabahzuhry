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
