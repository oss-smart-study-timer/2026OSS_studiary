import { BrainCircuit, Settings } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Header({ theme, onToggleTheme, onOpenSettings }) {
  return (
    <header className="topbar">
      <a className="brand" href="#main" aria-label="스터디어리 홈">
        <span className="brand-mark" aria-hidden="true"><BrainCircuit size={21} /></span>
        <span>
          <strong>Studiary</strong>
          <small>Smart Study Timer</small>
        </span>
      </a>

      <div className="topbar-actions">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <button
          className="icon-text-button"
          type="button"
          onClick={onOpenSettings}
          aria-label="Open timer settings"
          title="Settings"
        >
          <Settings size={18} aria-hidden="true" />
          <span>Settings</span>
        </button>
      </div>
    </header>
  )
}
