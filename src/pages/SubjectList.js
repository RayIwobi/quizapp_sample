import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import './quiz.css'
import { loadSubjects } from "../utils/LoadQuestions";


export default function SubjectList() {
    const [subjects, setSubjects] = useState([]);
    const nav = useNavigate();



    useEffect(() => {
        setSubjects(loadSubjects());
    }, []);

    return (
        <div className="sublistmmain">
            <div className="gridContainer">
                <div className="necoHeading">
                <h2>Select a Subject</h2>
                <h2>Waec Cbt</h2>
                </div>
                {subjects.map((s) => (
                    <div key={s} className="gridList">
                        <h3>{s}</h3>
                        <button onClick={() => nav("/setup", { state: { subject: s } })} className="listbutton">
                            Start
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}