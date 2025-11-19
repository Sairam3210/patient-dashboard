function PatientInfo({ patient }) {
  return (
    <div className="card p-3 shadow-sm">
      <h5>Contact Information</h5>
      <hr />
      <p><strong>Phone:</strong> {patient.phone_number}</p>
      <p><strong>Emergency Contact:</strong> {patient.emergency_contact}</p>
      <p><strong>Address:</strong> {patient.address}</p>
    </div>
  );
}

export default PatientInfo;
