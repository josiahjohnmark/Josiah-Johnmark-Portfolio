import React from "react";
import { capabilities } from "../data/site";
import { SectionHead } from "./primitives";

const Services: React.FC = () => (
  <section id="services" className="section rule">
    <div className="shell">
      <SectionHead label="Services" title="One person from idea to launch: the film that announces it, and the product people use." />

      <ul className="grid md:grid-cols-12 gap-x-8">
        {capabilities.map((c) => (
          <li key={c.title} className="md:col-start-4 md:col-span-9 grid sm:grid-cols-9 gap-x-8 gap-y-1 py-6 rule">
            <h3 className="sm:col-span-3 font-medium">{c.title}</h3>
            <div className="sm:col-span-6">
              <p className="t-small text-muted">{c.body}</p>
              <p className="t-meta mt-2">{c.tools.join(", ")}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Services;
