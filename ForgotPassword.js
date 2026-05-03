import React, { useState } from 'react';
import './ForgotPassword.css';

const ForgotPassword = ({ onBackToLogin }) => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleCodeSubmit = (e) => {
    e.preventDefault();
    setStep(3);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setStep(4);
  };

  const handleBackToLogin = () => {
    onBackToLogin(); // This will take us back to login page
  };

  return (
    <div className="forgot-password-container">
      <div className="header">
        <div className="time">9:41</div>
      </div>

      {step === 1 && (
        <div className="step-content">
          <h2>Forget password</h2>
          <p>Please enter your email to reset the password.</p>
          
          <form onSubmit={handleEmailSubmit}>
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
            <button type="submit" className="continue-btn">Continue</button>
          </form>
          
          <p className="back-link" onClick={handleBackToLogin}>
            ← Back to Login
          </p>
        </div>
      )}

      {step === 2 && (
        <div className="step-content">
          <h2>Check your email</h2>
          <p>We sent a reset link to <strong>{email}</strong><br />
          Enter 5-digit code that mentioned in the email.</p>
          
          <form onSubmit={handleCodeSubmit}>
            <div className="input-group">
              <label>Verify Code</label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter 5-digit code"
                maxLength="5"
                required
              />
            </div>
            <p className="resend-text">Haven't got the email yet? Resend email.</p>
            <button type="submit" className="continue-btn">Continue</button>
          </form>
          
          <p className="back-link" onClick={() => setStep(1)}>
            ← Back to Email
          </p>
        </div>
      )}

      {step === 3 && (
        <div className="step-content">
          <h2>Set a new password</h2>
          <p>Create a new password. Ensure it differs from previous ones for security.</p>
          
          <form onSubmit={handlePasswordSubmit}>
            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                required
              />
            </div>
            <div className="input-group">
              <label>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                required
              />
            </div>
            <button type="submit" className="continue-btn">Continue</button>
          </form>
          
          <p className="back-link" onClick={() => setStep(2)}>
            ← Back to Code Verification
          </p>
        </div>
      )}

      {step === 4 && (
        <div className="step-content">
          <h2>Successful</h2>
          <p>Congratulations! Your password has been changed. Click continue to login.</p>
          <button 
            className="continue-btn"
            onClick={handleBackToLogin}  // This goes back to login
          >
            Continue to Login
          </button>
        </div>
      )}
    </div>
  );
};

export default ForgotPassword;