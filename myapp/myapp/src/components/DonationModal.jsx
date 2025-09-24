import { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { FaCcVisa, FaCcPaypal, FaUniversity } from 'react-icons/fa';

export default function DonationModal({ show, onClose }) {
  const [formData, setFormData] = useState({
    cause: 'Education',
    amount: '',
    type: 'one-time',
    payment: 'credit-card'
  });

  if (!show) return null;

  return (
    <div className="donation-modal" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-modal" onClick={onClose}>
          <FaTimes />
        </button>
        <h2>Make a Donation</h2>
        <form className="donation-form">
          {/* Form fields implementation */}
        </form>
      </div>
    </div>
  );
}