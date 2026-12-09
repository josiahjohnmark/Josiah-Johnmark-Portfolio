import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useVelocity, useSpring } from "motion/react";
import { profile } from "../data/site";

const EASE = [0.76, 0, 0.24, 1] as const;

/* --------------------------------------------------------------------------
   Scroll-responsive continuous marquee track
   Animates continuously, accelerates when scrolling down, reverses when scrolling up
   -------------------------------------------------------------------------- */
const ScrollResponsiveMarquee: React.FC<{ active: boolean }> = ({ active }) => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const baseSpeed = -0.06; // Baseline drift speed (% per frame)
  const trackRef = useRef<HTMLDivElement>(null);
  const xPos = useRef(0);
  const dir = useRef(-1);

  useEffect(() => {
    if (!active) return;
    let animId = 0;

    const animate = () => {
      const v = smoothVelocity.get();
      if (Math.abs(v) > 2) {
        dir.current = v > 0 ? -1 : 1;
      }
      const scrollBoost = (v / 800) * -1;
      xPos.current += baseSpeed + scrollBoost;

      // Loop between 0% and -50%
      if (xPos.current <= -50) {
        xPos.current = 0;
      } else if (xPos.current > 0) {
        xPos.current = -50;
      }

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${xPos.current}%, 0, 0)`;
      }
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [active, smoothVelocity]);

  return (
    <div className="absolute inset-x-0 bottom-[24vh] sm:bottom-[22vh] md:bottom-2 z-20 pointer-events-none overflow-hidden select-none">
      <div ref={trackRef} className="flex whitespace-nowrap will-change-transform w-fit">
        <h1 className="font-sans font-normal text-[clamp(7rem,22vw,14rem)] md:text-[clamp(8.5rem,24vw,22rem)] leading-[0.82] tracking-[-0.04em] text-white pr-12 md:pr-24 drop-shadow-sm m-0">
          <span aria-hidden="true">— </span>
          {profile.name}
          <span aria-hidden="true"> — {profile.name}</span>
        </h1>
        <span
          aria-hidden="true"
          className="font-sans font-normal text-[clamp(7rem,22vw,14rem)] md:text-[clamp(8.5rem,24vw,22rem)] leading-[0.82] tracking-[-0.04em] text-white pr-12 md:pr-24 drop-shadow-sm"
        >
          — {profile.name} — {profile.name}
        </span>
      </div>
    </div>
  );
};

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.01 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    /* =========================================================================
       HERO — Dennis Snellenberg Signature Layout:
       - Exact 100vh (h-screen)
       - Pinned sticky underneath (z-0)
       - Scaled-up confident portrait
       - Clean mobile view (matching Dennis Image 2: bottom badge, large face)
       - Giant responsive sliding typography
       ========================================================================= */
    <section
      ref={sectionRef}
      id="top"
      className="sticky top-0 h-screen w-full flex flex-col justify-end overflow-hidden bg-[#999D9E] text-white select-none z-0"
    >
      {/* Studio lighting vignette */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25 z-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 25%, rgba(255, 255, 255, 0.45) 0%, rgba(153, 157, 158, 0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* -----------------------------------------------------------------------
          DESKTOP LEFT BADGE: "Located in Nigeria" capsule (hidden on mobile)
          Attached to left edge at Dennis's signature midpoint position
          ----------------------------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: EASE }}
        className="hidden md:block absolute left-0 top-[38%] lg:top-[40%] -translate-y-1/2 z-30"
      >
        <div className="bg-[#1C1D20] text-white pl-5 md:pl-7 pr-3 py-3 md:py-3.5 rounded-r-full flex items-center gap-3.5 md:gap-4 shadow-2xl border-y border-r border-white/10 group cursor-default">
          <div className="text-xs sm:text-[13px] md:text-sm leading-[1.25] font-sans tracking-wide text-left select-none">
            <span className="block text-white/80">Located</span>
            <span className="block text-white/80">in</span>
            <span className="block text-white font-semibold">Nigeria</span>
          </div>

          <div className="w-11 h-11 md:w-13 md:h-13 rounded-full bg-[#999D9E]/30 border border-white/20 flex items-center justify-center text-white/95 shrink-0">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="globe-spin"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              <path d="M2 12h20" />
            </svg>
          </div>
        </div>
      </motion.div>

      {/* -----------------------------------------------------------------------
          DESKTOP RIGHT BADGE: Down-right arrow + "Freelance Game Dev & UI/UX Designer"
          ----------------------------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.25, ease: EASE }}
        className="hidden md:block absolute right-6 md:right-16 lg:right-28 top-[38%] lg:top-[40%] -translate-y-1/2 z-30 text-left pointer-events-none select-none"
      >
        <div className="flex flex-col items-start">
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-white mb-2 md:mb-3"
            aria-hidden="true"
          >
            <path d="M7 7l10 10M17 7v10H7" />
          </svg>
          <div className="text-white text-2xl md:text-3xl lg:text-[2.2rem] font-sans font-normal leading-[1.12] tracking-tight">
            <p>Freelance</p>
            <p className="font-light text-white/90">Game Dev &amp; UI/UX Designer</p>
          </div>
        </div>
      </motion.div>

      {/* -----------------------------------------------------------------------
          MOBILE BOTTOM-LEFT BADGE (Exact Dennis Snellenberg Image 2):
          Placed in bottom-left corner with arrow and updated role
          ----------------------------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        className="md:hidden absolute left-6 bottom-7 z-30 pointer-events-none select-none"
      >
        <div className="flex flex-col items-start">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            className="text-white mb-2"
            aria-hidden="true"
          >
            <path d="M7 7l10 10M17 7v10H7" />
          </svg>
          <div className="text-white text-base sm:text-lg font-sans leading-[1.2] tracking-tight">
            <p className="font-normal">Freelance</p>
            <p className="font-light text-white/90">Game Dev &amp; UI/UX Designer</p>
          </div>
        </div>
      </motion.div>

      {/* -----------------------------------------------------------------------
          MOBILE BOTTOM-RIGHT GLOBE (Exact Dennis Snellenberg Image 2):
          White wireframe globe positioned at bottom-right, aligned with bottom text
          ----------------------------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        className="md:hidden absolute right-6 bottom-7 z-30 pointer-events-none select-none"
      >
        <div className="w-12 h-12 flex items-center justify-center text-white/90">
          <svg
            width="46"
            height="46"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            className="globe-spin"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            <path d="M2 12h20" />
          </svg>
        </div>
      </motion.div>

      {/* -----------------------------------------------------------------------
          CENTERED PORTRAIT: Scaled up boldly, BEHIND the sliding typography (z-10)
          - Desktop: fills 88vh to 94vh height with broad presence
          - Mobile: scaled up significantly (matching Dennis Image 2), prominent face
          ----------------------------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.0, delay: 0.15, ease: EASE }}
        className="absolute inset-x-0 bottom-0 flex justify-center items-end pointer-events-none z-10 overflow-visible h-[82vh] sm:h-[86vh] md:h-[90vh] lg:h-[94vh]"
      >
        <picture className="h-full flex items-end justify-center">
          <source srcSet="/brand/portrait-clean.webp" type="image/webp" />
          <img
            src="/brand/portrait-clean.png"
            alt={`${profile.name}, ${profile.role}`}
            width={1313}
            height={812}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-auto max-w-none object-contain object-bottom select-none origin-bottom"
            style={{
              /* Centered on the person with subtle leftward shift */
              transform: "translateX(-7%) translateY(0px)",
            }}
          />
        </picture>
      </motion.div>

      {/* -----------------------------------------------------------------------
          SIGNATURE SCROLL-RESPONSIVE MARQUEE: IN FRONT of portrait (z-20)
          ----------------------------------------------------------------------- */}
      <ScrollResponsiveMarquee active={heroVisible} />
    </section>
  );
};

export default Hero;
