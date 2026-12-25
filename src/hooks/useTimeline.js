import { useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion, useScroll, useTransform } from 'framer-motion';

// Center of a dot relative to the timeline, from layout offsets
// (so slide-in transforms don't skew the measurement).
function centerY(dot, root) {
  let y = dot.offsetHeight / 2;
  for (let n = dot; n && n !== root; n = n.offsetParent) y += n.offsetTop;
  return y;
}

/**
 * Sizes the timeline line from the first dot to the last, and returns a
 * scaleY motion value that fills it as the line passes 60% of the viewport.
 */
export function useTimeline() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [box, setBox] = useState({ top: 0, height: 0 });
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const measure = () => {
      const dots = el.querySelectorAll('.tl-dot');
      if (!dots.length) return;
      const top = centerY(dots[0], el);
      const bottom = centerY(dots[dots.length - 1], el);
      setBox((b) => (b.top === top && b.height === bottom - top ? b : { top, height: bottom - top }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 60%', 'end 60%'] });
  const scaleY = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));

  return { containerRef, trackRef, box, scaleY };
}
