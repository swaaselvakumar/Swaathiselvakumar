import "./globals.css";
import { ReactNode } from "react";
import type { Metadata } from "next";
import { Syne } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const syne = Syne({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Swaathi S — Computer Science & Engineering Undergraduate",
  description:
    "Developer portfolio of Swaathi S, a Computer Science and Engineering undergraduate with a foundation in C, Java, Python, HTML, MySQL, Flask, and TensorFlow/Keras.",
  generator: "Next.js",
  applicationName: "Swaathi S Portfolio",
  keywords: [
    "Swaathi S",
    "Computer Science and Engineering",
    "Developer Portfolio",
    "Python",
    "Java",
    "C",
    "HTML5",
    "CSS3",
    "JavaScript",
    "MySQL",
    "Flask",
    "TensorFlow",
    "Keras",
    "CNN",
    "Grad-CAM",
    "FloraGuard AI",
  ],
  colorScheme: "dark",
  openGraph: {
    title: "Swaathi S — Computer Science & Engineering Undergraduate",
    description:
      "Projects, technical skills, education, and certifications of Swaathi S.",
    siteName: "Swaathi S Portfolio",
    locale: "en-US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Swaathi S — Computer Science & Engineering Undergraduate",
    description:
      "Projects, technical skills, education, and certifications of Swaathi S.",
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "technology",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${syne.className} overflow-x-hidden bg-[#0E1016] text-[#e4ded7] antialiased scrollbar-thin scrollbar-track-[#0E1016] scrollbar-thumb-[#212531]`}
      >
        {children}
        {process.env.VERCEL === "1" ? <Analytics /> : null}
      </body>
    </html>
  );
}
