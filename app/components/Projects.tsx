import Link from "next/link";
import AnimatedTitle from "./animations/AnimatedTitle";
import ProjectEntry from "./ProjectEntry";
import { projects } from "../data/projects";
import { profileData } from "../data/profile";

const Projects = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative z-10 flex w-full flex-col items-center justify-center border-t border-white/10 bg-[#0E1016] py-20 md:py-28 lg:py-32"
    >
      <div className="w-[90%] lg:max-w-[1200px]">
        <div className="grid gap-6 pb-12 md:grid-cols-[0.65fr_1.35fr] md:gap-12 md:pb-16">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#65d6c0] md:text-[14px]">
              Featured Project
            </p>
          </div>
          <div>
            <AnimatedTitle
              id="projects-title"
              text="PRACTICAL AI & WEB ENGINEERING."
              className="text-[38px] font-bold leading-[0.94] tracking-tighter text-[#e4ded7] sm:text-[48px] md:text-[60px] lg:text-[72px]"
              wordSpace="mr-[0.22em]"
              charSpace="mr-[0.001em]"
            />
            <p className="mt-5 max-w-[740px] text-[16px] font-medium leading-relaxed text-[#b7b8bd] md:text-[19px]">
              Applying deep learning and web technologies to solve real-world
              problems with clear, interpretable results.
            </p>
          </div>
        </div>

        <ol className="list-none space-y-10">
          {projects.map((project) => (
            <ProjectEntry key={project.id} project={project} />
          ))}
        </ol>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-white/10 bg-[#171a23]/60 p-6 sm:flex-row sm:items-center md:p-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#95979D]">
              Open Source &amp; Code
            </p>
            <p className="mt-1 text-[16px] font-semibold text-[#e4ded7] md:text-[18px]">
              Explore repositories and ongoing learning on GitHub
            </p>
          </div>
          <Link
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#65d6c0]/40 bg-[#65d6c0]/10 px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#8ce7d5] transition hover:bg-[#65d6c0]/20"
          >
            github.com/swaaselvakumar ↗
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
