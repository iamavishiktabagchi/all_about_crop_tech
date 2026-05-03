import React from 'react';
import './PesticideProductDetail.css';

export default function PesticideProductDetail({ product, onBack, onBuyNow }) {
  return (
    <div className="pesticide-prod-detail-container">
      <div className="pesticide-prod-header">
        <button className="pesticide-prod-back" onClick={onBack}>←</button>
        <h1 className="pesticide-prod-title">Product Detail</h1>
      </div>

      <div className="pesticide-prod-image-section">
        <img src={product.image} alt={product.name} className="pesticide-prod-img" />
      </div>

      <div className="pesticide-prod-info-card">
        <div className="pesticide-prod-seller">
          <div className="pesticide-seller-avatar">👤</div>
          <div className="pesticide-seller-details">
            <p className="pesticide-seller-name">Manoj Kumar</p>
            <p className="pesticide-seller-location">Theni, TamilNadu</p>
          </div>
          <button className="pesticide-seller-call">📞</button>
        </div>

        <h2 className="pesticide-prod-name">{product.name}</h2>

        <div className="pesticide-prod-details">
          <div className="pesticide-detail-row">
            <span className="pesticide-detail-icon">💰</span>
            <div>
              <p className="pesticide-detail-label">Price</p>
              <p className="pesticide-detail-value">{product.price}</p>
            </div>
          </div>

          <div className="pesticide-detail-row">
            <span className="pesticide-detail-icon">📅</span>
            <div>
              <p className="pesticide-detail-label">Date</p>
              <p className="pesticide-detail-value">24/07/24</p>
            </div>
          </div>

          <div className="pesticide-detail-row">
            <span className="pesticide-detail-icon">📍</span>
            <div>
              <p className="pesticide-detail-label">Location</p>
              <p className="pesticide-detail-value">Theni, TamilNadu</p>
            </div>
          </div>
        </div>

        <div className="pesticide-prod-description">
          <h3 className="pesticide-desc-title">Description</h3>
          <p className="pesticide-desc-text">
            About the product About the product About the product About the product
            About the product About the product About the product...
            <span className="pesticide-desc-more">more</span>
          </p>
        </div>

        <button className="pesticide-prod-buy-btn" onClick={onBuyNow}>
          Buy now
        </button>
      </div>

      <div className="pesticide-bottom-nav">
        <div className="pesticide-nav-item">🌤️<br/>Weather</div>
        <div className="pesticide-nav-item active">🏠<br/>Home</div>
        <div className="pesticide-nav-item">👤<br/>Profile</div>
      </div>
    </div>
  );
}