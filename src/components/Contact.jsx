import Reveal, { SectionHeading } from './Reveal.jsx';
import { profile } from '../data/content.js';

export default function Contact() {
  return (
    <section id="contact" className="s-con">
      <div className="mx-auto max-w-3xl px-6 sm:px-10 pt-28 pb-16">
        <SectionHeading>Contact</SectionHeading>
        <Reveal as="p" delay={0.05} className="mt-8 font-serif text-xl">Email me at</Reveal>
        <Reveal
          as="a"
          delay={0.1}
          href={`mailto:${profile.email}`}
          className="u block mt-1 text-2xl sm:text-4xl font-semibold tracking-tight break-all sm:break-normal"
        >
          {profile.email}
        </Reveal>
        <Reveal as="p" delay={0.15} className="mt-8 font-serif text-xl">
          <a className="u" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <span className="muted mx-2">·</span>
          <a className="u" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </Reveal>
        <footer className="mt-24 text-sm muted">© {new Date().getFullYear()} {profile.name}</footer>
      </div>
    </section>
  );
}
