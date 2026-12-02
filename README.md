# 🎓 Exam Portal

A clean, student-facing exam-taking app built with **React + Vite**. Anyone can open the portal and take timed, multiple-choice exams — no login required. Exams are auto-graded and a full answer review is shown right after submission.

## Features

- 📝 **4 sample exams** (40 MCQs total): JavaScript Fundamentals, General Knowledge, Mathematics Basics, Science & Nature
- ⏱ **Countdown timer** per exam — auto-submits when time runs out
- 🧭 **Question palette** with status tracking: answered, marked for review, seen-but-skipped, not visited
- 🔖 **Mark for review**, clear response, free navigation between questions
- ⌨️ **Keyboard shortcuts**: `1–4` to pick an option, `←`/`→` to navigate, `M` to mark
- ⚡ **Instant auto-grading** with pass/fail, score ring, and stats
- 🔍 **Answer review** — your pick vs. the correct answer plus an explanation for every question
- 💾 **Attempt history** saved locally in your browser (last 20 attempts)

## Getting started

```bash
npm install
npm run dev      # start dev server on http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Project structure

```
├── index.html               # entry point
├── vite.config.js
└── src/
    ├── main.jsx             # React bootstrap
    ├── App.jsx              # view routing (home → instructions → exam → results)
    ├── styles.css           # global styles
    ├── data/
    │   └── exams.js         # sample exam + question data
    ├── lib/
    │   ├── storage.js       # localStorage attempt history
    │   ├── format.js        # time/date formatting helpers
    │   └── constants.js
    ├── components/
    │   └── Header.jsx
    └── pages/
        ├── Home.jsx         # exam catalog + attempt history
        ├── Instructions.jsx # rules before starting
        ├── ExamRunner.jsx   # timed exam-taking UI
        └── Results.jsx      # score + answer review
```

## Adding your own exams

Edit `src/data/exams.js` and append a new exam object:

```js
{
  id: 'my-exam',
  title: 'My Exam',
  subject: 'Topic',
  theme: 'indigo',        // badge color: indigo | sky | amber | emerald
  difficulty: 'Easy',
  description: 'What this exam covers.',
  durationMinutes: 10,
  passMark: 50,           // passing percentage
  questions: [
    { text: 'Question?', options: ['A', 'B', 'C', 'D'], answer: 0, explanation: 'Why A is correct.' }
  ]
}
```
