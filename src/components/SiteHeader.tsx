import { useState } from "react";

const navItems = [
  { href: "#about", label: "Profile" },
  { href: "#work", label: "Projects" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#contact", label: "Contact" }
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="topline">
        <span>ZW / ENGINEERING PORTFOLIO</span>
        <span>
          FIELD MANUAL <b>REV. 04</b>
        </span>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Zoidabyte home">
          <span className="brand-mark">Z</span>
          <span>
            ZOIDABYTE
            <small>INDEPENDENT SYSTEMS / PH</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          <span />
          <span />
        </button>

        <nav
          className={menuOpen ? "nav-open" : ""}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="header-index"
          href="https://github.com/zoidabyte"
          target="_blank"
          rel="noreferrer"
        >
          GITHUB <span aria-hidden="true">↗</span>
        </a>
      </header>
    </>
  );
}
