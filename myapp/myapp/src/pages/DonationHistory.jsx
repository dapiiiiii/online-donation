import React, { useEffect, useState } from 'react';
import { protectPage } from '../authri';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '../firebase';
import { getDocs, collection, query, where } from 'firebase/firestore';
import Header from './userheader';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function MyDonations() {
  const [transport, setTransport] = useState([]);
  const [available, setAvailable] = useState([]);
  const [history, setHistory] = useState([]);
  const [eventHistory, setEventHistory] = useState([]);
  const [eventSearch, setEventSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');

  const t = {
    en: {
      inTransport: '🚚 In Transport',
      noTransport: 'No items in transport.',
      availableDon: '✅ Available Donations',
      noAvailable: 'No available donations.',
      history: '📜 Transport History',
      noHistory: 'No transport history.',
      events: '📅 Scheduled Events',
      noEvents: 'No events found.',
      item: 'Item',
      status: 'Status',
      transportedBy: 'Transported By',
      date: 'Date',
      title: 'Title',
      type: 'Type',
      startTime: 'Start',
      endTime: 'End',
      search: 'Search by title...'
    },
    am: {
      inTransport: '🚚 በመጓጓዣ ላይ',
      noTransport: 'በመጓጓዣ ላይ ያለ እቃ የለም።',
      availableDon: '✅ ዝግጅቱ የተሟላ ስጦታዎች',
      noAvailable: 'ምንም ስጦታ አልተገኘም።',
      history: '📜 የመጓጓዣ ታሪክ',
      noHistory: 'የመጓጓዣ ታሪክ የለም።',
      events: '📅 የተመደቡ ክስተቶች',
      noEvents: 'ክስተት አልተገኘም።',
      item: 'እቃ',
      status: 'ሁኔታ',
      transportedBy: 'ተጓጓዣ በ',
      date: 'ቀን',
      title: 'ርዕስ',
      type: 'አይነት',
      startTime: 'መጀመሪያ',
      endTime: 'መጨረሻ',
      search: 'በርዕስ ፈልግ...'
    }
  }[language];

  useEffect(() => {
    protectPage();
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) return window.location.href = "/login";
      const email = user.email;

      // Donations: Available & In Transport
      const dq = query(collection(db, 'donations'), where('donorEmail', '==', email));
      const ds = await getDocs(dq);
      const trans = [], avail = [];
      ds.forEach(doc => {
        const d = doc.data();
        if (d.status === 'in transport') trans.push(d);
        else if (d.status === 'available') avail.push(d);
      });

      // Transport History
      const hq = query(collection(db, 'transport_history'), where('donorEmail', '==', email));
      const hs = await getDocs(hq);
      const hist = hs.docs.map(doc => doc.data());

      // Event History
      const eq = query(collection(db, 'events'), where('organizer', '==', email));
      const es = await getDocs(eq);
      const events = es.docs.map(doc => doc.data());

      setTransport(trans);
      setAvailable(avail);
      setHistory(hist);
      setEventHistory(events);
    });
    return () => unsub();
  }, []);

  useEffect(() => localStorage.setItem("language", language), [language]);

  const filteredEvents = eventHistory.filter(ev =>
    ev.title.toLowerCase().includes(eventSearch.toLowerCase())
  );

  const tableClass = darkMode ? 'table-dark' : 'table-light';
  const bg = darkMode ? 'bg-dark text-light' : 'bg-light text-dark';
  const card = darkMode ? 'bg-secondary text-light' : 'bg-white text-dark';

  return (
    <div className={`min-vh-100 ${bg}`}>
      <Header {...{ darkMode, setDarkMode, language, setLanguage }} />
      <div className="container py-4">

        {[
          [transport, t.inTransport, t.noTransport],
          [available, t.availableDon, t.noAvailable],
          [history, t.history, t.noHistory]
        ].map(([list, title, none], idx) => (
          <div key={idx} className={`card mb-4 shadow-sm ${card}`}>
            <div className="card-header fw-bold fs-5">{title}</div>
            <div className="card-body table-responsive">
              <table className="table table-hover">
                <thead className={tableClass}>
                  <tr>
                    <th>{t.item}</th>
                    {idx < 2 ? <th>{t.status}</th> : <>
                      <th>{t.transportedBy}</th>
                      <th>{t.date}</th>
                    </>}
                  </tr>
                </thead>
                <tbody>
                  {list.length ? list.map((row, i) => (
                    <tr key={i}>
                      <td>{row.item}</td>
                      {idx < 2 ? <td>{row.status}</td> : <>
                        <td>{row.transporterEmail || "N/A"}</td>
                        <td>{row.completedAt ? new Date(row.completedAt).toLocaleString() : "N/A"}</td>
                      </>}
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={idx < 2 ? 2 : 3} className="text-muted">{none}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        {/* Event History Table */}
        <div className={`card mb-4 shadow-sm ${card}`}>
          <div className="card-header fw-bold fs-5 d-flex justify-content-between align-items-center">
            <span>{t.events}</span>
            <input
              className="form-control w-50"
              placeholder={t.search}
              value={eventSearch}
              onChange={(e) => setEventSearch(e.target.value)}
            />
          </div>
          <div className="card-body table-responsive">
            <table className="table table-hover">
              <thead className={tableClass}>
                <tr>
                  <th>{t.title}</th>
                  <th>{t.type}</th>
                  <th>{t.date}</th>
                  <th>{t.startTime}</th>
                  <th>{t.endTime}</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.length ? filteredEvents.map((e, i) => (
                  <tr key={i}>
                    <td>{e.title}</td>
                    <td>{e.type}</td>
                    <td>{e.date}</td>
                    <td>{e.startTime}</td>
                    <td>{e.endTime}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="5" className="text-muted">{t.noEvents}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
