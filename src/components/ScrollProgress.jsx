import { useScroll, useSpring, motion } from 'framer-motion';

/**
 * Gold gradient bar at the very top of the viewport that
 * tracks how far the user has scrolled down the page.
 */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  // Spring-smooth the raw scroll value
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX, transformOrigin: '0%' }}
      role="progressbar"
      aria-label="Page scroll progress"
    />
  );
};

export default ScrollProgress;