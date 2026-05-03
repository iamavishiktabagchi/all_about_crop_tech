import React, { useState } from 'react';
import './AdditionalInfo.css';

const AdditionalInfo = ({ onComplete, onBack, userName = 'Ayan' }) => {
  const [formData, setFormData] = useState({
    phoneNumber: '',
    address: '',
    aadhaarNumber: '',
    landSize: '',
    soilHealthCardNumber: ''
  });

  const [currentStep, setCurrentStep] = useState('main'); // 'main' or 'manual'
  const [isEditingName, setIsEditingName] = useState(false);
  const [currentUserName, setCurrentUserName] = useState(userName);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNameChange = (e) => {
    setCurrentUserName(e.target.value);
  };

  const handleNameSave = () => {
    setIsEditingName(false);
    // You can save the name to your state or backend here
    console.log('Name updated to:', currentUserName);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Additional info submitted:', { ...formData, userName: currentUserName });
    onComplete();
  };

  const handleManualInput = () => {
    setCurrentStep('manual');
  };

  const handleBackToMain = () => {
    setCurrentStep('main');
  };

  const handleScanUpload = () => {
    // Create a file input element
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*,application/pdf';
    
    // Add event listener for when file is selected
    fileInput.addEventListener('change', (event) => {
      const file = event.target.files[0];
      if (file) {
        console.log('File selected:', file.name);
        alert(`File "${file.name}" selected! You can now upload it to your server.`);
      }
    });
    
    // Trigger file selection
    fileInput.click();
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    // Handle manual soil data submission
    console.log('Manual soil data submitted');
    onComplete();
  };

  if (currentStep === 'manual') {
    return (
      <div className="additional-info-container">
        <div className="header">
          <div className="time">9:41</div>
          <button className="back-btn" onClick={handleBackToMain}>
            ← Back
          </button>
        </div>

        <div className="content">
          <h1>Manual Input</h1>
          <p>Enter soil health parameters manually</p>

          <form onSubmit={handleManualSubmit}>
            <div className="input-group">
              <label>Enter N Value (Nitrogen)</label>
              <input
                type="number"
                name="nValue"
                placeholder="Enter Nitrogen value"
                required
              />
            </div>

            <div className="input-group">
              <label>Enter P Value (Phosphorus)</label>
              <input
                type="number"
                name="pValue"
                placeholder="Enter Phosphorus value"
                required
              />
            </div>

            <div className="input-group">
              <label>Enter K Value (Potassium)</label>
              <input
                type="number"
                name="kValue"
                placeholder="Enter Potassium value"
                required
              />
            </div>

            <div className="input-group">
              <label>Enter Temperature (°C)</label>
              <input
                type="number"
                name="temperature"
                placeholder="Enter temperature"
                required
              />
            </div>

            <div className="input-group">
              <label>Enter Humidity (%)</label>
              <input
                type="number"
                name="humidity"
                placeholder="Enter humidity"
                required
              />
            </div>

            <div className="input-group">
              <label>Enter pH Level</label>
              <input
                type="number"
                name="phLevel"
                step="0.1"
                placeholder="Enter pH level"
                required
              />
            </div>

            <div className="input-group">
              <label>Enter Rainfall (mm)</label>
              <input
                type="number"
                name="rainfall"
                placeholder="Enter rainfall"
                required
              />
            </div>

            <button type="submit" className="submit-btn">
              Submit
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="additional-info-container">
      <div className="header">
        <div className="time">9:41</div>
      </div>

      <div className="content">
        <div className="user-greeting">
          {isEditingName ? (
            <div className="name-edit-container">
              <input
                type="text"
                value={currentUserName}
                onChange={handleNameChange}
                className="name-edit-input"
                autoFocus
              />
              <button 
                className="save-name-btn"
                onClick={handleNameSave}
              >
                ✓
              </button>
            </div>
          ) : (
            <div className="name-display-container">
              <h1>Hello {currentUserName}!</h1>
              <button 
                className="edit-name-btn"
                onClick={() => setIsEditingName(true)}
              >
                ✏️
              </button>
            </div>
          )}
        </div>
        
        <p className="subtitle">Please provide some additional information</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className="input-group">
            <label>Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Enter your complete address"
              rows="3"
              required
            />
          </div>

          <div className="input-group">
            <label>Aadhaar Number</label>
            <input
              type="text"
              name="aadhaarNumber"
              value={formData.aadhaarNumber}
              onChange={handleInputChange}
              placeholder="Enter 12-digit Aadhaar number"
              maxLength="12"
              required
            />
          </div>

          <div className="input-group">
            <label>Total Land Size (Acres/Hectares)</label>
            <input
              type="text"
              name="landSize"
              value={formData.landSize}
              onChange={handleInputChange}
              placeholder="e.g., 5 Acres or 2 Hectares"
              required
            />
          </div>

          <div className="input-group">
            <label>Soil Health Card Number</label>
            <input
              type="text"
              name="soilHealthCardNumber"
              value={formData.soilHealthCardNumber}
              onChange={handleInputChange}
              placeholder="Enter soil health card number"
              required
            />
          </div>

          <div className="card-upload-section">
            <h3>Scan and Upload Your Soil Health Card</h3>
            <button type="button" className="upload-btn" onClick={handleScanUpload}>
              📷 Scan and Upload
            </button>
            
            <div className="manual-option">
              <p>Or</p>
              <button type="button" className="manual-btn" onClick={handleManualInput}>
                Input Manually
              </button>
            </div>
          </div>

          <button type="submit" className="submit-btn">
            Complete Registration
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdditionalInfo;