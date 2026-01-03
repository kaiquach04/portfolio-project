import { useState, useMemo } from 'react'
import '../css/styles.css'
import '../css/projects.css'
import { Link, useLocation } from "react-router-dom";
const buttonColors = [
  { border: "#000000ff", text: "#000000ff" },
];
function ProjectsPage() {

    const [hoveredItem, setHoveredItem] = useState(null);
    const projects = useMemo(
        () => [
            { title: "Project 1", description: "Example project", gitLink: "", img: "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/patr.jpg", href: "/project-1"},
            { title: "Project 2", description: "Example project", gitLink: "", img: "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/patr.jpg", href: "/project-2"},
            { title: "Project 3", description: "Example project", gitLink: "", img: "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/patr.jpg", href: "/project-3"},
            { title: "Project 4", description: "Example project", gitLink: "", img: "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/patr.jpg", href: "/project-4"},
        ],
        []
    );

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
                                style={{
                                    color: isHighlighted ? colors.text : '#000000ff'
                                }}
                            >
                                <img src={n.img} />
                                <h3>{n.title}</h3>
                                <p>{n.description}</p>
                            </Link>
                        </div>
                        );
                    })}
                </div>
        </div>

    )
}

export default ProjectsPage