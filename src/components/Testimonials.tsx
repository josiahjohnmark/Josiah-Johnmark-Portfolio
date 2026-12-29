import React from "react";
import { approvedTestimonials } from "../data/testimonials";
import { SectionHead } from "./primitives";

/* Renders nothing until at least one client has approved their quote. */
const Testimonials: React.FC = () => {
  if (approvedTestimonials.length === 0) return null;

  return (
    <section id="clients" className="section rule">
      <div className="shell">
        <SectionHead label="Clients" title="What clients say." />
        <ul className="grid md:grid-cols-12 gap-x-8">
          <li className="hidden md:block md:col-span-3" aria-hidden="true" />
          <li className="md:col-span-9 grid sm:grid-cols-2 gap-x-8 gap-y-10">
            {approvedTestimonials.map((t) => (
              <figure key={t.project}>
                <blockquote className="text-[1.15rem] leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="t-meta mt-4">
                  <span className="text-fg">{t.name}</span>, {t.role}
                </figcaption>
              </figure>
            ))}
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Testimonials;
