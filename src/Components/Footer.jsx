import { FiArrowUpRight } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t py-14 px-5 sm:px-10 lg:px-14"
      style={{ borderColor: 'var(--hairline)' }}
    >
      <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="font-serif text-2xl">
            Abdul <em className="italic" style={{ color: 'var(--accent)' }}>Majid</em>
          </div>
          <div className="text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--fg-muted)' }}>
            © {year} · {PROFILE.location}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.2em]">
          {PROFILE.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link opacity-80 hover:opacity-100"
              style={{ color: 'var(--fg)' }}
            >
              {s.label} <FiArrowUpRight size={12} style={{ color: 'var(--accent)' }} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
