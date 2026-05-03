import React from "react";
import "./FertilizerOrderSuccess.css";

export default function FertilizerOrderSuccess({ onDone }) {
  return (
    <div className="fert-succ-bg">
      <div className="fert-succ-header">
        <span className="fert-succ-header-title">Order Success</span>
      </div>
      <div className="fert-succ-body">
        <div className="fert-succ-bag">
          <svg width="60" height="60"><circle cx="30" cy="38" r="16" fill="none" stroke="#198d38" strokeWidth="3"/><rect x="14" y="22" width="32" height="22" fill="none" stroke="#198d38" strokeWidth="3"/><rect x="19" y="30" width="8" height="0" fill="none" stroke="#198d38" strokeWidth="3"/><rect x="33" y="30" width="8" height="0" fill="none" stroke="#198d38" strokeWidth="3"/></svg>
        </div>
        <div className="fert-succ-msg">Your order was <b>successful!</b></div>
        <div className="fert-succ-note">You will get a response within a few minutes.</div>
        <button className="fert-succ-done-btn" onClick={onDone}>Done</button>
      </div>
      <div className="fert-nav-light">
        <span>🌤️</span><span>🏠</span><span>👤</span>
      </div>
    </div>
  );
}