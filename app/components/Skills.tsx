import { skillGroups, focusAreas } from "../data/profile";

const Skills = () => {
  return (
    <section
      className="relative z-10 flex w-full flex-col items-center justify-center border-t border-white/10 bg-[#0E1016] py-20 md:py-24 lg:py-28"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="w-[90%] text-[#e4ded7] lg:max-w-[1200px]">
        <div className="mb-12 md:mb-16">
          <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.24em] text-[#65d6c0] md:text-[14px]">
            Technical skills
          </p>
          <h2
            id="skills-title"
            className="text-[40px] font-bold leading-none tracking-tight sm:text-[52px] md:text-[64px] lg:text-[74px]"
          >
            Core Toolkit
          </h2>
          <p className="mt-5 max-w-[680px] text-[16px] font-medium leading-relaxed text-[#95979D] md:text-[18px]">
            Languages, web technologies, deep learning frameworks, database
            fundamentals, and developer tools from my coursework and projects.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className={`group rounded-3xl border border-white/10 bg-[#171a23] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#65d6c0]/40 hover:bg-[#1c202b] ${
                index < 3 ? "lg:col-span-2" : "lg:col-span-3"
              } ${index === 4 ? "sm:col-span-2 lg:col-span-3" : ""}`}
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6ea8ff]">
                {group.category}
              </p>
              <h3 className="mt-2 text-[22px] text-[#e4ded7]">{group.title}</h3>
              <ul className="mt-5 flex list-none flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#d7d2cc] transition group-hover:border-white/20"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-white/[0.15] pt-10">
          <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#95979D] md:text-[14px]">
            Focus &amp; Strengths
          </p>
          <ul className="mt-5 flex list-none flex-wrap gap-3">
            {focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-[#65d6c0]/30 bg-[#65d6c0]/10 px-4 py-2 text-[13px] font-semibold text-[#e4ded7] md:text-[15px]"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
