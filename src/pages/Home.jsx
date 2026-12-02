import Header from '../components/Header.jsx'
import { fmtDate, fmtDuration } from '../lib/format.js'

export default function Home({ exams, history, onOpenExam, onClearHistory }) {
  const totalQuestions = exams.reduce((n, e) => n + e.questions.length, 0)

  return (
    <>
      <Header />
      <main className="container">
        <section className="hero">
          <h1>Take a practice exam.<br />Get instant results.</h1>
          <p>
            Browse the exams below — timed, multiple-choice and auto-graded with a full
            answer review. No sign-up needed.
          </p>
          <div className="hero-chips">
            <span className="chip">📚 {exams.length} exams</span>
            <span className="chip">❓ {totalQuestions} questions</span>
            <span className="chip">⚡ Instant scoring</span>
          </div>
        </section>

        <h2 className="section-title">Available exams</h2>
        <div className="exam-grid">
          {exams.map((exam) => (
            <article key={exam.id} className="exam-card">
              <div className="exam-card-top">
                <span className={`subject-badge ${exam.theme}`}>{exam.subject}</span>
                <span className={`difficulty ${exam.difficulty.toLowerCase()}`}>
                  {exam.difficulty}
                </span>
              </div>
              <h3>{exam.title}</h3>
              <p className="exam-desc">{exam.description}</p>
              <div className="exam-meta">
                <span>❓ {exam.questions.length} questions</span>
                <span>⏱ {exam.durationMinutes} min</span>
                <span>🎯 pass ≥ {exam.passMark}%</span>
              </div>
              <button className="btn primary full" onClick={() => onOpenExam(exam)}>
                Start exam →
              </button>
            </article>
          ))}
        </div>

        <div className="history-head">
          <h2 className="section-title">Your recent attempts</h2>
          <span className="muted small">Saved locally in this browser</span>
        </div>
        {history.length === 0 ? (
          <div className="empty-state">No attempts yet — take your first exam above! 🚀</div>
        ) : (
          <div className="attempts">
            {history.map((a, i) => (
              <div key={`${a.submittedAt}-${i}`} className="attempt-row">
                <div className="attempt-title">
                  <strong>{a.examTitle}</strong>
                  <span className="muted small"> · {fmtDate(a.submittedAt)}</span>
                </div>
                <div className="attempt-stats">
                  <span className="muted small">{fmtDuration(a.timeTakenSec)}</span>
                  <span className={`pill ${a.passed ? 'pass' : 'fail'}`}>
                    {a.passed ? 'Passed' : 'Failed'}
                  </span>
                  <strong className="score-badge">
                    {a.correctCount}/{a.totalQuestions}
                  </strong>
                </div>
              </div>
            ))}
            <button className="btn ghost small" onClick={onClearHistory}>
              Clear history
            </button>
          </div>
        )}
      </main>
      <footer className="site-footer">Built for practice — good luck! 🍀</footer>
    </>
  )
}
