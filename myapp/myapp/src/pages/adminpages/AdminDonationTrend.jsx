// src/pages/adminpages/DonationTrend.jsx

import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../../firebase';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const DonationTrend = () => {
  const [data, setData] = useState([]);
    const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const q = query(collection(db, 'donations'), orderBy('createdAt'));
        const snapshot = await getDocs(q);

        const monthlyData = {};

        snapshot.forEach(doc => {
          const donation = doc.data();
          const date = donation.createdAt?.toDate?.() || new Date(donation.createdAt);
          const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

          if (!monthlyData[month]) {
            monthlyData[month] = 1;
          } else {
            monthlyData[month]++;
          }
        });

        const chartData = Object.entries(monthlyData).map(([month, count]) => ({
          month,
          donations: count
        }));

        setData(chartData);
      } catch (err) {
        console.error('Failed to fetch donation data:', err);
      }
    };

    fetchDonations();
  }, []);

  return (
    <div className={`container mb-4 ${darkMode ? 'dark-mode' : ''}`}>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
         <h2>📈 Donation Trend</h2>
        <button className="btn btn-secondary" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>
      <section>
        <nav className="mb-4">
          <ul className="nav nav-pills flex-wrap gap-2">
            <li className="nav-item"><a className="nav-link" href="admin-dashboard">🏠 Dashboard</a></li>
            <li className="nav-item"><a className="nav-link" href="admin-users">👥 Manage Users</a></li>
            <li className="nav-item"><a className="nav-link" href="admin-approve">History</a></li>
            <li className="nav-item"><a className="nav-link" href="trackpage">📦 Track Donations</a></li>
            <li className="nav-item"><a className="nav-link active" href="donationtrends">📈 Donation Trends</a></li>
            <li className="nav-item"><a className="nav-link" href="adminprofilesetting">👤 Admin Profile Settings</a></li>
            <li className="nav-item">
              
            </li>
          </ul>
        </nav>
      </section>
    <div style={{ padding: '2rem' }}>
      
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="donations" stroke="#8884d8" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
    </div>
  );
};

export default DonationTrend;
