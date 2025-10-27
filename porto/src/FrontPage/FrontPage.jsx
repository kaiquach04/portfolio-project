import React, { useState } from 'react'
import Magnet from '../assets/Magnet.jsx'
import LandingPage from './LandingPage.jsx'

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
            setCurrentStage(stages.MAIN);
        }, 2000); // 2 seconds loading time
    };
    const renderContent = () => {
        switch (currentStage){
            case stages.LANDING:
                return <LandingPage/>;
            
        }
    };

    return <>{renderContent()}</>;
    
}

export default FrontPage