import { useState } from 'react'
import '../css/styles.css'
import { TypeAnimation } from 'react-type-animation';
import { put } from "@vercel/blob";
function ProjectsPage() {
    const imageURL = "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/me.png";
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