import { motion } from 'framer-motion';

export const EASE = [0.2, 0.7, 0.2, 1];
export const VIEWPORT = { once: true, margin: '0px 0px -8% 0px', amount: 0.12 };

/** Gentle fade-and-rise when an element scrolls into view. */
export default function Reveal({ as = 'div', delay = 0, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, ease: 'easeOut', delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({ children, center = false, small = false, className = '' }) {
  const size = small ? 'text-xl sm:text-2xl' : 'text-3xl sm:text-4xl';
  return (
    <Reveal as={small ? 'h2' : 'h1'} className={`${size} font-semibold tracking-tight ${className}`}>
      {children}
      <span className={`rule${center ? ' md:mx-auto' : ''}`} />
    </Reveal>
  );
}
