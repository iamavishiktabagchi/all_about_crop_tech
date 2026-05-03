import React, { useState } from "react";
import "./FertilizerPayment.css";

export default function FertilizerPayment({ onPay, onBack }) {
  const [selected, setSelected] = useState("creditcard");

  return (
    <div className="fert-pay-bg">
      <div className="fert-pay-header">
        <button className="fert-pay-back" onClick={onBack}>&larr;</button>
        <span className="fert-pay-header-title">Payment Method</span>
      </div>
      <div className="fert-pay-options">
        <button
          className={`fert-pay-method ${selected === "paytm" ? "selected" : ""}`}
          onClick={() => window.open("https://paytm.com/", "_blank")}
          type="button"
        >
          <img src="/paytm.png" alt="Paytm" className="pay-icon" />
          Paytm
        </button>
        <button
          className={`fert-pay-method ${selected === "gpay" ? "selected" : ""}`}
          onClick={() => window.open("https://pay.google.com/", "_blank")}
          type="button"
        >
          <img src="/googlepay.png" alt="Google Pay" className="pay-icon" />
          Google Pay
        </button>
        <button
          className={`fert-pay-method ${selected === "netbanking" ? "selected" : ""}`}
          onClick={() => setSelected("netbanking")}
        >
          <img src="/bank.png" alt="Netbanking" className="pay-icon" />
          Netbanking
        </button>
        <button
          className={`fert-pay-method ${selected === "creditcard" ? "selected" : ""}`}
          onClick={() => setSelected("creditcard")}
        >
          <img src="/card.png" alt="Credit Card" className="pay-icon" />
          Credit/Debit Card
        </button>
      </div>
      {selected === "creditcard" && (
        <div className="fert-pay-cardfields">
          <div className="fert-pay-card-demo" />
          <input className="fert-pay-input" placeholder="Name on the card" />
          <input className="fert-pay-input" placeholder="Card number" />
          <div style={{ display: "flex", gap: 8 }}>
            <input className="fert-pay-input" placeholder="Month / Year" style={{ flex: 1 }} />
            <input className="fert-pay-input" placeholder="CVV" style={{ flex: 1, maxWidth: 90 }} />
          </div>
          <div className="fert-pay-save-row">
            <input type="checkbox" id="savecard" />
            <label htmlFor="savecard">Save this card</label>
          </div>
          <button className="fert-pay-btn" onClick={onPay}>Make a payment</button>
        </div>
      )}
      {(selected === "netbanking") && (
        <div className="fert-pay-netbank-box">
          <select className="fert-pay-input" style={{ marginTop: 14 }}>
            <option>Choose your bank</option>
            <option>SBI</option>
            <option>HDFC</option>
            <option>ICICI</option>
            <option>Axis</option>
            <option>Bank of Baroda</option>
          </select>
          <button className="fert-pay-btn" onClick={onPay}>Pay and Complete Order</button>
        </div>
      )}
      <div className="fert-nav-light">
        <span>🌤️</span><span>🏠</span><span>👤</span>
      </div>
    </div>
  );
}