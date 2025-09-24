// src/pages/ServicePage.jsx
import React, { useEffect, useState } from 'react';
import {
  collection,
  query,
  where,
  getDocs,
  updateDoc,
  doc,
  setDoc,
  addDoc
} from 'firebase/firestore';
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import Header from './userheader';
import { db } from '../firebase';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function ServicePage() {
  const [org, setOrg] = useState('mk');
  const [items, setItems] = useState([]);
  const [events, setEvents] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
  const [userEmail, setUserEmail] = useState(null);
  const [userId, setUserId] = useState(null);
  const navigate = useNavigate();
  const auth = getAuth();

  const t = {
    en: {
      title: org === 'mk' ? 'Available Donations to Deliver' : 'Generous  Charity Association',
      noItems: org === 'mk' ? 'No donations available.' : 'Coming Soon',
      accept: 'Accept Delivery',
      events: 'Community Events',
      participate: 'Participate'
    },
    am: {
      title: org === 'mk' ? 'ለአትራንስፖርት የሚገኙ ስጦታዎች' : 'ለጋስ በጎ አድራጎት ማህበር',
      noItems: org === 'mk' ? 'ምንም ስጦታ የለም።' : 'በቅርብ ይመጣል።',
      accept: 'ትራንስፖርትን ተቀበል',
      events: 'የማህበራዊ ክስተቶች',
      participate: 'ተሳትፎ ይውሰዱ'
    }
  }[language];

  useEffect(() => {
    onAuthStateChanged(auth, user => {
      if (!user) return navigate('/login');
      setUserEmail(user.email);
      setUserId(user.uid);
      if (org === 'mk') {
        loadItems();
        loadEvents();
      }
    });
  }, [org]);

  useEffect(() => localStorage.setItem('language', language), [language]);

  const loadItems = async () => {
    const q = query(
      collection(db, "donations"),
      where("status", "==", "available"),
      where("deliveryMethod", "==", "needsHelp")
    );
    const snapshot = await getDocs(q);
    setItems(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const loadEvents = async () => {
    const now = new Date();
    const q = query(collection(db, "events"));
    const snapshot = await getDocs(q);
    const validEvents = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      .filter(event => {
        const eventTime = new Date(`${event.date}T${event.time}`);
        return event.status !== 'completed' && eventTime > now;
      });
    setEvents(validEvents);
  };

  const acceptTransport = async (id) => {
    const ref = doc(db, "donations", id);
    await updateDoc(ref, {
      status: "in transport",
      transporterEmail: userEmail
    });

    // ✅ Ask and store location ONCE
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        await setDoc(doc(db, "locations", userId), {
          email: userEmail,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          timestamp: new Date().toISOString()
        });
      }, (error) => {
        console.warn("❌ Location permission denied or failed:", error.message);
      });
    } else {
      console.warn("❌ Geolocation not supported.");
    }

    alert(language === 'am' ? 'ተቀብሏል!' : 'Accepted!');
    loadItems();
  };

  const participateInEvent = async (eventId) => {
    const ref = doc(db, "events", eventId);
    const participantRef = doc(collection(ref, "participants"), userId);
    await setDoc(participantRef, {
      email: userEmail,
      timestamp: new Date().toISOString()
    });
    alert(language === 'am' ? 'ተሳትፎ ተሳክቷል።' : 'Participation successful.');
  };

  return (
    <div className={`min-vh-100 ${darkMode ? 'bg-dark text-light' : 'bg-light text-dark'}`}>
      <Header {...{ darkMode, setDarkMode, language, setLanguage }} />
      <div className="container py-4">
        <h2 className="mb-3 fw-bold">{t.title}</h2>
        <div className="mb-4">
          <button className={`btn me-2 ${org === 'mk' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setOrg('mk')}>Barkot Humanitarian Association</button>
          <button className={`btn ${org === 'muy' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setOrg('muy')}>Generous  Charity Association</button>
        </div>

        {org === 'mk' ? (
          <>
            <h5>{t.title}</h5>
            {items.length === 0 ? (
              <p>{t.noItems}</p>
            ) : (
              <div className="row g-4">
                {items.map(item => (
                  <div className="col-md-6 col-lg-4" key={item.id}>
                    <div className={`card h-100 ${darkMode ? 'bg-secondary text-light' : ''}`}>
                      <div className="card-body">
                        <h5 className="card-title">📦 {item.item}</h5>
                        <p><strong>{language === 'am' ? 'ብዛት' : 'Quantity'}:</strong> {item.quantity}</p>
                        <p><strong>{language === 'am' ? 'አድራሻ' : 'Pickup Address'}:</strong> {item.deliveryInfo.address}</p>
                        <p><strong>{language === 'am' ? 'ቦታ' : 'Location'}:</strong> {item.deliveryInfo.location}</p>
                        <p><strong>{language === 'am' ? 'ስልክ' : 'Phone'}:</strong> {item.deliveryInfo.phone}</p>
                        <button className="btn btn-success w-100 mt-2" onClick={() => acceptTransport(item.id)}>
                          ✅ {t.accept}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <hr className="my-5" />
            <h5 className="mb-3">{t.events}</h5>
            {events.length === 0 ? (
              <p>{language === 'am' ? 'ምንም ክስተት የለም።' : 'No upcoming events.'}</p>
            ) : (
              <div className="row g-4">
                {events.map(event => (
                  <div className="col-md-6 col-lg-4" key={event.id}>
                    <div className={`card h-100 ${darkMode ? 'bg-secondary text-light' : ''}`}>
                      <div className="card-body">
                        <h5 className="card-title">📅 {event.title}</h5>
                        <p>{event.description}</p>
                        <p><strong>{language === 'am' ? 'ቀን' : 'Date'}:</strong> {event.date}</p>
                        <p><strong>{language === 'am' ? 'ሰዓት' : 'Time'}:</strong> {event.time}</p>
                        <button className="btn btn-outline-success w-100 mt-2" onClick={() => participateInEvent(event.id)}>
                          ✅ {t.participate}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <p>{t.noItems}</p>
        )}
      </div>
    </div>
  );
}
