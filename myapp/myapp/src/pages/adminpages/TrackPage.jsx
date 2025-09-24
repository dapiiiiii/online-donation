// src/pages/adminpages/TrackingPage.jsx
import React, { useEffect } from 'react';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { auth, db } from '../../firebase'; // Your Firebase setup file
const TrackingPage = () => {
  useEffect(() => {
    (async () => {
      const { initializeApp } = await import('firebase/app');
      const {
        getFirestore, collection, query, where, getDocs
      } = await import('firebase/firestore');

      const firebaseConfig = {
        apiKey: "AIzaSyAZVq1Fsuu6X8oTXWF09D7ieWT3wl1SjCM",
        authDomain: "online-donation-platform-636d4.firebaseapp.com",
        projectId: "online-donation-platform-636d4",
        storageBucket: "online-donation-platform-636d4.appspot.com",
        messagingSenderId: "527662241795",
        appId: "1:527662241795:web:c37a41115c2dcb02e21636"
      };

      const app = initializeApp(firebaseConfig);
      const db = getFirestore(app);

      async function loadDeliveries() {
        const q = query(collection(db, "donations"), where("status", "==", "in transport"));
        const snapshot = await getDocs(q);
        const listDiv = document.getElementById("list");
        listDiv.innerHTML = "";

        if (snapshot.empty) {
          listDiv.innerHTML = "<p>No deliveries in transport.</p>";
          return;
        }

        snapshot.forEach(docRef => {
          const data = docRef.data();
          const div = document.createElement("div");
          div.className = "delivery";
          div.innerHTML = `
            <strong>${data.item || "Unnamed Item"}</strong><br>
            Quantity: ${data.quantity || 1}<br>
            Transporter: ${data.transporterEmail || "N/A"}<br>
            <button onclick="showLocation('${data.transporterEmail}')">See Location</button>
          `;
          listDiv.appendChild(div);
        });
      }

      window.showLocation = async (email) => {
        const q = query(collection(db, "locations"), where("email", "==", email));
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
          const doc = snapshot.docs[0];
          const loc = doc.data();
          const coords = {
            lat: loc.latitude,
            lng: loc.longitude,
            email: email
          };

          const iframe = document.getElementById("mapFrame");
          iframe.contentWindow.postMessage(coords, "*");
        } else {
          alert("No location found for " + email);
        }
      };

      loadDeliveries();
    })();
  }, []);

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <div id="deliveryList" style={{ width: '35%', overflowY: 'auto', padding: '20px', borderRight: '1px solid #ccc' }}>
        <h3>Deliveries in Transport</h3>
        <div id="list">Loading...</div>
      </div>
      <iframe id="mapFrame" src="/mapview" style={{ flex: 1, border: 'none' }}></iframe>
    </div>
  );
};

export default TrackingPage;
