"use client";
import Hero from "./components/Hero";
import useBlobity from "blobity/lib/react/useBlobity";
import { useEffect } from "react";
import PreLoader from "./components/PreLoader/PreLoader";
import { initialBlobityOptions } from "./lib/BlobityConfig";
import NavBar from "./components/NavBar";

import dynamic from "next/dynamic";
const About = dynamic(() => import("./components/About"));
const Skills = dynamic(() => import("./components/Skills"));
const Projects = dynamic(() => import("./components/Projects"));
const Education = dynamic(() => import("./components/Education"));
const Contact = dynamic(() => import("./components/Contact"));
const Footer = dynamic(() => import("./components/Footer"));

export default function Home() {
  useBlobity(initialBlobityOptions);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
    });
  }, []);

  return (
    <>
      <PreLoader />

      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-[#e4ded7] px-5 py-3 text-[13px] font-bold text-[#0E1016] transition focus:translate-y-0 focus:outline-none"
      >
        Skip to content
      </a>
      <NavBar />

      <main
        id="main-content"
        tabIndex={-1}
        className="flex w-full flex-col items-center justify-center focus:outline-none"
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
