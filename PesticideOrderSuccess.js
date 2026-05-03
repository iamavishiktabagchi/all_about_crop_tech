import React from 'react';
import './PesticideOrderSuccess.css';

export default function PesticideOrderSuccess({ onDone }) {
  return (
    <div className="pesticide-success-container">
      <div className="pesticide-success-header">
        <button className="pesticide-success-back" onClick={onDone}>←</button>
        <h1 className="pesticide-success-title">Order Success</h1>
      </div>

      <div className="pesticide-success-content">
        <div className="pesticide-success-icon">🛍️</div>
        <h2 className="pesticide-success-message">Your order was successful!</h2>
        <p className="pesticide-success-subtitle">You will get a response within a few minutes.</p>
        <button className="pesticide-success-done-btn" onClick={onDone}>Done</button>
      </div>
    </div>
  );
}