import React from "react";
import { experience } from "../data/experience";
import { SectionHead } from "./primitives";

/* --------------------------------------------------------------------------
   Experience: one row per role, newest first. Year, company and role on the
   left; one line of what the work was on the right.
   -------------------------------------------------------------------------- */
const Experience: React.FC = () => (
  <section id="experience" className="section rule">
    <div className="shell">
      <SectionHead label="Experience" title="Teams I've made work for.">
        Studios and product teams, on contracts and projects, alongside freelance work since 2021.
      </SectionHead>

      <div className="grid md:grid-cols-12 gap-x-8">
        <ol className="md:col-start-4 md:col-span-9 border-t border-[var(--line)]">
          {experience.map((r) => {
            const name = <span className="font-medium">{r.company}</span>;
            return (
              <li
                key={`${r.company}-${r.role}`}
                className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[5.5rem_1fr_1fr] gap-x-6 gap-y-1 py-5 border-b border-[var(--line)]"
              >
                <p className="t-meta tabular-nums pt-px">{r.years}</p>
                <div className="min-w-0">
                  <p className="t-small">
                    {r.href ? (
                      <a href={r.href} className="link">
                        {name}
                      </a>
                    ) : (
                      name
                    )}
                  </p>
                  <p className="t-meta">
                    {r.role} · {r.terms}
                  </p>
                </div>
                <p className="t-small text-muted col-start-2 sm:col-start-3 mt-2 sm:mt-0">{r.line}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  </section>
);

export default Experience;
