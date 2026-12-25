import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin orange bar across the top that fills as you scroll down the page. */
export default function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[var(--hero-ac)]"
      style={{ scaleX }}
    />
  );
}
