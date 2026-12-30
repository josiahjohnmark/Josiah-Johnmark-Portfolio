import React from "react";
import { profile } from "../data/site";
import Tools from "./Tools";

/* --------------------------------------------------------------------------
   Intro. Left: the portrait standing on a rule, name and titles beneath like
   a caption. Right: the tagline, one sentence, one action. Tools run along
   the bottom.
   -------------------------------------------------------------------------- */
const Hero: React.FC = () => (
  <section id="top" className="pt-[calc(var(--nav-h)+24px)] md:pt-[calc(var(--nav-h)+40px)] short:pt-[calc(var(--nav-h)+16px)]">
    <div className="shell grid md:grid-cols-12 gap-x-8 gap-y-10 md:items-center">
      <div className="md:col-span-5 lg:col-span-4">
        <div className="border-b border-[var(--line)] flex justify-center">
          <img
            src="/brand/portrait-cut-720.webp"
            srcSet="/brand/portrait-cut-720.webp 720w, /brand/portrait-cut.webp 941w"
            sizes="(min-width: 768px) 420px, 90vw"
            alt={`${profile.name}, motion designer and developer`}
            width={941}
            height={876}
            fetchPriority="high"
            decoding="async"
            className="block w-full max-w-[420px] h-auto"
          />
        </div>
        <h1 className="mt-5 t-title">{profile.name}</h1>
        <p className="t-meta mt-1">
          Motion designer &amp; developer
          <br />
          Video · Websites &amp; apps · Games · UI/UX · Drawing
        </p>
      </div>

      <div className="md:col-span-7 lg:col-span-7 lg:col-start-6 md:pl-4 lg:pl-10">
        <p className="font-medium tracking-[-0.04em] leading-[1] text-[clamp(2.6rem,6.2vw,5.75rem)]">
          Think it.
          <br />
          Design it.
          <br />
          Build it.
        </p>

        <p className="mt-7 text-[clamp(1.05rem,1.5vw,1.3rem)] leading-snug text-muted max-w-[36ch]">
          I make launch films for brands, and build the websites, apps and games behind them.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
          <a href="#motion" className="btn">
            View work
          </a>
          <a href="#contact" className="t-small link min-h-11 inline-flex items-center">
            Get in touch
          </a>
        </div>

        <p className="mt-10 t-meta">
          {profile.available ? "Taking new projects" : "Currently fully booked"} · Based in Nigeria, working worldwide
        </p>
      </div>
    </div>

    <Tools />
  </section>
);

export default Hero;
