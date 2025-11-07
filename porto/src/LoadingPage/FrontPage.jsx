import { useState, useEffect, useRef } from 'react'
import LandingPage from './LandingPage.jsx'
import Loading from './Loading.jsx'
import About from '../MainPage/AboutPage.jsx'
const stages = {
    LANDING: 'landing',
    LOADING: 'loading',
    MAIN: 'main'
}

function FrontPage({ onNavbarToggle }) {
    const [currentStage, setCurrentStage] = useState(stages.LANDING);
    const timerRef = useRef(null);

    useEffect(() => {
        if (sessionStorage.getItem('Loaded') === '1'){
            setCurrentStage(stages.MAIN)
            onNavbarToggle?.(true);
        } else {
            onNavbarToggle?.(false);
        }
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [onNavbarToggle]);

    const handleButtonClick = () => {
        setCurrentStage(stages.LOADING); 
        // Displays loading for a few secs then switch to the main page
        setTimeout(() => {
            sessionStorage.setItem('Loaded', '1') // remembers that loaded has occurred
            setCurrentStage(stages.MAIN);
            onNavbarToggle?.(true);
        }, 3000); // set time (1000 ms = 1 sec)
    };
    
    const renderContent = () => {
        switch (currentStage){
            case stages.LANDING:
                return <LandingPage onButtonClick={handleButtonClick} />;
            case stages.LOADING:
                return <Loading />;
            case stages.MAIN:
                return <About />;
            default:
                return null;
        }
    };

    return <>{renderContent()}</>;
    
}

export default FrontPage