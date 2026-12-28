# Infinity Calculator (Android)

Offline calculator app. Each build appears under **Releases** as `InfinityCalculator.apk`.

- `assets/index.html`: the calculator itself
- `src/`, `res/`, `AndroidManifest.xml`: the Android wrapper (no permissions)
- `build.sh`: builds and signs the APK

Optional: add a repository secret named `SIGNING_KEY` so that new versions install over the old app.
