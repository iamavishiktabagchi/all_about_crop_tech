import React, { useState } from 'react';
import './SignUp.css';

const SignUp = ({ onLogin, onBack, onSignUpSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle sign up logic here
    console.log('Sign up attempt:', formData);
    // After sign up, navigate to additional info page
    if (onSignUpSuccess) {
      onSignUpSuccess();
    }
  };

  const handleGoogleSignUp = () => {
    // Handle Google sign up logic here
    console.log('Google sign up');
  };

  return (
    <div className="signup-container">
      <div className="header">
        <div className="time">9:41</div>
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
      </div>

      <div className="signup-content">
        {/* Logo */}
        <div className="logo-section">
          <img 
            src="/logo.png" 
            alt="Odicrop Logo" 
            className="logo-image"
          />
        </div>

        <h1>Sign up</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Your Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="input-group">
            <label>Your Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your Email"
              required
            />
          </div>

          <div className="input-group">
            <label>Create Password</label>
            <div className="password-input-container">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your Password"
                required
              />
              <button
                type="button"
                className="show-password-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button type="submit" className="continue-btn">
            Continue
          </button>
        </form>

        <div className="divider">
          <span>Or</span>
        </div>

        <button className="google-login-btn" onClick={handleGoogleSignUp}>
          <span className="google-icon">G</span>
          Sign up with Google
        </button>

        <div className="login-link">
          Already have an account? <span onClick={onLogin}>Log in</span>
        </div>

        <div className="signup-footer">
          <p>Sign up to comment, edit, inspect and more.</p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;