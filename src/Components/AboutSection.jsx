import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link, useLocation } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import { PROFILE, EXPERIENCE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef(null);
  const location = useLocation();
  const isAboutPage = location.pathname === '/about';

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.about-portrait',
          { y: 24, scale: 0.96 },
          {
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.about-portrait',
              start: 'top 88%',
              once: true,
            },
          }
        );

        gsap.from('.about-story-item', {
          y: 22,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.about-story',
            start: 'top 88%',
            once: true,
          },
        });

        gsap.utils.toArray('.exp-row').forEach((row, idx) => {
          gsap.fromTo(
            row,
            { x: idx % 2 === 0 ? -30 : 30 },
            {
              x: 0,
              duration: 0.75,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: row,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 sm:py-36 px-5 sm:px-10 lg:px-14 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
        {/* Left: Sculptural Arch Portrait */}
        <div className="about-portrait lg:col-span-5 lg:sticky lg:top-28">
          <div className="max-w-md mx-auto lg:mx-0">
            <div
              className="arch-frame overflow-hidden aspect-[4/5] shadow-2xl border"
              style={{ borderColor: 'var(--hairline)', backgroundColor: 'var(--bg-soft)' }}
            >
              <img
                src={PROFILE.avatar}
                alt="Abdul Majid, Software Engineer"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--fg-muted)' }}>
              <span>Portrait · Jamshoro</span>
              <span style={{ color: 'var(--accent)' }}>B.E. &apos;27</span>
            </div>
          </div>
        </div>

        {/* Right: Narrative & Experience */}
        <div className="lg:col-span-7 space-y-16">
          <div className="about-story space-y-6">
            <p className="about-story-item text-xs uppercase tracking-[0.28em]" style={{ color: 'var(--accent)' }}>
              About Me
            </p>
            <h2 className="about-story-item font-serif font-normal text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[1.02] tracking-[-0.02em]">
              Engineering with an eye for <em className="italic">clarity</em>.
            </h2>
            <p className="about-story-item text-base sm:text-lg leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
              {PROFILE.bio}
            </p>
            <div className="about-story-item pt-2">
              {isAboutPage ? (
                <Link
                  to="/#education-contact"
                  className="editorial-link text-xs uppercase tracking-[0.22em]"
                  style={{ color: 'var(--fg)' }}
                >
                  Get In Touch <FiArrowUpRight size={14} style={{ color: 'var(--accent)' }} />
                </Link>
              ) : (
                <Link
                  to="/about"
                  className="editorial-link text-xs uppercase tracking-[0.22em]"
                  style={{ color: 'var(--fg)' }}
                >
                  Read Full Story <FiArrowUpRight size={14} style={{ color: 'var(--accent)' }} />
                </Link>
              )}
            </div>
          </div>

          {/* Hairline Experience List */}
          <div className="pt-4">
            <p className="text-xs uppercase tracking-[0.28em] mb-8" style={{ color: 'var(--accent)' }}>
              Experience
            </p>
            <div className="border-t divide-y" style={{ borderColor: 'var(--hairline)' }}>
              {EXPERIENCE.map((item) => (
                <div
                  key={item.id}
                  className="exp-row py-8 space-y-3 will-change-transform"
                  style={{ borderColor: 'var(--hairline)' }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <h3 className="font-serif text-3xl sm:text-4xl">
                      {item.company}
                    </h3>
                    <span className="text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--fg-muted)' }}>
                      {item.period}
                    </span>
                  </div>
                  <div className="font-serif italic text-xl" style={{ color: 'var(--accent)' }}>
                    {item.role} · {item.mode}
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed max-w-2xl" style={{ color: 'var(--fg-muted)' }}>
                    {item.summary}
                  </p>
                  <div className="pt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs uppercase tracking-[0.16em]" style={{ color: 'var(--fg-muted)' }}>
                    {item.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
