import React, { useState } from "react";
import { projects, type Project } from "../data/site";
import { motionPoster, motionSrc, posterTime } from "../data/motion";
import InViewVideo from "./InViewVideo";
import ProjectDialog from "./ProjectDialog";
import { SectionHead } from "./primitives";

/* Projects with a launch film play it as their cover */
const coverFilm: Record<string, string> = { selah: "selah-app" };

/* Smaller copies of cover images for phones */
const coverSet: Record<string, string> = {
  "/images/ludo_nx/key-art.webp": "/images/ludo_nx/key-art-900.webp 900w, /images/ludo_nx/key-art.webp 1254w",
  "/images/projects/dakar-dapper/site.webp": "/images/projects/dakar-dapper/site-720.webp 720w, /images/projects/dakar-dapper/site.webp 1440w",
  "/images/projects/ush/site.webp": "/images/projects/ush/site-720.webp 720w, /images/projects/ush/site.webp 1440w",
  "/images/projects/zmf/site.webp": "/images/projects/zmf/site-720.webp 720w, /images/projects/zmf/site.webp 1440w",
};

const linkLabel = (p: Project) => (p.liveUrl?.includes("play.google") ? "Google Play" : "Visit site");

const Cover: React.FC<{ project: Project }> = ({ project }) => {
  const film = coverFilm[project.id];
  return (
    <div className="media relative aspect-[16/10]" style={{ backgroundColor: project.coverTone || undefined }}>
      {film ? (
        <InViewVideo
          src={motionSrc(film)}
          poster={motionPoster(film)}
          start={posterTime[film]}
          alt={project.title}
          fit="object-contain"
          className="absolute inset-0"
        />
      ) : (
        project.cover && (
          <img
            src={project.cover}
            srcSet={coverSet[project.cover]}
            sizes="(min-width: 768px) 60vw, 100vw"
            alt={`${project.title} — screenshot`}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 w-full h-full ${
              project.coverFit === "contain" ? "object-contain p-[12%]" : "object-cover object-top"
            }`}
          />
        )
      )}
    </div>
  );
};

const Links: React.FC<{ project: Project; onOpen: () => void }> = ({ project, onOpen }) => (
  <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 t-small">
    <button type="button" onClick={onOpen} className="link min-h-11">
      Case study
    </button>
    {project.liveUrl && (
      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link min-h-11 inline-flex items-center">
        {linkLabel(project)} ↗
      </a>
    )}
  </p>
);

const CoverButton: React.FC<{ project: Project; onOpen: () => void; className?: string }> = ({ project, onOpen, className = "" }) => (
  <button
    type="button"
    onClick={onOpen}
    className={`block w-full text-left transition-opacity hover:opacity-90 ${className}`}
    aria-label={`Open the ${project.title} case study`}
  >
    <Cover project={project} />
  </button>
);

const Projects: React.FC = () => {
  const [open, setOpen] = useState<Project | null>(null);
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="section rule">
      <div className="shell">
        <SectionHead label="Projects" title="Games, apps and websites, designed and built end to end." />

        {featured && (
          <article className="grid md:grid-cols-12 gap-x-8 gap-y-5 items-start">
            <CoverButton project={featured} onOpen={() => setOpen(featured)} className="md:col-span-8" />
            <div className="md:col-span-4 md:pt-1">
              <h3 className="t-title">{featured.title}</h3>
              <p className="t-meta mt-1">
                {featured.kind} · {featured.year}
              </p>
              <p className="t-small text-muted mt-4 max-w-[46ch]">{featured.summary}</p>
              <Links project={featured} onOpen={() => setOpen(featured)} />
            </div>
          </article>
        )}

        <ul className="mt-14 md:mt-20 grid sm:grid-cols-2 gap-x-8 gap-y-14 md:gap-y-16">
          {rest.map((p) => (
            <li key={p.id}>
              <article>
                <CoverButton project={p} onOpen={() => setOpen(p)} />
                <h3 className="t-title mt-5">{p.title}</h3>
                <p className="t-meta mt-1">
                  {p.kind} · {p.year}
                </p>
                <p className="t-small text-muted mt-3 max-w-[52ch]">{p.summary}</p>
                <Links project={p} onOpen={() => setOpen(p)} />
              </article>
            </li>
          ))}
        </ul>
      </div>

      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  );
};

export default Projects;
