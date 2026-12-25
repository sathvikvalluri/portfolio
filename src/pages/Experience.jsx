import Reveal, { SectionHeading } from '../components/Reveal.jsx';
import { Timeline, TimelineDot } from '../components/Timeline.jsx';
import { experience } from '../data/content.js';

export default function Experience() {
  return (
    <section className="mx-auto max-w-5xl px-6 sm:px-10 pt-12 sm:pt-16">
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
                <ul className="list">
                  {job.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
              {job.paragraphs && (
                <div className="prose mt-2">
                  {job.paragraphs.map((p) => <p key={p}>{p}</p>)}
                </div>
              )}
            </Reveal>
          ))}
        </Timeline>
    </section>
  );
}
