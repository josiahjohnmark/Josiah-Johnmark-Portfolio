import React, { useEffect, useRef } from "react";
import type { Project } from "../data/site";
import { useBodyLock, useEscape } from "./primitives";

/* --------------------------------------------------------------------------
   Case study panel. Full screen on phones, a centred sheet on desktop.
   Plain scrolling content: no hijacked scroll, no iframes.
   -------------------------------------------------------------------------- */

const ProjectDialog: React.FC<{ project: Project | null; onClose: () => void }> = ({ project, onClose }) => {
  const open = Boolean(project);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useBodyLock(open);
  useEscape(open, onClose);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.scrollTo({ top: 0 });
    closeRef.current?.focus();
  }, [open, project?.id]);

  if (!project) return null;

  const links = [
    ...(project.liveUrl ? [{ label: project.liveLabel || "Live site", url: project.liveUrl }] : []),
    ...(project.mirrors || []),
  ];

  return (
    <div
      className="fixed inset-0 z-[90] bg-black/85 flex md:items-center md:justify-center md:p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="relative w-full md:max-w-4xl h-full md:h-auto md:max-h-[90vh] overflow-y-auto overscroll-contain bg-surface md:rounded-xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 md:px-10 h-16 bg-surface border-b border-[var(--line)]">
          <p className="t-meta truncate">
            {project.kind} · {project.year}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="t-small min-h-11 -mr-2 px-2 shrink-0"
            aria-label="Close case study"
          >
            Close
          </button>
        </div>

        <div className="px-5 md:px-10 py-8 md:py-10">
          <h2 id="project-title" className="t-title">
            {project.title}
          </h2>
          <p className="text-muted mt-4 max-w-[60ch]">{project.summary}</p>

          <dl className="mt-8 grid sm:grid-cols-3 gap-6 border-y border-[var(--line)] py-6 t-small">
            <div>
              <dt className="t-meta mb-1">Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="t-meta mb-1">Platform</dt>
              <dd>{project.platform}</dd>
            </div>
            <div>
              <dt className="t-meta mb-1">Tools</dt>
              <dd>{project.tools.join(" · ")}</dd>
            </div>
          </dl>

          {links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 t-small">
              {links.map((l, i) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link min-h-11 inline-flex items-center"
                >
                  {i === 0 ? l.label : `Also at ${l.label}`} ↗
                </a>
              ))}
            </div>
          )}

          <div className="mt-10 space-y-8">
            {project.sections.map((s) => (
              <section key={s.heading}>
                <h3 className="font-medium">{s.heading}</h3>
                <p className="mt-1.5 t-small text-muted max-w-[64ch]">{s.body}</p>
              </section>
            ))}
          </div>

          {project.shots && project.shots.length > 0 && (
            <ul className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
              {project.shots.map((shot) => (
                <li key={shot.id}>
                  <figure>
                    <div className={`media ${shot.shape === "phone" ? "aspect-[440/956]" : "aspect-square"}`}>
                      <img src={shot.src} alt={shot.caption} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                    </div>
                    <figcaption className="mt-2 t-meta">{shot.title}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}

          {project.note && <p className="mt-10 text-sm text-faint">{project.note}</p>}
        </div>
      </div>
    </div>
  );
};

export default ProjectDialog;
