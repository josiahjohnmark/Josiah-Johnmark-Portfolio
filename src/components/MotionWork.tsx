import React, { useMemo, useState } from "react";
import {
  MOTION_CATEGORIES,
  motionPieces,
  motionPoster, motionPosterSet,
  motionSrc,
  posterTime,
  stories,
  type MotionPiece,
} from "../data/motion";
import InViewVideo from "./InViewVideo";
import { SectionHead } from "./primitives";

const FIRST = 8;

export const MotionCard: React.FC<{ piece: MotionPiece; onOpen: () => void }> = ({ piece, onOpen }) => (
  <button type="button" onClick={onOpen} className="group block w-full text-left">
    <div className="media relative aspect-[9/16] bg-black">
      <InViewVideo
        src={motionSrc(piece.slug)}
        poster={motionPoster(piece.slug)}
        posterSet={motionPosterSet(piece.slug)}
        posterSizes="(min-width: 1024px) 22vw, (min-width: 640px) 31vw, 47vw"
        start={posterTime[piece.slug]}
        alt={`${piece.title}, ${piece.line}`}
        fit={piece.aspect === "9/16" ? "object-cover" : "object-contain"}
        className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-90"
      />
    </div>
    <p className="mt-3 t-small font-medium leading-snug">{piece.title}</p>
    <p className="t-meta mt-0.5">{stories[piece.slug]?.brief ?? piece.line}</p>
    <span className="sr-only">Play with sound</span>
  </button>
);

const MotionWork: React.FC<{ onOpen: (list: MotionPiece[], index: number) => void }> = ({ onOpen }) => {
  const [filter, setFilter] = useState<(typeof MOTION_CATEGORIES)[number]>("All");
  const [showAll, setShowAll] = useState(false);

  const list = useMemo(
    () => (filter === "All" ? motionPieces : motionPieces.filter((p) => p.category === filter)),
    [filter]
  );
  const visible = showAll ? list : list.slice(0, FIRST);
  const count = (c: string) =>
    c === "All" ? motionPieces.length : motionPieces.filter((p) => p.category === c).length;

  return (
    <section id="motion" className="section rule pt-10 md:pt-16 short:pt-8">
      <div className="shell">
        <SectionHead label="Motion" title="Selected films" />

        <div className="md:grid md:grid-cols-12 md:gap-x-8 -mt-5 md:-mt-8 mb-8">
          <div
            role="group"
            aria-label="Filter films"
            className="md:col-start-4 md:col-span-9 flex gap-6 overflow-x-auto -mx-[var(--gutter)] px-[var(--gutter)] md:mx-0 md:px-0 [scrollbar-width:none]"
          >
            {MOTION_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => {
                  setFilter(c);
                  setShowAll(false);
                }}
                className={`shrink-0 min-h-11 t-small border-b transition-colors ${
                  filter === c ? "text-fg border-fg" : "text-muted border-transparent hover:text-fg"
                }`}
              >
                {c} <span className="text-muted tabular-nums">{count(c)}</span>
              </button>
            ))}
          </div>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-3 short:grid-cols-4 lg:grid-cols-4 gap-x-3 gap-y-7 md:gap-x-6 md:gap-y-10">
          {visible.map((p, i) => (
            <li key={p.slug}>
              <MotionCard piece={p} onOpen={() => onOpen(list, i)} />
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4">
          {list.length > FIRST ? (
            <button type="button" onClick={() => setShowAll((v) => !v)} className="t-small link min-h-11">
              {showAll ? "Show fewer" : `View all ${list.length} films`}
            </button>
          ) : (
            <span />
          )}
          <p className="t-meta max-w-[60ch]">
            Brand pieces are self-initiated concepts, not commissioned work.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MotionWork;
