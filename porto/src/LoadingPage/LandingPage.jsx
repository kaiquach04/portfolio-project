import { useState } from 'react'
import Magnet from '../assets/Magnet.jsx'
import '../css/styles.css'
function LandingPage({  onButtonClick, isLoading = false }) {
    return (
        <>
        <div className='center-screen'>
            <Magnet padding={50} disabled={isLoading} magnetStrength={2}>
                <button class="large-button-trans"
                onClick={onButtonClick}
                disabled={isLoading}
                aria-busy={isLoading}>
                    {isLoading ? "Loading..." : "Click Here"}</button>
                
            </Magnet>
        </div>    
        </>
    )
}

export default LandingPage