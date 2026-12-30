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
 * First clean release ledger. Add future builds above v1.0.0.
 * Every release with `available: true` renders a direct APK download link.
 */
export const RELEASES: Release[] = [
  {
    product: "Sarthi Launcher",
    version: "1.0.0",
    tag: "v1.0.0",
    date: "30 Dec 2026",
    channel: "Latest Preview",
    size: "1.11 MiB",
    minAndroid: "Android 8.0+",
    file: "/downloads/Sarthi-1.0.0.apk",
    fileName: "Sarthi-1.0.0.apk",
    sha256: "453D38487CEFF08CE9303DB7A6C74977E1564420EAD388B9AB881B8D4FDF391B",
    summary:
      "First clean release of Sarthi Launcher tailored for 1024×600 landscape Android car head units.",
    changes: [
      "Clean two-page dashboard with streamlined Map widget, live turn arrow, and trip progress bar.",
      "Ambient album-art colour wash Music card with full marquee title, glowing progress dot, and borderless controls.",
      "Full-bleed car clock widget with time-of-day scenes (Morning, Evening, Night) and real GPS speed animation.",
      "Unified single-card Page 2 shortcut bar (Radio, Light/Dark, Settings, Mute) and sleek incoming call banner.",
      "Optional Sarthi voice assistant and throttled live street name on the idle Map widget.",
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
      "Separate Music companion app for local tracks and installed music services.",
    changes: [
      "Install or update it from the Sarthi Launcher Updates screen.",
      "Scans local music and exposes playback controls and album art to the launcher.",
      "Android asks before installation or update.",
    ],
    available: true,
  },
];

export const RELEASES_URL = "https://github.com/youknowom/car-launcher/releases";
export const PRIVACY_URL = "https://github.com/youknowom/ios-car-launcher/blob/main/PRIVACY.md";
