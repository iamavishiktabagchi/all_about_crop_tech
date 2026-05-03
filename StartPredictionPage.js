import React from "react";
import "./StartPredictionPage.css";

export default function StartPredictionPage({ onBack, onStart }) {
  return (
    <div className="start-pred-bg">
      <div className="start-pred-header-bar">
        <button className="start-pred-back-btn" onClick={onBack}>&larr;</button>
        <span className="start-pred-header-title">Crop Prediction</span>
      </div>
      <div className="start-pred-content">
        <span className="start-pred-emoji">🌱</span>
        <button className="start-pred-main-btn" onClick={onStart}>
          Start Prediction
        </button>
      </div>
    </div>
  );
}