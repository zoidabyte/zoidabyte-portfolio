export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-copy">
        <p className="eyebrow">
          <span className="live-dot" /> ENGINEERING / ROBOTICS / SOFTWARE
        </p>
        <h1 id="hero-title">
          VICENTE<span>.</span>
        </h1>
        <p className="hero-lede">
          I build across robotics, embedded systems, and software — from the
          sensors and control logic to the interfaces around them.
        </p>
        <div className="hero-actions">
          <a className="button-primary" href="#work">
            EXPLORE SELECTED WORK <span aria-hidden="true">↘</span>
          </a>
          <a className="text-link" href="#contact">
            CONTACT / 01
          </a>
        </div>
        <div className="hero-tags" aria-label="Areas of work">
          <span>ROBOTICS</span>
          <span>EMBEDDED SYSTEMS</span>
          <span>SOFTWARE</span>
        </div>
      </div>

      <figure className="hero-portrait">
        <div className="portrait-topline">
          <span>FIELD PORTRAIT / 001</span>
          <span>PROFILE</span>
        </div>
        <div className="portrait-frame">
          <div className="portrait-crosshair portrait-crosshair-top" />
          <div className="portrait-crosshair portrait-crosshair-bottom" />
          <img
            src="/images/eisen.png"
            alt="Portrait of Vicente"
            loading="eager"
            decoding="async"
          />
          <span className="portrait-index">ZW—001</span>
        </div>
        <figcaption>
          <span>ENGINEERING / PHILIPPINES</span>
          <span>01 — 06</span>
        </figcaption>
      </figure>

      <div className="hero-bottom">
        <span>01 / PROFILE</span>
        <span>HARDWARE MEETS SOFTWARE</span>
        <a href="#about">SCROLL TO INSPECT ↓</a>
      </div>
    </section>
  );
}
