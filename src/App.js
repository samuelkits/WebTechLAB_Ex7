import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    if (!height || !weight) {
      alert("Please enter both height and weight!");
      return;
    }

    if (height <= 0 || weight <= 0) {
      alert("Height and weight must be positive numbers!");
      return;
    }

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    let bmiStatus = "";
    if (bmiValue < 18.5) bmiStatus = "Underweight";
    else if (bmiValue <= 24.9) bmiStatus = "Normal weight";
    else if (bmiValue <= 29.9) bmiStatus = "Overweight";
    else bmiStatus = "Obese";

    setStatus(bmiStatus);
  };

  const getStatusClass = () => {
    switch (status) {
      case "Underweight":
        return "text-primary";
      case "Normal weight":
        return "text-success";
      case "Overweight":
        return "text-warning";
      case "Obese":
        return "text-danger";
      default:
        return "";
    }
  };

  return (
    <div className="container mt-5 p-4 shadow rounded" style={{ maxWidth: "450px", backgroundColor: "#f8f9fa" }}>
      <h2 className="text-center mb-4">BMI Calculator</h2>

      <div className="mb-3">
        <label className="form-label">Height (cm):</label>
        <input
          type="number"
          className="form-control"
          placeholder="Enter your height"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Weight (kg):</label>
        <input
          type="number"
          className="form-control"
          placeholder="Enter your weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
      </div>

      <div className="d-grid">
        <button className="btn btn-primary" onClick={calculateBMI}>
          Calculate BMI
        </button>
      </div>

      {bmi && (
        <div className="mt-4 text-center">
          <h4>Your BMI: <span className="fw-bold">{bmi}</span></h4>
          <h5 className={`fw-bold ${getStatusClass()}`}>Status: {status}</h5>
        </div>
      )}
    </div>
  );
}

export default App;