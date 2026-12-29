import React from "react";
import { about, drawings } from "../data/site";
import { introPiece } from "../data/motion";
import { MotionCard } from "./MotionWork";

const About: React.FC<{ onPlayIntro: () => void }> = ({ onPlayIntro }) => (
  <section id="about" className="section rule">
    <div className="shell grid md:grid-cols-12 gap-x-8 gap-y-10">
      <p className="t-meta md:col-span-3 md:pt-2">About</p>

      <div className="md:col-span-3 md:col-start-10 md:order-last">
        <div className="max-w-[260px]">
          <MotionCard piece={introPiece} onOpen={onPlayIntro} />
        </div>
      </div>

      <div className="md:col-span-6">
        <h2 className="t-title">{about.paragraphs[0]}</h2>
        <div className="mt-6 space-y-4 max-w-[58ch]">
          {about.paragraphs.slice(1).map((p, i) => (
            <p key={i} className="text-muted">
              {p}
            </p>
          ))}
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 t-small">
          {about.facts.map((f) => (
            <div key={f.label}>
              <dt className="t-meta">{f.label}</dt>
              <dd className="mt-1">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>

    {drawings.length > 0 && (
      <div className="shell mt-16 md:mt-24 grid md:grid-cols-12 gap-x-8 gap-y-4">
        <p className="t-meta md:col-span-3">Graphite studies</p>
        <ul className="md:col-span-9 grid grid-cols-3 gap-3 md:gap-6">
          {drawings.map((d) => (
            <li key={d.src} className="media aspect-square">
              <img src={d.src} alt={d.alt} loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </li>
          ))}
        </ul>
      </div>
    )}
  </section>
);

export default About;
