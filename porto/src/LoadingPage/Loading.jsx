import { useEffect, useRef } from 'react'
import '../css/styles.css'
import '../css/Circle.css'
import { gsap } from 'gsap'

function Loading() {
    const containerRef = useRef(null)

    useEffect(() => {
        const context = gsap.context(() => {
            const balls = gsap.utils.toArray(".ball");
            balls.forEach((ball, i) => {
                gsap.to(ball, {
                    y: 30,
                    duration: 0.6,
                    yoyo: true,
                    repeat: -1,
                    ease: "sine.inOut",
                    delay: i * 0.2
                })
            })   
    }, containerRef)

    return () => context.revert()
    }, [])

    return (
        <>
            <div className="center-screen">
                <svg viewBox='0 0 200 100' className="bouncing-balls" ref={containerRef} >
                    <circle className="ball green" cx="50" cy="50" r="10"/>
                    <circle className="ball olive" cx="100" cy="50" r="10"/>   
                    <circle className="ball char" cx="150" cy="50" r="10"/>      
                </svg>
            </div>
        </>
        )
}

export default Loading