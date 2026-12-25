import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import ProjectInspector from './Components/ProjectInspector';
import Home from './Pages/Home';
import About from './Pages/About';
import Projectspage from './Pages/Projectspage';
import { PROFILE, PROJECTS } from './data/portfolioData';

const App = () => {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('darkMode');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [activeProject, setActiveProject] = useState(null);
  const [toast, setToast] = useState('');
  const progressRef = useRef(null);
  const location = useLocation();

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('darkMode', String(darkMode));
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useLayoutEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const id = location.hash.slice(1);
      setTimeout(() => {
        ScrollTrigger.refresh();
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    } else {
      setTimeout(() => ScrollTrigger.refresh(), 80);
    }
  }, [location.pathname, location.hash]);

  const handleToggleTheme = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  const handleDownloadCV = useCallback(() => {
    const link = document.createElement('a');
    link.href = PROFILE.cv;
    link.download = 'Majid_FullStack_Developer_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloading curriculum vitae');
  }, [showToast]);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.displayEmail).catch(() => {});
    }
    showToast(`Copied ${PROFILE.displayEmail}`);
  }, [showToast]);

  const handleStepProject = useCallback(
    (dir) => {
      if (!activeProject) return;
      const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
      const next = (idx + dir + PROJECTS.length) % PROJECTS.length;
      setActiveProject(PROJECTS[next]);
    },
    [activeProject]
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const bar = progressRef.current;
    if (!bar) return;
    const tween = gsap.to(bar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
      },
    });
    return () => tween.kill();
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Global top reading progress bar */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[70] origin-left pointer-events-none"
        style={{ backgroundColor: 'var(--accent)', transform: 'scaleX(0)' }}
      />
      {/* Subtle film grain */}
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar darkMode={darkMode} onToggleTheme={handleToggleTheme} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                darkMode={darkMode}
                onOpenProject={setActiveProject}
                onDownloadCV={handleDownloadCV}
                onCopyEmail={handleCopyEmail}
              />
            }
          />
          <Route path="/about" element={<About onDownloadCV={handleDownloadCV} />} />
          <Route
            path="/projects"
            element={<Projectspage onOpenProject={setActiveProject} />}
          />
          <Route
            path="*"
            element={
              <Home
                darkMode={darkMode}
                onOpenProject={setActiveProject}
                onDownloadCV={handleDownloadCV}
                onCopyEmail={handleCopyEmail}
              />
            }
          />
        </Routes>
      </main>

      <Footer />

      <ProjectInspector
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPrev={() => handleStepProject(-1)}
        onNext={() => handleStepProject(1)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[90] px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] shadow-2xl border"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--accent)',
            color: 'var(--fg)',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
};

export default App;
