export default function StudyRecord({ records, onDelete }) {
  const handleDelete = (id) => {
    onDelete(id)
  }
  return (
    <section className="session-progress-card">
      <div className="kicker">HISTORY</div>
      <h2>Study records</h2>
      {records.length === 0 ? (
        <p>No records yet.</p>
      ) : (
        <ul>
          {records.map((record) => (
            <li key={record.id}>
              {record.date} · {record.subject} · {Math.floor(record.seconds / 60)}분
              {record.seconds % 60}초
              <button onClick={() => handleDelete(record.id)}>삭제</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
