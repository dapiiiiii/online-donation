import React, { useEffect, useState } from "react";
import {
  getFirestore, collection, addDoc, getDocs
} from "firebase/firestore";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import Header from "./userheader";
import { protectPage } from "../authri";
import "bootstrap/dist/css/bootstrap.min.css";
import backgroundImage from "./donate.jpg"; // 🔥 Import your image here

export default function DonateAndSchedule() {
  const [userEmail, setUserEmail] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState(localStorage.getItem("language") || "en");

  const db = getFirestore();
  const auth = getAuth();

  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    itemName: "", itemQuantity: 1, itemDescription: "",
    deliveryMethod: "self", deliveryAddress: "", deliveryPhone: "", deliveryLocation: ""
  });

  const [eventType, setEventType] = useState("event");
  const [eventsForm, setEventsForm] = useState({
    title: "", date: "", startTime: "", endTime: "", reason: "", description: ""
  });
  const [scheduledEvents, setScheduledEvents] = useState([]);

  const t = {
    en: {
      donateTitle: "Make a Donation", scheduleTitle: "Schedule an Event / Celebration / Counseling",
      selectCats: "Select Categories", itemName: "Item Name", quantity: "Quantity",
      description: "Description", deliveryOpt: "Delivery Option", self: "I'll deliver myself",
      help: "I need delivery assistance", pickupAddr: "Pickup Address", phone: "Phone",
      location: "Location", submit: "Submit", scheduleType: "Type", eventName: "Title",
      date: "Date", start: "Start Time", end: "End Time", reason: "Reason",
      eventDesc: "Event Description", submitSchedule: "Schedule",
      scheduleConflict: "Time slot is already booked", scheduleSuccess: "Scheduled successfully",
      fillAll: "Please fill all required fields."
    },
    am: {
      donateTitle: "ስጦታ ይስጡ", scheduleTitle: "ክስተት / ዝናብ / ምክር ያቀዱ",
      selectCats: "ምድቦችን ይምረጡ", itemName: "የእቃ ስም", quantity: "ብዛት",
      description: "መግለጫ", deliveryOpt: "የመድረሻ መንገድ", self: "ራሴ እመዝግባለሁ",
      help: "እገዛ እፈልጋለሁ", pickupAddr: "የቅርብ አድራሻ", phone: "ስልክ", location: "ቦታ",
      submit: "አስገባ", scheduleType: "አይነት", eventName: "ርዕስ", date: "ቀን",
      start: "መጀመሪያ ሰዓት", end: "መጨረሻ ሰዓት", reason: "ምክንያት",
      eventDesc: "ዝርዝር መግለጫ", submitSchedule: "ያቀዱ",
      scheduleConflict: "ይህ ጊዜ ተይዟል", scheduleSuccess: "በተሳካ መልኩ ተቀመጠ",
      fillAll: "እባክዎ ሁሉንም ያስገቡ።"
    }
  }[language];

  useEffect(() => {
    protectPage();
    onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserEmail(user.email);
        loadScheduled();
      } else {
        window.location.href = "/login";
      }
    });
  }, []);

  const handleDonate = async (e) => {
    e.preventDefault();
    const { itemName, itemQuantity, itemDescription } = formData;
    if (!itemName || itemQuantity < 1 || !itemDescription || categories.length === 0) {
      return alert(t.fillAll);
    }

    const data = {
      item: itemName,
      quantity: parseInt(itemQuantity),
      description: itemDescription,
      donorEmail: userEmail,
      deliveryMethod: formData.deliveryMethod,
      deliveryInfo: formData.deliveryMethod === "needsHelp"
        ? { address: formData.deliveryAddress, phone: formData.deliveryPhone, location: formData.deliveryLocation }
        : null,
      status: "available",
      categories,
      receiptNumber: `REC-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      createdAt: new Date().toISOString()
    };

    try {
      await addDoc(collection(db, "donations"), data);
      await addDoc(collection(db, "transport_history"), {
        ...data,
        transporterEmail: "",
        stage: "donated",
        donationType: "goods",
        submittedAt: new Date().toISOString()
      });

      setFormData({ itemName: "", itemQuantity: 1, itemDescription: "", deliveryMethod: "self", deliveryAddress: "", deliveryPhone: "", deliveryLocation: "" });
      setCategories([]);
      alert("✅ Submitted!");
    } catch (error) {
      alert("❌ Submission failed.");
    }
  };

  const handleSchedule = async (e) => {
    e.preventDefault();
    const { title, date, startTime, endTime, reason, description } = eventsForm;
    if (!title || !date || !startTime || !endTime || !reason || !description) {
      return alert(t.fillAll);
    }

    const conflict = scheduledEvents.find(ev =>
      ev.date === date && !(endTime <= ev.startTime || startTime >= ev.endTime)
    );
    if (conflict) return alert(t.scheduleConflict);

    await addDoc(collection(db, "Celebration"), {
      title, type: eventType, date, startTime, endTime, reason, description,
      organizer: userEmail,
      status: "pending"
    });
    alert(t.scheduleSuccess);
    setEventsForm({ title: "", date: "", startTime: "", endTime: "", reason: "", description: "" });
    loadScheduled();
  };

  const loadScheduled = async () => {
    const snap = await getDocs(collection(db, "Celebration"));
    setScheduledEvents(snap.docs.map(d => d.data()));
  };

  return (
    <div
      className={darkMode ? "text-light" : "text-dark"}
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        paddingTop: "1px"
      }}
    >
      <Header darkMode={darkMode} setDarkMode={setDarkMode} language={language} setLanguage={setLanguage} />

      <div className="container py-4" style={{ backgroundColor: "rgba(255,255,255,0.9)", borderRadius: "15px" }}>
<h2>{t.donateTitle}</h2>
        <form onSubmit={handleDonate} className="card p-4 shadow mb-5">
          <div className="mb-3">
            <label>{t.selectCats}</label>
            <div className="d-flex flex-wrap gap-2">
              {["Clothes", "Food", "Books", "Electronics", "Furniture", "Others"].map((c) => (
                <div className="form-check" key={c}>
                  <input type="checkbox" className="form-check-input" checked={categories.includes(c)}
                    onChange={() => setCategories(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])} />
                  <label className="form-check-label">{c}</label>
                </div>
              ))}
            </div>
          </div>
          <div className="row mb-3">
            <div className="col">
              <label>{t.itemName}</label>
              <input className="form-control" value={formData.itemName} onChange={e => setFormData({ ...formData, itemName: e.target.value })} required />
            </div>
            <div className="col">
              <label>{t.quantity}</label>
              <input type="number" className="form-control" value={formData.itemQuantity} onChange={e => setFormData({ ...formData, itemQuantity: e.target.value })} required min="1" />
            </div>
          </div>
          <div className="mb-3">
            <label>{t.description}</label>
            <textarea className="form-control" value={formData.itemDescription} onChange={e => setFormData({ ...formData, itemDescription: e.target.value })} />
          </div>
          <div className="mb-3">
            <label>{t.deliveryOpt}</label><br />
            <div className="form-check">
              <input type="radio" className="form-check-input" name="deliveryMethod" value="self"
                checked={formData.deliveryMethod === "self"} onChange={() => setFormData({ ...formData, deliveryMethod: "self" })} />
              <label className="form-check-label">{t.self}</label>
            </div>
            <div className="form-check">
              <input type="radio" className="form-check-input" name="deliveryMethod" value="needsHelp"
                checked={formData.deliveryMethod === "needsHelp"} onChange={() => setFormData({ ...formData, deliveryMethod: "needsHelp" })} />
              <label className="form-check-label">{t.help}</label>
            </div>
          </div>
          {formData.deliveryMethod === "needsHelp" && (
            <div className="row mb-3">
              <div className="col"><input placeholder={t.pickupAddr} className="form-control" value={formData.deliveryAddress} onChange={e => setFormData({ ...formData, deliveryAddress: e.target.value })} /></div>
              <div className="col"><input placeholder={t.phone} className="form-control" value={formData.deliveryPhone} onChange={e => setFormData({ ...formData, deliveryPhone: e.target.value })} /></div>
              <div className="col"><input placeholder={t.location} className="form-control" value={formData.deliveryLocation} onChange={e => setFormData({ ...formData, deliveryLocation: e.target.value })} /></div>
            </div>
          )}
          <button className="btn btn-primary">{t.submit}</button>
        </form>

        {/* Scheduler Section */}
        <h2>{t.scheduleTitle}</h2>
        <form onSubmit={handleSchedule} className="card p-4 shadow mb-4">
          <div className="mb-3">
            <label>{t.scheduleType}</label>
            <select className="form-select" value={eventType} onChange={e => setEventType(e.target.value)}>
              <option value="event">Event</option>
              <option value="celebration">Celebration</option>
              <option value="birthday">Birthday</option>
              <option value="mmm">mmm</option>
            </select>
          </div>
          <input className="form-control mb-2" placeholder={t.eventName} value={eventsForm.title} onChange={e => setEventsForm({ ...eventsForm, title: e.target.value })} required />
          <input className="form-control mb-2" placeholder={t.reason} value={eventsForm.reason} onChange={e => setEventsForm({ ...eventsForm, reason: e.target.value })} required />
          <textarea className="form-control mb-3" placeholder={t.eventDesc} value={eventsForm.description} onChange={e => setEventsForm({ ...eventsForm, description: e.target.value })} required />
          <div className="row mb-3">
            <div className="col"><input className="form-control" type="date" value={eventsForm.date} onChange={e => setEventsForm({ ...eventsForm, date: e.target.value })} required /></div>
            <div className="col"><input className="form-control" type="time" value={eventsForm.startTime} onChange={e => setEventsForm({ ...eventsForm, startTime: e.target.value })} required /></div>
            <div className="col"><input className="form-control" type="time" value={eventsForm.endTime} onChange={e => setEventsForm({ ...eventsForm, endTime: e.target.value })} required /></div>
          </div>
          <button className="btn btn-success">{t.submitSchedule}</button>
        </form>

        {/* Event list */}
        <h3>Scheduled</h3>
        <ul className="list-group mb-5">
          {scheduledEvents.map((ev, idx) => (
            <li key={idx} className="list-group-item">
              {`${ev.date} ${ev.startTime}-${ev.endTime} — ${ev.title} (${ev.type}) — Reason: ${ev.reason} — Status: ${ev.status || "pending"}`}
            </li>
          ))}
        </ul>      </div>
    </div>
  );
}
