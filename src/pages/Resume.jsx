import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Reveal, { SectionHeading } from '../components/Reveal.jsx';
import { profile, resume } from '../data/content.js';

function Accordion({ title, rows, columns = false, defaultOpen = false }) {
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
          <span className="text-xl sm:text-2xl font-semibold tracking-tight">{title}</span>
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
            {columns ? (
              <ul className="pb-[1.6rem] space-y-2.5">
                {rows.map((r) => (
                  <li key={r.label} className="flex gap-4 text-[0.95rem] leading-snug">
                    <span className="shrink-0 w-[5.5rem] font-mono text-[0.8rem] pt-0.5 ac">{r.label}</span>
                    <span className="text-[#d4d4d8]">{r.text}</span>
                  </li>
                ))}
              </ul>
            ) : (
            <div className="prose pb-[1.6rem]">
              {rows.map((r) => (
                <p key={r.text}>
                  {r.label && <span className="font-semibold text-[var(--fg)]">{r.label}: </span>}
                  {r.text}
                </p>
              ))}
            </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Resume() {
  return (
    <section className="mx-auto max-w-5xl px-6 sm:px-10 pt-12 sm:pt-16">
      <div className="max-w-4xl">
        <SectionHeading>My Resume</SectionHeading>
        <Reveal as="p" delay={0.1} className="mt-5">
          <a className="u" href={profile.resumePdf} target="_blank" rel="noopener noreferrer">Download as PDF</a>
        </Reveal>
        <Reveal className="mt-12">
          {resume.map((section) => (
            <Accordion key={section.title} title={section.title} rows={section.rows} columns={section.columns} defaultOpen />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
