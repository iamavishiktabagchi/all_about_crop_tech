import React from "react";
import "./FertilizerCropDetail.css";

const PRODUCTS = {
  Cotton: [
    {
      img: "/fertilizer-blue.png",
      name: "Lethal Super 505",
      details: "Ammonium Nitrate",
      price: "₹303/litre",
      seller: "Buy now"
    },
    {
      img: "/fertilizer-red.png",
      name: "Romicide Liquid",
      details: "Ammonium nitrate + Urea",
      price: "₹303/litre",
      seller: "Buy now"
    },
    {
      img: "/fertilizer-green.png",
      name: "N-32 Azospirillum",
      details: "Urea",
      price: "₹303/litre",
      seller: "Buy now"
    }
  ],
  Wheat: [
    {
      img: "/fertilizer-orange.png",
      name: "Shriram Farm Solutions",
      details: "Ammonium Nitrate",
      price: "₹303/litre",
      seller: "Buy now"
    },
    {
      img: "/fertilizer-red.png",
      name: "Romicide Liquid",
      details: "Ammonium nitrate + Urea",
      price: "₹303/litre",
      seller: "Buy now"
    },
    {
      img: "/fertilizer-green.png",
      name: "N-32 Azospirillum",
      details: "Urea",
      price: "₹303/litre",
      seller: "Buy now"
    }
  ]
}

export default function FertilizerCropDetail({ crop, onProductClick, onBack }) {
  return (
    <div className="fert-detail-bg">
      <div className="fert-detail-header">
        <button className="fert-detail-back" onClick={onBack}>&larr;</button>
        <span className="fert-detail-header-title">{crop} Fertilizers</span>
      </div>
      <div className="fert-detail-crop-hero">
        <img src={crop === "Cotton" ? "/cotton1.png" : "/wheat1.png"} alt={crop} />
      </div>
      <div className="fert-status-note">Your soil seems Nitrogen deficit for growing {crop.toLowerCase()}</div>
      <div className="fert-recomm-label">Recommended fixes</div>
      <div className="fert-product-list">
        {PRODUCTS[crop].map((product, idx) => (
          <div className="fert-product-card" key={idx}>
            <img src={product.img} alt={product.name} />
            <div className="fert-product-info">
              <div className="fert-name">{product.name}</div>
              <div className="fert-details">{product.details}</div>
              <div className="fert-price">{product.price}</div>
            </div>
            <button className="fert-buy-btn" onClick={() => onProductClick(product)}>
              {product.seller}
            </button>
          </div>
        ))}
      </div>
      <div className="fert-nav-light">
        <span>🌤️</span><span>🏠</span><span>👤</span>
      </div>
    </div>
  );
}