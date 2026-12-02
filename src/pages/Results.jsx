import Header from '../components/Header.jsx'
import { LETTERS } from '../lib/constants.js'
import { fmtDuration, fmtDate } from '../lib/format.js'

export default function Results({ exam, attempt, onRetake, onHome }) {
  const { percentage, passed } = attempt
  const R = 56
  const C = 2 * Math.PI * R
  const color = passed ? '#16a34a' : '#dc2626'

  return (
    <>
      <Header />
      <main className="container narrow">
        <section className="card results-header">
          <svg className="ring" width="140" height="140" viewBox="0 0 140 140">
            <circle cx="70" cy="70" r={R} fill="none" stroke="#e2e8f0" strokeWidth="12" />
            <circle
              cx="70"
              cy="70"
              r={R}
              fill="none"
              stroke={color}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${(percentage / 100) * C} ${C}`}
              transform="rotate(-90 70 70)"
            />
            <text x="70" y="78" textAnchor="middle" className="ring-text">
              {percentage}%
            </text>
          </svg>
          <div className="results-info">
            <span className={`pill big ${passed ? 'pass' : 'fail'}`}>
              {passed ? '🎉 Passed' : '❌ Failed'}
            </span>
            <h1>{exam.title}</h1>
            <p className="muted">
              Scored <strong>{attempt.correctCount} / {attempt.totalQuestions}</strong> ·{' '}
              Time taken <strong>{fmtDuration(attempt.timeTakenSec)}</strong> ·{' '}
              {fmtDate(attempt.submittedAt)}
            </p>
            {attempt.autoSubmitted && (
              <p className="warn-text small">⏰ Time ran out — the exam was submitted automatically.</p>
            )}
            <div className="stats-row">
              <span className="stat-chip good">✓ {attempt.correctCount} correct</span>
              <span className="stat-chip bad">✕ {attempt.wrongCount} wrong</span>
              <span className="stat-chip neutral">– {attempt.unattemptedCount} unattempted</span>
            </div>
            <div className="results-actions">
              <button className="btn primary" onClick={onRetake}>
                Retake exam
              </button>
              <button className="btn ghost" onClick={onHome}>
                ← Back to all exams
              </button>
            </div>
          </div>
        </section>

        <h2 className="section-title">Answer review</h2>
        <div className="review-list">
          {exam.questions.map((q, i) => {
            const picked = attempt.answers[i]
            const isCorrect = picked === q.answer
            return (
              <article key={i} className="review-card card">
                <div className="review-head">
                  <span
                    className={`q-status ${
                      picked === undefined ? 'neutral' : isCorrect ? 'good' : 'bad'
                    }`}
                  >
                    {picked === undefined ? 'Not answered' : isCorrect ? '✓ Correct' : '✕ Wrong'}
                  </span>
                  <span className="muted small">Question {i + 1}</span>
                </div>
                <p className="review-question">{q.text}</p>
                <div className="review-options">
                  {q.options.map((opt, oi) => {
                    let cls = ''
                    if (oi === q.answer) cls = 'correct'
                    else if (oi === picked) cls = 'wrong'
                    return (
                      <div key={oi} className={`review-option ${cls}`}>
                        <span className="option-letter">{LETTERS[oi]}</span>
                        <span>{opt}</span>
                        {oi === q.answer && oi !== picked && (
                          <span className="review-tag good">Correct answer</span>
                        )}
                        {oi === picked && oi !== q.answer && (
                          <span className="review-tag bad">Your answer</span>
                        )}
                        {oi === picked && oi === q.answer && (
                          <span className="review-tag good">Your answer ✓</span>
                        )}
                      </div>
                    )
                  })}
                </div>
                {q.explanation && <p className="explanation">💡 {q.explanation}</p>}
              </article>
            )
          })}
        </div>
      </main>
    </>
  )
}
