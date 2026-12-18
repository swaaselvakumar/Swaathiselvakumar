import Link from "next/link";
import Image from "next/image";
import { monaSans } from "../fonts/monaSans";
import { motion } from "framer-motion";
import { imageAnimation, bodyAnimation } from "./animations/animations";
import AnimatedWords from "./animations/AnimatedWords";
import profile from "../../public/profile.jpg";
import { profileData } from "../data/profile";

const Hero = () => {
  return (
    <motion.section
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-between bg-[url('.//../public/hero.jpg')] bg-cover bg-center px-5 pt-6 pb-24 sm:px-8 sm:pt-8 sm:pb-28"
      id="home"
      initial="initial"
      animate="animate"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E1016]/80 via-[#0E1016]/75 to-[#0E1016]"
      />

      {/* Top Navigation Header */}
      <header className="relative z-20 flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-3">
        <motion.p
          className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e4ded7]/90 sm:text-[13px]"
          variants={bodyAnimation}
        >
          {profileData.roleTitle}
        </motion.p>

        <motion.div
          className="flex items-center gap-5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e4ded7] sm:gap-8 sm:text-[13px]"
          variants={bodyAnimation}
        >
          <Link
            href={`mailto:${profileData.email}`}
            aria-label="Send an email to Swaathi S"
            className="transition hover:text-[#65d6c0]"
          >
            Email
          </Link>
          <Link
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Swaathi S GitHub profile"
            className="transition hover:text-[#65d6c0]"
          >
            GitHub
          </Link>
          <Link
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Swaathi S LinkedIn profile"
            className="transition hover:text-[#65d6c0]"
          >
            LinkedIn
          </Link>
        </motion.div>
      </header>

      {/* Centerpiece: Name + Profile Portrait */}
      <div
        className={`relative z-20 my-4 flex w-full max-w-[1200px] flex-col items-center justify-center sm:my-6 ${monaSans.className}`}
      >
        <motion.span
          variants={bodyAnimation}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#65d6c0]/30 bg-[#65d6c0]/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8ce7d5] sm:mb-4 sm:px-4 sm:py-1.5 sm:text-[11px]"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#65d6c0]"
          />
          {profileData.subtitle}
        </motion.span>

        <AnimatedWords
          title={profileData.displayName}
          style="inline-block overflow-hidden pt-1"
        />

        <motion.div className="relative mt-4 sm:mt-6" variants={imageAnimation}>
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-[28px] bg-gradient-to-tr from-[#65d6c0]/25 via-transparent to-[#6ea8ff]/25 blur-xl"
          />
          <div className="relative overflow-hidden rounded-[20px] border border-white/15 bg-[#171a23] p-1 shadow-2xl sm:p-1.5 md:rounded-[26px]">
            <Image
              src={profile}
              priority
              alt="Portrait of Swaathi S"
              data-blobity-tooltip="Swaathi S"
              data-blobity-invert="false"
              className="h-[155px] w-[126px] rounded-[15px] object-cover object-top transition duration-500 hover:scale-[1.03] sm:h-[195px] sm:w-[160px] md:h-[215px] md:w-[176px] md:rounded-[20px]"
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom Summary & Primary CTAs */}
      <motion.div
        className="relative z-20 flex w-full max-w-[1320px] flex-col items-center justify-between gap-4 lg:flex-row lg:items-end lg:gap-6"
        variants={bodyAnimation}
      >
        <p className="max-w-[500px] text-center text-[13px] font-medium leading-relaxed text-[#d7d2cc] sm:text-[15px] md:text-[16px] lg:text-left">
          {profileData.summary}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 lg:shrink-0 lg:flex-nowrap lg:justify-end">
          <a
            href={profileData.resumePath}
            download="Swaathi_S_Resume.pdf"
            aria-label="Download Swaathi S Resume PDF"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#e4ded7] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0E1016] transition hover:bg-[#65d6c0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65d6c0] sm:px-5 sm:text-[12px]"
          >
            Download Resume
            <span aria-hidden="true">↓</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-white/[0.05] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#e4ded7] transition hover:border-[#65d6c0]/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65d6c0] sm:px-5 sm:text-[12px]"
          >
            Contact Me
          </a>
          <Link
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center whitespace-nowrap rounded-full border border-white/15 bg-[#171a23]/80 px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#b7b8bd] transition hover:border-[#6ea8ff]/60 hover:text-[#e4ded7] sm:px-4 sm:text-[12px]"
          >
            GitHub ↗
          </Link>
          <Link
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center whitespace-nowrap rounded-full border border-white/15 bg-[#171a23]/80 px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#b7b8bd] transition hover:border-[#6ea8ff]/60 hover:text-[#e4ded7] sm:px-4 sm:text-[12px]"
          >
            LinkedIn ↗
          </Link>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
