import React from "react";
import cotton1 from "../assets/cotton1.jpg";
import wheat1 from "../assets/wheat1.jpg";
import pesticide1 from "../assets/pesticide1.png";

const PlantList = ({ onProductClick }) => {
  const plants = [
    {
      name: "Cotton plant",
      image: cotton1,
      products: [
        { name: "Dhanuka Super D", price: "₹378/litre", comp: "Chlorpyrifos + Cypermethrin" },
        { name: "Bayer Solomon", price: "₹399/30ml", comp: "Imidacloprid + Beta-Cyfluthrin" },
        { name: "GSP Helipro", price: "₹631.33/100ml", comp: "Chlorantraniliprole" },
      ],
    },
    {
      name: "Wheat plant",
      image: wheat1,
      products: [
        { name: "Lethal Super 505", price: "₹303/litre", comp: "Chlorpyrifos + Cypermethrin" },
        { name: "Samprovan 36", price: "₹280/100ml", comp: "Imidacloprid + Beta-Cyfluthrin" },
        { name: "C-Cyper 25", price: "₹552/100ml", comp: "Chlorpyrifos" },
      ],
    },
  ];

  return (
    <div className="plant-list">
      {plants.map((p) => (
        <div key={p.name} className="plant-card">
          <div className="plant-image" style={{ backgroundImage: `url(${p.image})` }}></div>
          <h2>{p.name}</h2>
          <div className="product-list">
            {p.products.map((prod) => (
              <div
                key={prod.name}
                className="product-card"
                onClick={() => onProductClick(prod)}
              >
                <img src={pesticide1} alt="pesticide" />
                <div className="product-info">
                  <h4>{prod.name}</h4>
                  <p>{prod.comp}</p>
                  <span>{prod.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="bottom-nav">
        <span>☀️</span>
        <span>🏠</span>
        <span>🧑‍🌾</span>
      </div>
    </div>
  );
};

export default PlantList;
