import Reveal, { SectionHeading } from './Reveal.jsx';
import { intro } from '../data/content.js';

export default function Intro() {
  return (
    <section id="intro" className="s-intro">
      <div className="mx-auto max-w-3xl px-6 sm:px-10 py-28">
        <SectionHeading>Intro</SectionHeading>
        <div className="prose-serif mt-8">
          {intro.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 0.11}>{p}</Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
