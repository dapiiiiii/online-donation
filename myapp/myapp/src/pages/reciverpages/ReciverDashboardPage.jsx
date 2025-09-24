// src/pages/Receiver/DashboardPage.jsx
import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";

import ReciverNavbar from "./ReciverNavbar";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";

const COLORS = ["#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#82ca9d", "#d62728"];

export default function DashboardPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
  const [donations, setDonations] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const donationSnap = await getDocs(collection(db, "donations"));
      setDonations(donationSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

      const eventSnap = await getDocs(collection(db, "events"));
      setEvents(eventSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchData();
  }, []);

  const available = donations.filter(d => d.status === "available");
  const inTransport = donations.filter(d => d.status === "in transport");
  const completed = donations.filter(d => d.status === "completed");

  const statusData = [
    { name: language === 'en' ? "Available" : "ዝግጁ", value: available.length },
    { name: language === 'en' ? "In Transport" : "በመጓጓዣ ላይ", value: inTransport.length },
    { name: language === 'en' ? "Completed" : "ተጠናቀቀ", value: completed.length }
  ];

  const categoryMap = {};
  donations.forEach(d => d.categories?.forEach(cat => {
    categoryMap[cat] = (categoryMap[cat] || 0) + 1;
  }));

  const categoryData = Object.entries(categoryMap).map(([name, value]) => ({ name, value }));

  return (
    <div className={`${darkMode ? "bg-dark text-light" : "bg-light text-dark"} min-vh-100`}>
      <ReciverNavbar {...{ darkMode, setDarkMode, language, setLanguage }} />

      <div className="container py-4">
        <div className="row">
          {/* Status Overview */}
          <div className="col-md-6 mb-4">
            <h5>{language === 'en' ? "Status Overview" : "የሁኔታ እይታ"}</h5>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke={darkMode ? "#fff" : "#000"} />
                <YAxis stroke={darkMode ? "#fff" : "#000"} />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#00AEEF" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Donations by Category */}
          <div className="col-md-6 mb-4">
            <h5>{language === 'en' ? "Donations by Category" : "በምድብ ስጦታዎች"}</h5>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={80} label>
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Events Overview */}
          <div className="col-md-12 mb-4">
            <h5>{language === 'en' ? "📅 Scheduled Events" : "📅 የታቀዱ ክስተቶች"}</h5>
            <ul className="list-group">
              {events.length ? events.map(e => (
                <li key={e.id} className={`list-group-item ${darkMode ? 'bg-secondary text-light' : ''}`}>
                  <strong>{e.title}</strong> ({e.type}) - {new Date(e.date).toLocaleString()}
                </li>
              )) : (
                <li className="list-group-item text-muted">
                  {language === 'en' ? "No events scheduled." : "ምንም ክስተት አልተያዘም።"}
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
