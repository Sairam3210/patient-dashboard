function DiagnosisList({ diagnosis }) {
  return (
    <div className="card p-3 shadow-sm">
      <h5>Diagnosis History</h5>
      <hr />
      <ul className="list-unstyled">
        {diagnosis.map((d, i) => (
          <li key={i} className="mb-2">
            <strong>{d.name}</strong> — {d.description}{" "}
            <span className="text-muted">({d.status})</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DiagnosisList;
