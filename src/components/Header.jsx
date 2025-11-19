function Header({ patient }) {
  return (
    <header className="bg-white p-4 rounded shadow-sm d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center gap-3">
        <img
          src={patient.profile_picture}
          alt="Jessica Taylor"
          className="rounded-circle"
          width="80"
          height="80"
        />
        <div>
          <h4 className="mb-1">{patient.name}</h4>
          <p className="text-muted mb-0">
            {patient.gender}, {patient.age} years
          </p>
          <small className="text-muted">DOB: {patient.date_of_birth}</small>
        </div>
      </div>
      <div className="text-end">
        <p className="mb-1"><strong>Insurance:</strong></p>
        <p className="text-muted mb-0">{patient.insurance_type}</p>
      </div>
    </header>
  );
}

export default Header;
