import { useState } from 'react'
import '../css/styles.css'

function AboutPage() {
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
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam  efficitur massa sed placerat viverra. 
                    Morbi tristique erat ac sem  rhoncus, eu maximus ante porttitor. Vestibulum a massa vitae diam semper molestie. 
                    Ut pretium tristique consectetur. Praesent finibus ante  magna, ut sollicitudin dui mollis sed. Pellentesque ac ornare metus.  
                    Fusce laoreet nibh at iaculis lobortis. Pellentesque imperdiet commodo  sem, eget lobortis diam. 
                </p>
                <p>
                    In hac habitasse platea dictumst. Vestibulum  posuere ipsum sollicitudin pulvinar aliquet. Donec congue, dui id  
                    vestibulum maximus, sapien erat tincidunt tellus, eu bibendum nulla  tortor id ante. Vestibulum tellus mi,
                    placerat posuere condimentum eu,  tempus sit amet metus. Nam ligula dolor, malesuada vitae ultrices quis,  
                    iaculis iaculis odio. Phasellus rhoncus imperdiet nunc in faucibus.
                </p>
            </div>
            <div className='narrow-column image-column'>
                <figure className='polaroid'>
                    <img src='../../public/me.png'/>
                    <figcaption> gaueafh </figcaption>
                </figure>
            </div>
        </div>

    )
}

export default AboutPage