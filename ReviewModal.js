import React, { useState } from "react";
import "./ReviewModal.css";

export default function ReviewModal({ onClose, onSubmit }) {
  const [stars, setStars] = useState(5);
  const [comment, setComment] = useState("");

  return (
    <div className="review-modal-overlay">
      <div className="review-modal">
        <button className="review-modal-close" onClick={onClose}>&times;</button>
        <h2 className="review-modal-title">Rate Your Experience</h2>
        <div className="review-stars-box">
          {[1, 2, 3, 4, 5].map(i => (
            <span
              key={i}
              className={"review-star" + (stars >= i ? " active" : "")}
              onClick={() => setStars(i)}
            >⭐</span>
          ))}
        </div>
        <textarea
          autoFocus
          className="review-modal-textarea"
          value={comment}
          maxLength={250}
          placeholder="Write your review (optional)"
          onChange={e => setComment(e.target.value)}
        />
        <button
          className="review-modal-submit"
          onClick={() => {
            onSubmit({ stars, comment });
            onClose();
          }}
        >
          Submit Review
        </button>
      </div>
    </div>
  );
}