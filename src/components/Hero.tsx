import React, { useEffect, useRef } from "react";
import { profile } from "../data/site";
import { motionPieces, motionPoster, motionPosterSet, type MotionPiece } from "../data/motion";

/* --------------------------------------------------------------------------
   Intro: who, what, then the work. Text on the left; from md up a wall of
   film posters drifts on the right, middle column the other way. Phones get
   one sideways row instead.
   -------------------------------------------------------------------------- */
const ROLE = "Motion designer, UI/UX designer & developer";

/* Portrait films only, strongest first, dealt into three columns */
const tall = motionPieces.filter((p) => p.aspect === "9/16").slice(0, 18);
const columns: MotionPiece[][] = [0, 1, 2].map((c) => tall.filter((_, i) => i % 3 === c));

const Wall: React.FC<{ onOpen: (slug: string) => void }> = ({ onOpen }) => (
  <div className="wall absolute inset-0 grid grid-cols-3 gap-4 lg:gap-5 overflow-hidden" aria-hidden="true">
    {columns.map((col, c) => (
      <div key={c} className={`wall-col flex flex-col gap-4 lg:gap-5 ${c === 1 ? "down" : ""}`}>
        {[...col, ...col].map((p, i) => (
          <button
            key={`${p.slug}-${i}`}
            type="button"
            tabIndex={-1}
            onClick={() => onOpen(p.slug)}
            className="media block aspect-[9/16] shrink-0 bg-black"
          >
            <img
              src={motionPoster(p.slug)}
              srcSet={motionPosterSet(p.slug)}
              sizes="(min-width: 1280px) 240px, 19vw"
              alt=""
              loading={i < 3 ? "eager" : "lazy"}
              decoding="async"
              className="w-full h-full object-cover transition-opacity duration-300 hover:opacity-85"
            />
          </button>
        ))}
      </div>
    ))}
  </div>
);

/* Phones: one row that drifts sideways. Touch stops it so it can be swiped;
   it carries on a moment after the finger lifts. Runs only while on screen,
   and not at all for reduced motion. */
const Strip: React.FC<{ onOpen: (slug: string) => void }> = ({ onOpen }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let pos = el.scrollLeft;
    let raf = 0;
    let last = 0;
    let held = false;
    let resume = 0;
    let visible = false;

    const tick = (t: number) => {
      const dt = last ? Math.min(t - last, 50) : 0;
      last = t;
      if (!held && t > resume) {
        const half = el.scrollWidth / 2;
        pos += dt * 0.025;
        if (pos >= half) pos -= half;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) { last = 0; raf = requestAnimationFrame(tick); }
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    const down = () => { held = true; };
    const up = () => { held = false; resume = performance.now() + 2500; };
    el.addEventListener("touchstart", down, { passive: true });
    el.addEventListener("touchend", up, { passive: true });
    el.addEventListener("touchcancel", up, { passive: true });

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start(); else stop();
    });
    io.observe(el);
    const onVis = () => (document.hidden ? stop() : visible && start());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      el.removeEventListener("touchstart", down);
      el.removeEventListener("touchend", up);
      el.removeEventListener("touchcancel", up);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="strip md:hidden short:hidden mt-8 -mx-[var(--gutter)] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <ul className="flex gap-3 w-max px-[var(--gutter)]">
        {[...tall, ...tall].map((p, i) => (
          <li key={`${p.slug}-${i}`} aria-hidden={i >= tall.length || undefined}>
            <button
              type="button"
              tabIndex={i >= tall.length ? -1 : undefined}
              onClick={() => onOpen(p.slug)}
              className="media block w-[40vw] max-w-[220px] aspect-[9/16] bg-black"
            >
              <img
                src={motionPoster(p.slug)}
                srcSet={motionPosterSet(p.slug)}
                sizes="40vw"
                alt={i >= tall.length ? "" : p.title}
                loading={i < 3 ? "eager" : "lazy"}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Hero: React.FC<{ onOpen: (slug: string) => void }> = ({ onOpen }) => (
  <section
    id="top"
    className="pt-[calc(var(--nav-h)+28px)] pb-10 md:py-0 md:pt-[var(--nav-h)] short:pt-[calc(var(--nav-h)+16px)] short:pb-10"
  >
    <div className="shell grid md:grid-cols-12 gap-x-8 md:h-[min(860px,calc(100svh-var(--nav-h)))] md:min-h-[600px] short:h-auto short:min-h-0">
      <div className="min-w-0 md:col-span-6 lg:col-span-5 flex flex-col justify-center md:py-12 short:py-0">
        <div className="flex items-center gap-4 md:gap-6">
          <img
            src="/brand/portrait-avatar.webp"
            srcSet="/brand/portrait-avatar.webp 288w, /brand/portrait-avatar-480.webp 480w"
            sizes="(min-width: 1024px) 152px, (min-width: 768px) 128px, 56px"
            alt={profile.name}
            width={152}
            height={152}
            fetchPriority="high"
            className="w-14 h-14 md:w-32 md:h-32 lg:w-[152px] lg:h-[152px] rounded-full bg-[#e2dfd8] shrink-0"
          />
          <div>
            <h1 className="t-small md:text-xl lg:text-[1.375rem] font-medium tracking-[-0.01em]">{profile.name}</h1>
            <p className="t-meta md:text-[0.9375rem] md:mt-1">{ROLE}</p>
          </div>
        </div>

        <p className="mt-8 md:mt-12 font-medium tracking-[-0.04em] leading-[1] text-[clamp(2.6rem,5.6vw,5.25rem)]">
          Think it.
          <br />
          Design it.
          <br />
          Build it.
        </p>

        <p className="mt-6 text-[clamp(1.05rem,1.35vw,1.2rem)] leading-snug text-muted max-w-[38ch]">
          Motion and video for brands. Websites, apps and games, designed and built.
        </p>

        <Strip onOpen={onOpen} />
      </div>

      <div className="hidden md:block short:hidden md:col-span-6 lg:col-span-7 relative">
        <Wall onOpen={onOpen} />
      </div>
    </div>
  </section>
);

export default Hero;
