export type Release = {
  product: string;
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
    product: "Sarthi Launcher",
    version: "1.3.5",
    tag: "v1.3.5-preview",
    date: "30 Dec 2026",
    channel: "Latest Preview",
    size: "1.08 MiB",
    minAndroid: "Android 8.0+",
    file: "/downloads/Sarthi-1.3.5-preview.apk",
    fileName: "Sarthi-1.3.5-preview.apk",
    sha256: "8C4DC66058AF0AA598A01278F4FE425F91DAE40AFCF4CC318FEDE9C39994D137",
    summary:
      "Makes music history honest, clarifies privacy details, and routes Sarthi navigation through the selected Maps app.",
    changes: [
      "Music shows an empty state until a track has actually been played.",
      "Assistant navigation tries the selected Maps app, then falls back safely.",
      "Removes saved trip distance and unused network-state permission.",
      "Clarifies location, speech, notifications, and the published APK size.",
    ],
    available: true,
  },
  {
    product: "Sarthi Launcher",
    version: "1.3.4",
    tag: "v1.3.4-preview",
    date: "29 Dec 2026",
    channel: "Archive",
    size: "1.10 MiB",
    minAndroid: "Android 8.0+",
    file: "/downloads/Sarthi-1.3.4-preview.apk",
    fileName: "Sarthi-1.3.4-preview.apk",
    sha256: "47AE3DD1D91BDDE5474BC4E2BF8EB64B59EF5241275680665C4E339BD3AC1CE6",
    summary:
      "Renames the companion app to Music throughout Sarthi Launcher and its update page.",
    changes: [
      "Settings and Sarthi voice now call the companion app Music.",
      "Music app and package ID remain compatible with existing installs.",
      "The selected purple S-road launcher icon is retained.",
    ],
    available: true,
  },
  {
    product: "Sarthi Launcher",
    version: "1.3.3",
    tag: "v1.3.3-preview",
    date: "29 Dec 2026",
    channel: "Archive",
    size: "1.10 MiB",
    minAndroid: "Android 8.0+",
    file: "/downloads/Sarthi-1.3.3-preview.apk",
    fileName: "Sarthi-1.3.3-preview.apk",
    sha256: "579789745D54DE1706808E21D9BF86D9C0E1AEB746932353170B3CE839187FA0",
    summary:
      "Uses the selected purple S-road and glowing destination pin as the Sarthi Launcher app icon.",
    changes: [
      "Replaces the car silhouette with the selected S-road and glowing pin artwork.",
      "Updates adaptive and themed launcher icon variants to match.",
      "Keeps the separate launcher and Music options in App updates.",
    ],
    available: true,
  },
  {
    product: "Sarthi Launcher",
    version: "1.3.2",
    tag: "v1.3.2-preview",
    date: "29 Dec 2026",
    channel: "Archive",
    size: "0.92 MiB",
    minAndroid: "Android 8.0+",
    file: "/downloads/Sarthi-1.3.2-preview.apk",
    fileName: "Sarthi-1.3.2-preview.apk",
    sha256: "3D7475E7C3DFCEFA5E049DD102FC7EE1E8D429A1D3A57E118625D95E3B7AD422",
    summary:
      "Replaces the assistant-style launcher icon with a clear car and route mark.",
    changes: [
      "New adaptive app icon for the Sarthi car launcher.",
      "Keeps the in-launcher App updates screen for Sarthi and Music.",
      "Updates remain verified by the hosted version, size and SHA-256 manifest.",
    ],
    available: true,
  },
  {
    product: "Sarthi Launcher",
    version: "1.3.1",
    tag: "v1.3.1-preview",
    date: "29 Dec 2026",
    channel: "Archive",
    size: "1.06 MiB",
    minAndroid: "Android 8.0+",
    file: "/downloads/Sarthi-1.3.1-preview.apk",
    fileName: "Sarthi-1.3.1-preview.apk",
    sha256: "9D4631290B5BABDECEFA481AB3198954856CE9D5265D357E92BB4EF2E50CDE9D",
    summary:
      "Adds an in-launcher Updates screen for checking Sarthi Launcher and installing or updating Music.",
    changes: [
      "Settings now has separate launcher and Music update actions.",
      "Downloads are checked against a hosted version, size and SHA-256 manifest.",
      "Android still asks you to confirm each app installation.",
    ],
    available: true,
  },
  {
    product: "Music",
    version: "1.1.0",
    tag: "music-v1.1.0-preview",
    date: "29 Dec 2026",
    channel: "Latest Preview",
    size: "0.14 MiB",
    minAndroid: "Android 8.0+",
    file: "/downloads/Sarthi-Music-1.1.0-preview.apk",
    fileName: "Sarthi-Music-1.1.0-preview.apk",
    sha256: "1894B049ED2DA71D1B604EFBD1C52B829BA24466722579B8071A5BC9F36F3270",
    summary:
      "The separate Music companion for local tracks and installed music services.",
    changes: [
      "Install or update it from the Sarthi Launcher Updates screen.",
      "Works with local music and exposes playback controls to the launcher.",
      "Android asks before installation or update.",
    ],
    available: true,
  },
  {
    product: "Sarthi Launcher",
    version: "1.3.0",
    tag: "v1.3.0-preview",
    date: "29 Dec 2026",
    channel: "Archive",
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
      "Slim left dock with dedicated Clock idle screen, Bluetooth, Music hook, and All apps drawer.",
      "Optional Sarthi voice assistance and local wake word support on compatible head units.",
    ],
    available: true,
  },
];

export const RELEASES_URL = "https://github.com/youknowom/car-launcher/releases";
export const PRIVACY_URL = "https://github.com/youknowom/ios-car-launcher/blob/main/PRIVACY.md";
