import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus } from 'react-icons/fi';
import { SKILL_LAYERS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const SkillsSection = () => {
  const [openId, setOpenId] = useState(SKILL_LAYERS[0].id);
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.skill-row', {
          y: 24,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.skills-list',
            start: 'top 88%',
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 sm:py-32 px-5 sm:px-10 lg:px-14 relative">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] mb-4" style={{ color: 'var(--accent)' }}>
              Skills &amp; Stack
            </p>
            <h2 className="font-serif font-normal text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.96] tracking-[-0.02em]">
              What I <em className="italic">build with</em>
            </h2>
          </div>
          <p className="text-sm sm:text-base max-w-md" style={{ color: 'var(--fg-muted)' }}>
            Select any category below to view the technologies and projects behind it.
          </p>
        </div>

        {/* Lookbook Accordion */}
        <div className="skills-list border-y divide-y" style={{ borderColor: 'var(--hairline)' }}>
          {SKILL_LAYERS.map((layer, idx) => {
            const isOpen = openId === layer.id;
            return (
              <div key={layer.id} className="skill-row" style={{ borderColor: 'var(--hairline)' }}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : layer.id)}
                  aria-expanded={isOpen}
                  className="w-full py-8 sm:py-10 flex items-center justify-between gap-6 text-left group"
                >
                  <div className="flex items-baseline gap-6 sm:gap-10 min-w-0">
                    <span
                      className="font-serif italic text-2xl sm:text-3xl shrink-0"
                      style={{ color: isOpen ? 'var(--accent)' : 'var(--fg-muted)' }}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-none transition-transform duration-300 group-hover:translate-x-2">
                      {layer.label}
                    </span>
                  </div>

                  <span
                    className="w-11 h-11 rounded-full border flex items-center justify-center shrink-0 transition-colors"
                    style={{
                      borderColor: isOpen ? 'var(--accent)' : 'var(--hairline)',
                      color: isOpen ? 'var(--accent)' : 'var(--fg-muted)',
                    }}
                  >
                    {isOpen ? <FiMinus size={18} /> : <FiPlus size={18} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pl-0 sm:pl-16 lg:pl-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <p className="lg:col-span-4 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                          {layer.summary}
                        </p>

                        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                          {layer.skills.map((skill) => (
                            <div
                              key={skill.name}
                              className="pb-4 border-b"
                              style={{ borderColor: 'var(--hairline)' }}
                            >
                              <div className="flex items-baseline justify-between gap-2 mb-1">
                                <h3 className="font-serif text-2xl">{skill.name}</h3>
                                <span className="text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
                                  {skill.usedIn.length} {skill.usedIn.length === 1 ? 'project' : 'projects'}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm" style={{ color: 'var(--fg-muted)' }}>
                                {skill.note}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
