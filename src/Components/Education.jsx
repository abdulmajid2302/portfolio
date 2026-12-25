import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUpRight, FiCopy, FiCheck } from 'react-icons/fi';
import { EDUCATION, PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const Education = ({ onCopyEmail }) => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState({ text: '', type: '' });
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.edu-row', {
          x: -36,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.edu-list',
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from('.contact-reveal', {
          y: 34,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-block',
            start: 'top 82%',
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ text: '', type: '' });

    try {
      const res = await fetch(PROFILE.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus({
          text: 'Thank you. Your message has been sent and I will reply soon.',
          type: 'success',
        });
        setForm({ name: '', email: '', message: '' });
      } else {
        throw new Error(data.error || 'Failed to send message');
      }
    } catch (err) {
      setStatus({
        text: err.message || 'Unable to send right now. Please write to me directly via email.',
        type: 'error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="education-contact" ref={sectionRef} className="py-24 sm:py-36 px-5 sm:px-10 lg:px-14 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto space-y-28">
        {/* Academic Chapters */}
        <div>
          <p className="text-xs uppercase tracking-[0.28em] mb-5" style={{ color: 'var(--accent)' }}>
            Education
          </p>
          <h2 className="font-serif font-normal text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.98] tracking-[-0.02em] mb-12">
            Academic <em className="italic">background</em>
          </h2>

          <div className="edu-list border-t divide-y" style={{ borderColor: 'var(--hairline)' }}>
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="edu-row py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline will-change-transform"
                style={{ borderColor: 'var(--hairline)' }}
              >
                <div className="md:col-span-3 text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                  {edu.period}
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-serif text-3xl leading-tight">{edu.degree}</h3>
                  <p className="font-serif italic text-lg mt-1" style={{ color: 'var(--fg-muted)' }}>
                    {edu.institution}
                  </p>
                </div>
                <div className="md:col-span-4 text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                  {edu.details}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Invitation */}
        <div className="contact-block grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 pt-10">
          <div className="contact-reveal lg:col-span-6 space-y-8">
            <p className="text-xs uppercase tracking-[0.28em]" style={{ color: 'var(--accent)' }}>
              Contact
            </p>
            <h2 className="font-serif font-normal text-[clamp(3rem,6.5vw,5.8rem)] leading-[0.94] tracking-[-0.025em]">
              Let&apos;s build something <em className="italic" style={{ color: 'var(--accent)' }}>great together.</em>
            </h2>
            <p className="text-base sm:text-lg max-w-lg leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
              Open to full-stack engineering roles, internships, and freelance projects worldwide.
            </p>

            <div className="space-y-4 pt-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full border text-sm transition-all hover:-translate-y-0.5"
                style={{ borderColor: 'var(--hairline-strong)', color: 'var(--fg)' }}
              >
                <span>{PROFILE.displayEmail}</span>
                {copied ? <FiCheck style={{ color: 'var(--accent)' }} /> : <FiCopy size={14} className="opacity-65" />}
              </button>

              <div className="text-sm" style={{ color: 'var(--fg-muted)' }}>
                {PROFILE.phone} · {PROFILE.location}
              </div>
            </div>
          </div>

          {/* Clean Form with Realistic Placeholders */}
          <form onSubmit={handleSubmit} className="contact-reveal lg:col-span-6 space-y-8">
            {status.text && (
              <div
                role="status"
                className="py-3 px-5 rounded-2xl border text-sm"
                style={{
                  borderColor: status.type === 'success' ? 'var(--accent)' : '#e86f4a',
                  color: status.type === 'success' ? 'var(--accent)' : '#e86f4a',
                }}
              >
                {status.text}
              </div>
            )}

            <label className="block space-y-2 border-b pb-3" style={{ borderColor: 'var(--hairline-strong)' }}>
              <span className="text-[11px] uppercase tracking-[0.24em]" style={{ color: 'var(--fg-muted)' }}>
                Your Name
              </span>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Abdul Majid"
                className="w-full bg-transparent text-lg outline-none placeholder:opacity-40"
                style={{ color: 'var(--fg)' }}
              />
            </label>

            <label className="block space-y-2 border-b pb-3" style={{ borderColor: 'var(--hairline-strong)' }}>
              <span className="text-[11px] uppercase tracking-[0.24em]" style={{ color: 'var(--fg-muted)' }}>
                Email Address
              </span>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="example@gmail.com"
                className="w-full bg-transparent text-lg outline-none placeholder:opacity-40"
                style={{ color: 'var(--fg)' }}
              />
            </label>

            <label className="block space-y-2 border-b pb-3" style={{ borderColor: 'var(--hairline-strong)' }}>
              <span className="text-[11px] uppercase tracking-[0.24em]" style={{ color: 'var(--fg-muted)' }}>
                Message
              </span>
              <textarea
                name="message"
                required
                rows={3}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Hi Majid, I would like to discuss a project or role with you."
                className="w-full bg-transparent text-lg outline-none resize-none placeholder:opacity-40"
                style={{ color: 'var(--fg)' }}
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-xs uppercase tracking-[0.24em] font-medium transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60 shadow-xl"
              style={{ backgroundColor: 'var(--fg)', color: 'var(--bg)' }}
            >
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              <FiArrowUpRight size={15} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Education;
