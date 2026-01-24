import React, {useState, useEffect} from 'react';

function DigitalClock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => {
            clearInterval(timerId);
        };
    }, []);

    const formattedTime = time.toLocaleTimeString();

    return (
        <div className="digital-clock">
            <span>{formattedTime}</span>
        </div>
    )
}

export default DigitalClock;