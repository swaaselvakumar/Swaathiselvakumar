import Link from "next/link";
import { profileData } from "../data/profile";

const Footer = () => {
  return (
    <footer className="w-full border-t border-white/15 bg-[#0E1016] pt-10 pb-28 sm:pb-32">
      <div className="mx-auto flex w-[90%] max-w-[1200px] flex-col items-center justify-between gap-4 text-center text-[12px] font-bold uppercase tracking-[0.14em] text-[#b7b8bd] sm:flex-row sm:text-left md:text-[13px]">
        <p className="text-[#e4ded7]">
          &copy; {new Date().getFullYear()} {profileData.fullName}. All rights reserved.
        </p>

        <div className="flex items-center justify-center gap-6 whitespace-nowrap">
          <Link
            href={`mailto:${profileData.email}`}
            className="transition hover:text-[#65d6c0]"
          >
            Email
          </Link>
          <Link
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[#65d6c0]"
          >
            GitHub
          </Link>
          <Link
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[#65d6c0]"
          >
            LinkedIn
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
