import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

type AnimatedWordsProps = {
  title: string;
  style: string;
};

const AnimatedWords: React.FC<AnimatedWordsProps> = ({ title, style }) => {
  const ctrls = useAnimation();

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      ctrls.start("animate");
    } else {
      ctrls.start("initial");
    }
  }, [ctrls, inView]);

  const wordAnimation = {
    initial: {
      opacity: 0,
      y: 90,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.15,
        ease: [0.2, 0.65, 0.3, 0.9],
        duration: 0.8,
      },
    },
  };

  return (
    <h1 aria-label={title} className="m-0 p-0">
      <motion.span
        ref={ref}
        className="flex flex-wrap items-center justify-center gap-x-3 overflow-hidden text-center text-[52px] font-extrabold leading-[0.88em] text-[#e4ded7] sm:gap-x-4 sm:text-[84px] md:text-[112px] lg:text-[138px] xl:text-[160px]"
      >
        {title.split(" ").map((word, index) => (
          <motion.span
            key={index}
            initial="initial"
            animate={ctrls}
            transition={{
              delayChildren: index * 0.15,
              staggerChildren: 0.05,
            }}
            className="inline-flex items-center justify-center overflow-hidden"
          >
            <motion.span className={style} variants={wordAnimation}>
              {word}
            </motion.span>
          </motion.span>
        ))}
      </motion.span>
    </h1>
  );
};

export default AnimatedWords;
