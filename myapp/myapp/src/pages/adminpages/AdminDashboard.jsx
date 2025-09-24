import React, { useEffect, useState } from 'react';
import { db } from '../../firebase';
import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
  limit
} from 'firebase/firestore';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid
} from 'recharts';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../AdminUsers.css';

const AdminDashboard = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [totalDonations, setTotalDonations] = useState(0);
  const [activeUsers, setActiveUsers] = useState(0);
  const [pendingDeliveries, setPendingDeliveries] = useState(0);
  const [recentDonations, setRecentDonations] = useState([]);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    import('../../authri').then(({ protectPage, logoutUser }) => {
      protectPage();
      window.logoutUser = logoutUser;
    });
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const donationsSnap = await getDocs(collection(db, 'donations'));
        const usersSnap = await getDocs(collection(db, 'users'));
        const pendingSnap = await getDocs(query(collection(db, 'donations'), where('status', '==', 'in transport')));
        const recentSnap = await getDocs(query(collection(db, 'donations'), orderBy('createdAt', 'desc'), limit(5)));

        setTotalDonations(donationsSnap.size);
        setActiveUsers(usersSnap.size);
        setPendingDeliveries(pendingSnap.size);

        const recent = recentSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setRecentDonations(recent);

        // Handle multiple categories per donation
        const categoryCount = {};
        donationsSnap.docs.forEach(doc => {
          const data = doc.data();
          const categories = Array.isArray(data.categories)
            ? data.categories
            : [data.category || "Uncategorized"]; // fallback if old format

          categories.forEach(cat => {
            const label = (cat?.trim().toLowerCase() === "other") ? "Miscellaneous" : (cat?.trim() || "Uncategorized");
            categoryCount[label] = (categoryCount[label] || 0) + 1;
          });
        });

        const chartArray = Object.entries(categoryCount).map(([name, count]) => ({ name, count }));
        setChartData(chartArray);
      } catch (e) {
        toast.error("Failed to load dashboard data.");
        console.error(e);
      }
    };

    fetchStats();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return "Good morning";
    if (hour >= 12 && hour < 17) return "Good afternoon";
    if (hour >= 17 && hour < 21) return "Good evening";
    return "Welcome";
  };

  return (
    <div className={`min-vh-100 p-4 ${darkMode ? 'dark-mode bg-dark text-light' : 'bg-light text-dark'}`}>
      <ToastContainer />

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>{getGreeting()}, Admin 👋</h2>
        <button className={`btn ${darkMode ? 'btn-light' : 'btn-dark'}`} onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      {/* Navigation */}
      <nav className="mb-4">
        <ul className="nav nav-pills flex-wrap gap-2">
          <li className="nav-item"><a className="nav-link active" href="admin-dashboard">🏠 Dashboard</a></li>
          <li className="nav-item"><a className="nav-link" href="admin-users">👥 Manage Users</a></li>
          <li className="nav-item"><a className="nav-link" href="admin-approve">History</a></li>
          <li className="nav-item"><a className="nav-link" href="trackpage">📦 Track Donations</a></li>
          <li className="nav-item"><a className="nav-link" href="donationtrends">📈 Donation Trends</a></li>
          <li className="nav-item"><a className="nav-link" href="adminprofilesetting">👤 Admin Profile Settings</a></li>
          <li className="nav-item">
            <button className="btn btn-outline-danger btn-sm ms-2" onClick={() => window.logoutUser()}>
              🚪 Logout
            </button>
          </li>
        </ul>
      </nav>

      {/* Stats Cards */}
      <section className="row">
        {[{
          title: "Total Donations",
          value: totalDonations,
          icon: "💰"
        }, {
          title: "Active Users",
          value: activeUsers,
          icon: "👥"
        }, {
          title: "Pending Deliveries",
          value: pendingDeliveries,
          icon: "📦"
        }].map((stat, i) => (
          <div key={i} className="col-md-4 mb-3">
            <div className="card shadow-sm h-100 border-0 rounded-4">
              <div className="card-body text-center">
                <h5 className="card-title">{stat.title}</h5>
                <p className="card-text fs-4">{stat.icon} {stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Charts and Activity */}
      <section className="row mt-4">
        <div className="col-lg-7 mb-3">
          <div className="card shadow-sm h-100 border-0 rounded-4">
            <div className="card-body">
              <h5 className="card-title">📊 Donations by Category</h5>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value} items`, 'Count']} />
                  <Legend />
                  <Bar dataKey="count" fill="#0d6efd" barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-lg-5 mb-3">
          <div className="card shadow-sm h-100 border-0 rounded-4">
            <div className="card-body">
              <h5 className="card-title">🕓 Recent Donations</h5>
              <ul className="list-group list-group-flush">
                {recentDonations.length > 0 ? recentDonations.map((donation, i) => (
                  <li key={i} className="list-group-item">
                    <strong>{donation.item || 'Item'}:</strong> {donation.quantity || 1}
                    <br />
                    <small className="text-muted">
                      {donation.donorEmail || 'user'} • {donation.status}
                    </small>
                  </li>
                )) : (
                  <li className="list-group-item text-muted">No recent donations.</li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
