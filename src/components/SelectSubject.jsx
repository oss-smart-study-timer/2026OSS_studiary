import { useState } from 'react'

export default function SelectSubject({ subjects, selectedSubject, onSelect, onAdd }) {
  const [newSubject, setNewSubject] = useState('')
  const handleAdd = () => {
    const name = newSubject.trim()
    if (name === '') {
      return
    }
    if (subjects.includes(name)) {
      return
    }
    onAdd(name)
    setNewSubject('')
  }
  return (
    <section className="session-progress-card subject-card">
      <span className="kicker">SUBJECT</span>
      <h2>Select Subject</h2>
      <div className="settings-options settings-fields">
        <div className="number-input-wrap">
          <select
            value={selectedSubject}
            onChange={(e) => onSelect(e.target.value)}
          >
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>
        <div className="number-input-wrap">
          <input
            type="text"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            placeholder="새 과목 이름"
          />
        </div>
        <button type="button" className="save-button" onClick={handleAdd}>과목 추가</button>
      </div>
    </section>
  )
}
