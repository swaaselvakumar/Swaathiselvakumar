export const profileData = {
  fullName: "Swaathi S",
  displayName: "SWAATHI S",
  roleTitle: "Computer Science & Engineering Undergraduate",
  subtitle: "Software & Applied AI Developer",
  location: "Tamil Nadu, India",
  email: "swaaselvakumar@gmail.com",
  phone: "+91 9751955464",
  phoneHref: "tel:+919751955464",
  linkedin: "https://www.linkedin.com/in/swaathi-s-303105380/",
  github: "https://github.com/swaaselvakumar",
  resumePath: "/Swaathi_S_Resume.pdf",
  summary:
    "Computer Science and Engineering undergraduate with a foundation in C, Java, Python, HTML, and MySQL. Interested in applying technical knowledge and problem-solving skills to practical projects while continuously learning and adapting to new technologies.",
  aboutParagraphs: [
    "I’m Swaathi S, a Computer Science and Engineering undergraduate at K.S. Rangasamy College of Engineering, Tamil Nadu, with a current academic record of 8.696 CGPA.",
    "I have built a strong foundation in C, Java, Python, HTML, and MySQL, alongside hands-on project experience developing AI-powered web applications with Flask, TensorFlow/Keras, CNNs, and Grad-CAM.",
    "My goal is to apply my technical knowledge and problem-solving skills to build practical, reliable software and applied AI solutions while continuously learning and adapting to new technologies.",
  ],
};

export type SkillGroup = {
  title: string;
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    category: "Core Languages",
    items: ["C", "Java", "Python"],
  },
  {
    title: "Web & Frontend",
    category: "Interface & Markup",
    items: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "AI, ML & Backend",
    category: "Applied Deep Learning",
    items: ["Flask", "TensorFlow/Keras", "CNN", "Grad-CAM"],
  },
  {
    title: "Database",
    category: "Data Storage",
    items: ["MySQL"],
  },
  {
    title: "Developer Tools",
    category: "Workflow & Productivity",
    items: ["VS Code", "GitHub", "Excel"],
  },
];

export const focusAreas = [
  "Problem Solving",
  "Applied Machine Learning",
  "Deep Learning & Computer Vision",
  "Web Application Development",
  "Database Fundamentals",
  "Continuous Learning",
];

export type EducationItem = {
  degree: string;
  institution: string;
  score: string;
  year?: string;
  status: string;
};

export const educationList: EducationItem[] = [
  {
    degree: "B.E. in Computer Science and Engineering",
    institution: "K.S. Rangasamy College of Engineering, Tamil Nadu",
    score: "8.696 CGPA",
    status: "Undergraduate",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "United Public Senior Secondary School, Ottamadam",
    score: "74.4%",
    year: "2025",
    status: "Completed",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "United Public Senior Secondary School, Ottamadam",
    score: "62.2%",
    year: "2023",
    status: "Completed",
  },
];

export type CertificationItem = {
  title: string;
  issuer: string;
  badge: string;
  highlight?: boolean;
};

export const certificationsList: CertificationItem[] = [
  {
    title: "BM SkillsBuild Machine Learning & Applied AI Internship 2026",
    issuer: "BharatCares",
    badge: "Internship & Applied AI · 2026",
    highlight: true,
  },
  {
    title: "Introduction to Internet of Things",
    issuer: "NPTEL",
    badge: "ELITE SILVER",
  },
  {
    title: "Hindi – Prathamic",
    issuer: "Certified Examination",
    badge: "Language Certification",
  },
];

export type AchievementItem = {
  title: string;
  event: string;
  detail: string;
  date?: string;
};

export const achievementsList: AchievementItem[] = [
  {
    title: "Smart India Hackathon (Internal Round)",
    event: "K.S.R. College of Engineering",
    detail:
      "Participated in the Smart India Hackathon (Internal Round) conducted at K.S.R. College of Engineering.",
  },
  {
    title: "Technical Paper Presentation — ARIVOLI 2K26",
    event: "Knowledge Institute of Technology",
    date: "13 February 2026",
    detail:
      "Presented a technical paper at ARIVOLI 2K26, a National Level Technical Symposium organized by Knowledge Institute of Technology on 13 February 2026.",
  },
];
