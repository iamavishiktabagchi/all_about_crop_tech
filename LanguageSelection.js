import React from 'react';
import './LanguageSelection.css';

const LanguageSelection = ({ onLanguageSelect }) => {
  const languages = [
    { code: 'en', name: 'English' },
    { code: 'or', name: 'Oriya' },
    { code: 'hi', name: 'Hindi' },
    { code: 'bn', name: 'Bengali' },
    { code: 'pa', name: 'Punjabi' },
    { code: 'te', name: 'Telugu' }
  ];

  return (
    <div className="language-container">
      <div className="header">
        <div className="time">9:41</div>
      </div>
      
      <div className="content">
        <h1>Select Language</h1>
        
        <div className="language-grid">
          {languages.map(language => (
            <button
              key={language.code}
              className="language-btn"
              onClick={() => onLanguageSelect(language.name)}
            >
              {language.name}
            </button>
          ))}
        </div>
        
        <button className="next-btn" onClick={() => onLanguageSelect('English')}>
          Next
        </button>
      </div>
    </div>
  );
};

export default LanguageSelection;