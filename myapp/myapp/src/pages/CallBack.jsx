import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const Callback = () => {
  const [message, setMessage] = useState('Processing donation...');

  useEffect(() => {
    const donation = JSON.parse(localStorage.getItem('pendingDonation'));
    const tx_ref = new URLSearchParams(window.location.search).get('tx_ref');

    if (donation && donation.tx_ref === tx_ref) {
      const saveDonation = async () => {
        try {
          await addDoc(collection(db, "donations"), {
            ...donation,
            status: 'successful',
            timestamp: serverTimestamp()
          });
          setMessage("🎉 Thank you for your donation!");
          localStorage.removeItem('pendingDonation');
        } catch (error) {
          console.error("Error saving donation:", error);
          setMessage("❌ Failed to store donation, but payment was likely successful.");
        }
      };

      saveDonation();
    } else {
      setMessage("❌ Invalid or duplicate donation attempt.");
    }
  }, []);

  return (
    <div className="container mt-5 text-center">
      <div className="alert alert-info">{message}</div>
    </div>
  );
};

export default Callback;
