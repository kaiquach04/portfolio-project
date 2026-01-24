import React from 'react';
import '../css/experience.css'
import '../css/styles.css'
import { useState, useMemo } from 'react';
import { experienceData } from '../data/experienceData';
import { Link, useLocation } from "react-router-dom";
const buttonColors = [
  { border: "#6F7E6B", text: "#000000ff" },
];

function ExperiencePage() {
    const [hoveredItem, setHoveredItem] = useState(null);
    const location = useLocation();
    const experience = useMemo( () => experienceData, []);

    const experiAccents = experience.map((item, idx) => {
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
                    Experience
                </h1>
            </div>
            <div className='experience-wrapper' onMouseLeave={() => setHoveredItem(null)}>
                {experiAccents.map((n) => {
                    const isHighlighted = n.isHovered;
                    const colors = buttonColors[n.colorIndex];
                    
                    return (
                        <div
                            className='experience-container'
                            onMouseEnter={() => setHoveredItem(n.href)}
                            style={{
                                borderColor: isHighlighted ? colors.border : '#888',
                            }}
                            >
                            <div
                                state={{ backgroundLocation: location }}
                                style= {{
                                    color: isHighlighted ? colors.text : '#000000ff'
                                }}>
                                <h3> {n.title} </h3>
                                <h4> {n.location} </h4>
                                <h4> {n.date} </h4>
                                <p> {n.short_description} </p>
                            </div>
                            <img src={n.img} alt={'${n.title} preview'} />
                        </div>
                    )
                })}

            </div>
        </div>
    )
}

export default ExperiencePage;