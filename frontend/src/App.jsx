import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    age: "",
    sex: "",
    cp: "",
    trestbps: "",
    chol: "",
    fbs: "",
    restecg: "",
    thalach: "",
    exang: "",
    oldpeak: "",
    slope: ""
  });

  const [warnings, setWarnings] = useState({});
  const [result, setResult] = useState(null);
  const [survival, setSurvival] = useState(null);

  const datasetRanges = {
    age: [29, 77],
    sex: [0, 1],
    cp: [0, 3],
    trestbps: [94, 200],
    chol: [126, 564],
    fbs: [0, 1],
    restecg: [0, 2],
    thalach: [71, 202],
    exang: [0, 1],
    oldpeak: [0, 6.2],
    slope: [0, 2]
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let warningMessage = "";

    if (value !== "") {
      const numValue = Number(value);
      const [min, max] = datasetRanges[name];

      if (numValue < min || numValue > max) {
        warningMessage = `Dataset range: ${min} – ${max} (value accepted).`;
      }
    }

    setWarnings((prev) => ({
      ...prev,
      [name]: warningMessage
    }));

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateRisk = (e) => {
    e.preventDefault();

    let riskScore = 0;

    const {
      age, trestbps, chol,
      thalach, oldpeak,
      fbs, exang, cp
    } = formData;

    if (Number(age) > 55) riskScore += 10;
    if (Number(trestbps) > 140) riskScore += 15;
    if (Number(chol) > 240) riskScore += 15;
    if (Number(thalach) < 100) riskScore += 10;
    if (Number(oldpeak) > 2) riskScore += 20;
    if (Number(fbs) === 1) riskScore += 10;
    if (Number(exang) === 1) riskScore += 10;
    if (Number(cp) === 3) riskScore += 10;

    if (riskScore > 100) riskScore = 100;

    const survivalRate = 100 - riskScore;

    setSurvival(survivalRate);

    if (riskScore >= 50) {
      setResult("High Risk of Heart Disease");
    } else if (riskScore >= 25) {
      setResult("Moderate Risk of Heart Disease");
    } else {
      setResult("Low Risk of Heart Disease");
    }
  };

  return (
    <div className="container">
      <h1 className="title">Heart Disease Prediction (Dataset Based)</h1>

      <form onSubmit={calculateRisk} className="form-grid">
        {Object.keys(formData).map((key) => (
          <div className="input-group" key={key}>
            <label>{key}</label>
            <input
              type="number"
              name={key}
              value={formData[key]}
              onChange={handleChange}
              required
            />
            {warnings[key] && (
              <small className="warning">
                {warnings[key]}
              </small>
            )}
          </div>
        ))}

        <button type="submit" className="predict-btn">
          Predict Risk
        </button>
      </form>

      {result && (
        <div className="result-box">
          <h2>{result}</h2>
          <p>Survival Probability: {survival}%</p>
          <p>Risk Probability: {100 - survival}%</p>
        </div>
      )}
    </div>
  );
}

export default App;