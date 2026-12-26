import { Code, FileText, GraduationCap, Mail, MapPin } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons.jsx';
import { education, openEmail, profile, skills } from '../data/content.js';

const links = [
  { label: 'Email', href: '#email', onClick: openEmail, icon: <Mail className="w-4 h-4" aria-hidden="true" />, primary: true },
  { label: 'GitHub', href: profile.github, icon: <GithubIcon className="w-4 h-4" />, external: true },
  { label: 'LinkedIn', href: profile.linkedin, icon: <LinkedinIcon className="w-4 h-4" />, external: true },
  { label: 'Resume', href: profile.resumePdf, icon: <FileText className="w-4 h-4" aria-hidden="true" />, external: true },
];

/** Purdue Motion P beside the school name. */
function PurdueMark() {
  return (
    <span className="purdue-mark shrink-0">
      <img src="/purdue-p.svg" alt="Purdue University logo" width="298" height="160" />
    </span>
  );
}

function CardTitle({ icon, children }) {
  return (
    <h2 className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
      <span className="ac">{icon}</span>
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 sm:px-10">
      {/* Intro on the left, photo on the right */}
      <section className="pt-12 sm:pt-20 pb-16 grid gap-10 md:grid-cols-[1fr_auto] md:items-center md:gap-16">
        <div className="order-2 md:order-1">
          <Reveal as="p" className="text-xs font-semibold uppercase tracking-[0.18em] ac">
            Computer Engineering · Purdue University
          </Reveal>
          <Reveal as="h1" delay={0.05} className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight">
            {profile.name}
          </Reveal>
          <Reveal as="p" delay={0.1} className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-[#d4d4d8]">
            {profile.bio}
          </Reveal>
          <Reveal as="p" delay={0.15} className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.95rem] muted">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              {profile.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              {profile.graduation}
            </span>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={l.onClick}
                className={`pill${l.primary ? ' pill-primary' : ''}`}
                {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {l.icon}
                {l.label}
              </a>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="order-1 md:order-2">
          <div className="photo-frame w-40 h-40 sm:w-56 sm:h-56">
            <img src={profile.photo} alt={profile.name} width="400" height="400" className="w-full h-full object-cover" />
          </div>
        </Reveal>
      </section>

      {/* Skills and education, each in its own card */}
      <section className="grid gap-6 md:grid-cols-2">
        <Reveal className="card p-6 sm:p-7">
          <CardTitle icon={<Code className="w-5 h-5" aria-hidden="true" />}>Skills</CardTitle>
          <div className="mt-5 space-y-5">
            {skills.map((group) => (
              <div key={group.label}>
                <p className="text-xs uppercase tracking-[0.12em] muted mb-2">{group.label}</p>
                <div className="flex flex-wrap gap-2">
                  {group.text.split(/,\s*(?![^()]*\))/).map((s) => <span key={s} className="chip">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="card p-6 sm:p-7">
          <CardTitle icon={<GraduationCap className="w-5 h-5" aria-hidden="true" />}>Education</CardTitle>
          <div className="mt-5 flex items-center gap-4">
            <PurdueMark />
            <div>
              <p className="font-semibold leading-tight">{education.school}</p>
              <p className="mt-0.5 text-[0.95rem] text-[#d4d4d8]">{education.degree}</p>
            </div>
          </div>
          <p className="mt-3 text-sm muted">{education.dates} · {education.gpa}</p>

          <dl className="mt-5">
            {education.details.map((d) => (
              <div key={d.label} className="grid gap-2 py-3.5 border-t border-[var(--line)]">
                <dt className="text-xs uppercase tracking-[0.12em] muted">{d.label}</dt>
                <dd className="flex flex-wrap gap-2">
                  {d.items.map((item) => <span key={item} className="chip chip-soft">{item}</span>)}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>
    </div>
  );
}
