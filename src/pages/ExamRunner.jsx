import { useEffect, useRef, useState } from 'react'
import { LETTERS } from '../lib/constants.js'
import { fmtClock } from '../lib/format.js'

export default function ExamRunner({ exam, onSubmit, onQuit }) {
  const total = exam.questions.length
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [marked, setMarked] = useState(() => new Set())
  const [visited, setVisited] = useState(() => new Set([0]))
  const [secondsLeft, setSecondsLeft] = useState(exam.durationMinutes * 60)
  const [confirming, setConfirming] = useState(false)

  const answersRef = useRef(answers)
  answersRef.current = answers
  const secondsLeftRef = useRef(secondsLeft)
  secondsLeftRef.current = secondsLeft
  const submittedRef = useRef(false)

  const answeredCount = Object.keys(answers).length
  const question = exam.questions[current]

  function select(idx, opt) {
    setAnswers((prev) => ({ ...prev, [idx]: opt }))
  }

  function clearResponse(idx) {
    setAnswers((prev) => {
      const next = { ...prev }
      delete next[idx]
      return next
    })
  }

  function toggleMark(idx) {
    setMarked((prev) => {
      const next = new Set(prev)
      if (next.has(idx)) next.delete(idx)
      else next.add(idx)
      return next
    })
  }

  function go(idx) {
    setCurrent(Math.max(0, Math.min(total - 1, idx)))
  }

  // Track which questions have been seen.
  useEffect(() => {
    setVisited((prev) => (prev.has(current) ? prev : new Set(prev).add(current)))
  }, [current])

  // Countdown (never pauses; auto-submit handled below).
  useEffect(() => {
    const t = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [])

  function submit(auto = false) {
    if (submittedRef.current) return
    submittedRef.current = true

    let correct = 0
    let wrong = 0
    let unattempted = 0
    exam.questions.forEach((q, i) => {
      const a = answersRef.current[i]
      if (a === undefined) unattempted++
      else if (a === q.answer) correct++
      else wrong++
    })

    const percentage = Math.round((correct / total) * 100)
    onSubmit({
      examId: exam.id,
      examTitle: exam.title,
      subject: exam.subject,
      totalQuestions: total,
      correctCount: correct,
      wrongCount: wrong,
      unattemptedCount: unattempted,
      percentage,
      passed: percentage >= exam.passMark,
      passMark: exam.passMark,
      timeTakenSec: exam.durationMinutes * 60 - secondsLeftRef.current,
      submittedAt: new Date().toISOString(),
      autoSubmitted: auto,
      answers: { ...answersRef.current }
    })
  }

  useEffect(() => {
    if (secondsLeft === 0) submit(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft])

  // Keyboard shortcuts.
  useEffect(() => {
    function onKey(e) {
      if (confirming) {
        if (e.key === 'Escape') setConfirming(false)
        return
      }
      if (/^[1-6]$/.test(e.key)) {
        const o = Number(e.key) - 1
        if (o < question.options.length) select(current, o)
      } else if (e.key === 'ArrowRight') {
        go(current + 1)
      } else if (e.key === 'ArrowLeft') {
        go(current - 1)
      } else if (e.key.toLowerCase() === 'm') {
        toggleMark(current)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, confirming, question])

  const statusOf = (i) => {
    if (marked.has(i)) return 'marked'
    if (answers[i] !== undefined) return 'answered'
    if (visited.has(i)) return 'skipped'
    return 'untouched'
  }

  const timeCritical = secondsLeft <= 60

  return (
    <div className="exam-shell">
      <div className="exam-topbar">
        <div className="exam-topbar-left">
          <button
            className="btn ghost small"
            onClick={() => {
              if (window.confirm('Leave the exam? Your progress will be lost.')) onQuit()
            }}
          >
            ✕ Leave
          </button>
          <div>
            <h2>{exam.title}</h2>
            <span className="muted small">
              Question {current + 1} of {total}
            </span>
          </div>
        </div>
        <div className={`timer-pill ${timeCritical ? 'danger' : ''}`}>
          ⏱ {fmtClock(secondsLeft)}
        </div>
      </div>

      <div className="progress">
        <div
          className="progress-fill"
          style={{ width: `${(answeredCount / total) * 100}%` }}
        />
      </div>

      <div className="exam-layout">
        <section className="question-panel card">
          <div className="question-head">
            <span className="q-number">Q{current + 1}</span>
            {marked.has(current) && <span className="marked-flag">🔖 Marked for review</span>}
          </div>
          <p className="question-text">{question.text}</p>

          <div className="options">
            {question.options.map((opt, oi) => (
              <button
                key={oi}
                className={`option ${answers[current] === oi ? 'selected' : ''}`}
                onClick={() => select(current, oi)}
              >
                <span className="option-letter">{LETTERS[oi]}</span>
                <span className="option-text">{opt}</span>
              </button>
            ))}
          </div>

          <div className="exam-footer">
            <div className="footer-group">
              <button className="btn ghost" onClick={() => go(current - 1)} disabled={current === 0}>
                ← Previous
              </button>
              <button
                className="btn ghost"
                onClick={() => go(current + 1)}
                disabled={current === total - 1}
              >
                Next →
              </button>
            </div>
            <div className="footer-group">
              <button
                className="btn subtle"
                onClick={() => clearResponse(current)}
                disabled={answers[current] === undefined}
              >
                Clear response
              </button>
              <button className="btn subtle" onClick={() => toggleMark(current)}>
                {marked.has(current) ? 'Unmark 🔖' : 'Mark for review 🔖'}
              </button>
            </div>
          </div>
        </section>

        <aside className="palette card">
          <h3>Question palette</h3>
          <div className="palette-grid">
            {exam.questions.map((_, i) => (
              <button
                key={i}
                className={`pal-btn ${statusOf(i)} ${i === current ? 'current' : ''}`}
                onClick={() => go(i)}
                title={`Go to question ${i + 1}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <ul className="legend">
            <li><span className="dot answered" /> Answered</li>
            <li><span className="dot marked" /> Marked for review</li>
            <li><span className="dot skipped" /> Seen, not answered</li>
            <li><span className="dot untouched" /> Not visited</li>
          </ul>
          <div className="palette-summary">
            <span><strong>{answeredCount}</strong> answered</span>
            <span><strong>{total - answeredCount}</strong> remaining</span>
          </div>
          <button className="btn primary full" onClick={() => setConfirming(true)}>
            Submit exam
          </button>
        </aside>
      </div>

      {confirming && (
        <div className="modal-overlay" onClick={() => setConfirming(false)}>
          <div className="modal card" onClick={(e) => e.stopPropagation()}>
            <h3>Submit exam?</h3>
            <p>
              You answered <strong>{answeredCount}</strong> of <strong>{total}</strong>{' '}
              questions.
              {total - answeredCount > 0 && (
                <span className="warn-text">
                  {' '}
                  {total - answeredCount} question{total - answeredCount > 1 ? 's are' : ' is'}{' '}
                  still unanswered.
                </span>
              )}
            </p>
            <p className="muted small">
              Once submitted you will see your score and answer review immediately.
            </p>
            <div className="modal-actions">
              <button className="btn ghost" onClick={() => setConfirming(false)}>
                Keep working
              </button>
              <button className="btn primary" onClick={() => submit(false)}>
                Submit now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
