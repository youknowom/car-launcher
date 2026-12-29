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

The release ledger lists the Sarthi Launcher and Music Hub APKs. `public/updates/latest.json` is the small manifest read by Settings → App updates in the launcher. Keep each version code, file size and SHA-256 in that manifest aligned with its APK and the matching entry in `app/data/releases.ts`.

Both current APKs are debug-signed previews. Android only accepts updates signed with the same key as the installed app. Builds made on another computer need the same signing key, or Android will reject them. Android also asks the driver to confirm each install.
