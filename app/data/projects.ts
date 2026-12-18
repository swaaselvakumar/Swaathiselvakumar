export type Diagram = {
  title: string;
  layers: {
    label: string;
    tone: "blue" | "teal" | "amber" | "violet";
    nodes: string[];
  }[];
  note?: string;
};

export type Project = {
  id: string;
  number: string;
  name: string;
  tagline: string;
  role: string;
  githubUrl?: string;
  liveUrl?: string;
  summary: string;
  highlights: string[];
  workflow: string[];
  technologies: string[];
};

export const projects: Project[] = [
  {
    id: "floraguard",
    number: "01",
    name: "FloraGuard AI",
    tagline: "AI-Based Plant Disease Detection System",
    role: "Team Member",
    githubUrl: "https://github.com/swaaselvakumar/floraguard-ai",
    summary:
      "Developed an AI-based system that identifies crop diseases from leaf images using deep learning. Uses Grad-CAM to highlight infected regions, estimate disease severity, and provide treatment suggestions.",
    highlights: [
      "Identifies crop diseases from uploaded leaf images using deep learning Convolutional Neural Networks (CNN) built with TensorFlow/Keras.",
      "Applies Grad-CAM visualization to highlight infected leaf regions so predictions remain transparent and interpretable.",
      "Estimates disease severity based on the detected affected area and presents tailored treatment suggestions.",
      "Combines an accessible HTML5, CSS3, and JavaScript web frontend with a Python Flask inference backend.",
    ],
    workflow: [
      "Upload crop leaf image",
      "CNN deep learning inference",
      "Grad-CAM & severity mapping",
      "Treatment suggestions output",
    ],
    technologies: [
      "Python",
      "Flask",
      "TensorFlow/Keras",
      "CNN",
      "Grad-CAM",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
  },
];
