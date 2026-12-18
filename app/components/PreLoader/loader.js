import gsap from "gsap";

export const preLoaderAnim = () => {
  if (typeof window === "undefined") return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    gsap.set(".preloader", { display: "none", height: "0vh" });
    document.body.style.overflowY = "auto";
    return;
  }

  const tl = gsap.timeline();

  tl.to(".texts-container", {
    duration: 0.05,
    opacity: 1,
    ease: "power3.out",
  })
    .from(".texts-container span", {
      duration: 0.55,
      delay: 0.1,
      y: 48,
      skewY: 6,
      stagger: 0.14,
      ease: "power3.out",
    })
    .to(".texts-container span", {
      duration: 0.4,
      delay: 0.15,
      y: -40,
      opacity: 0,
      stagger: 0.08,
      ease: "power3.in",
    })
    .to(
      ".preloader",
      {
        duration: 0.65,
        height: "0vh",
        ease: "power3.inOut",
      },
      "-=0.15"
    )
    .set(".preloader", {
      display: "none",
      onComplete: () => {
        document.body.style.overflowY = "auto";
      },
    });
};
