// src/pages/adminpages/AdminTransportAndDonationHistory.jsx
import React, { useEffect, useState } from "react";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { initializeApp, getApps, getApp } from "firebase/app";
import "bootstrap/dist/css/bootstrap.min.css";

const firebaseConfig = {
  apiKey: "AIzaSyAZVq1Fsuu6X8oTXWF09D7ieWT3wl1SjCM",
  authDomain: "online-donation-platform-636d4.firebaseapp.com",
  projectId: "online-donation-platform-636d4",
  storageBucket: "online-donation-platform-636d4.appspot.com",
  messagingSenderId: "527662241795",
  appId: "1:527662241795:web:c37a41115c2dcb02e21636",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export default function AdminTransportAndDonationHistory() {
  const [transportHistory, setTransportHistory] = useState([]);
  const [completedDonations, setCompletedDonations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const transportSnap = await getDocs(collection(db, "transport_history"));
    const transportData = transportSnap.docs.map(doc => ({
      id: doc.id,
      type: "transport",
      ...doc.data(),
    }));

    const donationQuery = query(collection(db, "donations"), where("status", "==", "completed"));
    const donationSnap = await getDocs(donationQuery);
    const donationData = donationSnap.docs.map(doc => ({
      id: doc.id,
      type: "donation",
      ...doc.data(),
    }));

    setTransportHistory(transportData);
    setCompletedDonations(donationData);
  };

  const combinedData = [...transportHistory, ...completedDonations];

  const filtered = combinedData.filter(entry =>
    entry.item?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`min-vh-100 p-4 ${darkMode ? "bg-dark text-light" : "bg-light text-dark"}`}>
      <div className="d-flex justify-content-between mb-3">
        <h4>📦 All Completed Transport & Donation History</h4>
        <button
          className={`btn ${darkMode ? "btn-light" : "btn-dark"}`}
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
  

      </div>
      {/* Navigation */}
      <nav className="mb-4">
        <ul className="nav nav-pills flex-wrap gap-2">
          <li className="nav-item"><a className="nav-link" href="admin-dashboard">🏠 Dashboard</a></li>
          <li className="nav-item"><a className="nav-link" href="admin-users">👥 Manage Users</a></li>
          <li className="nav-item"><a className="nav-link active" href="admin-approve">History</a></li>
          <li className="nav-item"><a className="nav-link" href="trackpage">📦 Track Donations</a></li>
          <li className="nav-item"><a className="nav-link" href="donationtrends">📈 Donation Trends</a></li>
          <li className="nav-item"><a className="nav-link" href="adminprofilesetting">👤 Admin Profile Settings</a></li>
          <li className="nav-item">
        
          </li>
        </ul>
      </nav>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search by item name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className={darkMode ? "table-secondary" : "table-dark"}>
            <tr>
              <th>Item</th>
              <th>Type</th>
              <th>Donor</th>
              <th>Transporter</th>
              <th>Status</th>
              <th>Completed At</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center text-muted">No history found.</td>
              </tr>
            ) : (
              filtered.map((entry) => (
                <tr key={entry.id}>
                  <td>{entry.item}</td>
                  <td>{entry.type === "transport" ? "Transport" : "Donation"}</td>
                  <td>{entry.donorEmail || "N/A"}</td>
                  <td>{entry.transporterEmail || "-"}</td>
                  <td>{entry.status}</td>
                  <td>{entry.completedAt ? new Date(entry.completedAt).toLocaleString() : "N/A"}</td>
                  <td>
                    <button className="btn btn-outline-info btn-sm" onClick={() => setSelected(entry)}>
                      🔍 View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Details Modal */}
      {selected && (
        <div className="modal fade show" style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className={`modal-content ${darkMode ? "bg-dark text-light" : "bg-white text-dark"}`}>
              <div className="modal-header">
                <h5 className="modal-title">History Details</h5>
                <button type="button" className="btn-close" onClick={() => setSelected(null)}></button>
              </div>
              <div className="modal-body">
                <table className="table table-bordered">
                  <tbody>
                    {["item", "quantity", "description", "donorEmail", "transporterEmail", "status", "receiptNumber"].map(key => (
                      <tr key={key}>
                        <th className="text-capitalize">{key.replace(/([A-Z])/g, " $1")}</th>
                        <td>{selected[key] || "N/A"}</td>
                      </tr>
                    ))}
                    {selected.categories && (
                      <tr>
                        <th>Categories</th>
                        <td>{selected.categories.join(", ")}</td>
                      </tr>
                    )}
                    {selected.completedAt && (
                      <tr>
                        <th>Completed At</th>
                        <td>{new Date(selected.completedAt).toLocaleString()}</td>
                      </tr>
                    )}
                    {selected.deliveryInfo && (
                      <>
                        <tr><th>Pickup Address</th><td>{selected.deliveryInfo.address || "N/A"}</td></tr>
                        <tr><th>Phone</th><td>{selected.deliveryInfo.phone || "N/A"}</td></tr>
                        <tr><th>Location</th><td>{selected.deliveryInfo.location || "N/A"}</td></tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setSelected(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
