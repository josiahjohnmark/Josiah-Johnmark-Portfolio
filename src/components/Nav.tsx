import React, { useEffect, useState } from "react";
import { nav, profile, socials } from "../data/site";
import { Mark, useEscape, useScrolled } from "./primitives";

/* Two lines that fold into an × */
const MenuIcon: React.FC<{ open: boolean }> = ({ open }) => (
  <span className="relative block w-[22px] h-[10px]" aria-hidden="true">
    <span
      className={`absolute left-0 right-0 h-[1.5px] bg-fg rounded-full transition-transform duration-200 ${
        open ? "top-[4px] rotate-45" : "top-0"
      }`}
    />
    <span
      className={`absolute left-0 right-0 h-[1.5px] bg-fg rounded-full transition-transform duration-200 ${
        open ? "top-[4px] -rotate-45" : "top-[8.5px]"
      }`}
    />
  </span>
);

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

  const close = () => setOpen(false);
  const links = socials.filter((s) => s.url);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-bg border-b transition-colors duration-200 ${
        scrolled || open ? "border-[var(--line)]" : "border-transparent"
      }`}
      style={{ height: "var(--nav-h)" }}
    >
      <nav className="shell h-full flex items-center justify-between" aria-label="Primary">
        <a href="#top" className="flex items-center gap-2.5 min-h-11" onClick={close}>
          <Mark title={profile.name} className="h-5" />
          <span className="hidden lg:inline t-small font-medium">{profile.name}</span>
        </a>

        <div className="flex items-center gap-2 md:gap-6 lg:gap-8">
          <ul className="hidden md:flex items-center gap-6 lg:gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="t-small text-muted hover:text-fg transition-colors py-2">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={close}
            className="inline-flex items-center h-9 px-4 rounded-full bg-fg text-bg t-small font-medium transition-opacity hover:opacity-85"
          >
            Get in touch
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden w-11 h-11 -mr-2.5 flex items-center justify-center"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="menu-in md:hidden fixed inset-x-0 bottom-0 bg-bg overflow-y-auto flex flex-col"
          style={{ top: "var(--nav-h)" }}
        >
          <ul className="shell pt-8 flex-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={close}
                  className="block py-2.5 text-[2.25rem] leading-tight font-medium tracking-[-0.03em]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="shell pb-10 pt-8">
            <a href={`mailto:${profile.email}`} className="t-small link">
              {profile.email}
            </a>
            {links.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {links.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="t-small text-muted hover:text-fg transition-colors"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Nav;
