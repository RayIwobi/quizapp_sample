import React, { useState, useEffect } from "react";


export default function Timer({ minutes, onExpire }) {
    const [secondsLeft, setSecondsLeft] = useState(minutes * 60);


    useEffect(() => {
        setSecondsLeft(minutes * 60);
    }, [minutes]);


    useEffect(() => {
        if (secondsLeft <= 0) {
            onExpire();
            return;
        }
        const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
        return () => clearInterval(id);
    }, [secondsLeft, onExpire]);


    const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
    const ss = String(secondsLeft % 60).padStart(2, "0");


    return <div className="timer">Time left: {mm}:{ss}</div>;
}