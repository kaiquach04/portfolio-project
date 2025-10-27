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
        // Simulate loading time
        setTimeout(() => {
            setCurrentStage(stages.LANDING);
        }, 2000); // 2 seconds loading time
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