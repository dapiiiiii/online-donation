// donation-success.js (React Route/Page)
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';

const DonationSuccess = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const txRef = query.get('tx_ref');
  const status = query.get('status');

  useEffect(() => {
    const saveDonation = async () => {
      const user = auth.currentUser;
      if (!user || status !== "success") return;

      try {
        await addDoc(collection(db, 'donations'), {
          tx_ref: txRef,
          email: user.email,
          status,
          timestamp: serverTimestamp(),
        });
        console.log("Donation recorded.");
      } catch (err) {
        console.error("Error saving donation:", err);
      }
    };

    saveDonation();
  }, [txRef, status]);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>{status === "success" ? "🎉 Donation Successful!" : "❌ Donation Failed"}</h2>
      <p>Transaction Reference: {txRef}</p>
    </div>
  );
};

export default DonationSuccess;
