import React, { useEffect, useRef } from "react";

/* --------------------------------------------------------------------------
   A muted, looping video that only downloads once it nears the viewport and
   only plays while it is mostly on screen. At most MAX_PLAYING clips run at
   once, so a phone never decodes a whole grid. Reduced-motion and Save-Data
   visitors get the poster frame only.
   -------------------------------------------------------------------------- */

const MAX_PLAYING = 3;
const playing: HTMLVideoElement[] = [];
let suspended = false;

/** Pause every inline preview while the full-screen player is open */
export function suspendPreviews(on: boolean) {
  suspended = on;
  playing.forEach((v) => (on ? v.pause() : v.play().catch(() => {})));
}

function startPlaying(v: HTMLVideoElement) {
  if (!playing.includes(v)) playing.push(v);
  if (suspended) return;
  while (playing.length > MAX_PLAYING) playing.shift()?.pause();
  v.play().catch(() => {
    /* Autoplay can be refused (low-power mode); the poster stays up. */
  });
}

function stopPlaying(v: HTMLVideoElement) {
  const i = playing.indexOf(v);
  if (i >= 0) playing.splice(i, 1);
  v.pause();
}

function staticOnly(): boolean {
  if (typeof window === "undefined") return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(conn?.saveData);
}

const InViewVideo: React.FC<{
  src: string;
  poster: string;
  alt: string;
  /** Wrapper classes; must position it (defaults to "relative") */
  className?: string;
  /** object-fit class for poster and video */
  fit?: string;
  /** Load straight away rather than on approach */
  eager?: boolean;
  /** Responsive poster sources */
  posterSet?: string;
  posterSizes?: string;
  /** Second to start from, matching the poster frame */
  start?: number;
}> = ({ src, poster, alt, className = "relative", fit = "object-cover", eager = false, start = 0, posterSet, posterSizes }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || staticOnly() || typeof IntersectionObserver === "undefined") return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.55) {
          if (!v.getAttribute("src")) v.setAttribute("src", src);
          startPlaying(v);
        } else {
          stopPlaying(v);
        }
      },
      { threshold: [0, 0.55] }
    );
    if (eager) v.setAttribute("src", src);
    obs.observe(v);
    return () => {
      obs.disconnect();
      stopPlaying(v);
    };
  }, [src, eager]);

  return (
    <div className={className}>
      <img
        src={poster}
        srcSet={posterSet}
        sizes={posterSet ? posterSizes : undefined}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className={`absolute inset-0 h-full w-full ${fit}`}
      />
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onLoadedMetadata={(e) => {
          if (start > 0 && start < e.currentTarget.duration) e.currentTarget.currentTime = start;
        }}
        onPlaying={(e) => (e.currentTarget.style.opacity = "1")}
        style={{ opacity: 0, transition: "opacity 0.3s ease" }}
        className={`absolute inset-0 h-full w-full ${fit}`}
      />
    </div>
  );
};

export default InViewVideo;
