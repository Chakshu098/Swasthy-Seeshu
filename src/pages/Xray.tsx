import React, { useState, ChangeEvent } from "react";
import axios from "axios";

export default function XrayDetection(): JSX.Element {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const selectedFile: File = e.target.files[0];
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setPrediction("");
  };

  const handlePredict = async () => {
    if (!file) {
      alert("Please select an image first");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post<{ prediction: string }>(
        "http://localhost:5000/predict",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setPrediction(res.data.prediction);
    } catch (error) {
      console.error(error);
      alert("Prediction failed. Check backend server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to right, #ffe6f0, #fff0f5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "'Poppins', sans-serif",
      padding: "2rem"
    }}>
      <div style={{
        background: "#fff",
        padding: "2.5rem",
        borderRadius: "16px",
        boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
        width: "420px",
        textAlign: "center"
      }}>
        <h1 style={{ color: "#ff3399", marginBottom: "1.5rem" }}>Chest X-ray Detection</h1>

        {/* Upload Section */}
        <label htmlFor="file-upload" style={{
          display: "block",
          padding: "1rem",
          border: "2px dashed #ff99cc",
          borderRadius: "12px",
          background: "#fff0f5",
          color: "#ff3399",
          cursor: "pointer",
          marginBottom: "1rem",
          fontWeight: "500",
          transition: "0.3s",
        }}>
          {file ? "Change Image" : "Click to Upload X-ray"}
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </label>

        <button
          onClick={handlePredict}
          style={{
            padding: "0.8rem 1.5rem",
            background: "#ff3399",
            color: "#fff",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "600",
            marginBottom: "1rem",
            width: "100%",
            fontSize: "1rem",
            transition: "0.3s"
          }}
          disabled={loading}
        >
          {loading ? "Predicting..." : "Predict"}
        </button>

        {/* Preview */}
        {preview && (
          <div style={{
            marginTop: "1rem",
            border: "1px solid #ffcce6",
            borderRadius: "12px",
            padding: "0.5rem",
            background: "#fff0f5"
          }}>
            <h3 style={{ color: "#ff3399", marginBottom: "0.5rem" }}>Preview:</h3>
            <img src={preview} alt="X-ray Preview" style={{ width: "100%", borderRadius: "12px" }} />
          </div>
        )}

        {/* Prediction */}
        {prediction && (
          <div style={{
            marginTop: "1.5rem",
            padding: "1rem",
            borderRadius: "12px",
            background: prediction === "Pneumonia" ? "#ffd6e6" : "#ccffdd",
            color: prediction === "Pneumonia" ? "#b0003b" : "#006400",
            fontWeight: "700",
            fontSize: "1.1rem"
          }}>
            Prediction: {prediction}
          </div>
        )}
      </div>
    </div>
  );
}
