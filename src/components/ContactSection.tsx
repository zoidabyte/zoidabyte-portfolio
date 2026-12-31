import { SectionLabel } from "./SectionLabel";

const contactLinks = [
  { label: "EMAIL", detail: "zoiduuusss@gmail.com", href: "mailto:zoiduuusss@gmail.com" },
  { label: "GITHUB", detail: "github.com/zoidabyte", href: "https://github.com/zoidabyte" },
  { label: "INSTAGRAM", detail: "@ei.sinnnn", href: "https://www.instagram.com/ei.sinnnn/" },
  { label: "X", detail: "@zoid_v1", href: "https://x.com/zoid_v1" }
];

export function ContactSection() {
  return (
    <section className="contact section-wrap" id="contact">
      <SectionLabel number="04">CONTACT / OPEN CHANNEL</SectionLabel>
      <div className="contact-panel">
        <div>
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>
            Let's make
            <br />
            <i>it work.</i>
          </h2>
        </div>
        <div className="contact-links">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {link.label} ↗
              <small>{link.detail}</small>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
