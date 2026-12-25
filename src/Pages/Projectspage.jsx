import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import ProjectsSection from '../Components/ProjectsSection';

const Projectspage = ({ onOpenProject }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 mb-4">
        <Link
          to="/"
          className="editorial-link text-xs uppercase tracking-[0.22em]"
          style={{ color: 'var(--fg-muted)' }}
        >
          <FiArrowLeft size={14} style={{ color: 'var(--accent)' }} /> Return Home
        </Link>
      </div>
      <ProjectsSection onOpenProject={onOpenProject} pinned={false} />
    </div>
  );
};

export default Projectspage;
