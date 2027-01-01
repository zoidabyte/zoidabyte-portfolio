import { SectionLabel } from "./SectionLabel";

type ContactLink = {
  label: string;
  detail: string;
  href: string;
  mark: string;
  primary?: boolean;
};

const contactLinks: ContactLink[] = [
  { label: "EMAIL", detail: "zoiduuusss@gmail.com", href: "mailto:zoiduuusss@gmail.com", mark: "@", primary: true },
  { label: "LINKEDIN", detail: "Eisen Weins Vicente", href: "https://ph.linkedin.com/in/eisen-weins-vicente-a58a37375", mark: "in", primary: true },
  { label: "GITHUB", detail: "github.com/zoidabyte", href: "https://github.com/zoidabyte", mark: "GH" },
  { label: "INSTAGRAM", detail: "@ei.sinnnn", href: "https://www.instagram.com/ei.sinnnn/", mark: "◎" },
  { label: "X", detail: "@zoid_v1", href: "https://x.com/zoid_v1", mark: "𝕏" }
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
          <span className="contact-meta">DIRECT CHANNELS / PHILIPPINES</span>
        </div>
        <div className="contact-links">
          {contactLinks.map((link) => (
            <a
              className={`contact-link${link.primary ? " primary" : ""}`}
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            >
              <span className="contact-icon" aria-hidden="true">{link.mark}</span>
              <span className="contact-copy">
                <b>{link.label} ↗</b>
                <small>{link.detail}</small>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
