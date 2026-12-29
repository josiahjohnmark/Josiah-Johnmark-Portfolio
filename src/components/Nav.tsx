import React, { useEffect, useState } from "react";
import { nav, profile } from "../data/site";
import { Mark, useEscape, useScrolled } from "./primitives";

const Nav: React.FC = () => {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(8);

  /* Lock page scroll under the menu, without restoring the old position,
     so tapping a link still lands on its section. */
  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    return () => document.body.classList.remove("no-scroll");
  }, [open]);
  useEscape(open, () => setOpen(false));

  const links = [...nav, { href: "#contact", label: "Contact" }];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-bg border-b transition-colors duration-200 ${
        scrolled || open ? "border-[var(--line)]" : "border-transparent"
      }`}
      style={{ height: "var(--nav-h)" }}
    >
      <nav className="shell h-full flex items-center justify-between" aria-label="Primary">
        <a href="#top" className="flex items-center gap-2.5 min-h-11" onClick={() => setOpen(false)}>
          <Mark title={profile.name} className="h-5" />
          <span className="t-small font-medium">{profile.name}</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="t-small text-muted hover:text-fg transition-colors py-2">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden t-small min-h-11 -mr-2 px-2"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="md:hidden fixed inset-x-0 bottom-0 bg-bg overflow-y-auto"
          style={{ top: "var(--nav-h)" }}
        >
          <ul className="shell pt-4 pb-10">
            {links.map((item) => (
              <li key={item.href} className="rule">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-5 text-2xl font-medium tracking-tight"
                >
                  {item.label}
                  <span className="text-faint text-lg" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
            <li className="rule pt-6">
              <a href={`mailto:${profile.email}`} className="t-small text-muted link">
                {profile.email}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Nav;
