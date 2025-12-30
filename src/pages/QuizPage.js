import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Timer from "../components/Timer";
import './quiz.css'
import { loadQuestions } from "../utils/LoadQuestions";


export default function QuizPage() {
  const loc = useLocation();
  const navigate = useNavigate();
  const { subject, num, minutes } = loc.state || {};

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({}); // { questionId: "A" } 
  const [currentIndex, setCurrentIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const startTimeRef = useRef(null);

  const questionTimeRef = useRef(Date.now());
  const timeSpent = useRef({});

  // If missing required state, go back to home
  useEffect(() => {
    if (!subject) {
      navigate("/");
    }
  }, [subject, navigate]);

  useEffect(() => {
    if (!subject || !num) return;

    setLoading(true);

    loadQuestions(subject, num)
      .then((q) => {
        setQuestions(q);
        setLoading(false);
        startTimeRef.current = Date.now();
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to load questions");
        navigate("/");
      });
  }, [subject, num, navigate]);


  // Build image src (handles absolute URLs or relative diagram_url)
 function getImageSrc(q) {
  const url = q.diagram_url || q.diagram || q.image || "";
  if (!url) return null;

  // If absolute web URL, just return it
  if (/^https?:\/\//i.test(url)) return url;

  // Load from the Public folder
  return "/" + url.replace(/^\//, "");
}


  // select an option for a question
  function selectOption(qid, opt) {
    setAnswers((prev) => ({ ...prev, [qid]: opt }));
  }

  // handle manual submit
  function handleSubmit() {
    if (submitting) return;
    setSubmitting(true);

    const now = Date.now();
    const lastQ = questions[currentIndex].id;
    timeSpent.current[lastQ] = (timeSpent.current[lastQ] || 0) + (now - questionTimeRef.current);

    const correctCount = questions.reduce((acc, q) => {
      const picked = answers[q.id];
      return acc + (picked && picked === q.correct_option ? 1 : 0);
    }, 0);

    const answerArray = questions.map((q) => ({
      question: q,
      selected: answers[q.id] || null,
      timeSpentMs: timeSpent.current[q.id] || 0,
    }));

    navigate("/score", {
      state: {
        score: correctCount,
        total: questions.length,
        answers: answerArray,
        percentage: Math.round((correctCount / questions.length) * 100),
      }
    });
  }



  // called by Timer on expiry
  function onExpire() {
    // Auto-submit if not already submitted
    handleSubmit();
  }

  // convenience: go to a specific question index
  function jumpTo(index) {
    // record time spent on current question
    const now = Date.now();
    const qid = questions[currentIndex].id;
    timeSpent.current[qid] = (timeSpent.current[qid] || 0) + (now - questionTimeRef.current);

    // jump
    if (index < 0 || index >= questions.length) return;
    setCurrentIndex(index);
    questionTimeRef.current = now;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (loading) {
    return (
      <div className="card1">
        <h3>Loading questions for {subject}…</h3>
      </div>
    );
  }

  if (!questions.length) {
    return (
      <div className="card1">
        <h3>No questions available for {subject}</h3>
        <button onClick={() => navigate("/")} className="button">Back</button>
      </div>
    );
  }

  const q = questions[currentIndex];
  const picked = answers[q.id];

  return (
    <div className="mainquizpage">
    <div className="quizContainer">
      <h3 className="waecHeading">West African Examination Council Cbt</h3>
      <div className="quiz-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2>{subject} — Quiz</h2>
          <p>
            Question {currentIndex + 1} of {questions.length}
          </p>
        </div>

        <div style={{ textAlign: "right" }}>
          <div className="quizTimer">
            <Timer minutes={minutes || 20} onExpire={onExpire} />
          </div>
          <div style={{ marginTop: 8 }}>
            <button
              className="button"
              onClick={() => {
                if (window.confirm("Submit quiz now?")) handleSubmit();
              }}
              disabled={submitting}
            >
              Submit Quiz
            </button>
          </div>
        </div>
      </div>

      <div className="">
        <div className="question-text" style={{ marginBottom: 12 }}>
          <strong>{currentIndex + 1}.</strong> {q.question}
        </div>

        {getImageSrc(q) && (
          <div className="diagram">
            <img src={getImageSrc(q)} alt="diagram" />
          </div>
        )}

        <div className="options" >
          {Object.entries(q.options).map(([k, v]) => (
            <button
              key={k}
              className={`option ${picked === k ? "selected" : ""}`}
              onClick={() => selectOption(q.id, k)}
              style={{
                background: picked === k ? "#d5f0d8" : "#eee",
                border: "1px solid #ccc",
                padding: "10px",
                textAlign: "left",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              <strong style={{ marginRight: 6 }}>{k}.</strong> {v}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <button
              onClick={() => jumpTo(currentIndex - 1)}
              className="button"
              disabled={currentIndex === 0}
              style={{ marginRight: 8 }}
            >
              Prev
            </button>
            <button
              onClick={() => jumpTo(currentIndex + 1)}
              className="button"
              disabled={currentIndex === questions.length - 1}
            >
              Next
            </button>
          </div>

          <div>
            <small>Answered: {Object.keys(answers).length} / {questions.length}</small>
          </div>
        </div>
      </div>

      {/* quick jump panel */}
      <div className="" style={{ marginTop: 14 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
          {questions.map((qq, idx) => {
            const isAnswered = answers[qq.id] !== undefined;
            return (
              <button
                key={qq.id}
                onClick={() => jumpTo(idx)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 6,
                  border: "1px solid #bbb",
                  background: idx === currentIndex ? "#007bff" : isAnswered ? "#b3e6b3" : "#fff",
                  color: idx === currentIndex ? "#fff" : "#111",
                  cursor: "pointer",
                }}
                title={`Q${idx + 1}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
    </div>
  );
}
