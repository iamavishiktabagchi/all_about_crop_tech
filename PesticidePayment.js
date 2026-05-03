import React, { useState } from 'react';
import './PesticidePayment.css';

export default function PesticidePayment({ onBack, onPaymentComplete }) {
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryMonth, setExpiryMonth] = useState('');
  const [expiryYear, setExpiryYear] = useState('');
  const [cvv, setCvv] = useState('');
  const [saveCard, setSaveCard] = useState(false);

  const handlePaytmClick = () => {
    window.open('https://paytm.com/', '_blank');
  };

  const handleGooglePayClick = () => {
    window.open('https://pay.google.com/', '_blank');
  };

  const handlePayment = () => {
    onPaymentComplete();
  };

  return (
    <div className="pesticide-payment-container">
      <div className="pesticide-payment-header">
        <button className="pesticide-payment-back" onClick={onBack}>←</button>
        <h1 className="pesticide-payment-title">Payment Method</h1>
      </div>

      <div className="pesticide-payment-progress">
        <div className="pesticide-progress-step completed">
          <div className="pesticide-step-circle">✓</div>
          <p className="pesticide-step-label">DELIVERY</p>
        </div>
        <div className="pesticide-progress-line"></div>
        <div className="pesticide-progress-step completed">
          <div className="pesticide-step-circle">✓</div>
          <p className="pesticide-step-label">ADDRESS</p>
        </div>
        <div className="pesticide-progress-line"></div>
        <div className="pesticide-progress-step active">
          <div className="pesticide-step-circle">3</div>
          <p className="pesticide-step-label">PAYMENT</p>
        </div>
      </div>

      <div className="pesticide-payment-methods">
        <button 
          className="pesticide-payment-method"
          onClick={handlePaytmClick}
        >
          <img src="/paytm.png" alt="Paytm" className="pesticide-payment-logo" />
        </button>
        
        <button 
          className="pesticide-payment-method"
        >
          <span style={{ fontSize: '20px' }}>💳</span>
          <span style={{ fontSize: '12px', marginTop: '4px' }}>Credit Card</span>
        </button>
        
        <button 
          className="pesticide-payment-method"
          onClick={handleGooglePayClick}
        >
          <img src="/googlepay.png" alt="Google Pay" className="pesticide-payment-logo" />
        </button>
      </div>

      <div className="pesticide-card-preview">
        <img src="/credit-card.png" alt="Card" className="pesticide-card-image" />
      </div>

      <div className="pesticide-card-form">
        <div className="pesticide-form-group">
          <label className="pesticide-form-label">
            <span className="pesticide-label-icon">👤</span>
            Name on the card
          </label>
          <input
            type="text"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            className="pesticide-form-input"
          />
        </div>

        <div className="pesticide-form-group">
          <label className="pesticide-form-label">
            <span className="pesticide-label-icon">💳</span>
            Card number
          </label>
          <input
            type="text"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            maxLength="16"
            className="pesticide-form-input"
          />
        </div>

        <div className="pesticide-form-row">
          <div className="pesticide-form-group">
            <label className="pesticide-form-label">
              <span className="pesticide-label-icon">📅</span>
              Month / Year
            </label>
            <div className="pesticide-expiry-inputs">
              <input
                type="text"
                value={expiryMonth}
                onChange={(e) => setExpiryMonth(e.target.value)}
                placeholder="MM"
                maxLength="2"
                className="pesticide-form-input-small"
              />
              <span>/</span>
              <input
                type="text"
                value={expiryYear}
                onChange={(e) => setExpiryYear(e.target.value)}
                placeholder="YY"
                maxLength="2"
                className="pesticide-form-input-small"
              />
            </div>
          </div>

          <div className="pesticide-form-group">
            <label className="pesticide-form-label">
              <span className="pesticide-label-icon">🔒</span>
              CVV
            </label>
            <input
              type="password"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              maxLength="3"
              className="pesticide-form-input-small"
            />
          </div>
        </div>

        <div className="pesticide-save-card">
          <input
            type="checkbox"
            id="saveCard"
            checked={saveCard}
            onChange={(e) => setSaveCard(e.target.checked)}
            className="pesticide-checkbox"
          />
          <label htmlFor="saveCard" className="pesticide-save-label">Save this card</label>
        </div>

        <button className="pesticide-submit-payment" onClick={handlePayment}>
          Make a payment
        </button>
      </div>
    </div>
  );
}