export type Release = {
  version: string;
  tag: string;
  date: string;
  channel: "Latest Preview" | "Archive";
  size: string;
  minAndroid: string;
  file: string;
  fileName: string;
  sha256: string;
  summary: string;
  changes: string[];
  available: boolean;
};

/**
 * Add new builds at the top of this array.
 * Every release with `available: true` renders a direct APK download link.
 */
export const RELEASES: Release[] = [
  {
    version: "1.3.0",
    tag: "v1.3.0-preview",
    date: "29 Dec 2026",
    channel: "Latest Preview",
    size: "0.95 MiB",
    minAndroid: "Android 8.0+",
    file: "/downloads/Sarthi-1.3.0-preview.apk",
    fileName: "Sarthi-1.3.0-preview.apk",
    sha256: "084E0D30F25E2BFE7EF8108AD630100F06045B21D4FD1B43739AD5CC778E27EF",
    summary:
      "First public preview of Sarthi Launcher tailored for 1024×600 landscape Android car head units.",
    changes: [
      "Two-page dashboard combining maps, Work/Home shortcuts, music controls, and a full-bleed car clock.",
      "Time-of-day scene cross-fade (Morning, Evening, Night) with ambient lighting synced behind widgets.",
      "Real GPS speed & trip stats driven by DriveService, with a Car animation toggle in Settings.",
      "Slim left dock with dedicated Clock idle screen, Bluetooth, Music Hub hook, and All apps drawer.",
      "Optional Sarthi voice assistance and local wake word support on compatible head units.",
    ],
    available: true,
  },
];

export const RELEASES_URL = "https://github.com/youknowom/car-launcher/releases";
export const PRIVACY_URL = "https://github.com/youknowom/car-os/blob/main/PRIVACY.md";
