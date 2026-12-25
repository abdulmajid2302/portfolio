import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

const NAV_LINKS = [
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'Story' },
  { id: 'skills', label: 'Craft' },
  { id: 'education-contact', label: 'Contact' },
];

const Navbar = ({ darkMode, onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleNav = (id) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 pt-4 pointer-events-none">
      <nav
        aria-label="Primary"
        className={`max-w-[1440px] mx-auto pointer-events-auto flex items-center justify-between rounded-full px-5 sm:px-7 h-14 transition-all duration-300 ${
          scrolled ? 'glass-pill shadow-xl' : 'bg-transparent'
        }`}
      >
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-serif text-2xl tracking-tight leading-none"
        >
          A. <em className="italic" style={{ color: 'var(--accent)' }}>Majid</em>
        </Link>

        <div className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="editorial-link text-xs uppercase tracking-[0.22em] transition-opacity hover:opacity-100 opacity-85"
              style={{ color: 'var(--fg)' }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light plaster theme' : 'Switch to midnight velvet theme'}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-[11px] uppercase tracking-[0.18em] transition-opacity hover:opacity-80"
            style={{ borderColor: 'var(--hairline)', color: 'var(--fg)' }}
          >
            {darkMode ? <FiSun size={13} /> : <FiMoon size={13} />}
            <span className="hidden sm:inline">{darkMode ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="md:hidden p-2 rounded-full border"
            style={{ borderColor: 'var(--hairline)', color: 'var(--fg)' }}
          >
            {menuOpen ? <FiX size={16} /> : <FiMenu size={16} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          className="md:hidden max-w-[1440px] mx-auto mt-3 pointer-events-auto rounded-3xl p-6 glass-pill shadow-2xl flex flex-col gap-5"
        >
          {NAV_LINKS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="flex items-baseline justify-between border-b pb-3 text-left"
              style={{ borderColor: 'var(--hairline)' }}
            >
              <span className="font-serif text-3xl italic">{item.label}</span>
              <span className="text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                0{idx + 1}
              </span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
