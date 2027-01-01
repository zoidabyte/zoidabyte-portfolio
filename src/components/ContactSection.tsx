import { SectionLabel } from "./SectionLabel";

type ContactLink = {
  label: string;
  detail: string;
  href: string;
  icon: "email" | "linkedin" | "github" | "instagram" | "x";
  primary?: boolean;
};

const contactLinks: ContactLink[] = [
  { label: "EMAIL", detail: "zoiduuusss@gmail.com", href: "mailto:zoiduuusss@gmail.com", icon: "email", primary: true },
  { label: "LINKEDIN", detail: "Eisen Weins Vicente", href: "https://ph.linkedin.com/in/eisen-weins-vicente-a58a37375", icon: "linkedin", primary: true },
  { label: "GITHUB", detail: "github.com/zoidabyte", href: "https://github.com/zoidabyte", icon: "github" },
  { label: "INSTAGRAM", detail: "@ei.sinnnn", href: "https://www.instagram.com/ei.sinnnn/", icon: "instagram" },
  { label: "X", detail: "@zoid_v1", href: "https://x.com/zoid_v1", icon: "x" }
];

function ContactIcon({ name }: { name: ContactLink["icon"] }) {
  const shared = {
    className: "contact-svg",
    viewBox: "0 0 24 24",
    width: 20,
    height: 20,
    "aria-hidden": true as const,
    focusable: false as const
  };

  switch (name) {
    case "email":
      return <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m4 7 8 6 8-6" /></svg>;
    case "linkedin":
      return <svg {...shared} fill="currentColor"><path d="M6.5 8.2H3.2V21h3.3V8.2ZM4.85 6.55a1.93 1.93 0 1 0 0-3.86 1.93 1.93 0 0 0 0 3.86ZM20.8 13.66c0-3.85-2.05-5.64-4.78-5.64a4.12 4.12 0 0 0-3.72 2.05V8.2H9V21h3.3v-6.34c0-1.67.32-3.29 2.39-3.29 2.04 0 2.07 1.91 2.07 3.4V21h3.31l.73-7.34Z" /></svg>;
    case "github":
      return <svg {...shared} fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.75-.24.75-.53v-2.06c-3.05.67-3.69-1.3-3.69-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.58 1.2 3.21.91.1-.71.39-1.2.7-1.48-2.44-.28-5.01-1.22-5.01-5.45 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.04 1.13a10.6 10.6 0 0 1 5.53 0c2.11-1.43 3.03-1.13 3.03-1.13.61 1.51.23 2.63.12 2.91.71.77 1.12 1.75 1.12 2.95 0 4.24-2.58 5.17-5.04 5.44.4.35.75 1.02.75 2.06V22c0 .29.2.63.76.52A11.1 11.1 0 0 0 12 .9Z" /></svg>;
    case "instagram":
      return <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.1" /><circle cx="17.7" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>;
    case "x":
      return <svg {...shared} fill="currentColor"><path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-6.4L6.45 22H3.3l7.25-8.29L2.8 2h6.4l4.43 5.86L18.9 2Zm-1.1 18h1.73L8.28 3.89H6.42L17.8 20Z" /></svg>;
  }
  return null;
}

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
              <span className="contact-icon"><ContactIcon name={link.icon} /></span>
              <span className="contact-copy">
                <b>{link.label} <span aria-hidden="true">↗</span></b>
                <small>{link.detail}</small>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
