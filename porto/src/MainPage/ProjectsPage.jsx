import { useState } from 'react'
import '../css/styles.css'
import { useMemo } from 'react';
function ProjectsPage() {
    const projects = useMemo(
        () => [
            { title: "Project 1", description: "Example project", gitLink: "", img: ""},
            { title: "Project 2", description: "Example project", gitLink: "", img: ""},
        ],
        []
    );

    return (
        <div className="page-container with-navbar-offset">
            <div className='narrow-column'>
                <div className='text-alignment'>
                    <h1>
                        Projects
                    </h1>
                </div>
            
            </div>
        </div>

    )
}

export default ProjectsPage