// src/pages/Donatemoney.jsx
import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import bgImage from './donatemoney.jpg';

const ChapaPaymentForm = () => {
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");

  const generateTxRef = () => {
    return "negade-tx-" + Date.now();
  };

  const handleSubmit = (e) => {
    if (!phone || !amount || isNaN(amount) || Number(amount) <= 0) {
      alert("Please enter a valid phone number and amount.");
      e.preventDefault();
      return;
    }

    console.log("Submitting with phone:", phone, "amount:", amount);
    document.getElementById("txRefInput").value = generateTxRef();
  };

  return (
    <div
      className="container-fluid py-5"
      style={{
          backgroundImage: `url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed',
    minHeight: '100vh',
    padding: '40px',

      }}
    >
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg border-0">
            <div className="card-header bg-primary text-white text-center">
              <h3 className="mb-0">💝 Make a Donation</h3>
            </div>
            <div className="card-body">
              <form
                method="POST"
                action="https://api.chapa.co/v1/hosted/pay"
                id="chapaForm"
                onSubmit={handleSubmit}
              >
                {/* Hidden fields */}
                <input type="hidden" name="public_key" value="CHAPUBK_TEST-l7DQzH8CJtjnks4h5UXnq4eQc9BW6P16" />
                <input type="hidden" name="tx_ref" id="txRefInput" />
                <input type="hidden" name="currency" value="ETB" />
                <input type="hidden" name="email" value="eyobeyoba926@gmail.com" />
                <input type="hidden" name="first_name" value="Eyob" />
                <input type="hidden" name="last_name" value="Shemeles" />
                <input type="hidden" name="title" value="Let us do this" />
                <input type="hidden" name="description" value="Paying with Confidence using Chapa" />
                <input type="hidden" name="logo" value="https://chapa.link/asset/images/chapa_swirl.svg" />
                <input type="hidden" name="callback_url" value="https://yourwebsite.com/chapa-callback" />
                <input type="hidden" name="return_url" value="https://yourwebsite.com/thank-you" />
                <input type="hidden" name="meta[title]" value="Test Payment" />

                {/* Phone Input */}
                <div className="mb-3">
                  <label htmlFor="phone" className="form-label fw-bold">📞 Phone Number</label>
                  <input
                    type="text"
                    className="form-control"
                    id="phone"
                    name="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09XXXXXXXX"
                    required
                  />
                </div>

                {/* Amount Input */}
                <div className="mb-4">
                  <label htmlFor="amount" className="form-label fw-bold">💵 Amount (ETB)</label>
                  <input
                    type="number"
                    className="form-control"
                    id="amount"
                    name="amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn btn-primary w-100">
                  💳 Pay Now
                </button>
              </form>
            </div>
            <div className="card-footer text-center text-muted small">
              Powered by <a href="https://chapa.co" target="_blank" rel="noreferrer">Chapa</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChapaPaymentForm;
