import React, { useEffect, useState } from 'react';
import { getApps, getApp, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { auth, db } from '../../firebase';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../AdminUsers.css';

const AdminUsers = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    import('../../authri').then(({ protectPage, logoutUser }) => {
      protectPage();
      window.logoutUser = logoutUser;
    });

    const loadFirebase = async () => {
      const { initializeApp } = await import("firebase/app");
      const { getAuth, onAuthStateChanged } = await import("firebase/auth");
      const { getFirestore, collection, getDocs, doc, deleteDoc } = await import("firebase/firestore");

      const firebaseConfig = {
        apiKey: "AIzaSyAZVq1Fsuu6X8oTXWF09D7ieWT3wl1SjCM",
        authDomain: "online-donation-platform-636d4.firebaseapp.com",
        projectId: "online-donation-platform-636d4",
        storageBucket: "online-donation-platform-636d4.appspot.com",
        messagingSenderId: "527662241795",
        appId: "1:527662241795:web:c37a41115c2dcb02e21636"
      };

      const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
      const auth = getAuth(app);
      const db = getFirestore(app);

      function showMessage(msg) {
        document.getElementById("message").innerText = msg;
      }

      async function loadUsers() {
        try {
          const snapshot = await getDocs(collection(db, "users"));
          const allUsers = snapshot.docs.map(docSnap => ({
            id: docSnap.id,
            ...docSnap.data()
          }));
          setUsers(allUsers);
        } catch (err) {
          console.error("Error fetching users:", err);
          showMessage("❌ Could not load users.");
        }
      }

      window.deleteUser = async function (email) {
        if (!window.confirm(`Delete user "${email}"?`)) return;
        try {
          await deleteDoc(doc(db, "users", email));
          showMessage("✅ User deleted.");
          loadUsers();
        } catch (err) {
          console.error("Error deleting user:", err);
          showMessage("❌ Delete failed.");
        }
      };

      onAuthStateChanged(auth, user => {
        if (!user) {
          window.location.href = "login";
        } else {
          loadUsers();
        }
      });
    };

    loadFirebase();
  }, []);

  const filteredUsers = users.filter(u =>
    u.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (u.firstname || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`min-vh-100 p-4 ${darkMode ? 'dark-mode bg-dark text-light' : 'bg-light text-dark'}`}>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Admin - User Management</h2>
        <button className={`btn ${darkMode ? 'btn-light' : 'btn-dark'}`} onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* Navigation */}
      <nav className="mb-4">
        <ul className="nav nav-pills flex-wrap gap-2">
          <li className="nav-item"><a className="nav-link" href="admin-dashboard">🏠 Dashboard</a></li>
          <li className="nav-item"><a className="nav-link active" href="admin-users">👥 Manage Users</a></li>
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

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search by email or first name"
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        className="form-control mb-3"
        style={{ maxWidth: '300px' }}
      />

      {/* Users Table */}
      <div className="table-responsive">
        <table className={`table table-striped table-bordered ${darkMode ? 'table-dark' : ''}`}>
          <thead>
            <tr>
              <th>First Name</th><th>Last Name</th><th>Age</th><th>Address</th>
              <th>Phone</th><th>Email</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(u => (
              <tr key={u.id}>
                <td>{u.firstname || ""}</td>
                <td>{u.lastname || ""}</td>
                <td>{u.age || ""}</td>
                <td>{u.address || ""}</td>
                <td>{u.phone || ""}</td>
                <td>{u.id}</td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => window.deleteUser(u.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Status Message */}
      <p id="message" className="mt-3 fw-semibold"></p>
    </div>
  );
};

export default AdminUsers;
