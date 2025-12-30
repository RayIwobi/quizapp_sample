import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
// import { Preferences } from "@capacitor/preferences";

export default function QuizSetup() {
    const loc = useLocation();
    const nav = useNavigate();
    const subject = loc.state?.subject;

    const [num, setNum] = useState(20);
    const [minutes, setMinutes] = useState(20);

    if (!subject)
        return (
            <div>
                Please choose a subject first.
                <button onClick={() => nav("/")}>Back</button>
            </div>
        );

    // async function checkActivated() {
    //     const r = await Preferences.get({ key: "app_activated" });
    //     return r.value === "true";
    // }

    async function begin() {
        //const ok = await checkActivated();

        // if (!ok) {
        //     nav("/activation", { state: { from: "/setup" } });
        //     return;
        // }

        nav("/quiz", {
            state: { subject, num: parseInt(num), minutes: parseInt(minutes) },
        });
    }

    return (
        <div className="sublistmmain">
            <div className="gridContainer">
                <h1>Setup Quiz — {subject}</h1>
                <div className="setupinnerContainer">
                    <label>
                        Number of questions
                        <input
                            type="number"
                            value={num}
                            min="5"
                            max="350"
                            onChange={(e) => setNum(e.target.value)}
                        />
                    </label>

                    <label>
                        Time (minutes)
                        <input
                            type="number"
                            value={minutes}
                            min="1"
                            max="180"
                            onChange={(e) => setMinutes(e.target.value)}
                        />
                    </label>

                    <button onClick={begin}>Begin Quiz</button>
                </div>
            </div>
        </div>
    );
}
