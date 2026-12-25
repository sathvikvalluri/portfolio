import Reveal from './Reveal.jsx';
import { profile } from '../data/content.js';

export default function Hero() {
  return (
    <section className="s-hero">
      <div className="mx-auto max-w-5xl px-6 sm:px-10 pt-44 pb-28">
        <Reveal
          as="h1"
          className="text-[2.1rem] leading-[1.2] sm:text-5xl sm:leading-[1.18] font-semibold tracking-tight max-w-4xl"
        >
          {profile.headline}
        </Reveal>
        <Reveal delay={0.15} className="mt-24 flex justify-center">
          <div className="relative w-[260px] sm:w-[300px] aspect-[4/5] mr-[18px] mb-[18px]">
            <div className="arch arch-back" aria-hidden="true" />
            <img
              src={profile.photo}
              alt={profile.name}
              width="600"
              height="600"
              className="arch relative w-full h-full object-cover object-top"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
