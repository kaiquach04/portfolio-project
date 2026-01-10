import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import "../css/projects.css"

export default function ProjectOverlay() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const project = projectsData.find(p => p.href.endsWith(slug));

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') navigate(-1); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

  if (!project) {
    navigate('/projects', { replace: true });
    return null;
  }

  const handleClose = () => navigate(-1);

  return (
    <div className="overlay" onClick={handleClose} role="presentation">
      <button className='close' onClick={handleClose}>Close</button>
      <div className='sheet' onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${project.title} details`}>
        <img src={project.img} alt={`${project.title} preview`} className='image' />
        <h2 className='header'>{project.title}</h2>
        <p className='meta'>{project.description}</p>
        <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
          <a href={project.gitLink || '#'} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>GitHub</a>
          <a href="#" style={{ textDecoration: 'underline' }}>Live Demo</a>
          <a href="/projects" style={{ textDecoration: 'underline' }}>Back to Projects</a>
        </div>
      </div>
    </div>
  );
}