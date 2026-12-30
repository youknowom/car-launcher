"use client";

export function FloatingNav({ downloadHref }: { downloadHref: string }) {
  function scrollToId(id: string) {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <button
          type="button"
          className="brand nav-btn-reset"
          onClick={() => scrollToId("top")}
          aria-label="Sarthi home"
        >
          <span className="brand-mark" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/sarthi-logo.png" alt="" width={30} height={30} />
          </span>
          <span>Sarthi</span>
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          <button type="button" onClick={() => scrollToId("features")}>
            Overview
          </button>
          <button type="button" onClick={() => scrollToId("releases")}>
            Releases
          </button>
          <button type="button" onClick={() => scrollToId("install")}>
            Install
          </button>
        </nav>

        <a className="nav-pill" href={downloadHref} download>
          Download
        </a>
      </div>
    </header>
  );
}
