import React, { useState } from 'react';

const EmailChoice = ({ children, subject = "Inquiry from Website" }) => {
  const [showOptions, setShowOptions] = useState(false);
  
  const email = "contact@skillmatchagency.com";
  const emailSubject = encodeURIComponent(subject);
  
  const emailOptions = [
    {
      name: "Gmail",
      url: `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${emailSubject}`,
      icon: "📧"
    },
    {
      name: "Outlook",
      url: `https://outlook.live.com/mail/0/deeplink/compose?to=${email}&subject=${emailSubject}`,
      icon: "📩"
    },
    {
      name: "Default Email App",
      url: `mailto:${email}?subject=${subject}`,
      icon: "✉️"
    }
  ];

  const handleEmailChoice = (url) => {
    window.open(url, '_blank');
    setShowOptions(false);
  };

  return (
    <div className="email-choice-container">
      <div 
        onClick={() => setShowOptions(!showOptions)}
        style={{ cursor: 'pointer' }}
      >
        {children}
      </div>
      
      {showOptions && (
        <div className="email-options-popup">
          <div className="email-options-content">
            <h4>Choose your email service:</h4>
            {emailOptions.map((option, index) => (
              <button
                key={index}
                className="email-option-btn"
                onClick={() => handleEmailChoice(option.url)}
              >
                <span className="email-icon">{option.icon}</span>
                {option.name}
              </button>
            ))}
            <button 
              className="email-close-btn"
              onClick={() => setShowOptions(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmailChoice;
