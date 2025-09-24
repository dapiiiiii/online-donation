// src/components/DonationOptions.jsx
import React, { useState } from 'react';
import { FaHandHoldingUsd, FaCalendarAlt, FaBriefcase, FaGift } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function DonationOptions() {
  const navigate = useNavigate();
  const [showMonthlyModal, setShowMonthlyModal] = useState(false);
  
  const options = [
    { 
      icon: <FaHandHoldingUsd className="icon" />, 
      title: "One-Time Gift", 
      text: "Single donation to support your cause",
      buttonText: "Donate Now",
      type: "onetime"
    },
    { 
      icon: <FaCalendarAlt className="icon" />, 
      title: "Monthly Giving", 
      text: "Sustained support with monthly donations",
      buttonText: "Start Monthly",
      type: "monthly"
    },
    { 
      icon: <FaBriefcase className="icon" />, 
      title: "Corporate Matching", 
      text: "Double your impact through employer matching",
      buttonText: "Learn More",
      type: "corporate"
    },
    { 
      icon: <FaGift className="icon" />, 
      title: "Gift Membership", 
      text: "Give the gift of membership to someone special",
      buttonText: "Give a Gift",
      type: "gift"
    }
  ];

  const handleDonateClick = (type) => {
    if (type === "onetime") {
      navigate('/donatemoney');
    } else if (type === "monthly") {
      setShowMonthlyModal(true);
    } else {
      // For other options, navigate to their respective pages
      navigate(`/${type}`);
    }
  };

  const proceedToMonthlyDonation = () => {
    setShowMonthlyModal(false);
    navigate('/donatemoney');
  };

  return (
    <>
      <section className="donation-options">
        <div className="section-header">
          <h2>Ways to <span className="highlight">Give</span></h2>
          <p className="subheader">Choose the donation method that works best for you</p>
        </div>
        
        <div className="options-container">
          {options.map((option, index) => (
            <div key={index} className="option-card">
              <div className="option-icon">{option.icon}</div>
              <h3>{option.title}</h3>
              <p className="option-text">{option.text}</p>
              <button 
                className="btn option-btn" 
                onClick={() => handleDonateClick(option.type)}
                aria-label={`Select ${option.title} donation option`}
              >
                {option.buttonText}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Monthly Donation Reminder Modal */}
      {showMonthlyModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Monthly Donation Reminder</h3>
              <button 
                className="close-btn" 
                onClick={() => setShowMonthlyModal(false)}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>
            <div className="modal-content">
              <div className="reminder-icon">
                <FaCalendarAlt />
              </div>
              <p>
                Thank you for choosing monthly giving! 
                Your donation will automatically recur each month.
              </p>
              <p className="reminder-note">
                <strong>Please remember:</strong> Your payment method will be charged 
                automatically on the same date each month until you cancel.
              </p>
            </div>
            <div className="modal-footer">
              <button 
                className="btn secondary-btn"
                onClick={() => setShowMonthlyModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn primary-btn"
                onClick={proceedToMonthlyDonation}
              >
                Proceed to Donation
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}