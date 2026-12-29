import Image from "next/image";

const release = {
  version: "1.3.0",
  date: "29 December 2026",
  size: "0.95 MiB",
  file: "/downloads/Sarthi-1.3.0-preview.apk",
  sha256: "084E0D30F25E2BFE7EF8108AD630100F06045B21D4FD1B43739AD5CC778E27EF",
};
const releases = "https://github.com/youknowom/car-launcher/releases";

function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M9 33 17 7h6l8 26M13 24h14M15 17h10" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"/><path d="M17 7h6" stroke="#728cff" strokeWidth="3" strokeLinecap="round"/></svg></span>;
}

const features = [
  { n: "01", title: "Maps, close at hand", text: "Keep your saved places and map app within reach. Route ETA appears when Google Maps exposes it in a notification." },
  { n: "02", title: "A focused drive screen", text: "Car clock, GPS speed and trip distance share one dashboard, with weather and shortcuts one swipe away." },
  { n: "03", title: "Music without the clutter", text: "Control the player from home or add Music Hub as a separate companion for local tracks." },
  { n: "04", title: "Sarthi, when you need it", text: "Use push-to-talk or train the optional local wake word. Speech recognition depends on Android services on your display." },
];

export default function Home() {
  return (
    <main id="top">
      <header className="header wrap">
        <a className="brand" href="#top" aria-label="Sarthi home"><BrandMark/><span>Sarthi</span></a>
        <nav aria-label="Main navigation"><a href="#features">The launcher</a><a href="#download">Download</a><a href={releases} target="_blank" rel="noreferrer">Release notes</a></nav>
        <a className="header-link" href="#download">Get the APK <Arrow/></a>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span/> A HOME SCREEN FOR YOUR CAR</p>
          <h1>Your drive,<br/><em>in view.</em></h1>
          <p className="hero-text">Maps, music, your car clock and the tools you use most. Together on a calm, made-for-driving Android launcher.</p>
          <div className="hero-actions"><a className="button primary" href="#download">Download Sarthi <Arrow/></a><a className="quiet-link" href="#features">See what’s inside <span>↓</span></a></div>
          <p className="hero-note">For aftermarket Android displays · Android 8.0 and newer</p>
        </div>
        <div className="screen-shot">
          <div className="shot-label"><span>HOME SCREEN</span><span>1024 × 600</span></div>
          <Image src="/images/sarthi-home-1024.png" alt="Sarthi home screen on an Android car display" width={1024} height={600} priority sizes="(max-width: 900px) 100vw, 58vw"/>
          <p>Launcher preview · example time and trip values</p>
        </div>
      </section>

      <section className="facts wrap" aria-label="Sarthi details">
        <div><span>01</span><b>Android 8+</b><small>Minimum version</small></div>
        <div><span>02</span><b>Landscape</b><small>Built for car displays</small></div>
        <div><span>03</span><b>No account</b><small>Use it on the display</small></div>
        <div><span>04</span><b>Two pages</b><small>Swipe for more tools</small></div>
      </section>

      <section className="features wrap" id="features">
        <div className="section-intro"><p className="eyebrow">MADE FOR THE DRIVE</p><h2>Everything in its place.</h2><p>One clear home screen for the everyday drive, with a second page for the rest.</p></div>
        <div className="feature-list">{features.map(item=><article className="feature" key={item.n}><span>{item.n}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><Arrow/></article>)}</div>
      </section>

      <section className="download wrap" id="download">
        <div className="download-copy"><p className="eyebrow">CURRENT INSTALLER</p><h2>Sarthi Launcher</h2><p>Download the APK directly to your Android display, or move it over by USB and open it with the file manager.</p><div className="build-badge"><span/> PREVIEW BUILD</div></div>
        <div className="release-card">
          <div className="release-top"><div><small>VERSION</small><strong>v{release.version}</strong></div><div><small>BUILD DATE</small><strong>{release.date}</strong></div></div>
          <div className="release-meta"><span>Android 8.0+</span><i/><span>{release.size}</span><i/><span>APK</span></div>
          <a className="button download-button" href={release.file} download>Download APK <Arrow/></a>
          <a className="release-link" href={releases} target="_blank" rel="noreferrer">Release history and future versions <Arrow/></a>
        </div>
        <div className="download-footnote"><b>About this build</b><span>This installable preview uses the Android debug signing key. Android only accepts seamless updates signed with the same key. The SHA-256 fingerprint is <code>{release.sha256}</code>.</span></div>
      </section>

      <section className="install wrap" id="install">
        <div><p className="eyebrow">INSTALL IN MINUTES</p><h2>Put Sarthi on your display.</h2><p>Copy the APK by USB or download it on the head unit. Install it, then choose Sarthi as the default Home app.</p></div>
        <ol><li><span>1</span><p><b>Open the APK</b>Use the display’s file manager and allow installs from that source.</p></li><li><span>2</span><p><b>Choose Sarthi Home</b>Set it as the default Home app when Android asks.</p></li><li><span>3</span><p><b>Allow only what you need</b>Location, notification access and microphone are optional features.</p></li></ol>
      </section>

      <footer className="footer wrap"><a className="brand" href="#top"><BrandMark/><span>Sarthi</span></a><p>A made-for-driving launcher for aftermarket Android displays.</p><div><a href="#download">Download</a><a href={releases} target="_blank" rel="noreferrer">GitHub releases</a><a href="https://github.com/youknowom/car-os/blob/main/PRIVACY.md" target="_blank" rel="noreferrer">Privacy</a></div></footer>
    </main>
  );
}
