# Sarthi download website

Separate Next.js website for the Android car launcher in `car-os`.

## Run and build

```powershell
npm install
npm run dev
npm run build
```

## Vercel

Import `youknowom/car-launcher` and keep the repository root as the Vercel project root. Vercel detects Next.js and redeploys commits from the selected production branch.

## APK updates

The direct download card in `app/page.tsx` points to `public/downloads/Sarthi-1.3.0-preview.apk` and displays its version, build date, size and SHA-256. Replace that file and update the `release` object for each website download.

The current APK is debug-signed. The launcher’s in-app updater checks GitHub Releases and expects a signed `CarHome-<version>.apk` on a `v<version>` tag. Use the same signing key for every launcher update. The optional Music Hub is a separate APK.
