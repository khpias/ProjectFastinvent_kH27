const KEY = 'examportal_history_v1'

export function loadHistory() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveAttempt(attempt) {
  try {
    const history = loadHistory()
    history.unshift(attempt)
    localStorage.setItem(KEY, JSON.stringify(history.slice(0, 20)))
  } catch {
    // storage unavailable — history is best-effort only
  }
}

export function clearHistory() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // ignore
  }
}
