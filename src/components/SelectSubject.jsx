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
    <section className="session-progress-card">
      <h3>Select Subject</h3>
      <select value={selectedSubject} onChange={(e) => onSelect(e.target.value)}>
        {subjects.map((subject) => (
          <option key={subject} value={subject}>
            {subject}
          </option>
        ))}
      </select>
      <div>
        <input
          type="text"
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
          placeholder="새 과목 이름"
        />
        <button onClick={handleAdd}>과목 추가</button>
      </div>
    </section>
  )
}
