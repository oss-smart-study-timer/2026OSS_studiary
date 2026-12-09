export default function StudyRecord({ records, onDelete }) {
  const groups = [];
  records.forEach((record) => {
    let found = false;
    for (let i = 0; i < groups.length; i++) {
      if (groups[i].date === record.date && groups[i].subject === record.subject) {
        groups[i].seconds += record.seconds;
        groups[i].ids.push(record.id);
        found = true;
      }
    }
    if (!found) {
      groups.push({
        date: record.date,
        subject: record.subject,
        seconds: record.seconds,
        ids: [record.id],
      });
    }
  });

  const handleDelete = (ids) => {
    ids.forEach((id) => onDelete(id));
  };
  return (
    <section className="session-progress-card record-card">
      <div className="kicker">HISTORY</div>
      <h2>Study records</h2>
      {groups.length === 0 ? (
        <p>No records yet.</p>
      ) : (
        <div className="settings-options">
          {groups.map((group) => (
            <div className="switch-row" key={group.date + group.subject}>
              <span>
                <strong>{group.subject}</strong>
                <small>
                  {group.date} · {Math.floor(group.seconds / 60)}분 {group.seconds % 60}초
                </small>
              </span>
              <button type="button" className="ghost-button" onClick={() => handleDelete(group.ids)}>삭제</button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
