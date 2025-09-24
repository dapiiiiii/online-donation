// src/pages/Receiver/SettingsPage.jsx
import React, { useEffect, useState } from "react";
import {
  updateProfile,
  updateEmail,
  updatePassword,
  deleteUser,
} from "firebase/auth";
import { auth } from "../../firebase";
import ReceiverHeader from "../../pages/reciverpages/ReciverNavbar";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState(localStorage.getItem("language") || "en");
  const [user, setUser] = useState(null);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [photoURL, setPhotoURL] = useState("");

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUser(currentUser);
      setDisplayName(currentUser.displayName || "");
      setEmail(currentUser.email || "");
      setPhotoURL(currentUser.photoURL || "");
    }
  }, []);

  const saveProfile = async () => {
    try {
      if (user) {
        await updateProfile(user, {
          displayName,
          photoURL,
        });
        await updateEmail(user, email);
        if (newPassword) {
          await updatePassword(user, newPassword);
        }
        alert("✅ Profile updated successfully.");
      }
    } catch (error) {
      alert("❌ Error updating profile: " + error.message);
    }
  };

  const deleteAccount = async () => {
    if (window.confirm("⚠️ Are you sure you want to delete your account?")) {
      try {
        await deleteUser(user);
        alert("🗑️ Account deleted.");
      } catch (error) {
        alert("❌ Failed to delete account: " + error.message);
      }
    }
  };

  return (
    <div className={`${darkMode ? "bg-dark text-light" : "bg-light text-dark"} min-vh-100 p-4`}>
      <ReceiverHeader
        title="⚙️ Receiver Settings"
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        language={language}
        setLanguage={setLanguage}
      />

      <div className="card p-4 shadow border-secondary">
        <h5 className="mb-4">👤 Profile Settings</h5>

        <label className="form-label">Display Name</label>
        <input
          type="text"
          className="form-control mb-3"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />

        <label className="form-label">Email</label>
        <input
          type="email"
          className="form-control mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="form-label">New Password</label>
        <input
          type="password"
          className="form-control mb-3"
          placeholder="Leave blank to keep current password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <label className="form-label">Profile Picture URL</label>
        <input
          type="text"
          className="form-control mb-3"
          value={photoURL}
          onChange={(e) => setPhotoURL(e.target.value)}
        />

        {photoURL && (
          <div className="mb-3 text-center">
            <img src={photoURL} alt="Profile Preview" className="img-thumbnail" style={{ maxWidth: 150 }} />
          </div>
        )}

        <button className="btn btn-primary me-2" onClick={saveProfile}>💾 Save Changes</button>
        <button className="btn btn-danger" onClick={deleteAccount}>🗑️ Delete Account</button>
      </div>
    </div>
  );
}
