import '../css/education.css'
import '../css/styles.css'
import { useState, useMemo } from 'react';
import { educationData } from '../data/educationData';
import { Link, useLocation } from "react-router-dom";
const buttonColors = [
  { border: "#6F7E6B", text: "#000000ff" },
];

function EducationPage(){
    const [hoveredItem, setHoveredItem] = useState(null);
    const location = useLocation();
    const edu = useMemo(() => educationData, []);

    const eduAccents = edu.map((item, idx) => {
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
                    Education
                </h1>
            </div>
            <div className='education-wrapper' onMouseLeave={() => setHoveredItem(null)}>
                {eduAccents.map((n) => {
                    const isHighlighted = n.isHovered;
                    const colors = buttonColors[n.colorIndex];

                    return (
                        <div
                            className='education-container'
                            onMouseEnter={() => setHoveredItem(n.href)}
                            style={{
                                borderColor: isHighlighted ? colors.border : '#888',
                            }}
                        >
                            <div
                                state={{ backgroundLocation: location }}
                                style= {{
                                    color: isHighlighted ? colors.text: '#000000ff'
                                }}>
                                <h3> {n.title} </h3>
                                <h4> {n.degree} </h4>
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

export default EducationPage;