# Android (Java, sans Gradle)

`build.sh` compile, aligne et signe (clé de debug) l'APK. Sources dans `src/`, ressources dans `res/`.

Prérequis : JDK 17+, SDK Android avec `platforms/android-36` et `build-tools/36.0.0`
(autres versions : variables `COMPILE_SDK` et `BUILD_TOOLS`).

```bash
bash build.sh
adb install -r build/app.apk
```

Pour changer l'identifiant `com.example.app` : `package` dans `AndroidManifest.xml`,
le dossier sous `src/` et la ligne `package` des fichiers Java.

Vérifié à la création du modèle (Windows, Git Bash) : compilation et signature de l'APK. Pas installé ni lancé sur un appareil ; pas essayé sous macOS ou Linux.
