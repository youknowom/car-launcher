import { CopyButton } from "./components/CopyButton";
import { PRIVACY_URL, RELEASES, RELEASES_URL } from "./data/releases";

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d="M10 3v10m0 0-4-4m4 4 4-4M4 16.5h12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d="M4 10h12m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BrandMark() {
  return (
    <span className="brand-logo" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/sarthi-logo.png" alt="" width={34} height={34} />
    </span>
  );
}

/** Pure abstract geometric head-unit showcase — zero launcher screenshots. */
function AbstractDisplayArt() {
  return (
    <div className="emblem-stage" aria-hidden="true">
      <svg className="emblem-svg" viewBox="0 0 720 260" fill="none">
        <defs>
          <linearGradient id="roadGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7c5cff" stopOpacity="0.1" />
            <stop offset="45%" stopColor="#a78bfa" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#e879f9" stopOpacity="1" />
          </linearGradient>
          <radialGradient id="pinHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e879f9" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#7c5cff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer display frame lines */}
        <rect
          x="12"
          y="12"
          width="696"
          height="236"
          rx="24"
          fill="rgba(8,10,20,0.65)"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1.2"
        />

        {/* Minimal dock silhouette */}
        <rect
          x="30"
          y="30"
          width="54"
          height="200"
          rx="16"
          fill="rgba(255,255,255,0.04)"
          stroke="rgba(255,255,255,0.08)"
        />
        {[58, 96, 134, 172, 204].map((y, idx) => (
          <rect
            key={y}
            x="43"
            y={y - 10}
            width="28"
            height="20"
            rx="7"
            fill={idx === 1 ? "rgba(124,92,255,0.45)" : "rgba(255,255,255,0.12)"}
          />
        ))}

        {/* Abstract card geometry */}
        <rect
          x="104"
          y="30"
          width="368"
          height="112"
          rx="20"
          fill="rgba(255,255,255,0.035)"
          stroke="rgba(255,255,255,0.08)"
        />
        <rect
          x="488"
          y="30"
          width="202"
          height="112"
          rx="20"
          fill="rgba(124,92,255,0.12)"
          stroke="rgba(167,139,250,0.22)"
        />
        <rect
          x="104"
          y="156"
          width="430"
          height="74"
          rx="20"
          fill="rgba(255,255,255,0.03)"
          stroke="rgba(255,255,255,0.08)"
        />
        <rect
          x="550"
          y="156"
          width="140"
          height="74"
          rx="20"
          fill="rgba(52,211,153,0.08)"
          stroke="rgba(52,211,153,0.22)"
        />

        {/* Glowing abstract route curve */}
        <path
          d="M 140 112 C 210 112, 240 64, 326 68 C 374 70, 396 86, 424 84"
          stroke="url(#roadGlow)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="424" cy="84" r="24" fill="url(#pinHalo)" />
        <circle cx="424" cy="84" r="7" fill="#fff" />
        <circle cx="424" cy="84" r="3" fill="#7c5cff" />

        {/* Subtle music wave bars */}
        {[538, 554, 570, 586, 602, 618, 634].map((x, i) => {
          const h = [18, 34, 24, 42, 28, 36, 16][i];
          return (
            <rect
              key={x}
              x={x}
              y={86 - h / 2}
              width="7"
              height={h}
              rx="3.5"
              fill={i === 3 ? "#e879f9" : "rgba(255,255,255,0.32)"}
            />
          );
        })}

        {/* Minimal horizontal road dashes inside car slot */}
        {[148, 212, 276, 340].map((x) => (
          <rect
            key={x}
            x={x}
            y="191"
            width="38"
            height="4"
            rx="2"
            fill="rgba(255,255,255,0.24)"
          />
        ))}
        <text
          x="492"
          y="200"
          textAnchor="end"
          fill="rgba(255,255,255,0.88)"
          fontFamily="var(--font-mono), monospace"
          fontSize="18"
          fontWeight="600"
        >
          1024×600
        </text>

        {/* Mute dot motif */}
        <circle cx="620" cy="193" r="14" fill="rgba(52,211,153,0.28)" />
        <circle cx="620" cy="193" r="5" fill="#34d399" />
      </svg>
    </div>
  );
}

const features = [
  {
    title: "Live Map & Turn Guidance",
    text: "Clean idle road view that switches automatically to live ETA, turn arrows, remaining distance, and a trip progress bar when Google Maps navigates.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3 4.5 20.2l7.5-3.4 7.5 3.4L12 3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Ambient Music Card",
    text: "Samples your album art colour once per track for a borderless velvet wash, crisp rounded cover, marquee title, and glowing seek bar.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M9 18V6l11-2v12"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="6.5" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.5" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: "Time-of-Day Car Scene",
    text: "Morning, evening, and night scenes cross-fade smoothly behind your clock, with wheel motion synced directly to real GPS speed.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Incoming Call Banner",
    text: "Slim top banner with caller name and large Answer / Decline buttons so you never lose your dashboard when a call rings.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Live Weather & AQI",
    text: "Real Open-Meteo weather and air quality right on Page 2, automatically using India's CPCB AQI scale when located in India.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M7 18a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 9a3.5 3.5 0 1 1 .5 7H7Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Built for 1 GB RAM Units",
    text: "Only 1.11 MiB with zero heavy frameworks, instant wake, smooth animations, and optional permissions only.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"
          stroke="currentColor"
          strokeWidth="1.8"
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
    <div className="page-shell" id="top">
      <div className="bg-orb bg-orb-1" aria-hidden="true" />
      <div className="bg-orb bg-orb-2" aria-hidden="true" />
      <div className="bg-grid" aria-hidden="true" />

      {/* ─── Floating Glass Nav ─── */}
      <header className="site-header">
        <div className="nav-pill">
          <a className="brand" href="#top" aria-label="Sarthi home">
            <BrandMark />
            <span>Sarthi</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#features">Features</a>
            <a href="#download">Download</a>
            <a href="#install">Install</a>
            <a href={RELEASES_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </nav>

          <a className="nav-btn" href={launcher.file} download>
            <DownloadIcon />
            Download v{launcher.version}
          </a>
        </div>
      </header>

      {/* ─── Hero ─── */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-badge">
            <i />
            v{launcher.version} · {launcher.date} · Direct APK
          </div>

          <h1>
            Your car display, <span>rebuilt.</span>
          </h1>

          <p className="hero-sub">
            A calm, lightning-fast Android launcher engineered for 1024×600 car
            head units. Live navigation, ambient music, car clock, and weather —
            in just 1.11 MiB.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href={launcher.file} download>
              <DownloadIcon />
              Download Sarthi v{launcher.version}
            </a>
            <a className="btn btn-ghost" href="#install">
              How to install
              <ArrowIcon />
            </a>
          </div>

          <div className="hero-facts">
            <span>
              App: <strong>carhome.launcher</strong>
            </span>
            <span>
              Size: <strong>{launcher.size}</strong>
            </span>
            <span>
              Requires: <strong>{launcher.minAndroid}</strong>
            </span>
            <span>
              Account: <strong>Not required</strong>
            </span>
          </div>

          <AbstractDisplayArt />
        </div>
      </section>

      {/* ─── Features Bento Grid ─── */}
      <section className="section" id="features">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-kicker">Features</span>
            <h2>Everything a drive needs. Nothing else.</h2>
            <p>
              Designed specifically for aftermarket Android displays with large
              touch targets and low memory overhead.
            </p>
          </div>

          <div className="bento">
            {features.map((f) => (
              <article className="bento-card" key={f.title}>
                <div className="bento-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Direct Downloads ─── */}
      <section className="section" id="download">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-kicker">Downloads</span>
            <h2>Grab the latest APK directly.</h2>
            <p>
              Open this page in your car browser or copy to a USB drive. Every
              build includes its exact release date, changelog, and SHA-256.
            </p>
          </div>

          <div className="dl-grid">
            {/* Primary Launcher Card */}
            <article className="dl-card dl-card-primary">
              <div className="dl-top">
                <span className="dl-chip">
                  <i />
                  Latest Release
                </span>
                <time className="dl-date">{launcher.date}</time>
              </div>

              <h3>
                {launcher.product}
                <span className="dl-ver">v{launcher.version}</span>
              </h3>
              <p className="dl-summary">{launcher.summary}</p>

              <ul className="dl-list">
                {launcher.changes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>

              <div className="dl-sha">
                <div>
                  <small>SHA-256 Fingerprint</small>
                  <code>{launcher.sha256}</code>
                </div>
                <CopyButton value={launcher.sha256} label="Copy" />
              </div>

              <a className="dl-cta" href={launcher.file} download>
                <DownloadIcon />
                Download {launcher.fileName}
              </a>

              <div className="dl-meta">
                <span>{launcher.size}</span>
                <span>{launcher.minAndroid}</span>
              </div>
            </article>

            {/* Companion Music Card */}
            {music && (
              <article className="dl-card">
                <div className="dl-top">
                  <span className="dl-chip dl-chip-muted">Companion App</span>
                  <time className="dl-date">{music.date}</time>
                </div>

                <h3>
                  {music.product}
                  <span className="dl-ver">v{music.version}</span>
                </h3>
                <p className="dl-summary">{music.summary}</p>

                <ul className="dl-list">
                  {music.changes.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>

                <div className="dl-sha">
                  <div>
                    <small>SHA-256</small>
                    <code>{music.sha256.slice(0, 20)}…</code>
                  </div>
                  <CopyButton value={music.sha256} label="Copy" />
                </div>

                <a className="dl-cta dl-cta-secondary" href={music.file} download>
                  <DownloadIcon />
                  Download Music APK
                </a>

                <div className="dl-meta">
                  <span>{music.size}</span>
                  <span>{music.minAndroid}</span>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* ─── Install Guide ─── */}
      <section className="section" id="install">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-kicker">Install</span>
            <h2>Ready on your display in 60 seconds.</h2>
          </div>

          <div className="steps-grid">
            <article className="step-card">
              <span className="step-num">01 / DOWNLOAD</span>
              <h3>Save the APK</h3>
              <p>
                Tap Download above inside your car&apos;s browser, or transfer{" "}
                <code>Sarthi-1.0.0.apk</code> over a USB pendrive.
              </p>
            </article>

            <article className="step-card">
              <span className="step-num">02 / INSTALL</span>
              <h3>Allow &amp; open</h3>
              <p>
                Open the APK from Files, allow installs from that source if
                Android asks, and finish installing Sarthi.
              </p>
            </article>

            <article className="step-card">
              <span className="step-num">03 / SET DEFAULT</span>
              <h3>Make it Home</h3>
              <p>
                Press Home and pick <strong>Sarthi</strong> as your default
                launcher. Location and notification access are completely
                optional.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="site-footer">
        <div className="wrap footer-row">
          <a className="brand" href="#top">
            <BrandMark />
            <span>Sarthi</span>
          </a>
          <p className="footer-copy">
            Direct APK hub for aftermarket Android car displays.
          </p>
          <div className="footer-links">
            <a href="#download">Download</a>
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
    </div>
  );
}
