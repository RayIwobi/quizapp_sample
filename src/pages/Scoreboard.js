import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import './quiz.css'

export default function Scoreboard() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <div>No score data.</div>;

  const { score, total, percentage, answers } = state;

  // Ranking logic
  let rank = "Poor";
  if (percentage >= 80) rank = "Excellent";
  else if (percentage >= 60) rank = "Good";
  else if (percentage >= 40) rank = "Fair";

  // Performance text
  const analysis = {
    Excellent: "Outstanding work! You are well-prepared.",
    Good: "Good job! You can aim a bit higher.",
    Fair: "You are improving. A little more practice will help.",
    Poor: "Don’t worry — review corrections and try again!",
  }[rank];

  return (
    <div className="scoreboardmaincontainer">
    <div className="scoreContainer">
    <div className="innerscorecont">
      <h2>Quiz Results</h2>

      <p><strong>Score:</strong> {score} / {total}</p>
      <p><strong>Percentage:</strong> {percentage}%</p>
      <p><strong>Rank:</strong> {rank}</p>
      <p><em>{analysis}</em></p>

      <div className="buttonCorner">
      <button 
        className="buttonScore"
        onClick={() => navigate("/corrections", { state: { answers } })}
      >
        View Corrections
      </button>

      <button
        className="buttonScore"
        style={{ marginLeft: 10 }}
        onClick={() => navigate(-1)}
      >
        Retake Quiz
      </button>
    </div>
    </div>
    </div>
    </div>
  );
}
