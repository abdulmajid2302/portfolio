import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowDown, FiArrowUpRight, FiPause, FiPlay } from 'react-icons/fi';
import HeroScene from './HeroScene';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = ({ darkMode, onDownloadCV }) => {
  const sectionRef = useRef(null);
  const [motionPaused, setMotionPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setMotionPaused(mq.matches);
    const onChange = (e) => setMotionPaused(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (motionPaused) return;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.hero-reveal', {
          y: 38,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        // Directional scroll-linked split of Abdul <-> Majid
        gsap.to('.hero-word-left', {
          x: -95,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });

        gsap.to('.hero-word-right', {
          x: 95,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });

        gsap.to('.hero-sub-drift', {
          y: 50,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [motionPaused]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`relative min-h-screen flex flex-col justify-between overflow-hidden pt-28 pb-10 px-5 sm:px-10 lg:px-14 ${
        motionPaused ? 'motion-paused' : ''
      }`}
    >
      {/* Ambient studio glows */}
      <div
        className="pointer-events-none absolute top-[-12%] left-[20%] w-[52vw] h-[52vw] max-w-[760px] max-h-[760px] rounded-full blur-[140px] opacity-20"
        style={{ backgroundColor: 'var(--accent-warm)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-18%] right-[8%] w-[46vw] h-[46vw] max-w-[680px] max-h-[680px] rounded-full blur-[140px] opacity-15"
        style={{ backgroundColor: 'var(--accent)' }}
        aria-hidden="true"
      />

      {/* Full-bleed 3D Liquid-Chrome Sculpture Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        {!isMobile ? (
          <div className="w-full h-full opacity-95">
            <HeroScene darkMode={darkMode} paused={motionPaused} />
          </div>
        ) : (
          <div
            className="w-72 h-72 rounded-full blur-[2px] opacity-40"
            style={{
              background:
                'radial-gradient(circle at 30% 30%, var(--accent), var(--accent-warm) 58%, transparent 80%)',
            }}
          />
        )}
      </div>

      {/* Top Edition Metadata */}
      <div
        className="hero-reveal relative z-10 max-w-[1440px] mx-auto w-full flex items-center justify-between text-xs uppercase tracking-[0.22em]"
        style={{ color: 'var(--fg-muted)' }}
      >
        <div className="flex items-center gap-3">
          <span
            className="w-2 h-2 rounded-full breathing-dot"
            style={{ backgroundColor: 'var(--accent-warm)' }}
          />
          <span>Available for select roles &amp; collaborations</span>
        </div>

        <button
          type="button"
          onClick={() => setMotionPaused((p) => !p)}
          aria-label={motionPaused ? 'Play sculpture animation' : 'Pause sculpture animation'}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] tracking-[0.18em] transition-opacity hover:opacity-80"
          style={{ borderColor: 'var(--hairline)', color: 'var(--fg)' }}
        >
          {motionPaused ? <FiPlay size={11} /> : <FiPause size={11} />}
          <span>{motionPaused ? 'Play' : 'Still'}</span>
        </button>
      </div>

      {/* Centerpiece Giant Editorial Typography */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full flex-1 flex flex-col items-center justify-center text-center py-12">
        <p
          className="hero-reveal text-xs sm:text-sm uppercase tracking-[0.34em] mb-6"
          style={{ color: 'var(--accent)' }}
        >
          Software Engineer &amp; Full Stack Craftsman
        </p>

        <h1 className="hero-reveal font-serif font-normal leading-[0.86] tracking-[-0.03em] text-[clamp(4.2rem,14.5vw,13.5rem)] select-none flex flex-wrap items-baseline justify-center gap-x-[0.22em]">
          <span className="hero-word-left inline-block will-change-transform">Abdul</span>
          <em
            className="hero-word-right italic inline-block will-change-transform"
            style={{ color: 'var(--accent)' }}
          >
            Majid
          </em>
        </h1>

        <p
          className="hero-reveal hero-sub-drift mt-8 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed"
          style={{ color: 'var(--fg-muted)' }}
        >
          Shaping thoughtful digital products from clean interfaces to reliable full-stack systems, based in {PROFILE.location}.
        </p>

        <div className="hero-reveal mt-10 flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-[0.22em]">
          <a
            href="#projects"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-medium transition-transform duration-300 hover:-translate-y-0.5 shadow-xl"
            style={{ backgroundColor: 'var(--fg)', color: 'var(--bg)' }}
          >
            <span>Selected Works</span>
            <FiArrowUpRight size={15} />
          </a>

          <button
            type="button"
            onClick={onDownloadCV}
            className="editorial-link py-2 text-xs uppercase tracking-[0.22em]"
            style={{ color: 'var(--fg)' }}
          >
            Curriculum Vitae
          </button>
        </div>
      </div>

      {/* Bottom Scroll Seal + Edition Marker */}
      <div className="hero-reveal relative z-10 max-w-[1440px] mx-auto w-full flex items-end justify-between">
        <div className="hidden sm:block text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--fg-muted)' }}>
          <div>Portfolio Edition</div>
          <div className="mt-1" style={{ color: 'var(--fg)' }}>Volume 02 · 2026</div>
        </div>

        <a
          href="#manifesto"
          aria-label="Scroll to manifesto"
          className="group relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center mx-auto sm:mx-0"
        >
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full spin-very-slow"
            aria-hidden="true"
          >
            <defs>
              <path
                id="sealCircle"
                d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
              />
            </defs>
            <text
              fill="currentColor"
              fontSize="8.5"
              letterSpacing="3.4"
              style={{ color: 'var(--fg-muted)' }}
            >
              <textPath href="#sealCircle">
                SCROLL TO EXPLORE • SCROLL •
              </textPath>
            </text>
          </svg>
          <FiArrowDown
            size={18}
            className="transition-transform duration-300 group-hover:translate-y-1"
            style={{ color: 'var(--accent)' }}
          />
        </a>

        <div className="hidden sm:block text-right text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--fg-muted)' }}>
          <div>MUET Software Eng.</div>
          <div className="mt-1" style={{ color: 'var(--fg)' }}>Jamshoro, PK</div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
