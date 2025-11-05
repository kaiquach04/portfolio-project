import { useState } from 'react'
import LandingPage from './LandingPage.jsx'
import Loading from './Loading.jsx'
import { useNavigate } from 'react-router-dom'
const stages = {
    LANDING: 'landing',
    LOADING: 'loading',
}

function FrontPage() {
    const [currentStage, setCurrentStage] = useState(stages.LANDING);
    const navigate = useNavigate();
    const handleButtonClick = () => {
        setCurrentStage(stages.LOADING); 
        // Displays loading for a few secs then switch to the main page
        setTimeout(() => {
            navigate('/About');
        }, 3000); // set time (1000 ms = 1 sec)
    };
    const renderContent = () => {
        switch (currentStage){
            case stages.LANDING:
                return <LandingPage onButtonClick={handleButtonClick} />;
            case stages.LOADING:
                return <Loading />;
        }
    };

    return <>{renderContent()}</>;
    
}

export default FrontPage