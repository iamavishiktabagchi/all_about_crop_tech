import React, { useState } from 'react';
import './Login.css';

const Login = ({ onForgotPassword, onSignUp, onLoginSuccess, selectedLanguage }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password });
    if (onLoginSuccess) {
      onLoginSuccess();
    }
  };

  const handleGoogleLogin = () => {
    console.log('Google login');
  };

  return (
    <div className="login-container">
      <div className="header">
        <div className="time">9:41</div>
      </div>

      <div className="login-content">
        {/* Logo Section */}
        <div className="logo-section">
          <img 
            src="/logo.png" 
            alt="Odicrop Logo" 
            className="logo-image"
          />
        </div>

        <h1>Log in</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Your Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="contact@gmail.com"
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="password-input-container">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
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

          <div className="forgot-password-link">
            <span onClick={onForgotPassword}>Forgot password?</span>
          </div>

          <button type="submit" className="continue-btn">
            Continue
          </button>
        </form>

        <div className="divider">
          <span>Or</span>
        </div>

        <button className="google-login-btn" onClick={handleGoogleLogin}>
          <span className="google-icon">G</span>
          Login with Google
        </button>

        <div className="signup-link">
          Don't have an account? <span onClick={onSignUp}>Sign up</span>
        </div>
      </div>

      <div className="language-indicator">
        Selected Language: {selectedLanguage}
      </div>
    </div>
  );
};

export default Login;