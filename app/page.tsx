const releases = "https://github.com/youknowom/car-launcher/releases";

function Mark() {
  return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M9 33 17 7h6l8 26M13 24h14M15 17h10" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"/><path d="M17 7h6" stroke="#77a9ff" strokeWidth="3" strokeLinecap="round"/></svg></span>;
}

function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function Glyph({ name }: { name: "map" | "music" | "bluetooth" | "clock" | "apps" }) {
  const common = { stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "map") return <svg viewBox="0 0 24 24" fill="none" {...common}><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15m6-12v15"/></svg>;
  if (name === "music") return <svg viewBox="0 0 24 24" fill="none" {...common}><path d="M9 18V5l11-2v13M9 8l11-2"/><ellipse cx="6.5" cy="18.5" rx="2.5" ry="2"/><ellipse cx="17.5" cy="16.5" rx="2.5" ry="2"/></svg>;
  if (name === "bluetooth") return <svg viewBox="0 0 24 24" fill="none" {...common}><path d="m7 7 10 10-5 4V3l5 4L7 17"/></svg>;
  if (name === "clock") return <svg viewBox="0 0 24 24" fill="none" {...common}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>;
  return <svg viewBox="0 0 24 24" fill="none" {...common}><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>;
}

function DisplayPreview() {
  const dock = ["map", "music", "bluetooth", "clock", "apps"] as const;
  const labels = ["Map", "Music", "Bluetooth", "Clock", "Apps"];
  return (
    <div className="preview" aria-label="Illustration of the Sarthi dashboard">
      <div className="preview-status"><span>12:50</span><span>◆ ◢ ▰</span></div>
      <div className="screen">
        <aside className="dock"><strong>12:50<small>Tue 29 Dec</small></strong>{dock.map((item, i) => <div className={`dock-item${i === 0 ? " active" : ""}`} key={item}><span className={`dock-icon ${item}`}><Glyph name={item}/></span><small>{labels[i]}</small></div>)}</aside>
        <div className="screen-main">
          <div className="screen-top">
            <div className="screen-card map-preview"><div className="map-title"><div><b>Map</b><small>Open your maps app</small></div><span className="app-badge"><Glyph name="map"/></span></div><div className="streets"><i/><i/><i/><span/></div><div className="map-actions"><b>Set Work</b><b>Set Home</b></div></div>
            <div className="screen-card music-preview"><div className="album-art"/><div className="track"><small>NOW PLAYING</small><b>Your music</b><span>Music Hub</span></div><div className="progress"><i/></div><div className="controls"><span>‹‹</span><b>▶</b><span>››</span></div></div>
          </div>
          <div className="screen-bottom"><div className="screen-card drive-preview"><div className="car"><svg viewBox="0 0 260 100" fill="none" aria-hidden="true"><path d="m20 62 13-28c3-7 9-11 18-13l35-8 29-1 27 5 32 22 40 7c9 2 15 8 17 17l2 13H18l2-14Z" fill="#dce5f3"/><path d="m62 29 38-9 20 1 15 23H46l7-14c2-4 5-6 9-7Zm82-5 23 4 24 16h-42l-14-20h9Z" fill="#28364c"/><circle cx="68" cy="76" r="16" fill="#111827" stroke="#8292ae" strokeWidth="4"/><circle cx="68" cy="76" r="5" fill="#c3cddd"/><circle cx="194" cy="76" r="16" fill="#111827" stroke="#8292ae" strokeWidth="4"/><circle cx="194" cy="76" r="5" fill="#c3cddd"/></svg></div><div className="drive-info"><time>12:50</time><span>Tuesday, 29 December</span><div className="stats"><b>0 km<small>today</small></b><b>0 km<small>last 7 days</small></b><b>0 km<small>total</small></b></div></div></div><div className="screen-card mute-preview"><span>◖))</span><b>Mute</b></div></div>
        </div>
      </div>
      <p className="preview-caption">A focused home screen for the drive</p>
    </div>
  );
}

const features = [
  { n: "01", title: "Maps at a glance", text: "Keep Home and Work close. When Maps exposes route details in its notification, Sarthi can show ETA and next-turn information." },
  { n: "02", title: "Music within reach", text: "Control the current player from the dashboard, or add Music Hub as an optional companion for local tracks." },
  { n: "03", title: "A clear drive view", text: "See your car clock, GPS speed and trip distance together. Weather and useful shortcuts sit on the second page." },
  { n: "04", title: "Sarthi voice controls", text: "Use the dock microphone button or train the optional local wake word. Recognition depends on Android services on the display." },
];

export default function Home() {
  return <main id="top">
    <header className="header wrap"><a className="brand" href="#top"><Mark/><span>Sarthi</span></a><nav><a href="#features">Features</a><a href="#install">Install</a><a href={releases} target="_blank" rel="noreferrer">Releases</a></nav><a className="header-cta" href={releases} target="_blank" rel="noreferrer">Downloads <Arrow/></a></header>
    <section className="hero wrap"><div className="hero-copy"><p className="eyebrow"><i/> ANDROID CAR DISPLAY LAUNCHER</p><h1>A better start<br/>to every <em>drive.</em></h1><p className="lede">Maps, music, your car clock and useful shortcuts together in one calm, made-for-driving home screen.</p><div className="actions"><a className="button primary" href={releases} target="_blank" rel="noreferrer">Get Sarthi <Arrow/></a><a className="text-link" href="#features">Explore the launcher <span>↓</span></a></div><div className="meta"><span><b>Android 8+</b> required</span><i/><span>Landscape displays</span><i/><span>No account</span></div></div><DisplayPreview/></section>
    <section className="features wrap" id="features"><div className="section-head"><p className="eyebrow">MADE FOR THE DRIVE</p><h2>Everything in its place.</h2><p>One simple home screen, with the details you use most kept within reach.</p></div><div className="feature-grid">{features.map(f => <article className="feature" key={f.n}><span>{f.n}</span><h3>{f.title}</h3><p>{f.text}</p></article>)}</div></section>
    <section className="install wrap" id="install"><div className="install-copy"><p className="eyebrow">GETTING STARTED</p><h2>Made for an Android screen in your car.</h2><p>Install Sarthi on an aftermarket Android head unit, then choose it as the default Home app. Apple CarPlay alone cannot install Android apps.</p><a className="button secondary" href={releases} target="_blank" rel="noreferrer">Browse official releases <Arrow/></a></div><div className="steps"><div><span>1</span><p><b>Download</b>Open Releases on the display, or copy the APK over USB.</p></div><div><span>2</span><p><b>Install</b>Open the APK in the file manager and allow installs from that source.</p></div><div><span>3</span><p><b>Make it home</b>Choose Sarthi as the display’s Home app and allow the features you need.</p></div></div></section>
    <section className="updates wrap"><div><p className="eyebrow">UPDATES</p><h2>One release source, now and later.</h2><p>Tap <b>Update Sarthi</b> in Settings to check the latest official release. Android asks before installing. Every launcher release must use the same signing key to update an existing install.</p></div><a className="button primary" href={releases} target="_blank" rel="noreferrer">View release history <Arrow/></a></section>
    <footer className="footer wrap"><a className="brand" href="#top"><Mark/><span>Sarthi</span></a><p>Built for the road. Designed to stay out of the way.</p><div><a href={releases} target="_blank" rel="noreferrer">Releases</a><a href="https://github.com/youknowom/car-launcher" target="_blank" rel="noreferrer">Source</a><a href="https://github.com/youknowom/car-os/blob/main/PRIVACY.md" target="_blank" rel="noreferrer">Privacy</a></div></footer>
  </main>;
}
