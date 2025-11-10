import { useState } from 'react'
import '../css/styles.css'
import { TypeAnimation } from 'react-type-animation';
import { put } from "@vercel/blob";

function AboutPage() {
    const imageURL = "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/me.png";
    const clientId = import.meta.env.spotify
    const code = undefined;

    if (!clientId) {
        console.log("Key not found");
    }


    return (
        <div className="page-container with-navbar-offset">
            <div className='narrow-column'>
                <div className='text-alignment'>
                    <h1>
                        Kai Quach
                    </h1>
                    <h2>
                        Software Engineer
                    </h2>
                </div>
                <p>
                    I'm Kai Quach, an undergraduate student in Computer Science with a minor in Cybersecurity at Iowa
                    State University. My current focus in my career is software engineering and cybersecurity, but I'd love to learn more about
                    embedded systems. Right now, I am strengthening my skills in backend development while slowly expanding that into
                    full-stack work, especially improving my frontend skills to become more versatile.
                </p>
                <p>
                    Beyond my academics and technical work, I love playing video games, badminton, hanging out with my family, and finding new hobbies!
                </p>
                <p>
                    On this site, you'll find information on what I've done so far career-wise, along with some things I added for fun :D
                </p>
            </div>
            <div className='narrow-column image-column'>
                <figure className='polaroid'>
                    <img src={imageURL} alt='Picture of Kai'/>
                    <figcaption> 
                        <TypeAnimation
                            sequence={[
                                'Probably sleeping',
                                5000,
                                'Probably eating',
                                5000,
                                'Probably playing games',
                                5000,
                                'Probably coding',
                                5000,
                                'Probably listening to music',
                                5000
                            ]}
                            speed={20}
                            repeat={Infinity}
                            />
                    </figcaption>
                </figure>
            </div>
        </div>

    )
}

export default AboutPage