import React from "react";
import { profile, socials } from "../data/site";

const elsewhere = [
  ...(profile.whatsapp ? [{ key: "whatsapp", label: "WhatsApp", url: profile.whatsapp }] : []),
  ...socials.filter((s) => s.url).map((s) => ({ key: s.key, label: s.label, url: s.url! })),
];

const Contact: React.FC = () => (
  <footer id="contact" className="section rule pb-[calc(40px+env(safe-area-inset-bottom))] md:pb-12">
    <div className="shell">
      <div className="grid md:grid-cols-12 gap-x-8 gap-y-3">
        <p className="t-meta md:col-span-3 md:pt-3">Contact</p>
        <div className="md:col-span-9">
          <p className="t-title text-muted max-w-[32ch]">
            Launch film, website, app or game? Tell me what you're building and when you need it.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="link mt-6 inline-block text-[clamp(1.4rem,4.2vw,3.25rem)] font-medium tracking-tight break-all"
          >
            {profile.email}
          </a>

          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-1 t-small">
            {elsewhere.map((s) => (
              <li key={s.key}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-20 md:mt-28 pt-6 rule flex flex-wrap items-center justify-between gap-4 t-meta">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top" className="hover:text-fg min-h-11 inline-flex items-center">
          Back to top ↑
        </a>
      </div>
    </div>
  </footer>
);

export default Contact;
