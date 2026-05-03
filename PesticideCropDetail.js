import React from 'react';
import './PesticideCropDetail.css';

export default function PesticideCropDetail({ cropName, onBack, onSelectProduct }) {
  const products = [
    {
      id: 1,
      name: 'Dhanuka Super D',
      composition: 'Chlorpyrifos + Cypermethrin',
      price: 'Rs 14/kg',
      image: '/fertilizer1.png'  // Using fertilizer images
    },
    {
      id: 2,
      name: 'Bayer Solomon',
      composition: 'Imidacloprid + Beta-Cyfluthrin',
      price: 'Rs 399/100ml',
      image: '/fertilizer2.png'  // Using fertilizer images
    },
    {
      id: 3,
      name: 'GSP Helipro',
      composition: 'Chlorantraniliprole',
      price: 'Rs 843.33/100ml',
      image: '/fertilizer3.png'  // Using fertilizer images
    }
  ];

  return (
    <div className="pesticide-detail-container">
      <div className="pesticide-detail-header">
        <button className="pesticide-detail-back" onClick={onBack}>←</button>
      </div>

      <div className="pesticide-detail-hero">
        <img
          src={cropName === 'Cotton' ? '/cotton-plant.png' : '/wheat-plant.png'}
          alt={cropName}
          className="pesticide-detail-hero-img"
        />
      </div>

      <div className="pesticide-detail-content">
        <h2 className="pesticide-detail-crop-name">{cropName} plant</h2>

        <div className="pesticide-product-list">
          {products.map(product => (
            <div key={product.id} className="pesticide-product-card">
              <img src={product.image} alt={product.name} className="pesticide-product-img" />
              <div className="pesticide-product-info">
                <h3 className="pesticide-product-name">{product.name}</h3>
                <p className="pesticide-product-comp">{product.composition}</p>
                <p className="pesticide-product-price">{product.price}</p>
                <button
                  className="pesticide-buy-btn"
                  onClick={() => onSelectProduct(product)}
                >
                  Buy now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pesticide-bottom-nav">
        <div className="pesticide-nav-item">🌤️<br/>Weather</div>
        <div className="pesticide-nav-item active">🏠<br/>Home</div>
        <div className="pesticide-nav-item">👤<br/>Profile</div>
      </div>
    </div>
  );
}