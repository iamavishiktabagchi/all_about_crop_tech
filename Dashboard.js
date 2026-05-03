import React from 'react';
import './Dashboard.css';

const Dashboard = ({
  onLogout,
  userName = 'Ayan',
  onWeatherIntro,
  onProfile,
  onCropPrediction,
  onCropYield,
  onCropDiseases,
  onFertilizer,
  onPesticide
}) => {

  const handleCardClick = (title) => {
    switch (title) {
      case 'Crop Yield':
        onCropYield?.();
        break;
      case 'Crop Prediction':
        onCropPrediction?.();
        break;
      case 'Crop Diseases':
        onCropDiseases?.();
        break;
      case 'Fertilizer':
        onFertilizer?.();
        break;
      case 'Pesticides':
        onPesticide?.();
        break;
      default:
        console.log(`${title} clicked`);
    }
  };

  const dashboardItems = [
    {
      id: 1,
      title: 'Crop Yield',
      description: 'Check and manage crop yields',
      icon: '/logo1.png',
      color: '#28a745'
    },
    {
      id: 2,
      title: 'Crop Prediction',
      description: 'Predict future harvest',
      icon: '/logo2.png',
      color: '#17a2b8'
    },
    {
      id: 3,
      title: 'Irrigation',
      description: 'Manage water and irrigation',
      icon: '/logo3.png',
      color: '#007bff'
    },
    {
      id: 4,
      title: 'Fertilizer',
      description: 'Fertilizer recommendations',
      icon: '/logo4.png',
      color: '#6f42c1'
    },
    {
      id: 5,
      title: 'Crop Diseases',
      description: 'Identify and treat diseases',
      icon: '/logo5.png',
      color: '#fd7e14'
    },
    {
      id: 6,
      title: 'Pesticides',
      description: 'Pest control solutions',
      icon: '/logo6.png',
      color: '#dc3545'
    }
  ];

  return (
    <div className="dashboard-container">

      {/* Header */}
      <div className="dashboard-header">
        <div className="header-top">
          <div className="time">8:41</div>
          <div className="user-profile">
            <span className="user-name">{userName}</span>
            <span className="user-location">Odisha</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        <h1 className="dashboard-title">Odicrop Dashboard</h1>

        <div className="dashboard-grid">
          {dashboardItems.map(item => (
            <div
              key={item.id}
              className="dashboard-card"
              onClick={() => handleCardClick(item.title)}
              style={{ cursor: 'pointer' }}
            >
              <div className="card-icon">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="card-image"
                  onError={e => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div
                  className="card-fallback"
                  style={{ backgroundColor: item.color }}
                >
                  {item.title.charAt(0)}
                </div>
              </div>

              <h3 className="card-title">{item.title}</h3>
              <p className="card-description">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Chatbot */}
      <div className="chatbot-icon">
        <span className="chatbot-emoji">💬</span>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-navigation">
        <div className="nav-item active">
          <span className="nav-icon">🏠</span>
          <span className="nav-label">Home</span>
        </div>

        <div
          className="nav-item"
          onClick={onWeatherIntro}
          style={{ cursor: 'pointer' }}
        >
          <span className="nav-icon">🌤️</span>
          <span className="nav-label">Weather</span>
        </div>

        <div
          className="nav-item"
          onClick={onProfile}
          style={{ cursor: 'pointer' }}
        >
          <span className="nav-icon">👤</span>
          <span className="nav-label">Profile</span>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;