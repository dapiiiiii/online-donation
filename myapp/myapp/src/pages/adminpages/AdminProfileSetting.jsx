// src/pages/adminpages/AdminSettings.jsx
import React, { useState, useEffect } from 'react';
import { auth, db } from '../../firebase';
import { protectPage, logoutUser } from '../../authri';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { updatePassword } from 'firebase/auth';
import '../AdminUsers.css';

const Settings = () => {
  const [phone, setPhone] = useState('');
  const [donationPref, setDonationPref] = useState('');
  const [notifications, setNotifications] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    protectPage();
    const user = auth.currentUser;
    if (user) {
      setEmail(user.email);
      const userDoc = doc(db, 'users', user.email); // ✅ no more replace('.', ',')
      getDoc(userDoc).then((docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          setPhone(data.phone || '');
          setDonationPref(data.donationPref || '');
          setNotifications(data.notifications || false);
        }
      });
    }
  }, []);

  const saveChanges = async () => {
    try {
      if (!email) return;
      const userRef = doc(db, 'users', email); // ✅ no replace here
      await setDoc(userRef, {
        phone,
        donationPref,
        notifications,
      }, { merge: true });

      setMessage('✅ Changes saved successfully.');
    } catch (err) {
      setMessage('❌ Failed to save changes.');
      console.error(err);
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const changePassword = async () => {
    if (newPassword.length < 6) {
      setMessage('❌ Password must be at least 6 characters.');
      setTimeout(() => setMessage(''), 3000);
      return;
    }
    try {
      await updatePassword(auth.currentUser, newPassword);
      setMessage('✅ Password changed successfully.');
      setNewPassword('');
    } catch (err) {
      setMessage('❌ Failed to change password. Please log in again.');
      console.error(err);
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const deleteAccount = () => {
    if (window.confirm('Are you sure you want to permanently delete your account? This cannot be undone.')) {
      setMessage('❌ Account deletion not implemented.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const getStyle = (light, dark) => (darkMode ? dark : light);

  const styles = {
    container: {
      maxWidth: '600px',
      margin: '2rem auto',
      padding: '2rem',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: getStyle('#f8f9fa', '#1e1e1e'),
      color: getStyle('#2c3e50', '#f1f1f1'),
      borderRadius: '12px',
      boxShadow: getStyle('0 4px 12px rgba(0, 0, 0, 0.1)', '0 4px 12px rgba(0, 0, 0, 0.6)'),
    },
    title: {
      color: getStyle('#2c3e50', '#f8f9fa'),
      marginBottom: '1.5rem',
      fontSize: '1.8rem',
      fontWeight: '600',
      textAlign: 'center',
    },
    label: {
      display: 'block',
      margin: '1rem 0 0.5rem',
      color: getStyle('#34495e', '#ccc'),
      fontWeight: '500',
    },
    input: {
      width: '100%',
      padding: '0.75rem',
      borderRadius: '8px',
      border: getStyle('1px solid #ddd', '1px solid #444'),
      backgroundColor: getStyle('#fff', '#2c2c2c'),
      color: getStyle('#000', '#eee'),
      fontSize: '1rem',
      marginBottom: '1rem',
      boxSizing: 'border-box',
    },
    checkboxContainer: {
      display: 'flex',
      alignItems: 'center',
      margin: '1rem 0',
      color: getStyle('#000', '#ddd'),
    },
    checkbox: {
      marginRight: '0.5rem',
      width: '1.2rem',
      height: '1.2rem',
    },
    button: {
      backgroundColor: '#3498db',
      color: 'white',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '8px',
      fontSize: '1rem',
      cursor: 'pointer',
      margin: '0.5rem 0',
    },
    dangerButton: {
      backgroundColor: '#e74c3c',
    },
    secondaryButton: {
      backgroundColor: '#95a5a6',
    },
    divider: {
      border: 'none',
      height: '1px',
      backgroundColor: getStyle('#ddd', '#555'),
      margin: '1.5rem 0',
    },
    message: {
      padding: '0.75rem',
      borderRadius: '8px',
      margin: '1rem 0',
      textAlign: 'center',
      backgroundColor: message.includes('✅') ? '#e8f5e9' : '#ffebee',
      color: message.includes('✅') ? '#2e7d32' : '#c62828',
    },
  };

  return (
    <div className={`container mt-4 ${darkMode ? 'dark-mode' : ''}`}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Admin Settings</h2>
        <button className="btn btn-secondary" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      <div style={styles.container}>
        <h2 style={styles.title}>Account Settings</h2>

        <label style={styles.label}>Phone Number</label>
        <input
          style={styles.input}
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+1 (123) 456-7890"
        />

        <label style={styles.label}>Donation Preferences</label>
        <select
          style={styles.input}
          value={donationPref}
          onChange={(e) => setDonationPref(e.target.value)}
        >
          <option value="">Select preference</option>
          <option value="monthly">Monthly donations</option>
          <option value="one-time">One-time donations</option>
          <option value="none">No donations</option>
        </select>

        <div style={styles.checkboxContainer}>
          <input
            style={styles.checkbox}
            type="checkbox"
            id="notifications"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
          />
          <label htmlFor="notifications">Receive Email Notifications</label>
        </div>

        <button style={styles.button} onClick={saveChanges}>
          Save Changes
        </button>

        <hr style={styles.divider} />

        <h3 style={{ ...styles.label, fontSize: '1.2rem' }}>Change Password</h3>
        <label style={styles.label}>New Password</label>
        <input
          style={styles.input}
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="At least 6 characters"
        />
        <button style={styles.button} onClick={changePassword}>
          Change Password
        </button>

        <hr style={styles.divider} />

        <h3 style={{ ...styles.label, fontSize: '1.2rem' }}>Account Actions</h3>
        <button
          style={{ ...styles.button, ...styles.dangerButton }}
          onClick={deleteAccount}
        >
          Delete Account
        </button>
        <button
          style={{ ...styles.button, ...styles.secondaryButton }}
          onClick={logoutUser}
        >
          Logout
        </button>

        {message && <div style={styles.message}>{message}</div>}
      </div>
    </div>
  );
};

export default Settings;
