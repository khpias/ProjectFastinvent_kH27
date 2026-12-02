import Header from '../components/Header.jsx'

export default function Instructions({ exam, onStart, onBack }) {
  return (
    <>
      <Header />
      <main className="container narrow">
        <button className="btn link" onClick={onBack}>
          ← Back to exams
        </button>
        <section className="instructions-card">
          <span className={`subject-badge ${exam.theme}`}>{exam.subject}</span>
          <h1>{exam.title}</h1>
          <p className="exam-desc">{exam.description}</p>

          <div className="meta-grid">
            <div className="meta-box">
              <span className="meta-num">{exam.questions.length}</span>
              <span className="meta-label">Questions</span>
            </div>
            <div className="meta-box">
              <span className="meta-num">{exam.durationMinutes}</span>
              <span className="meta-label">Minutes</span>
            </div>
            <div className="meta-box">
              <span className="meta-num">{exam.passMark}%</span>
              <span className="meta-label">To pass</span>
            </div>
          </div>

          <h3>Instructions</h3>
          <ul className="rules-list">
            <li>
              The exam has a <strong>{exam.durationMinutes}-minute</strong> timer that starts
              as soon as you begin — it cannot be paused.
            </li>
            <li>
              Each question is multiple-choice with <strong>one correct answer</strong>.
            </li>
            <li>
              You can move freely between questions, mark them for review, and change your
              answers until you submit.
            </li>
            <li>The exam is submitted automatically when the timer reaches zero.</li>
            <li>Your score and a full answer review appear immediately after submission.</li>
          </ul>

          <div className="instructions-actions">
            <button className="btn primary big" onClick={onStart}>
              Start exam ⏱
            </button>
            <span className="muted small">
              Tip: use keys 1–4 to answer, ← / → to navigate and M to mark for review.
            </span>
          </div>
        </section>
      </main>
    </>
  )
}
