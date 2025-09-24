// src/pages/Receiver/CreateEventPage.jsx
import React, { useState, useEffect } from "react";
import { addDoc, collection, serverTimestamp, getDocs, updateDoc, doc } from "firebase/firestore";
import { db, auth } from "../../firebase";
import { onAuthStateChanged } from "firebase/auth";
import ReceiverHeader from "../reciverpages/ReciverNavbar";
import "bootstrap/dist/css/bootstrap.min.css";

export default function CreateEventPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [language, setLanguage] = useState(localStorage.getItem("language") || "en");
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) setUser(user);
    });
    autoMarkCompletedEvents();
  }, []);

  const autoMarkCompletedEvents = async () => {
    const snapshot = await getDocs(collection(db, "events"));
    const now = new Date();
    snapshot.forEach(async (docSnap) => {
      const data = docSnap.data();
      const eventDateTime = new Date(`${data.date}T${data.time}`);
      if (data.status !== "completed" && eventDateTime < now) {
        await updateDoc(doc(db, "events", docSnap.id), {
          status: "completed",
          completedAt: new Date().toISOString(),
        });
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !date || !time) {
      alert("Please fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "events"), {
        title,
        description,
        date,
        time,
        status: "pending",
        createdAt: serverTimestamp(),
        email: user?.email,
      });
      alert("✅ Event submitted successfully");
      setTitle("");
      setDescription("");
      setDate("");
      setTime("");
    } catch (error) {
      alert("❌ Error submitting event: " + error.message);
    }
  };

  return (
    <div className={`${darkMode ? "bg-dark text-light" : "bg-light text-dark"} min-vh-100 p-4`}>
      <ReceiverHeader
        title="📅 Create Event"
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        language={language}
        setLanguage={setLanguage}
      />

      <div className="container mt-4">
        <h4>{language === "am" ? "አዲስ ያስገቡ" : "Create a New Event"}</h4>
        <form onSubmit={handleSubmit} className="card p-4 shadow border-secondary">
          <label className="form-label">{language === "am" ? "ርዕስ" : "Title"}</label>
          <input
            className="form-control mb-3"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label className="form-label">{language === "am" ? "መግለጫ" : "Description"}</label>
          <textarea
            className="form-control mb-3"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <label className="form-label">{language === "am" ? "ቀን" : "Date"}</label>
          <input
            type="date"
            className="form-control mb-3"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label className="form-label">{language === "am" ? "ሰዓት" : "Time"}</label>
          <input
            type="time"
            className="form-control mb-3"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />

          <button type="submit" className="btn btn-primary">
            {language === "am" ? "አስገባ" : "Submit Event"}
          </button>
        </form>
      </div>
    </div>
  );
}
