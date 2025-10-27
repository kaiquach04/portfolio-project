import React, { useState } from 'react'
import Magnet from '../assets/Magnet.jsx'
import LandingPage from './LandingPage.jsx'
import Loading from './Loading.jsx'

const stages = {
    LANDING: 'landing',
    LOADING: 'loading',
    MAIN: 'main',
}

function FrontPage() {
    const [currentStage, setCurrentStage] = useState(stages.LANDING);
    
    const handleButtonClick = () => {
        setCurrentStage(stages.LOADING);
        // Display loading for a few secs then switch to main 
        setTimeout(() => {
            setCurrentStage(stages.LANDING);
        }, 3000); // set time (1000 ms = 1 sec)
    };
    const renderContent = () => {
        switch (currentStage){
            case stages.LANDING:
                console.log("Landing Page Rendered");
                return <LandingPage onButtonClick={handleButtonClick} />;
            case stages.LOADING:
                console.log("Loading Page Rendered");
                return <Loading />;
        }
    };

    return <>{renderContent()}</>;
    
}

export default FrontPage