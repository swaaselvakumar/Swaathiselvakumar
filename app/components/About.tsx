import AnimatedBody from "./animations/AnimatedBody";
import AnimatedTitle from "./animations/AnimatedTitle";
import { profileData } from "../data/profile";

const About = () => {
  return (
    <section
      className="relative z-10 w-full items-center justify-center overflow-hidden bg-[#0E1016] py-20 md:py-28 lg:py-32"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="mx-auto flex w-[90%] flex-col items-start justify-center lg:max-w-[1200px]">
        <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.24em] text-[#65d6c0] md:text-[14px]">
          About me
        </p>

        <AnimatedTitle
          id="about-title"
          text={"APPLYING CODE AND AI TO PRACTICAL SOLUTIONS."}
          className="mb-10 text-left text-[36px] font-bold leading-[0.95em] tracking-tighter text-[#e4ded7] sm:text-[46px] md:mb-14 md:text-[60px] lg:text-[74px]"
          wordSpace="mr-[0.22em]"
          charSpace="mr-[0.001em]"
        />

        <div className="grid w-full gap-12 lg:grid-cols-[1.45fr_0.75fr] lg:gap-16">
          <div className="flex flex-col gap-5 text-[17px] font-medium leading-relaxed tracking-wide text-[#d7d2cc] md:text-[19px] lg:text-[21px]">
            {profileData.aboutParagraphs.map((paragraph) => (
              <AnimatedBody key={paragraph} text={paragraph} />
            ))}
          </div>

          <aside className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-[#171a23] p-6 md:p-7">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#95979D]">
                Education
              </p>
              <p className="mt-2 text-[16px] font-semibold text-[#e4ded7]">
                B.E. Computer Science &amp; Engineering
              </p>
              <p className="mt-1 text-[14px] text-[#b7b8bd]">
                K.S. Rangasamy College of Engineering · 8.696 CGPA
              </p>
            </div>

            <div className="border-t border-white/10 pt-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#95979D]">
                Interests &amp; Goals
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#b7b8bd]">
                Software development, problem solving, database-driven
                applications, and applied machine learning.
              </p>
            </div>

            <div className="border-t border-white/10 pt-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#95979D]">
                Location
              </p>
              <p className="mt-2 text-[15px] font-semibold text-[#e4ded7]">
                {profileData.location}
              </p>
            </div>

            <div className="border-t border-white/10 pt-5">
              <a
                href={profileData.resumePath}
                download="Swaathi_S_Resume.pdf"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#65d6c0]/40 bg-[#65d6c0]/10 px-4 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-[#8ce7d5] transition hover:bg-[#65d6c0]/20"
              >
                Download Resume PDF ↓
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;
