# Sarthi download website

This is the separate Next.js website for installing and updating Sarthi on aftermarket Android car displays. The Android launcher remains in the `car-os` repository.

## Local development

```powershell
npm install
npm run dev
```

For a production build:

```powershell
npm run build
npm start
```

## Vercel

Import `youknowom/car-launcher` in Vercel, keep the project root at the repository root, and use the detected Next.js settings. Vercel will build the site and deploy new commits from the selected production branch.

## Android releases

The site links to GitHub Releases in this repository. The launcher’s in-app updater checks the same release feed. Each launcher release must use a `v<version>` tag and attach a signed `CarHome-<version>.apk`. Use the same Android signing key for every release. Music Hub is a separate optional APK.
