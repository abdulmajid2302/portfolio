import { useEffect, useRef } from 'react';
import {
  FiX,
  FiExternalLink,
  FiGithub,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';

const ProjectInspector = ({ project, onClose, onPrev, onNext }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Light-dismiss fallback when closedby="any" is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="case-study-title"
      onClose={() => onClose()}
      className="w-[min(94vw,1040px)] max-h-[92vh] rounded-[32px] overflow-hidden shadow-2xl"
    >
      {project && (
        <div
          className="w-full max-h-[92vh] flex flex-col rounded-[32px] overflow-hidden border shadow-2xl"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--fg)',
            borderColor: 'var(--hairline-strong)',
          }}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 px-6 sm:px-10 py-5 border-b shrink-0"
            style={{ borderColor: 'var(--hairline)' }}
          >
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-[0.24em] mb-1" style={{ color: 'var(--accent)' }}>
                {project.category} · {project.year}
              </div>
              <h1 id="case-study-title" className="font-serif text-3xl sm:text-4xl leading-none truncate">
                {project.title}
              </h1>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous project"
                className="p-2.5 rounded-full border transition-opacity hover:opacity-75"
                style={{ borderColor: 'var(--hairline)' }}
              >
                <FiChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next project"
                className="p-2.5 rounded-full border transition-opacity hover:opacity-75"
                style={{ borderColor: 'var(--hairline)' }}
              >
                <FiChevronRight size={16} />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="p-2.5 rounded-full border ml-1 transition-opacity hover:opacity-75"
                style={{ borderColor: 'var(--hairline-strong)' }}
              >
                <FiX size={16} />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-10">
            <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: 'var(--bg-soft)' }}>
              <img
                src={project.thumbnail}
                alt={`${project.title} preview`}
                className="w-full h-auto max-h-[480px] object-cover object-top"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-8 space-y-6">
                <div>
                  <h2 className="text-xs uppercase tracking-[0.24em] mb-3" style={{ color: 'var(--accent)' }}>
                    The Story
                  </h2>
                  <p className="text-base sm:text-lg leading-relaxed font-light" style={{ color: 'var(--fg)' }}>
                    {project.description}
                  </p>
                </div>

                <div>
                  <h2 className="text-xs uppercase tracking-[0.24em] mb-3" style={{ color: 'var(--fg-muted)' }}>
                    Behind the Build
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed font-light" style={{ color: 'var(--fg-muted)' }}>
                    {project.architecture}
                  </p>
                </div>
              </div>

              <div className="md:col-span-4 space-y-6 md:border-l md:pl-8" style={{ borderColor: 'var(--hairline)' }}>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] mb-1.5" style={{ color: 'var(--fg-muted)' }}>
                    Role
                  </div>
                  <div className="font-serif italic text-2xl">{project.role}</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] mb-2" style={{ color: 'var(--fg-muted)' }}>
                    Domain
                  </div>
                  <div className="text-sm" style={{ color: 'var(--fg)' }}>{project.domain}</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] mb-3" style={{ color: 'var(--fg-muted)' }}>
                    Crafted With
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full border text-xs"
                        style={{ borderColor: 'var(--hairline)', color: 'var(--fg-muted)' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div
            className="flex flex-col sm:flex-row gap-3 px-6 sm:px-10 py-5 border-t shrink-0"
            style={{ borderColor: 'var(--hairline)' }}
          >
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-xs uppercase tracking-[0.22em] font-medium transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: 'var(--fg)', color: 'var(--bg)' }}
            >
              <FiExternalLink size={14} /> Visit Live Site
            </a>
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full border text-xs uppercase tracking-[0.22em] transition-transform hover:-translate-y-0.5"
              style={{ borderColor: 'var(--hairline-strong)', color: 'var(--fg)' }}
            >
              <FiGithub size={14} /> View Source Code
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
};

export default ProjectInspector;
