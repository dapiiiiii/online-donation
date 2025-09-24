import React, { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db, auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import "bootstrap/dist/css/bootstrap.min.css";

const ReceiverPage = () => {
  const [available, setAvailable] = useState([]);
  const [inTransport, setInTransport] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [userEmail, setUserEmail] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserEmail(user.email);
        fetchDonations();
      }
    });
  }, []);

  const fetchDonations = async () => {
    const querySnapshot = await getDocs(collection(db, "donations"));
    const availableList = [];
    const inTransportList = [];
    const completedList = [];

    querySnapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const donation = { ...data, id: docSnap.id };

      if (data.status === "available") availableList.push(donation);
      else if (data.status === "in transport") inTransportList.push(donation);
      else if (data.status === "completed") completedList.push(donation);
    });

    setAvailable(availableList);
    setInTransport(inTransportList);
    setCompleted(completedList);
  };

  const approveDelivery = async (id) => {
    try {
      const ref = doc(db, "donations", id);
      await updateDoc(ref, {
        status: "completed",
        approvedBy: userEmail,
        completedAt: new Date().toISOString(),
      });
      fetchDonations(); // Refresh data
    } catch (e) {
      console.error("Approval error:", e);
      alert("Failed to approve delivery.");
    }
  };

  const donationStatusData = [
    { name: "Available", value: available.length },
    { name: "In Transport", value: inTransport.length },
    { name: "Completed", value: completed.length },
  ];

  const categoryCount = {};
  [...available, ...inTransport, ...completed].forEach((d) => {
    d.categories?.forEach((cat) => {
      categoryCount[cat] = (categoryCount[cat] || 0) + 1;
    });
  });

  const donationCategoryData = Object.keys(categoryCount).map((cat) => ({
    name: cat,
    value: categoryCount[cat],
  }));

  const COLORS = ["#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#82ca9d", "#d62728"];

  return (
    <div className={`${darkMode ? "bg-dark text-light" : "bg-light text-dark"} min-vh-100 p-4`}>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>📦 Receiver Dashboard</h2>
          <button className="btn btn-outline-secondary" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* Charts */}
        <div className="row mb-5">
          <div className="col-md-6">
            <h5>Donation Status Overview</h5>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={donationStatusData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke={darkMode ? "#f1f1f1" : "#000"} />
                <YAxis stroke={darkMode ? "#f1f1f1" : "#000"} />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#00AEEF" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="col-md-6">
            <h5>Donations by Category</h5>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={donationCategoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {donationCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Available Donations */}
        <section className="mb-4">
          <h4>🟢 Available Donations</h4>
          <ul className="list-group">
            {available.length === 0 && <li className="list-group-item">None</li>}
            {available.map((d) => (
              <li key={d.id} className="list-group-item d-flex justify-content-between align-items-center">
                {d.item} - {d.quantity}
                <button className="btn btn-success btn-sm" onClick={() => approveDelivery(d.id)}>
                  Approve as Completed ✅
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* In Transport Donations */}
        <section className="mb-4">
          <h4>🚚 In Transport</h4>
          <ul className="list-group">
            {inTransport.length === 0 && <li className="list-group-item">None</li>}
            {inTransport.map((d) => (
              <li key={d.id} className="list-group-item d-flex justify-content-between align-items-center">
                {d.item} - {d.quantity}
                <button className="btn btn-success btn-sm" onClick={() => approveDelivery(d.id)}>
                  Approve as Completed ✅
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Completed Donations */}
        <section>
          <h4>✅ Completed Donations</h4>
          <ul className="list-group">
            {completed.length === 0 && <li className="list-group-item">None</li>}
            {completed.map((d) => (
              <li key={d.id} className="list-group-item">
                {d.item} — {d.quantity} (Approved by: {d.approvedBy || "N/A"})
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default ReceiverPage;
