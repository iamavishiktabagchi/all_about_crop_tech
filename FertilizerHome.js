import React from "react";
import "./FertilizerHome.css";

export default function FertilizerHome({ onSelectCrop, onBack }) {
  return (
    <div className="fert-bg">
      <div className="fert-header">
        <button className="fert-back" onClick={onBack}>&larr;</button>
        <span className="fert-header-text">Fertilizers</span>
      </div>
      <input className="fert-search" placeholder="Enter the Crop name......" />
      <div className="fert-crop-card-list">
        <div className="fert-crop-card" onClick={() => onSelectCrop("Cotton")}>
          <img src="/cotton1.png" alt="Cotton" />
          <span>Cotton</span>
          <span className="fert-arrow">&#8250;</span>
        </div>
        <div className="fert-crop-card" onClick={() => onSelectCrop("Wheat")}>
          <img src="/wheat1.png" alt="Wheat" />
          <span>Wheat</span>
          <span className="fert-arrow">&#8250;</span>
        </div>
      </div>
      <div className="fert-nav">
        <span>🌤️</span>
        <span>🏠</span>
        <span>👤</span>
      </div>
    </div>
  );
}