
import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
} from "chart.js";
import "./App.css";


ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Legend, Tooltip);

const App = () => {
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    const fetchPatientData = async () => {
      const username = "coalition";
      const password = "skills-test";
      const token = btoa(`${username}:${password}`); 

      try {
        const response = await fetch("https://fedskillstest.coalitiontechnologies.workers.dev", {
          method: "GET",
          headers: {
            Authorization: `Basic ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch patient data");
        }

        const data = await response.json();
        const jessicaData = data.find((item) => item.name === "Jessica Taylor");
        setPatient(jessicaData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchPatientData();
  }, []);

  if (!patient) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;

  
  const systolicValues = patient.diagnosis_history.map((d) => d.blood_pressure.systolic.value);
  const diastolicValues = patient.diagnosis_history.map((d) => d.blood_pressure.diastolic.value);
  const labels = patient.diagnosis_history.map((d) => `${d.month} ${d.year}`);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Systolic",
        data: systolicValues,
        borderColor: "#2563eb",
        backgroundColor: "#2563eb33",
        fill: false,
        tension: 0.3,
      },
      {
        label: "Diastolic",
        data: diastolicValues,
        borderColor: "#f59e0b",
        backgroundColor: "#f59e0b33",
        fill: false,
        tension: 0.3,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
    },
    scales: {
      y: { title: { display: true, text: "mmHg" } },
    },
  };

  return (
    <div className="dashboard-container">
      <div className="header-card">
        <div className="header-left">
          <img src={patient.profile_picture} alt={patient.name} />
          <div>
            <h2>{patient.name}</h2>
            <p>{patient.gender}, {patient.age} years</p>
            <p>DOB: {new Date(patient.date_of_birth).toLocaleDateString()}</p>
          </div>
        </div>
        <div className="header-right">
          <strong>Insurance:</strong>
          <span>{patient.insurance_type}</span>
        </div>
      </div>

      <div className="info-row">
        <div className="info-card">
          <h3>Contact Information</h3>
          <p><strong>Phone:</strong> {patient.phone_number}</p>
          <p><strong>Emergency Contact:</strong> {patient.emergency_contact}</p>
        </div>
        <div className="info-card">
          <h3>Current Diagnosis</h3>
          {patient.diagnostic_list.map((d, i) => (
            <p key={i}>
              <strong>{d.name}</strong> – {d.description} <em>({d.status})</em>
            </p>
          ))}
        </div>
      </div>

      <div className="chart-card">
        <h3>Blood Pressure (Yearly)</h3>
        <Line data={chartData} options={chartOptions} />
      </div>
    </div>
  );
};

export default App;
