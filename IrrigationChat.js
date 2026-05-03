import React, { useState } from "react";
import "./IrrigationChat.css";
import ChatBot from "./ChatBot";

export default function IrrigationChat({ onClose }) {
  const [mode, setMode] = useState(null);
  const [messages, setMessages] = useState([
    { 
      from: "bot", 
      text: "Hello! How can I help you today? Choose one of the options below or enter your question." 
    }
  ]);
  const [input, setInput] = useState("");
  
  // Irrigation Report State
  const [step, setStep] = useState(0);
  const [cropName, setCropName] = useState("");
  const [location, setLocation] = useState("");
  const [soilFeel, setSoilFeel] = useState("");
  const [lastIrrigation, setLastIrrigation] = useState("");
  const [waterSource, setWaterSource] = useState("");
  const [fieldSize, setFieldSize] = useState("");

  if (mode === "normal") {
    return <ChatBot onClose={onClose} />;
  }

  // Irrigation Report Question Flow
  const irrigationQuestions = [
    {
      id: 0,
      question: "Enter your crop name.",
      options: ["Rice", "Wheat", "Cotton", "Maize", "Sugarcane", "Vegetables"],
      handler: (value) => setCropName(value)
    },
    {
      id: 1,
      question: "Please provide your location",
      options: ["Continue with the previous solution", "Enter new location"],
      handler: (value) => {
        if (value === "Continue with the previous solution") {
          setLocation("Previous Location (Odisha)");
          return true;
        }
        setLocation(value);
      },
      requiresInput: true
    },
    {
      id: 2,
      question: "How does your soil feel today?",
      options: ["Very dry", "Dry", "Moist", "Wet"],
      handler: (value) => setSoilFeel(value)
    },
    {
      id: 3,
      question: "Did you irrigate your plant?",
      options: ["1 day ago", "3-5 days ago", "1 week ago", "More than 1 week"],
      handler: (value) => setLastIrrigation(value)
    },
    {
      id: 4,
      question: "What is your water source?",
      options: ["Bore well", "Canal", "River", "Drip system", "Rainwater"],
      handler: (value) => setWaterSource(value)
    },
    {
      id: 5,
      question: "What is your field size?",
      options: ["Less than 1 acre", "1-5 acres", "5-10 acres", "More than 10 acres"],
      handler: (value) => {
        setFieldSize(value);
        generateIrrigationReport(value);
      }
    }
  ];

  const generateIrrigationReport = (fieldSizeValue) => {
    setTimeout(() => {
      const report = `📊 IRRIGATION REPORT

🌾 Crop: ${cropName}
📍 Location: ${location}
🟤 Soil Condition: ${soilFeel}
💧 Last Irrigation: ${lastIrrigation}
🚰 Water Source: ${waterSource}
📏 Field Size: ${fieldSizeValue}

---

RECOMMENDATION:
${getRecommendation()}

NEXT IRRIGATION: ${getNextIrrigation()}

WATER AMOUNT: ${getWaterAmount()}

TIPS:
${getTips()}`;

      setMessages(prev => [...prev, { from: "bot", text: report }]);
    }, 800);
  };

  const getRecommendation = () => {
    if (soilFeel === "Very dry" || soilFeel === "Dry") {
      return "⚠️ Your soil is dry. Irrigate immediately to prevent crop stress.";
    } else if (soilFeel === "Wet") {
      return "✅ Soil moisture is high. Skip irrigation for 2-3 days.";
    } else {
      return "✅ Soil moisture is optimal. Monitor daily.";
    }
  };

  const getNextIrrigation = () => {
    if (cropName === "Rice") return "Daily (maintain flooded conditions)";
    if (cropName === "Wheat") return "Every 7-10 days";
    if (cropName === "Cotton") return "Every 5-7 days";
    if (cropName === "Maize") return "Every 5-7 days";
    if (cropName === "Sugarcane") return "Every 7-10 days";
    return "Every 3-5 days";
  };

  const getWaterAmount = () => {
    if (fieldSize === "Less than 1 acre") return "2000-3000 liters";
    if (fieldSize === "1-5 acres") return "10,000-15,000 liters";
    if (fieldSize === "5-10 acres") return "30,000-50,000 liters";
    return "50,000+ liters";
  };

  const getTips = () => {
    return `• Best time: Early morning (6-8 AM) or evening (5-7 PM)
• Check weather forecast before irrigating
• Use mulching to retain soil moisture
• Monitor crop for wilting signs`;
  };

  const handleOptionClick = (option) => {
    const currentQ = irrigationQuestions[step];
    
    setMessages(prev => [...prev, { from: "user", text: option }]);
    
    const skipInput = currentQ.handler(option);
    
    setTimeout(() => {
      if (step < irrigationQuestions.length - 1) {
        setStep(step + 1);
        const nextQ = irrigationQuestions[step + 1];
        setMessages(prev => [...prev, { from: "bot", text: nextQ.question }]);
      }
    }, 400);
  };

  const handleTextInput = () => {
    if (!input.trim()) return;
    
    const currentQ = irrigationQuestions[step];
    setMessages(prev => [...prev, { from: "user", text: input }]);
    currentQ.handler(input);
    setInput("");
    
    setTimeout(() => {
      if (step < irrigationQuestions.length - 1) {
        setStep(step + 1);
        const nextQ = irrigationQuestions[step + 1];
        setMessages(prev => [...prev, { from: "bot", text: nextQ.question }]);
      }
    }, 400);
  };

  const startIrrigationReport = () => {
    setMode("irrigation");
    setStep(0);
    setMessages([{ from: "bot", text: irrigationQuestions[0].question }]);
  };

  return (
    <div className="irr-overlay">
      <div className="irr-container">
        <div className="irr-header">
          <button className="irr-back" onClick={onClose}>←</button>
          <span className="irr-title">Irrigation Assistant</span>
        </div>

        <div className="irr-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`irr-msg irr-msg--${msg.from}`}>
              {msg.from === "bot" && <img src="/bot1.png" alt="Bot" className="irr-msg-avatar" />}
              <div className="irr-msg-bubble" style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
            </div>
          ))}
          
          {mode === "irrigation" && step < irrigationQuestions.length && (
            <div className="irr-options-grid">
              {irrigationQuestions[step].options.map((option, idx) => (
                <button 
                  key={idx} 
                  className="irr-option-btn"
                  onClick={() => handleOptionClick(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>

        {mode === null && (
          <div className="irr-mode-buttons">
            <button 
              className="irr-mode-btn"
              onClick={startIrrigationReport}
            >
              KNOW YOUR IRRIGATION REPORT
            </button>
            <button 
              className="irr-mode-btn"
              onClick={() => setMode("normal")}
            >
              NORMAL CONVERSATION
            </button>
          </div>
        )}

        {mode === "irrigation" && irrigationQuestions[step]?.requiresInput && (
          <div className="irr-input-area">
            <input
              type="text"
              className="irr-input"
              placeholder="Type your answer..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={e => e.key === "Enter" && handleTextInput()}
            />
            <button className="irr-send-btn" onClick={handleTextInput}>
              ➤
            </button>
          </div>
        )}
      </div>
    </div>
  );
}