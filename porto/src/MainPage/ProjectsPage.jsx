import { useState, useMemo } from 'react'
import '../css/styles.css'
import '../css/projects.css'
import { Link, useLocation } from "react-router-dom";
import { projectsData } from '../data/projectsData';
const buttonColors = [
  { border: "#6F7E6B", text: "#000000ff" },
];

function ProjectsPage() {
    const [hoveredItem, setHoveredItem] = useState(null);
    const location = useLocation();
    const projects = useMemo( () => projectsData, []);

    const projAccents = projects.map((item, idx) => {
        const colorIndex = idx % buttonColors.length;
        return {
            ...item,
            colorIndex,
            isHovered: hoveredItem === item.href,
        }
    })

    return (
        <div className="container-max-width with-navbar-offset">
                <div className='text-alignment'>
                    <h1>
                        Projects
                    </h1>
                </div>
                <div className='projects-wrapper' onMouseLeave={() => setHoveredItem(null)}>
                    {projAccents.map((n) => {
                        const isHighlighted = n.isHovered;
                        const colors = buttonColors[n.colorIndex];

                        return (
                        <div 
                            key={n.href}
                            className='project-container'
                            onMouseEnter={() => setHoveredItem(n.href)}
                            style={{
                                borderColor: isHighlighted ? colors.border : '#888',
                            }}
                        >
                            <Link
                                to={n.href}
                                state={{ backgroundLocation: location }}
                                style={{
                                    color: isHighlighted ? colors.text : '#000000ff'
                                }}
                            >
                                {n.hoverImg ? (
                                    <video
                                      src={n.hoverImg}
                                      muted
                                      loop
                                      playsInline
                                      poster={n.img}
                                      onMouseEnter={e => e.currentTarget.play()}
                                      onMouseLeave={e => e.currentTarget.pause()}
                                      style={{ width: '100%', borderRadius: 25, display: 'block' }}
                                    />
                                ) : (
                                    <img
                                        src={isHighlighted && n.hoverImg ? n.hoverImg : n.img}
                                        alt={`${n.title} preview`}
                                    />
                                )
                                }
                                <h3>{n.title}</h3>
                                <p>{n.short_description}</p>
                            </Link>
                        </div>
                        );
                    })}
                </div>
        </div>

    )
}

export default ProjectsPage