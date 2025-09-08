import React, { useState, useEffect } from "react";

import diseaseTips from "./DiseaseTips";


import '../App.css';



function ResultCard({ detectedDisease }) {
  const [tip, setTip] = useState("");

  useEffect(() => {
    if (detectedDisease && diseaseTips[detectedDisease]) {
      setTip(diseaseTips[detectedDisease]);
    }
  }, [detectedDisease]);

  if (!detectedDisease || !tip) return null; // don't show if no result

  return (
    <div className="tip-overlay">
      <h3>Disease: {detectedDisease}</h3>
      <p><strong>Tip:</strong> {tip}</p>
    </div>
  );
}

export default ResultCard;
