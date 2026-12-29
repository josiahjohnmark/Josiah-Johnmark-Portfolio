import React, { useEffect, useRef } from "react";
import { motionPoster, motionSrc, type MotionPiece } from "../data/motion";
import { useBodyLock } from "./primitives";
import { suspendPreviews } from "./InViewVideo";

/* --------------------------------------------------------------------------
   Full-screen player: sound on, native controls, previous / next with
   buttons, arrow keys or a horizontal swipe.
   -------------------------------------------------------------------------- */

const VideoViewer: React.FC<{
  list: MotionPiece[];
  index: number | null;
  onChange: (i: number | null) => void;
}> = ({ list, index, onChange }) => {
  const open = index !== null;
  const piece = open ? list[index] : null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  useBodyLock(open);

  useEffect(() => {
    suspendPreviews(open);
  }, [open]);

  const go = (step: number) => {
    if (index === null) return;
    onChange((index + step + list.length) % list.length);
  };

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index]);

  if (!piece || index === null) return null;

  const wide = piece.aspect === "16/9";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={piece.title}
      className="fixed inset-0 z-[100] bg-black flex flex-col h-[100dvh] pb-[env(safe-area-inset-bottom)]"
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="shell flex items-center justify-between h-14 md:h-16 shrink-0">
        <div className="min-w-0">
          <p className="t-small font-medium truncate">{piece.title}</p>
          <p className="t-meta truncate">
            {piece.line}
            {piece.concept && " · Self-initiated concept"}
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <span className="t-meta tabular-nums">
            {index + 1} / {list.length}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={() => onChange(null)}
            className="t-small min-h-11 -mr-2 px-2"
          >
            Close
          </button>
        </div>
      </div>

      <div
        className="relative flex-1 min-h-0 flex items-center justify-center px-3 pb-3 md:pb-8"
        onClick={(e) => e.target === e.currentTarget && onChange(null)}
      >
        <video
          key={piece.slug}
          src={motionSrc(piece.slug)}
          poster={motionPoster(piece.slug)}
          controls
          autoPlay
          playsInline
          loop
          className={`max-h-full rounded-lg bg-black ${wide ? "w-full max-w-5xl" : "h-full w-auto max-w-full"}`}
        />

        {list.length > 1 && (
          <>
            <NavButton side="left" onClick={() => go(-1)} />
            <NavButton side="right" onClick={() => go(1)} />
          </>
        )}
      </div>
    </div>
  );
};

const NavButton: React.FC<{ side: "left" | "right"; onClick: () => void }> = ({ side, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={side === "left" ? "Previous video" : "Next video"}
    className={`hidden md:flex absolute top-1/2 -translate-y-1/2 ${
      side === "left" ? "left-6" : "right-6"
    } w-12 h-12 rounded-full text-muted hover:text-fg items-center justify-center`}
  >
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d={side === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
    </svg>
  </button>
);

export default VideoViewer;
