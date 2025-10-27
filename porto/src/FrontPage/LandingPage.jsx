import { useState } from 'react'
import Magnet from '../assets/Magnet.jsx'
import '../App.css'

function LandingPage() {
    return (
        <>
            <Magnet padding={50} disable={false} magnetStrength={2}>
                <button class="large-button-trans">Click Here</button>
            </Magnet>
        </>
    )
}

export default LandingPage