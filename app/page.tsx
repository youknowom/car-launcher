import { CopyButton } from "./components/CopyButton";
import { PRIVACY_URL, RELEASES, RELEASES_URL } from "./data/releases";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M3.5 10h12m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d="M10 3v10m0 0-4-4m4 4 4-4M4 16.5h12"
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
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none">
        <path
          d="M7 26 13.5 6h5L25 26M10.5 19h11"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="11.5" r="2" fill="#d95a2b" />
      </svg>
    </span>
  );
}

/** Architectural gateway emblem inspired by monumental geometric minimalism — zero screenshots. */
function GatewayArt() {
  return (
    <div className="gateway-panel" aria-hidden="true">
      <svg className="gateway-svg" viewBox="0 0 460 470" fill="none">
        <defs>
          <radialGradient id="gwGlow" cx="50%" cy="62%" r="48%">
            <stop offset="0%" stopColor="#d95a2b" stopOpacity="0.45" />
            <stop offset="52%" stopColor="#2638d9" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0c1024" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="archStroke" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#d95a2b" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        <rect width="460" height="470" fill="url(#gwGlow)" />

        {/* Subtle horizon grid */}
        <path
          d="M0 340 H460 M0 375 H460 M0 415 H460"
          stroke="#ffffff"
          strokeOpacity="0.06"
          strokeWidth="1"
        />

        {/* Concentric architectural arches */}
        {[178, 146, 114, 82, 50].map((r, i) => (
          <path
            key={r}
            d={`M ${230 - r} 340 V ${226} A ${r} ${r} 0 0 1 ${230 + r} 226 V 340`}
            stroke="url(#archStroke)"
            strokeOpacity={0.22 + i * 0.14}
            strokeWidth={i === 4 ? 1.8 : 1.1}
          />
        ))}

        {/* Radiant axis line */}
        <path
          d="M230 340 V 74"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 6"
        />

        {/* Horizon sun node */}
        <circle cx="230" cy="226" r="14" fill="#d95a2b" fillOpacity="0.28" />
        <circle cx="230" cy="226" r="5" fill="#ff9e75" />

        {/* Compass tick marks */}
        <path
          d="M230 38 V 52 M418 226 H404 M56 226 H42"
          stroke="#ffffff"
          strokeOpacity="0.28"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <div className="gateway-caption">
        <div>
          DISPLAY TARGET
          <strong>1024 × 600 Landscape</strong>
        </div>
        <div>
          RELEASE
          <strong>v{RELEASES[0].version}</strong>
        </div>
      </div>
    </div>
  );
}

const capabilities = [
  {
    n: "01",
    title: "Built for a glance",
    text: "Generous touch targets, high-contrast typography, and calm spacing tuned for aftermarket Android displays — day or night.",
  },
  {
    n: "02",
    title: "Time-of-day presence",
    text: "Morning, evening, and night ambient scenes cross-fade smoothly behind your widgets without distracting motion or visual noise.",
  },
  {
    n: "03",
    title: "Navigation & music together",
    text: "Saved Work and Home shortcuts sit alongside media controls and a slim persistent dock so essentials are always one tap away.",
  },
  {
    n: "04",
    title: "Light on older head units",
    text: "The currently published Sarthi launcher APK is 1.08 MiB (1,127,729 bytes), with a lightweight interface for Android 8+ car displays.",
  },
];

export default function Home() {
  const latest = RELEASES[0];

  return (
    <main id="top">
      <header className="site-header">
        <div className="wrap nav-inner">
          <a className="brand" href="#top" aria-label="Sarthi home">
            <BrandMark />
            <span>Sarthi</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#updates">Releases</a>
            <a href="#principles">Design</a>
            <a href="#install">Install</a>
            <a href={RELEASES_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </nav>

          <a className="nav-cta" href={latest.file} download>
            <DownloadIcon />
            Download APK
          </a>
        </div>
      </header>

      {/* ─── Hero ─── */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">
              <span className="kicker-dot" />
              Android Car Launcher · Direct Releases
            </p>
            <h1 className="serif-title">
              A calmer start to <em>every</em> drive.
            </h1>
            <p className="lead">
              A focused, lightweight home screen designed for aftermarket
              Android car displays. Download verified builds straight onto your
              head unit and track every update in one place.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href={latest.file} download>
                <DownloadIcon />
                Download v{latest.version} APK
              </a>
              <a className="btn btn-secondary" href="#updates">
                View updates &amp; changelog
                <Arrow />
              </a>
            </div>

            <div className="hero-meta-line">
              <span>
                Latest: <strong>v{latest.version}</strong>
              </span>
              <span>
                Updated: <strong>{latest.date}</strong>
              </span>
              <span>
                Size: <strong>{latest.size}</strong>
              </span>
              <span>
                Requires: <strong>{latest.minAndroid}</strong>
              </span>
            </div>
          </div>

          <GatewayArt />
        </div>
      </section>

      {/* ─── Architectural Facts Strip ─── */}
      <section className="specs" aria-label="Specifications">
        <div className="wrap specs-grid">
          <div className="spec-cell">
            <span className="spec-num">01 / PLATFORM</span>
            <span className="spec-val">Android 8+</span>
            <span className="spec-desc">Works across most aftermarket units</span>
          </div>
          <div className="spec-cell">
            <span className="spec-num">02 / FOOTPRINT</span>
            <span className="spec-val">1.08 MiB</span>
            <span className="spec-desc">Current APK: 1,127,729 bytes</span>
          </div>
          <div className="spec-cell">
            <span className="spec-num">03 / ORIENTATION</span>
            <span className="spec-val">Landscape</span>
            <span className="spec-desc">Tuned for 1024 × 600 displays</span>
          </div>
          <div className="spec-cell">
            <span className="spec-num">04 / PRIVACY</span>
            <span className="spec-val">No account</span>
            <span className="spec-desc">Direct APK, optional permissions only</span>
          </div>
        </div>
      </section>

      {/* ─── Releases & Updates Ledger ─── */}
      <section className="releases-section" id="updates">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker kicker-dark">
                <span className="kicker-dot" />
                Release Ledger
              </p>
              <h2 className="serif-title">
                Updates &amp; <em>direct</em> downloads.
              </h2>
            </div>
            <p className="lead">
              Every build is listed with its release date, what changed, file
              size, SHA-256 fingerprint, and a direct installer link you can
              open straight from your car&apos;s browser.
            </p>
          </div>

          <div className="ledger-bar" aria-hidden="true">
            <span>Date &amp; Channel</span>
            <span>Version &amp; Update Notes</span>
            <span>Installer</span>
          </div>

          {RELEASES.map((rel) => (
            <article className="release-row" key={rel.tag}>
              <div className="release-when">
                <time className="release-date">{rel.date}</time>
                <span className="release-channel">
                  <i />
                  {rel.channel}
                </span>
              </div>

              <div className="release-body">
                <h3>
                  <span>{rel.product} v{rel.version}</span>
                  <span className="release-tag">{rel.tag}</span>
                </h3>
                <p className="release-summary">{rel.summary}</p>
                <ul className="release-changes">
                  {rel.changes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>

                <div className="release-sha">
                  <div className="release-sha-text">
                    <small>SHA-256 Fingerprint (Debug Preview Key)</small>
                    <code>{rel.sha256}</code>
                  </div>
                  <CopyButton value={rel.sha256} label="Copy SHA" />
                </div>
              </div>

              <div className="release-action">
                <a className="dl-btn" href={rel.file} download>
                  <DownloadIcon />
                  Download APK
                </a>
                <div className="dl-meta">
                  <span>{rel.size}</span>
                  <span>{rel.minAndroid}</span>
                </div>
                <span className="dl-file">{rel.fileName}</span>
                <CopyButton value={rel.file} label="Copy link path" />
              </div>
            </article>
          ))}

          <div className="releases-footer">
            <span>
              Seamless updates require builds signed with the same Android key.
            </span>
            <a href={RELEASES_URL} target="_blank" rel="noreferrer">
              Full history on GitHub Releases
              <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* ─── Design Principles ─── */}
      <section className="section" id="principles">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">
                <span className="kicker-dot" />
                Design Philosophy
              </p>
              <h2 className="serif-title">
                Quietly engineered for the <em>road</em>.
              </h2>
            </div>
            <p className="lead">
              A car display shouldn&apos;t feel like a crowded phone screen.
              Every widget earns its place with clarity, generous targets, and
              low memory overhead.
            </p>
          </div>

          <div className="caps-grid">
            {capabilities.map((cap) => (
              <article className="cap-card" key={cap.n}>
                <span className="cap-index">{cap.n}</span>
                <h3>{cap.title}</h3>
                <p>{cap.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Install Guide ─── */}
      <section className="section" id="install">
        <div className="wrap install-layout">
          <div>
            <p className="kicker">
              <span className="kicker-dot" />
              On Your Head Unit
            </p>
            <h2 className="serif-title">
              Install in <em>three</em> steps.
            </h2>
            <p className="lead">
              Download straight from this page on your car browser, or save the
              APK to a USB drive and open it via the file manager.
            </p>
            <div className="car-tip">
              <strong>Permissions:</strong> location powers GPS speed and
              weather; notification access supports music, Maps ETA and call
              alerts; the microphone enables wake detection and speech input.
              They are optional. Android voice providers may use network
              services depending on their settings.
            </div>
          </div>

          <ol className="install-list">
            <li>
              <span className="step-badge">01</span>
              <div>
                <h3>Download &amp; open the APK</h3>
                <p>
                  Tap <strong>Download APK</strong> in the Release Ledger above.
                  Open the file from your head unit&apos;s downloads folder or
                  USB drive and allow installation from that source.
                </p>
              </div>
            </li>
            <li>
              <span className="step-badge">02</span>
              <div>
                <h3>Set Sarthi as your Home app</h3>
                <p>
                  Press the Home button on your car display and select{" "}
                  <strong>Sarthi</strong> as the default launcher so it starts
                  automatically every time you turn on the ignition.
                </p>
              </div>
            </li>
            <li>
              <span className="step-badge">03</span>
              <div>
                <h3>Check back here for updates</h3>
                <p>
                  Every new build is published at the top of the Release Ledger
                  with its date, change summary, and direct APK link.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <a className="brand" href="#top">
            <BrandMark />
            <span>Sarthi</span>
          </a>
          <p className="footer-note">
            Lightweight launcher &amp; direct APK hub for aftermarket Android
            car displays.
          </p>
          <div className="footer-links">
            <a href="#updates">Releases</a>
            <a href="#install">Install guide</a>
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
