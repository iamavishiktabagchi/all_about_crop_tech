import React, { useState } from 'react';
import './PesticideHome.css';

export default function PesticideHome({ onBack, onSelectCrop }) {
  const [searchTerm, setSearchTerm] = useState('');

  const crops = [
    { id: 1, name: 'Cotton', image: '/cotton-plant.png' },
    { id: 2, name: 'Wheat', image: '/wheat-plant.png' }
  ];

  const filteredCrops = crops.filter(crop =>
    crop.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pesticide-home-container">
      <div className="pesticide-home-header">
        <button className="pesticide-back-btn" onClick={onBack}>←</button>
        <h1 className="pesticide-home-title">Pesticides</h1>
      </div>

      <div className="pesticide-search-box">
        <input
          type="text"
          placeholder="Enter the Crop name...."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pesticide-search-input"
        />
      </div>

      <div className="pesticide-crop-list">
        {filteredCrops.map(crop => (
          <div
            key={crop.id}
            className="pesticide-crop-item"
            onClick={() => onSelectCrop(crop.name)}
          >
            <img src={crop.image} alt={crop.name} className="pesticide-crop-img" />
            <span className="pesticide-crop-name">{crop.name}</span>
            <span className="pesticide-crop-arrow">▶</span>
          </div>
        ))}
      </div>

      <div className="pesticide-or-section">
        <div className="pesticide-or-line"></div>
        <span className="pesticide-or-text">OR</span>
        <div className="pesticide-or-line"></div>
      </div>

      <div className="pesticide-camera-section">
        <div className="pesticide-camera-icon">📷</div>
        <p className="pesticide-camera-text">Help us identify disease of your crop</p>
      </div>

      <div className="pesticide-bottom-nav">
        <div className="pesticide-nav-item">🌤️<br/>Weather</div>
        <div className="pesticide-nav-item active">🏠<br/>Home</div>
        <div className="pesticide-nav-item">👤<br/>Profile</div>
      </div>
    </div>
  );
}