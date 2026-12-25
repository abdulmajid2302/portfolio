import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import { PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const ProjectsSection = ({ onOpenProject, pinned = true }) => {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    if (!pinned) return;
    const mm = gsap.matchMedia();

    // Desktop: Pinned GSAP horizontal cinema reel
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const track = trackRef.current;
        if (!track) return;

        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 140);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });

        return () => tween.kill();
      }, wrapperRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [pinned]);

  return (
    <div id="projects" className="relative">
      <section
        ref={wrapperRef}
        className={`relative overflow-hidden ${
          pinned ? 'lg:min-h-screen lg:flex lg:flex-col lg:justify-center py-20 lg:py-0' : 'py-20'
        }`}
      >
      <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-10 lg:px-14 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] mb-3" style={{ color: 'var(--accent)' }}>
            Selected Exhibition
          </p>
          <h2 className="font-serif font-normal text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95] tracking-[-0.02em]">
            Works of <em className="italic">craft</em>
          </h2>
        </div>

        <div className="flex items-center gap-5">
          <p className="text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--fg-muted)' }}>
            {pinned ? 'Scroll to glide across 6 builds →' : `${PROJECTS.length} production builds`}
          </p>
          {pinned && (
            <Link
              to="/projects"
              className="editorial-link text-xs uppercase tracking-[0.2em] font-medium"
              style={{ color: 'var(--fg)' }}
            >
              All Projects <FiArrowUpRight size={14} style={{ color: 'var(--accent)' }} />
            </Link>
          )}
        </div>
      </div>

      {/* Horizontal Pinned Reel */}
      <div
        ref={trackRef}
        className={
          pinned
            ? 'flex gap-7 px-5 sm:px-10 lg:px-14 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-4 lg:pb-0 will-change-transform'
            : 'max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'
        }
      >
        {PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            className={`rounded-[28px] border overflow-hidden flex flex-col group snap-center transition-colors duration-300 ${
              pinned ? 'shrink-0 w-[86vw] sm:w-[460px] lg:w-[540px]' : ''
            }`}
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--hairline)',
            }}
          >
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="block w-full text-left overflow-hidden relative focus:outline-none focus-visible:ring-2"
              aria-label={`Inspect ${project.title}`}
            >
              <div className="aspect-[16/10] overflow-hidden" style={{ backgroundColor: 'var(--bg-soft)' }}>
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <span
                className="font-serif italic text-2xl absolute top-4 left-4 px-3.5 py-1 rounded-full backdrop-blur-md"
                style={{ backgroundColor: 'rgba(11,10,12,0.72)', color: '#d8b98a' }}
              >
                0{idx + 1}
              </span>
            </button>

            <div className="p-6 sm:p-7 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <h3 className="font-serif text-3xl leading-tight">{project.title}</h3>
                  <p className="font-serif italic text-lg mt-0.5" style={{ color: 'var(--accent)' }}>
                    {project.subtitle}
                  </p>
                </div>
                <span className="text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--fg-muted)' }}>
                  {project.year}
                </span>
              </div>

              <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: 'var(--fg-muted)' }}>
                {project.description}
              </p>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs uppercase tracking-[0.16em] mb-5" style={{ color: 'var(--fg-muted)' }}>
                {project.tags.slice(0, 4).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-4 border-t mt-auto" style={{ borderColor: 'var(--hairline)' }}>
                <button
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className="editorial-link text-xs uppercase tracking-[0.22em] font-medium"
                  style={{ color: 'var(--fg)' }}
                >
                  Read Case Study <FiArrowUpRight size={14} style={{ color: 'var(--accent)' }} />
                </button>

                <div className="ml-auto flex items-center gap-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live demo`}
                    className="p-2.5 rounded-full border hover:opacity-75 transition-opacity"
                    style={{ borderColor: 'var(--hairline)', color: 'var(--fg)' }}
                  >
                    <FiExternalLink size={14} />
                  </a>
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code`}
                    className="p-2.5 rounded-full border hover:opacity-75 transition-opacity"
                    style={{ borderColor: 'var(--hairline)', color: 'var(--fg)' }}
                  >
                    <FiGithub size={14} />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Desktop live scroll progress bar */}
      {pinned && (
        <div className="hidden lg:block max-w-[1440px] mx-auto w-full px-14 mt-10">
          <div className="h-[2px] w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--hairline)' }}>
            <div
              ref={progressRef}
              className="h-full origin-left rounded-full"
              style={{
                backgroundColor: 'var(--accent)',
                transform: 'scaleX(0.05)',
              }}
            />
          </div>
        </div>
      )}
      </section>
    </div>
  );
};

export default ProjectsSection;
