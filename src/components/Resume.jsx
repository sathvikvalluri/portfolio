import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Reveal, { SectionHeading } from './Reveal.jsx';
import { profile, resume } from '../data/content.js';

function Accordion({ title, rows, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className="acc">
      <h3>
        <button
          type="button"
          className="w-full flex items-center justify-between gap-4 py-[1.4rem] text-left cursor-pointer"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="text-2xl font-semibold tracking-tight">{title}</span>
          <motion.span className="ac shrink-0" animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronDown className="w-6 h-6" aria-hidden="true" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            key="body"
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <div className="prose-serif pb-[1.8rem]">
              {rows.map((r) => (
                <p key={r.text}>
                  {r.label && <span className="font-sans font-semibold text-base">{r.label}: </span>}
                  {r.text}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Resume() {
  return (
    <section id="resume" className="s-res">
      <div className="mx-auto max-w-3xl px-6 sm:px-10 py-28">
        <SectionHeading>My Resume</SectionHeading>
        <Reveal as="p" delay={0.1} className="mt-5 font-serif text-xl">
          <a className="u" href={profile.resumePdf} target="_blank" rel="noopener noreferrer">Download as PDF</a>
        </Reveal>
        <Reveal className="mt-12">
          {resume.map((section, i) => (
            <Accordion key={section.title} title={section.title} rows={section.rows} defaultOpen={i === 0} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
