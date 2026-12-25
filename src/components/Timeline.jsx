import { motion } from 'framer-motion';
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

/** A dot on the line; the timeline lights it once the fill reaches it. */
export function TimelineDot() {
  return <span className="tl-dot" aria-hidden="true" />;
}
