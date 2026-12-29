#!/usr/bin/env python3
import os, re, xml.etree.ElementTree as ET

manifest_path = os.path.join("android", "app", "src", "main", "AndroidManifest.xml")
if os.path.exists(manifest_path):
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
            root.insert(0, ET.Element("uses-permission", {ANDROID + "name": perm}))
    app_el = root.find("application")
    if app_el is not None:
        allow_cleartext = "true" if os.environ.get("SANTRI_ALLOW_CLEARTEXT") == "1" else "false"
        app_el.set(ANDROID + "usesCleartextTraffic", allow_cleartext)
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
    vcode = os.environ.get("SANTRI_VERSION_CODE", "").strip()
    vname = os.environ.get("SANTRI_VERSION_NAME", "").strip()
    if vcode.isdigit():
        g = re.sub(r"versionCode\s+\d+", f"versionCode {vcode}", g)
    if vname:
        g = re.sub(r'versionName\s+"[^"]+"', f'versionName "{vname}"', g)
    if os.environ.get("SANTRI_KEYSTORE_PATH") and "santriPermanent" not in g:
        signing_cfg = """    signingConfigs {
        santriPermanent {
            if (System.getenv("SANTRI_KEYSTORE_PATH")) {
                storeFile file(System.getenv("SANTRI_KEYSTORE_PATH"))
                storePassword System.getenv("SANTRI_KEYSTORE_PASSWORD")
                keyAlias System.getenv("SANTRI_KEY_ALIAS")
                keyPassword System.getenv("SANTRI_KEY_PASSWORD")
            }
        }
    }
"""
        if "    buildTypes {" in g:
            g = g.replace("    buildTypes {", signing_cfg + "    buildTypes {", 1)
            debug_line = '            if (System.getenv("SANTRI_KEYSTORE_PATH")) { signingConfig signingConfigs.santriPermanent }'
            if re.search(r"buildTypes\s*\{[^}]*\bdebug\s*\{", g, re.S):
                g = re.sub(
                    r"(buildTypes\s*\{[^}]*\bdebug\s*\{)",
                    lambda m: m.group(1) + "\n" + debug_line,
                    g,
                    count=1,
                    flags=re.S,
                )
            else:
                g = g.replace(
                    "    buildTypes {",
                    "    buildTypes {\n        debug {\n" + debug_line + "\n        }",
                    1,
                )
    with open(gradle_path, "w", encoding="utf-8") as gf:
        gf.write(g)
    print("Patched android/app/build.gradle successfully.")
