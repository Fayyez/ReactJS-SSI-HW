import { useState, useEffect } from 'react'
import { useDrawing } from '../context/Drawingcontext'

const THEME_KEY = 'sketchpad-theme'

function getInitialTheme() {
  const stored = localStorage.getItem(THEME_KEY)
  if (stored === 'dark' || stored === 'light') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem(THEME_KEY, theme)
}

function Settings() {
  const [theme, setTheme] = useState(getInitialTheme)
  const { resetDrawing } = useDrawing()

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const handleResetDrawing = () => {
    if (window.confirm('Reset drawing? This will clear your canvas and saved data.')) {
      resetDrawing()
    }
  }

  return (
    <div className="page settings-page">
      <h2 className="page__title">Settings</h2>

      <div className="settings-section">
        <h3 className="page__subtitle">Appearance</h3>
        <label className="settings-toggle">
          <span>Dark mode</span>
          <input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} />
        </label>
      </div>

      <div className="settings-section">
        <h3 className="page__subtitle">Drawing</h3>
        <button type="button" className="settings-btn settings-btn--danger" onClick={handleResetDrawing}>
          Reset Drawing
        </button>
        <p className="settings-hint">Clears the canvas and removes the saved drawing from Local Storage.</p>
      </div>
    </div>
  )
}

export default Settings
