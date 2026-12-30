import { CopyButton } from "./components/CopyButton";
import { FloatingNav } from "./components/FloatingNav";
import { PRIVACY_URL, RELEASES, RELEASES_URL } from "./data/releases";

/** Minimal Apple-style abstract head-unit illustration — zero launcher screenshots. */
function MinimalDisplayArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <svg viewBox="0 0 740 240" fill="none">
        <rect
          x="10"
          y="10"
          width="720"
          height="220"
          rx="26"
          fill="#FFFFFF"
          stroke="#D2D2D7"
          strokeWidth="1.5"
        />
        {/* Left dock */}
        <rect x="28" y="28" width="56" height="184" rx="16" fill="#F5F5F7" />
        {[56, 92, 128, 164, 194].map((y, i) => (
          <rect
            key={y}
            x="42"
            y={y - 10}
            width="28"
            height="20"
            rx="6"
            fill={i === 1 ? "#0071E3" : "#D2D2D7"}
          />
        ))}
        {/* Map tile */}
        <rect x="102" y="28" width="368" height="106" rx="18" fill="#F5F5F7" />
        <path
          d="M140 106 C 215 106, 250 60, 340 62 C 384 63, 404 76, 426 76"
          stroke="#0071E3"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="426" cy="76" r="7" fill="#0071E3" />
        <circle cx="426" cy="76" r="3" fill="#FFFFFF" />
        {/* Music tile */}
        <rect x="486" y="28" width="226" height="106" rx="18" fill="#F5F5F7" />
        <rect x="506" y="48" width="46" height="46" rx="10" fill="#1D1D1F" />
        <rect x="566" y="54" width="110" height="8" rx="4" fill="#1D1D1F" />
        <rect x="566" y="70" width="72" height="6" rx="3" fill="#AEAEB2" />
        <rect x="506" y="108" width="186" height="4" rx="2" fill="#D2D2D7" />
        <rect x="506" y="108" width="96" height="4" rx="2" fill="#0071E3" />
        {/* Car/clock tile */}
        <rect x="102" y="148" width="438" height="64" rx="18" fill="#F5F5F7" />
        {[140, 200, 260].map((x) => (
          <rect key={x} x={x} y="178" width="36" height="4" rx="2" fill="#C7C7CC" />
        ))}
        <text
          x="512"
          y="186"
          textAnchor="end"
          fill="#1D1D1F"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="16"
          fontWeight="600"
        >
          1024 × 600
        </text>
        {/* Right shortcut tile */}
        <rect x="556" y="148" width="156" height="64" rx="18" fill="#F5F5F7" />
        <circle cx="634" cy="180" r="14" fill="#E5E5EA" />
        <circle cx="634" cy="180" r="5" fill="#1D1D1F" />
      </svg>
    </div>
  );
}

const features = [
  {
    title: "Live Navigation",
    text: "Clean idle map that switches to real ETA, turn arrows, remaining distance, and a trip progress bar whenever Google Maps is active.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3 4.5 20.2l7.5-3.4 7.5 3.4L12 3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Ambient Music",
    text: "Samples dominant album art colours once per track into a smooth borderless wash with a full marquee title and crisp playback controls.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M9 18V6l11-2v12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="6.5" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.5" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    title: "Time-of-Day Scenes",
    text: "Morning, evening, and night scenes cross-fade gently behind your clock, with wheel motion synced to real GPS speed.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Incoming Call Banner",
    text: "A slim top banner shows who's calling with large Answer and Decline buttons right over the dashboard.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Local Weather & AQI",
    text: "Live weather and air quality from Open-Meteo, automatically using India's CPCB AQI scale when in India.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M7 18a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 9a3.5 3.5 0 1 1 .5 7H7Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Light on 1 GB RAM",
    text: "Just 1.11 MiB with zero heavy libraries. Smooth, responsive, and built for Android 8.0 and newer car displays.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function Home() {
  const launcher = RELEASES[0];
  const music = RELEASES[1];

  return (
    <main id="top">
      {/* ─── Floating iOS Glass Nav (no #hash in URL) ─── */}
      <FloatingNav downloadHref={launcher.file} />

      {/* ─── Hero ─── */}
      <section className="hero">
        <div className="container">
          <p className="hero-eyebrow">Sarthi Launcher</p>
          <h1>A calmer way to drive.</h1>
          <p className="hero-tagline">
            Built for 1024×600 Android car displays. Live navigation, ambient
            music, and essential controls in one tiny app.
          </p>

          <div className="hero-actions">
            <a className="btn-blue" href={launcher.file} download>
              Download v{launcher.version}
            </a>
            <a className="btn-link" href="#releases">
              View releases ›
            </a>
          </div>

          <p className="hero-caption">
            {launcher.minAndroid} · {launcher.size} · No account required
          </p>

          <MinimalDisplayArt />
        </div>
      </section>

      {/* ─── Features ─── */}
      <section className="band band-alt" id="features">
        <div className="container-wide">
          <div className="band-head">
            <h2>Built for the road.</h2>
            <p>
              Large touch targets, clear hierarchy, and zero clutter — tailored
              for everyday aftermarket head units.
            </p>
          </div>

          <div className="features-grid">
            {features.map((f) => (
              <article className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Releases Table ─── */}
      <section className="band" id="releases">
        <div className="container-wide">
          <div className="band-head">
            <h2>Releases</h2>
            <p>
              Every release listed by date, summary, version, and direct APK
              download.
            </p>
          </div>

          <div className="table-wrap">
            <table className="release-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Release</th>
                  <th>Version</th>
                  <th style={{ textAlign: "right" }}>Download</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="col-date">{launcher.date}</td>
                  <td>
                    <span className="rel-name">{launcher.product}</span>
                    <span className="rel-note">{launcher.summary}</span>
                  </td>
                  <td>
                    <span className="ver-pill ver-pill-latest">
                      v{launcher.version}
                    </span>
                  </td>
                  <td className="col-dl">
                    <a className="dl-pill" href={launcher.file} download>
                      Download APK
                    </a>
                  </td>
                </tr>

                {music && (
                  <tr>
                    <td className="col-date">{music.date}</td>
                    <td>
                      <span className="rel-name">{music.product}</span>
                      <span className="rel-note">{music.summary}</span>
                    </td>
                    <td>
                      <span className="ver-pill">v{music.version}</span>
                    </td>
                    <td className="col-dl">
                      <a
                        className="dl-pill dl-pill-outline"
                        href={music.file}
                        download
                      >
                        Download APK
                      </a>
                    </td>
                  </tr>
                )}

                <tr className="row-placeholder">
                  <td className="col-date">—</td>
                  <td>
                    <span className="rel-name">Upcoming release</span>
                    <span className="rel-note">
                      Future updates will appear here.
                    </span>
                  </td>
                  <td>
                    <span className="dl-dash">—</span>
                  </td>
                  <td className="col-dl">
                    <span className="dl-dash">—</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="sha-bar">
            <span>
              <strong>{launcher.fileName}</strong> ({launcher.size}) · SHA-256:{" "}
              <code>{launcher.sha256}</code>
            </span>
            <CopyButton value={launcher.sha256} label="Copy SHA-256" />
          </div>
        </div>
      </section>

      {/* ─── Install Guide ─── */}
      <section className="band band-alt" id="install">
        <div className="container">
          <div className="band-head">
            <h2>Install on your car display.</h2>
            <p>Three quick steps over your car&apos;s browser or a USB drive.</p>
          </div>

          <div className="steps-grid">
            <div className="step-item">
              <span className="step-kicker">Step 1</span>
              <h3>Download the APK</h3>
              <p>
                Tap <strong>Download APK</strong> in the Releases table above
                from your head unit&apos;s browser or copy it via USB.
              </p>
            </div>

            <div className="step-item">
              <span className="step-kicker">Step 2</span>
              <h3>Install Sarthi</h3>
              <p>
                Open the downloaded file from Files and allow installation from
                that source when Android asks.
              </p>
            </div>

            <div className="step-item">
              <span className="step-kicker">Step 3</span>
              <h3>Set as default Home</h3>
              <p>
                Press Home and select <strong>Sarthi</strong>. Location,
                notifications, and microphone remain optional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="footer">
        <div className="container-wide footer-inner">
          <span>
            Sarthi Launcher · Built for aftermarket Android car displays.
          </span>
          <div className="footer-links">
            <a href="#releases">Releases</a>
            <a href="#install">Install</a>
            <a href={RELEASES_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={PRIVACY_URL} target="_blank" rel="noreferrer">
              Privacy
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
