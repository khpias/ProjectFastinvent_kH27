import { useEffect, useState } from 'react'
import { exams, getExamById } from './data/exams.js'
import { loadHistory, saveAttempt, clearHistory } from './lib/storage.js'
import Home from './pages/Home.jsx'
import Instructions from './pages/Instructions.jsx'
import ExamRunner from './pages/ExamRunner.jsx'
import Results from './pages/Results.jsx'

export default function App() {
  const [view, setView] = useState('home') // home | instructions | exam | results
  const [exam, setExam] = useState(null)
  const [attempt, setAttempt] = useState(null)
  const [history, setHistory] = useState(() => loadHistory())

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view])

  const openExam = (e) => {
    setExam(e)
    setView('instructions')
  }

  const startExam = () => setView('exam')

  const finishExam = (result) => {
    saveAttempt(result)
    setHistory(loadHistory())
    setAttempt(result)
    setView('results')
  }

  const goHome = () => {
    setExam(null)
    setAttempt(null)
    setView('home')
  }

  const wipeHistory = () => {
    clearHistory()
    setHistory([])
  }

  const refreshHistory = () => setHistory(loadHistory())

  return (
    <div className="app">
      {view === 'home' && (
        <Home
          exams={exams}
          history={history}
          onOpenExam={openExam}
          onClearHistory={wipeHistory}
        />
      )}

      {view === 'instructions' && exam && (
        <Instructions exam={exam} onStart={startExam} onBack={goHome} />
      )}

      {view === 'exam' && exam && (
        <ExamRunner key={exam.id} exam={exam} onSubmit={finishExam} onQuit={goHome} />
      )}

      {view === 'results' && attempt && (
        <Results
          exam={getExamById(attempt.examId) || exams[0]}
          attempt={attempt}
          onRetake={() => setView('instructions')}
          onHome={goHome}
        />
      )}
    </div>
  )
}
