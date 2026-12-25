import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  'Software should feel simple, fast, and human. Built with clean structure, thoughtful motion, and effortless usability.';

const ROW_ONE = [
  'Web Architecture',
  'Interactive Interfaces',
  'Full-Stack Systems',
  'E-Commerce Platforms',
];

const ROW_TWO = [
  'Motion & Craft',
  'RESTful Backends',
  'Responsive Design',
  'Digital Products',
];

const ManifestoSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Word-by-word illumination on scroll (Apple keynote feel)
        gsap.fromTo(
          '.illum-word',
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: '.illum-headline',
              start: 'top 80%',
              end: 'bottom 45%',
              scrub: 0.6,
            },
          }
        );

        // Opposing dual-direction scroll bands
        gsap.fromTo(
          '.drift-track-left',
          { xPercent: 0 },
          {
            xPercent: -22,
            ease: 'none',
            scrollTrigger: {
              trigger: '.drift-bands',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.1,
            },
          }
        );

        gsap.fromTo(
          '.drift-track-right',
          { xPercent: -22 },
          {
            xPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.drift-bands',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.1,
            },
          }
        );

        gsap.from('.manifesto-stat', {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.manifesto-stats',
            start: 'top 85%',
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="py-24 sm:py-36 px-5 sm:px-10 lg:px-14 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="illum-headline max-w-5xl">
          <p
            className="text-xs uppercase tracking-[0.28em] mb-8"
            style={{ color: 'var(--accent)' }}
          >
            Philosophy
          </p>
          <h2 className="font-serif font-normal leading-[1.06] tracking-[-0.02em] text-[clamp(2.4rem,5.8vw,5rem)]">
            {STATEMENT.split(' ').map((word, idx) => (
              <span
                key={idx}
                className={`illum-word inline-block mr-[0.24em] will-change-[opacity] ${
                  word === 'human.' ? 'italic' : ''
                }`}
                style={word === 'human.' ? { color: 'var(--accent)' } : undefined}
              >
                {word}
              </span>
            ))}
          </h2>
        </div>

        {/* Hairline Stats */}
        <div
          className="manifesto-stats mt-20 pt-10 border-t grid grid-cols-2 lg:grid-cols-4 gap-8"
          style={{ borderColor: 'var(--hairline)' }}
        >
          {[
            { num: '06', label: 'Shipped Digital Works' },
            { num: '1.5+', label: 'Years of Experience' },
            { num: '2027', label: 'B.E. Software Eng · MUET' },
            { num: 'MERN', label: 'React · Next · Node · Mongo' },
          ].map((stat) => (
            <div key={stat.label} className="manifesto-stat">
              <div className="font-serif text-5xl sm:text-6xl leading-none" style={{ color: 'var(--accent)' }}>
                {stat.num}
              </div>
              <div className="mt-3 text-xs uppercase tracking-[0.18em]" style={{ color: 'var(--fg-muted)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Opposing GSAP Scroll-Linked Directional Text Bands */}
      <div
        className="drift-bands mt-24 border-y py-8 space-y-4 overflow-hidden select-none"
        style={{ borderColor: 'var(--hairline)' }}
        aria-hidden="true"
      >
        <div className="drift-track-left flex whitespace-nowrap font-serif italic text-4xl sm:text-6xl lg:text-7xl will-change-transform">
          {[...ROW_ONE, ...ROW_ONE, ...ROW_ONE].map((word, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-10 mx-6"
              style={{ color: idx % 2 === 0 ? 'var(--fg)' : 'var(--fg-muted)' }}
            >
              <span>{word}</span>
              <span className="text-2xl not-italic" style={{ color: 'var(--accent)' }}>
                ✦
              </span>
            </span>
          ))}
        </div>

        <div className="drift-track-right flex whitespace-nowrap font-serif text-4xl sm:text-6xl lg:text-7xl will-change-transform">
          {[...ROW_TWO, ...ROW_TWO, ...ROW_TWO].map((word, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-10 mx-6"
              style={{ color: idx % 2 === 0 ? 'var(--fg-muted)' : 'var(--fg)' }}
            >
              <span>{word}</span>
              <span className="text-2xl" style={{ color: 'var(--accent)' }}>
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ManifestoSection;
