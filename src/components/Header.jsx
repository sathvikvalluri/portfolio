import { Link, NavLink } from 'react-router-dom';
import { navLinks, profile } from '../data/content.js';

/** Name on the left, page links on the right (below the name on phones). */
export default function Header() {
  return (
    <header className="w-full mx-auto max-w-5xl px-6 sm:px-10 pt-8 pb-4 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <Link to="/" className="text-lg font-semibold tracking-tight">{profile.name}</Link>
      <nav className="nav-bar self-start sm:self-auto text-sm" aria-label="Main">
        {navLinks.map((l) => (
          <NavLink key={l.to} to={l.to} end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
