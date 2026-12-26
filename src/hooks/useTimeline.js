import { useLayoutEffect, useRef, useState } from 'react';
import { useMotionValue, useReducedMotion } from 'framer-motion';

// Center of a dot relative to the timeline, from layout offsets
// (so slide-in transforms don't skew the measurement).
function centerY(dot, root) {
  let y = dot.offsetHeight / 2;
  for (let n = dot; n && n !== root; n = n.offsetParent) y += n.offsetTop;
  return y;
}

const LINE = 0.6; // the fill follows a mark 60% of the way down the screen

/**
 * Sizes the timeline line from the first dot to the last, fills it as the page
 * scrolls, and lights each dot once the fill reaches it. Near the bottom of the
 * page the mark slides down so the fill always reaches the last dot.
 */
export function useTimeline() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [box, setBox] = useState({ top: 0, height: 0 });
  const scaleY = useMotionValue(0);
  const reduce = useReducedMotion();

  // Size the line between the first and last dot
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

  // Fill the line and light the dots as the page scrolls
  useLayoutEffect(() => {
    const el = containerRef.current;
    const track = trackRef.current;
    if (!el || !track || !box.height) return undefined;
    const dots = [...el.querySelectorAll('.tl-dot')];

    if (reduce) {
      scaleY.set(1);
      dots.forEach((d) => d.classList.add('on'));
      return undefined;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const remaining = Math.max(0, document.documentElement.scrollHeight - vh - window.scrollY);
      const rect = track.getBoundingClientRect();
      const base = LINE * vh;
      // Where the last dot will sit on screen once the page is scrolled to the bottom
      const lastAtBottom = rect.bottom - remaining;
      let line = base;
      if (lastAtBottom > base) {
        const stretch = Math.min(vh * 0.6, lastAtBottom - base + vh * 0.25);
        const t = Math.min(1, Math.max(0, 1 - remaining / stretch));
        line = base + (lastAtBottom - base) * t;
      }
      scaleY.set(Math.min(1, Math.max(0, (line - rect.top) / rect.height)));
      // Use layout positions so a dot that is still sliding in is judged where it will land
      const origin = rect.top - box.top;
      for (const d of dots) {
        d.classList.toggle('on', origin + centerY(d, el) <= line + 1);
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [box, reduce, scaleY]);

  return { containerRef, trackRef, box, scaleY };
}
