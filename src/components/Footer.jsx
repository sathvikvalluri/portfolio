import { openEmail, profile } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="w-full mx-auto max-w-5xl px-6 sm:px-10 py-10 mt-20 border-t border-[var(--line)] flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-sm muted">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p className="flex gap-5">
        <a className="hover:text-[var(--fg)]" href="#email" onClick={openEmail}>Email</a>
        <a className="hover:text-[var(--fg)]" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="hover:text-[var(--fg)]" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      </p>
    </footer>
  );
}
