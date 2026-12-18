import type { Diagram } from "./projects";

export const diagrams: Record<string, Diagram> = {
  floraguard: {
    title: "System architecture",
    layers: [
      {
        label: "Web interface",
        tone: "blue",
        nodes: ["HTML5 / CSS3 / JavaScript", "Leaf image upload", "Severity & treatment view"],
      },
      {
        label: "Flask backend",
        tone: "amber",
        nodes: ["Python Flask server", "Image preprocessing", "Model inference pipeline"],
      },
      {
        label: "Deep learning",
        tone: "teal",
        nodes: ["TensorFlow / Keras", "CNN disease classifier", "Grad-CAM heatmap"],
      },
      {
        label: "Diagnostic output",
        tone: "violet",
        nodes: [
          "Crop disease identification",
          "Highlighted infected regions",
          "Severity estimate & treatments",
        ],
      },
    ],
    note: "Grad-CAM highlights the exact leaf regions driving the CNN prediction alongside severity estimates and treatment recommendations.",
  },
};
