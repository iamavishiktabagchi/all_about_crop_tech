import React from "react";
import "./FertilizerProductDetail.css";

export default function FertilizerProductDetail({ crop, product, onBuyNow, onBack }) {
  return (
    <div className="fert-prod-bg">
      <div className="fert-prod-header">
        <button className="fert-prod-back" onClick={onBack}>&larr;</button>
        <span className="fert-prod-header-title">Product Detail</span>
      </div>
      <div className="fert-prod-hero">
        <img src={product.img} alt={product.name} />
      </div>
      <div className="fert-prod-info-card">
        <div className="fert-prod-label"> {crop} </div>
        <div className="fert-prod-price">Price <span> {product.price} </span></div>
        <div className="fert-prod-desc-title">Description</div>
        <div className="fert-prod-desc">About the product About the product About the product About the product About the product About the product About the product.</div>
        <button className="fert-prod-buy-btn" onClick={onBuyNow}>Buy Now</button>
      </div>
      <div className="fert-nav-light">
        <span>🌤️</span><span>🏠</span><span>👤</span>
      </div>
    </div>
  );
}