import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useTimeline } from '../hooks/useTimeline.js';

/** The vertical line plus its scroll-driven fill. Children are the timeline items. */
export function Timeline({ className = '', children }) {
  const { containerRef, trackRef, box, scaleY } = useTimeline();
  return (
    <div ref={containerRef} className={`timeline ${className}`}>
      <div ref={trackRef} className="tl-track" style={box} aria-hidden="true" />
      <motion.div className="tl-fill" style={{ ...box, scaleY }} aria-hidden="true" />
      {children}
    </div>
  );
}

/** A dot that lights up once the fill line reaches it. */
export function TimelineDot() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['center 60%', 'center 59%'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => setOn(v > 0));
  return <span ref={ref} className={`tl-dot${on || reduce ? ' on' : ''}`} aria-hidden="true" />;
}
