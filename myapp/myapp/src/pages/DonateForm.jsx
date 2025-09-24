import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const ChapaDonation = () => {
  const [formData, setFormData] = useState({
    first_name: "Eyob",
    last_name: "Shemeles",
    email: "eyobeyoba926@gmail.com",
    phone_number: "0974108003",
    amount: "10",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleDonate = async (e) => {
    e.preventDefault();
    setError(""); // clear any previous error

    const tx_ref = "chewatatest-" + Date.now();

    const payload = {
      ...formData,
      tx_ref,
      currency: "ETB",
      callback_url: "https://webhook.site/077164d6-29cb-40df-ba29-8a00e59a7e60", // Your webhook
      return_url: "https://www.google.com/", // Replace with your success page
      customization: {
        title: "Donation",
        description: "I love online payments",
      },
      meta: {
        hide_receipt: "true",
      },
    };

    try {
      const response = await fetch("https://api.chapa.co/v1/transaction/initialize", {
        method: "POST",
        headers: {
          "Authorization": "Bearer CHASECK_TEST-EVsYLnuwLG6tpsEx5NQjvAkxPamcJxMW", // 🔁 Replace with your test or live key
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      console.log(result);

      if (result.status === "success") {
        window.location.href = result.data.checkout_url;
      } else {
        setError("❌ Failed: " + result.message);
      }
    } catch (err) {
      console.error("Chapa error:", err);
      setError("❌ Error occurred during payment.");
    }
  };

  return (
    <div className="container p-4">
      <h2>🌟 Donate with Chapa</h2>
      <form onSubmit={handleDonate}>
        <input type="text" id="first_name" placeholder="First Name" value={formData.first_name} onChange={handleChange} required /><br /><br />
        <input type="text" id="last_name" placeholder="Last Name" value={formData.last_name} onChange={handleChange} required /><br /><br />
        <input type="email" id="email" placeholder="Email" value={formData.email} onChange={handleChange} required /><br /><br />
        <input type="text" id="phone_number" placeholder="Phone Number" value={formData.phone_number} onChange={handleChange} required /><br /><br />
        <input type="number" id="amount" placeholder="Amount (ETB)" value={formData.amount} onChange={handleChange} required /><br /><br />
        <button type="submit" className="btn btn-primary">Donate Now 💸</button>
        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
      </form>
    </div>
  );
};

export default ChapaDonation;
