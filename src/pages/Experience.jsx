import Reveal, { SectionHeading } from '../components/Reveal.jsx';
import { Timeline, TimelineDot } from '../components/Timeline.jsx';
import { experience, involvement } from '../data/content.js';

/** Small logo tile for the organization; falls back to its initials. */
function OrgLogo({ logo }) {
  if (!logo) return null;
  if (logo.src) {
    return (
      <span className={`org-logo${logo.dark ? ' dark' : ''}${logo.full ? ' full' : ''}`}>
        <img src={logo.src} alt="" />
      </span>
    );
  }
  return <span className="org-logo letter" aria-hidden="true">{logo.letters}</span>;
}

function Entry({ job }) {
  const when = job.place ? `${job.date} · ${job.place}` : job.date;
  return (
    <Reveal as="article" className="etl-item">
      <TimelineDot />
      <div className="etl-date">
        <p className="text-sm font-semibold ac">{job.date}</p>
        {job.place && <p className="text-sm muted">{job.place}</p>}
      </div>
      <p className="md:hidden text-sm font-semibold ac mb-1">{when}</p>
      <div className="flex items-start gap-3.5">
        <OrgLogo logo={job.logo} />
        <div className="min-w-0">
          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">{job.title}</h3>
          {job.subtitle && <p className="text-sm muted mt-0.5">{job.subtitle}</p>}
        </div>
      </div>
      {job.bullets && (
        <ul className="list">
          {job.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
      )}
      {job.earlier && (
        <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 py-3">
          <p className="text-sm">
            <span className="muted">Earlier: </span>
            <span className="font-medium">{job.earlier.title}</span>
            <span className="muted"> · {job.earlier.date}</span>
          </p>
          <p className="mt-1 text-[0.95rem] leading-relaxed text-[#d4d4d8]">{job.earlier.text}</p>
        </div>
      )}
    </Reveal>
  );
}

export default function Experience() {
  return (
    <section className="mx-auto max-w-5xl px-6 sm:px-10 pt-12 sm:pt-16">
      <SectionHeading>Experience</SectionHeading>
      <Timeline className="etl mt-16">
        {experience.map((job) => <Entry key={job.title} job={job} />)}
      </Timeline>

      <div className="mt-24">
        <SectionHeading>Leadership &amp; Involvement</SectionHeading>
        <Timeline className="etl mt-16">
          {involvement.map((job) => <Entry key={job.title} job={job} />)}
        </Timeline>
      </div>
    </section>
  );
}
