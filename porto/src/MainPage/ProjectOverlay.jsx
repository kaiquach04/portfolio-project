import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import "../css/projects.css"
import "../css/styles.css"
import { FaLongArrowAltLeft } from "react-icons/fa";
import { BsBoxArrowUpRight } from "react-icons/bs";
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
  const mediaSrc = project.hoverImg
  const isVideo = !!mediaSrc && /\.(mp4|webm)$/i.test(mediaSrc);
  return (
    <div className="overlay" onClick={handleClose} role="presentation">
      <div className='sheet' onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${project.title} details`}>
        <div className="buttons-header">
          <button href="/projects" type="button" className='close' onClick={handleClose}>
          <FaLongArrowAltLeft className='arrow-icon' size={20}/>
            Back to Projects
          </button>
          <a href={project.gitLink || "#"} target="_blank" type="button"className='github' onClick={handleClose}>Github <BsBoxArrowUpRight size={15} className='box-icon'/></a>
        </div>
        <h1 className='header'>{project.title}</h1>
        <div>
        {isVideo ? (
          <video
            src={mediaSrc}
            poster={project.img}
            autoPlay
            muted
            loop
            playsInline
            controls
            className='image'
          />
        ) : (
          <img
            src={project.img}
            alt={`${project.title} preview`}
            className='image'
          />
        )}
        <p className='long-description'>{project.long_description}</p>
        </div>
      </div>
    </div>
  );
}