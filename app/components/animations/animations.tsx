export const imageAnimation = {
  initial: {
    y: 28,
    opacity: 0,
    scale: 0.94,
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: "0em",
    transition: {
      delay: 1.45,
      duration: 0.75,
      ease: [0.2, 0.65, 0.3, 0.9],
    },
  },
};

export const bodyAnimation = {
  initial: {
    opacity: 0,
    y: "0.75em",
  },
  animate: {
    opacity: 1,
    y: "0em",
    transition: {
      delay: 1.3,
      duration: 0.7,
      ease: [0.2, 0.65, 0.3, 0.9],
    },
  },
};
