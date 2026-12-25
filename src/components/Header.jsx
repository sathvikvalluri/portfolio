import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks, profile } from '../data/content.js';

function Bar({ open, onToggle }) {
  return (
    <div className="w-full mx-auto max-w-5xl px-6 sm:px-10 h-24 flex items-center justify-between">
      <a href="#top" className="text-[1.4rem] font-semibold tracking-tight">{profile.name}</a>
      <button
        type="button"
        className="burger py-3 cursor-pointer"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={onToggle}
      >
        <span />
        <span />
      </button>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className="s-hero absolute top-0 inset-x-0 z-50" style={{ background: 'transparent' }}>
        <Bar open={false} onToggle={() => setOpen(true)} />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className="s-hero fixed inset-0 z-[70] flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Bar open onToggle={() => setOpen(false)} />
            <nav className="flex-1 flex flex-col items-center justify-center gap-6 font-serif text-3xl pb-24">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="hover:opacity-70 transition-opacity"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.4 }}
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
