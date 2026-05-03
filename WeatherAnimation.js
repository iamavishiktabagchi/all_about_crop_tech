import React, { useEffect } from "react";
import "./WeatherAnimation.css";

const WeatherAnimation = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 8000); // 8 seconds for smooth transition
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="weather-animation-bg">
      <div className="stars">
        <div className="star" style={{ top: '15%', left: '30%' }}></div>
        <div className="star" style={{ top: '25%', left: '60%' }}></div>
        <div className="star" style={{ top: '12%', left: '80%' }}></div>
        <div className="star" style={{ top: '20%', left: '45%' }}></div>
        <div className="star" style={{ top: '28%', left: '70%' }}></div>
      </div>

      <div className="sun"></div>

      <div className="cloud cloud1"></div>
      <div className="cloud cloud2"></div>

      <div className="splash-text">
        <h1>PAWAN</h1>
        <p>THE FUTURE OF FORECASTING</p>
      </div>
    </div>
  );
};

export default WeatherAnimation;