import Reveal, { SectionHeading } from './Reveal.jsx';
import { Timeline, TimelineDot } from './Timeline.jsx';
import { experience } from '../data/content.js';

export default function Experience() {
  return (
    <section id="experience" className="s-exp">
      <div className="mx-auto max-w-5xl px-6 sm:px-10 py-28">
        <SectionHeading>Experience &amp; Education</SectionHeading>

        <Timeline className="etl mt-16">
          {experience.map((job) => (
            <Reveal as="article" key={job.title} className="etl-item">
              <TimelineDot />
              <div className="etl-date">
                <p className="text-sm font-semibold ac">{job.date}</p>
                <p className="text-sm muted">{job.place}</p>
              </div>
              <p className="md:hidden text-sm font-semibold ac mb-1">{job.date} · {job.place}</p>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">{job.title}</h3>
              {job.subtitle && <p className="text-sm muted mt-0.5">{job.subtitle}</p>}
              {job.bullets && (
                <ul className="list-serif">
                  {job.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
              {job.paragraphs && (
                <div className="prose-serif mt-2">
                  {job.paragraphs.map((p) => <p key={p}>{p}</p>)}
                </div>
              )}
            </Reveal>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
