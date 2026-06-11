import { useState } from "react";
import axios from "axios";


function App() {
  const [form, setForm] = useState({});
  const [result, setResult] = useState("");
  const [aiText, setAiText] = useState("");  
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult("");
    setAiText("");

    try {
      const res = await axios.post("https://blood-report-backend.onrender.com/predict/", form);

      setResult(res.data.result);
      setAiText(res.data.ai_report);   

    } catch (error) {
      setResult("Error: Cannot connect to server");
    }

    setLoading(false);
  };

  const fields = [
    "WBC", "LYMp", "NEUTp", "LYMn", "NEUTn", "RBC",
    "HGB", "HCT", "MCV", "MCH", "MCHC", "PLT", "PDW", "PCT"
  ];

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <h1 style={styles.title}>🩸 Blood Test Prediction System</h1>
        <p style={styles.subtitle}>
          Enter patient blood report values to predict condition
        </p>

        <form onSubmit={handleSubmit}>
          <div style={styles.grid}>
            {fields.map((field) => (
              <input
                key={field}
                name={field}
                placeholder={field}
                onChange={handleChange}
                style={styles.input}
                required
              />
            ))}
          </div>

          <button type="submit" style={styles.button}>
            {loading ? "Predicting..." : "Predict Result"}
          </button>
        </form>

        {/* 🔴 RESULT SECTION */}
        {result && (
          <div style={styles.resultBox}>
            <h2>Prediction Result</h2>
            <p style={styles.resultText}>{result}</p>
          </div>
        )}

        {/* 🟢 AI REPORT SECTION (ADD THIS) */}
        {aiText && (
          <div style={styles.aiBox}>
            <h3>AI Medical Report</h3>
            <p style={{ whiteSpace: "pre-line", marginTop: 10 }}>
              {aiText}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f172a",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    fontFamily: "Arial",
  },
  card: {
    background: "#1e293b",
    padding: 25,
    borderRadius: 15,
    width: "100%",
    maxWidth: 900,
    color: "white",
    boxShadow: "0px 10px 30px rgba(0,0,0,0.3)"
  },
  title: {
    textAlign: "center",
    marginBottom: 5,
    color: "#38bdf8"
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 20,
    color: "#cbd5e1",
    fontSize: 14
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 10
  },
  input: {
    padding: 10,
    borderRadius: 8,
    border: "1px solid #334155",
    background: "#0f172a",
    color: "white",
    outline: "none"
  },
  button: {
    marginTop: 15,
    width: "100%",
    padding: 12,
    background: "#38bdf8",
    border: "none",
    borderRadius: 8,
    color: "black",
    fontWeight: "bold",
    cursor: "pointer"
  },
  resultBox: {
    marginTop: 20,
    padding: 15,
    background: "#0f172a",
    border: "1px solid #38bdf8",
    borderRadius: 10,
    textAlign: "center"
  },
  resultText: {
    fontSize: 20,
    color: "#22c55e",
    fontWeight: "bold"
  },
  aiBox: {
    marginTop: 20,
    padding: 15,
    background: "#111827",
    border: "1px solid #6366f1",
    borderRadius: 10,
    textAlign: "left",
    color: "#e5e7eb"
  }
};

export default App;