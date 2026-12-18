import Link from "next/link";
import FlowDiagram from "./FlowDiagram";
import ProcessFlow from "./ProcessFlow";
import { diagrams } from "../data/diagrams";
import type { Project } from "../data/projects";

const ProjectEntry = ({ project }: { project: Project }) => {
  return (
    <li>
      <article
        aria-labelledby={`${project.id}-title`}
        className="rounded-3xl border border-white/10 bg-[#13151d]/70 p-6 transition duration-300 hover:border-[#65d6c0]/35 sm:p-8 md:p-10"
      >
        <div className="grid gap-8 md:grid-cols-[0.65fr_1.35fr] md:gap-12">
          <header className="flex flex-col justify-between gap-6 md:pr-4">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#65d6c0]">
                  Project {project.number}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#6ea8ff]/30 bg-[#6ea8ff]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9ac2ff]">
                  Role: {project.role}
                </span>
              </div>

              <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#95979D]">
                {project.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {project.githubUrl && (
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.name} repository on GitHub`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#e4ded7] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#0E1016] transition hover:bg-[#65d6c0]"
                >
                  View on GitHub ↗
                </Link>
              )}
              {project.liveUrl && (
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#e4ded7] transition hover:border-[#65d6c0]/60"
                >
                  Live Demo ↗
                </Link>
              )}
            </div>
          </header>

          <div>
            <h3
              id={`${project.id}-title`}
              className="text-[32px] font-bold leading-[1.05] tracking-tight text-[#e4ded7] sm:text-[40px] lg:text-[48px]"
            >
              {project.name}
            </h3>
            <p className="mt-5 max-w-[780px] text-[16px] font-medium leading-relaxed text-[#d7d2cc] md:text-[19px]">
              {project.summary}
            </p>

            <ul className="mt-7 grid list-none gap-4 md:grid-cols-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="border-l border-[#65d6c0]/40 pl-4 text-[14px] font-medium leading-relaxed text-[#b7b8bd] md:text-[15px]"
                >
                  {highlight}
                </li>
              ))}
            </ul>

            {diagrams[project.id] && (
              <FlowDiagram diagram={diagrams[project.id]} />
            )}

            <ProcessFlow steps={project.workflow} />

            <ul
              aria-label={`${project.name} technologies`}
              className="mt-7 flex list-none flex-wrap gap-2"
            >
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d7d2cc] md:text-[11px]"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </li>
  );
};

export default ProjectEntry;
