import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiDownload } from 'react-icons/fi';
import AboutSection from '../Components/AboutSection';
import SkillsSection from '../Components/SkillsSection';
import { EDUCATION } from '../data/portfolioData';

const About = ({ onDownloadCV }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 flex flex-wrap items-center justify-between gap-4 mb-6">
        <Link
          to="/"
          className="editorial-link text-xs uppercase tracking-[0.22em]"
          style={{ color: 'var(--fg-muted)' }}
        >
          <FiArrowLeft size={14} style={{ color: 'var(--accent)' }} /> Return Home
        </Link>

        <button
          type="button"
          onClick={onDownloadCV}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.2em]"
          style={{ backgroundColor: 'var(--fg)', color: 'var(--bg)' }}
        >
          <FiDownload size={13} /> Curriculum Vitae
        </button>
      </div>

      <AboutSection />
      <SkillsSection />

      <section className="px-5 sm:px-10 lg:px-14 py-16">
        <div className="max-w-[1440px] mx-auto">
          <p className="text-xs uppercase tracking-[0.28em] mb-4" style={{ color: 'var(--accent)' }}>
            Education
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl mb-10">Academic Timeline</h2>
          <div className="border-t divide-y" style={{ borderColor: 'var(--hairline)' }}>
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
                style={{ borderColor: 'var(--hairline)' }}
              >
                <div className="md:col-span-3 text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                  {edu.period}
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-serif text-2xl sm:text-3xl">{edu.degree}</h3>
                  <p className="font-serif italic text-lg" style={{ color: 'var(--fg-muted)' }}>
                    {edu.institution}
                  </p>
                </div>
                <div className="md:col-span-4 text-sm font-light" style={{ color: 'var(--fg-muted)' }}>
                  {edu.details}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
