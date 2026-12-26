import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import Reveal, { EASE, SectionHeading, VIEWPORT } from '../components/Reveal.jsx';
import { Timeline, TimelineDot } from '../components/Timeline.jsx';
import { GithubIcon } from '../components/BrandIcons.jsx';
import Lightbox from '../components/Lightbox.jsx';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import { profile, projects } from '../data/content.js';

/** A clickable poster preview that opens the full poster in a lightbox. */
function Poster({ poster }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="poster-thumb mt-5" onClick={() => setOpen(true)} aria-label="View the project poster">
        <img src={poster.src} alt="" loading="lazy" width="1283" height="909" />
        <span className="poster-hint">
          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
          View poster
        </span>
      </button>
      <Lightbox open={open} onClose={() => setOpen(false)} src={poster.src} alt={poster.alt} />
    </>
  );
}

function ProjectItem({ project, right, wide }) {
  // On wide screens each card slides in from its own side and the date from the other;
  // on phones everything slides in from the right.
  const cardX = wide ? (right ? 56 : -56) : 36;
  const dateX = wide ? (right ? -56 : 56) : 36;

  return (
    <motion.article
      className={`ptl-item${right ? ' right' : ''}`}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      <TimelineDot />
      <motion.p
        className="ptl-date"
        variants={{
          hidden: { opacity: 0, x: dateX },
          show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE, delay: 0.15 } },
        }}
      >
        {project.date}
      </motion.p>
      <motion.div
        className="ptl-card card"
        variants={{
          hidden: { opacity: 0, x: cardX },
          show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: EASE } },
        }}
      >
        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-1 text-sm font-medium ac">{project.stack}</p>
        <div className="prose mt-4">
          {project.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        {project.poster && <Poster poster={project.poster} />}
        {project.links && (
          <div className="mt-5 flex flex-wrap gap-2.5">
            {project.links.map((l) => (
              <a key={l.href} className="pill" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.github && <GithubIcon className="w-4 h-4" />}
                {l.label}
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </motion.div>
    </motion.article>
  );
}

export default function Projects() {
  const wide = useMediaQuery('(min-width: 768px)');

  return (
    <section className="mx-auto max-w-5xl px-6 sm:px-10 pt-12 sm:pt-16">
        <div className="md:text-center">
          <SectionHeading center>My Projects</SectionHeading>
          <Reveal as="p" delay={0.1} className="mt-5 muted">
            A few things I've worked on recently.
          </Reveal>
        </div>

        <Timeline className="ptl mt-16">
          {projects.map((p, i) => (
            <ProjectItem key={p.title} project={p} right={i % 2 === 1} wide={wide} />
          ))}
        </Timeline>

        <Reveal as="p" className="mt-16 muted md:text-center">
          More of my code is on{' '}
          <a className="u" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>.
        </Reveal>
    </section>
  );
}
