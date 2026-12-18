"use client";
import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects", mobileLabel: "Proj." },
  { href: "#education", label: "Education", mobileLabel: "Edu." },
  { href: "#contact", label: "Contact" },
];

const NavBar = () => {
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    setActiveSection(href);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-[calc(0.85rem+env(safe-area-inset-bottom))] left-0 right-0 z-50 mx-auto grid w-[calc(100vw-1.25rem)] max-w-[600px] grid-cols-6 items-center rounded-2xl border border-white/15 bg-[#07070a]/92 p-1 text-[#e4ded7] shadow-[0_18px_45px_rgba(0,0,0,0.65)] backdrop-blur-md sm:bottom-6 sm:p-1.5"
    >
      {navItems.map((item) => {
        const isActive = activeSection === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={(e) => handleClick(e, item.href)}
            data-no-blobity="true"
            data-blobity-magnetic="false"
            aria-label={`Scroll to ${item.label} section`}
            aria-current={isActive ? "page" : undefined}
            className={`flex min-h-[40px] items-center justify-center rounded-xl px-1 text-center text-[11px] font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65d6c0] sm:px-2 sm:text-[13px] ${
              isActive
                ? "bg-white/15 text-[#65d6c0]"
                : "text-[#e4ded7]/85 hover:bg-white/10 hover:text-[#e4ded7]"
            }`}
          >
            {item.mobileLabel ? (
              <>
                <span className="sm:hidden">{item.mobileLabel}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </>
            ) : (
              item.label
            )}
          </Link>
        );
      })}
    </nav>
  );
};

export default NavBar;
