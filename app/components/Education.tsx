import AnimatedTitle from "./animations/AnimatedTitle";
import {
  educationList,
  certificationsList,
  achievementsList,
} from "../data/profile";

const Education = () => {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="relative z-10 flex w-full flex-col items-center justify-center border-t border-white/10 bg-[#0E1016] py-20 md:py-28 lg:py-32"
    >
      <div className="w-[90%] lg:max-w-[1200px]">
        <div className="grid gap-6 pb-12 md:grid-cols-[0.65fr_1.35fr] md:gap-12 md:pb-16">
          <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#65d6c0] md:text-[14px]">
            Academic &amp; Credentials
          </p>
          <AnimatedTitle
            id="education-title"
            text="EDUCATION, CERTIFICATIONS & MILESTONES."
            className="text-[36px] font-bold leading-[0.94] tracking-tighter text-[#e4ded7] sm:text-[46px] md:text-[58px] lg:text-[68px]"
            wordSpace="mr-[0.22em]"
            charSpace="mr-[0.001em]"
          />
        </div>

        {/* Education Timeline */}
        <div className="grid gap-8 border-t border-white/[0.15] py-12 md:grid-cols-[0.65fr_1.35fr] md:gap-12">
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.22em] text-[#95979D] md:text-[14px]">
              Education
            </h3>
          </div>
          <ul className="list-none space-y-8">
            {educationList.map((edu) => (
              <li
                key={edu.degree}
                className="border-l-2 border-[#65d6c0]/40 pl-5 transition hover:border-[#65d6c0]"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6ea8ff]">
                    {edu.year ? `${edu.status} · ${edu.year}` : edu.status}
                  </span>
                  <span className="rounded-full border border-[#65d6c0]/30 bg-[#65d6c0]/10 px-3 py-0.5 text-[11px] font-bold text-[#8ce7d5]">
                    {edu.score}
                  </span>
                </div>
                <h4 className="mt-2 text-[22px] font-bold leading-snug text-[#e4ded7] md:text-[26px]">
                  {edu.degree}
                </h4>
                <p className="mt-1.5 text-[15px] font-medium text-[#b7b8bd] md:text-[17px]">
                  {edu.institution}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Certifications & Internship Credential */}
        <div
          id="certifications"
          className="grid gap-8 border-t border-white/[0.15] py-12 md:grid-cols-[0.65fr_1.35fr] md:gap-12"
        >
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.22em] text-[#95979D] md:text-[14px]">
              Certifications
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-[#95979D]">
              Verified coursework, applied AI internship credential, and
              language certification.
            </p>
          </div>
          <ul className="grid list-none gap-4 sm:grid-cols-2">
            {certificationsList.map((cert) => (
              <li
                key={cert.title}
                className={`rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                  cert.highlight
                    ? "border-[#65d6c0]/40 bg-[#171e26] sm:col-span-2"
                    : "border-white/10 bg-[#171a23] hover:border-white/25"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#95979D]">
                    {cert.issuer}
                  </p>
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${
                      cert.highlight
                        ? "border border-[#65d6c0]/40 bg-[#65d6c0]/15 text-[#8ce7d5]"
                        : "border border-[#6ea8ff]/30 bg-[#6ea8ff]/10 text-[#9ac2ff]"
                    }`}
                  >
                    {cert.badge}
                  </span>
                </div>
                <h4 className="mt-3 text-[19px] font-bold leading-snug text-[#e4ded7] md:text-[21px]">
                  {cert.title}
                </h4>
              </li>
            ))}
          </ul>
        </div>

        {/* Achievements */}
        <div className="grid gap-8 border-t border-white/[0.15] pt-12 md:grid-cols-[0.65fr_1.35fr] md:gap-12">
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.22em] text-[#95979D] md:text-[14px]">
              Achievements
            </h3>
          </div>
          <ul className="grid list-none gap-4 sm:grid-cols-2">
            {achievementsList.map((achievement) => (
              <li
                key={achievement.title}
                className="rounded-3xl border border-white/10 bg-[#171a23] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#6ea8ff]/40"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6ea8ff]">
                  {achievement.event}
                  {achievement.date ? ` · ${achievement.date}` : ""}
                </p>
                <h4 className="mt-2.5 text-[19px] font-bold leading-snug text-[#e4ded7]">
                  {achievement.title}
                </h4>
                <p className="mt-3 text-[14px] leading-relaxed text-[#b7b8bd]">
                  {achievement.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Education;
