import { useState } from "react";
import { useTranslation } from "react-i18next";
import './Upload.css';

import ResultCard from "../components/ResultCard";
 // import your overlay

function Upload() {
  const [file, setFile] = useState(null);
  const [detectedDisease, setDetectedDisease] = useState(""); // NEW
  const { t } = useTranslation();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file) {
      // 🔹 Here you’d normally call your ML/disease detection API.
      // For demo, let's hardcode a result:
      const fakeDetection = "Powdery Mildew";
      setDetectedDisease(fakeDetection);

      alert(t("uploadSuccess")); 
    }
  };

  return (
    <div className="upload-container">
      <h2 className="upload-title">📤 {t("uploadTitle")}</h2>
      <form onSubmit={handleSubmit} className="upload-form">
        <input
          type="file"
          onChange={handleFileChange}
          className="file-input"
          accept="image/*"
        />
        <button type="submit" className="submit-btn">
          {t("submitBtn")}
        </button>
      </form>
      {file && <p className="file-info">{t("selectedFile")}: {file.name}</p>}

      {/* 🔹 Show ResultCard when we have a detected disease */}
      {detectedDisease && <ResultCard detectedDisease={detectedDisease} />}
    </div>
  );
}

export default Upload;
