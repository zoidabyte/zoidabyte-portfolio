import { useEffect, useState } from "react";

const navItems = [
  { href: "#about", label: "Profile" },
  { href: "#work", label: "Projects" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#contact", label: "Contact" }
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#about");

  useEffect(() => {
    const updateScrollState = () => {
      const root = document.documentElement;
      const scrollable = root.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      root.style.setProperty("--scroll-progress", `${Math.min(100, Math.max(0, progress))}%`);

      const marker = window.scrollY + Math.min(window.innerHeight * 0.32, 220);
      let current = "#about";
      for (const item of navItems) {
        const section = document.querySelector<HTMLElement>(item.href);
        if (section && section.offsetTop <= marker) current = item.href;
      }
      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      document.documentElement.style.removeProperty("--scroll-progress");
    };
  }, []);

  return (
    <>
      <div className="topline">
        <span>ZW / ENGINEERING PORTFOLIO</span>
        <span>
          FIELD MANUAL <b>REV. 05</b>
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
            <a
              key={item.href}
              href={item.href}
              aria-current={activeSection === item.href ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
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
        <span className="header-progress" aria-hidden="true" />
      </header>
    </>
  );
}
