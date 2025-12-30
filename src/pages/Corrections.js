import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import './quiz.css'

export default function Corrections() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state || !state.answers) {
    return <div>No correction data found.</div>;
  }

  const { answers } = state;

  return (
    <div className="ansContainer">
      <div>
      <h2>Corrections</h2>

      <div className="answerSection">
      {answers.map((item, i) => {
        const q = item.question;
        const selected = item.selected;
        const correct = q.correct_option;
        const selectedText = selected ? q.options[selected] : null;
        const correctText = q.options[correct];
        const spentSec = Math.round((item.timeSpentMs || 0) / 1000);

        return (
          <div key={q.id} cstyle={{ marginBottom: 15 }} className="correctionsInner">
            <h3>{i + 1}. {q.question}</h3>

            {/* Correct Answer */}
            <p>
              <strong>Correct Answer:</strong>
              <span style={{ color: "green", marginLeft: 5 }}>
                {correct}. {correctText}
              </span>
            </p>

            {/* User Answer */}
            <p>
              <strong>Your Answer:</strong>
              {selected ? (
                <span
                  style={{
                    color: selected === correct ? "green" : "red",
                    marginLeft: 5
                  }}
                >
                  {selected}. {selectedText}
                </span>
              ) : (
                <span style={{ color: "gray", marginLeft: 5 }}>
                  Not answered
                </span>
              )}
            </p>

            {/* Time spent */}
            <p><strong>Time Spent:</strong> {spentSec} sec</p>

            {/* Explanation */}
            {q.explanation && q.explanation.trim() !== "" && (
              <p>
                <strong>Explanation:</strong>
                <br />
                {q.explanation}
              </p>
            )}
      </div>
        );
      })}
      </div>

      <button
        className="buttonScore"
        onClick={() => navigate("/subjectlist")}
      >
        Back to Home
      </button>
    </div>
    </div>
  );
}
