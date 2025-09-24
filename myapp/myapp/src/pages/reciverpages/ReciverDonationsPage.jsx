// src/pages/Receiver/DonationsPage.jsx
import React, { useEffect, useState } from "react";
import {collection,getDocs,updateDoc,doc,addDoc} from "firebase/firestore";
import { db, auth } from "../../firebase";
import { onAuthStateChanged } from "firebase/auth";
import ReciverNavbar from "../../pages/reciverpages/ReciverNavbar";
import "bootstrap/dist/css/bootstrap.min.css";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { sendNotification } from "../../utils/NotificationHelpers";


export default function DonationsPage() {
  const [available, setAvailable] = useState([]);
  const [inTransport, setInTransport] = useState([]);
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [userEmail, setUserEmail] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState(localStorage.getItem("language") || "en");
  const [searchAvailable, setSearchAvailable] = useState("");
  const [searchTransport, setSearchTransport] = useState("");
  const [events, setEvents] = useState([]);

  const t = {
  en: {
    available: "Available Donations",
    inTransport: "In Transport",
    accept: "Accept",
    details: "Details",
    markCompleted: "Mark Completed",
    noAvailable: "No available donations.",
    noTransport: "No in-transport donations.",
    manage: "📦 Manage Donations",
    close: "Close",
    pending: "Pending Approval",
    approve: "Approve"
  },
  am: {
    available: "የሚገኝ ልገሳ",  
    inTransport: "በመጓጓዣ ላይ",
    accept: "ተቀበል",  
    details: "ዝርዝሮች",  
    markCompleted: "እንደተጠናቀቀ ምልክት አድርግ",  
    noAvailable: "ምንም የሚገኝ ልገሳ የለም።",  
    noTransport: "ምንም በመጓጓዣ ላይ ያለ ልገሳ የለም።",  
    manage: "📦 ልገሳዎች", 
    close: "ዝጋ", 
    pending: "ለማጽደቅ በጥበቃ ላይ",  
    approve: "አጽድቅ"  
  },
}[language];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserEmail(user.email);
        loadDonations();
        loadEvents();
      }
    });
    return () => unsubscribe();
  }, []);

  const loadDonations = async () => {
    const snap = await getDocs(collection(db, "donations"));
    const a = [], t = [];
    snap.forEach((docSnap) => {
      const d = { id: docSnap.id, ...docSnap.data() };
      if (d.status === "available") a.push(d);
      else if (d.status === "in transport") t.push(d);
    });
    setAvailable(a);
    setInTransport(t);
  };

  const loadEvents = async () => {
    const snap = await getDocs(collection(db, "celebration"));
    const eventList = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setEvents(eventList);
  };

  const sendNotification = async (recipientEmail, message) => {
    await addDoc(collection(db, "notifications"), {
      to: recipientEmail,
      message,
      read: false,
      createdAt: new Date().toISOString()
    });
  };

  const acceptDonation = async (donation) => {
    const userInput = prompt("Enter receipt number to confirm acceptance:");
    if (!userInput) return alert("❌ Receipt confirmation cancelled.");
    if (userInput !== donation.receiptNumber) {
      return alert("❌ Invalid receipt number.");
    }

    const updates = {
      status: donation.deliveryMethod === "self" ? "completed" : "in transport",
      transporterEmail: userEmail,
      startedAt: new Date().toISOString(),
    };

    if (donation.deliveryMethod === "self") {
      updates.approvedBy = userEmail;
      updates.completedAt = new Date().toISOString();
    }

    await updateDoc(doc(db, "donations", donation.id), updates);

    await sendNotification(donation.donorEmail, `Your donation of '${donation.item}' has been accepted.`);
    if (donation.deliveryMethod !== "self") {
      await sendNotification(donation.delivererEmail, `You have been assigned to deliver '${donation.item}'.`);
    }

    loadDonations();
    alert("✅ Donation accepted!");
  };

  const markCompleted = async (donation) => {
    await sendNotification(donation.transporterEmail, `Thank you for delivering '${donation.item}'.`);
await sendNotification(donation.donorEmail, `Your donation of '${donation.item}' has arrived. Thank you!`);

    const userInput = prompt("Enter receipt number to confirm completion:");
    if (!userInput) return alert("❌ Receipt confirmation cancelled.");
    if (userInput !== donation.receiptNumber) {
      return alert("❌ Invalid receipt number.");
    }

    await updateDoc(doc(db, "donations", donation.id), {
      status: "completed",
      approvedBy: userEmail,
      completedAt: new Date().toISOString(),
    });
    loadDonations();
    alert("✅ Donation marked as completed!");
  };

  const approveEvent = async (event) => {
    await updateDoc(doc(db, "celebration", event.id),  {
      status: "approved",
      approvedBy: userEmail,
      approvedAt: new Date().toISOString(),
    });
    loadEvents();
    alert("✅ Event approved!");
  };

  const filteredAvailable = available.filter(d =>
    d.item?.toLowerCase().includes(searchAvailable.toLowerCase())
  );
  const filteredTransport = inTransport.filter(d =>
    d.item?.toLowerCase().includes(searchTransport.toLowerCase())
  );

  return (
    <div className={`${darkMode ? "bg-dark text-light" : "bg-light text-dark"} min-vh-100 p-4`}>
      <ReciverNavbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        language={language}
        setLanguage={setLanguage}
      />

      <div className="container">

        <section className="mb-5">
          <h5>🟢 {t.available}</h5>
          <input
            className="form-control mb-3"
            placeholder="Search available donations..."
            value={searchAvailable}
            onChange={(e) => setSearchAvailable(e.target.value)}
          />
          <ul className="list-group">
            {filteredAvailable.length === 0 ? (
              <li className="list-group-item">{t.noAvailable}</li>
            ) : (
              filteredAvailable.map((d) => (
                <li key={d.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>{d.item} — {d.quantity}</span>
                  <div className="d-flex gap-2">
                    <button className="btn btn-outline-info btn-sm" onClick={() => setSelectedDonation(d)}>
                      🔍 {t.details}
                    </button>
                    <button className="btn btn-success btn-sm" onClick={() => acceptDonation(d)}>
                      {t.accept}
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        </section>

        <section className="mb-5">
          <h5>🚚 {t.inTransport}</h5>
          <input
            className="form-control mb-3"
            placeholder="Search in-transport donations..."
            value={searchTransport}
            onChange={(e) => setSearchTransport(e.target.value)}
          />
          <ul className="list-group">
            {filteredTransport.length === 0 ? (
              <li className="list-group-item">{t.noTransport}</li>
            ) : (
              filteredTransport.map((d) => (
                <li key={d.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>{d.item} — {d.quantity}</span>
                  <div className="d-flex gap-2">
                    <button className="btn btn-outline-info btn-sm" onClick={() => setSelectedDonation(d)}>
                      🔍 {t.details}
                    </button>
                    <button className="btn btn-primary btn-sm" onClick={() => markCompleted(d)}>
                      ✅ {t.markCompleted}
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        </section>

        <section className="mt-5">
          <h5 className="mb-3">🗓️ Upcoming Events</h5>
          {events.length === 0 ? (
            <div className="alert alert-info">No upcoming events</div>
          ) : (
            <div className="row g-3">
              {events.map(e => (
                <div key={e.id} className="col-md-6">
                  <div className="card shadow-sm border-0 h-100">
                    <div className="card-body">
                      <h5 className="card-title text-primary">{e.title}</h5>
                      <p className="card-text mb-1"><strong>Reason:</strong> {e.reason}</p>
                      <p className="card-text mb-1"><strong>Description:</strong> {e.description || 'N/A'}</p>
                      <p className="card-text mb-1"><strong>Type:</strong> {e.type || 'General'}</p>
                      <p className="card-text mb-1">
                        <strong>Date & Time:</strong> {new Date(e.date).toLocaleDateString()} {e.time}
                      </p>
                      <p className="card-text mb-1">
                        <strong>Organizer:</strong> {e.organizer}
                        {e.phone && <span> | <strong>Phone:</strong> {e.phone}</span>}
                      </p>
                      {e.status === "pending" && (
                        <span className="badge bg-warning text-dark">{t.pending}</span>
                      )}
                    </div>
                    {e.status === "pending" && (
                      <div className="card-footer bg-transparent border-top-0 d-flex justify-content-end">
                        <button className="btn btn-outline-success btn-sm" onClick={() => approveEvent(e)}>
                          {t.approve}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ✅ Detail Modal */}
        <Modal show={!!selectedDonation} onHide={() => setSelectedDonation(null)} centered>
          <Modal.Header closeButton>
            <Modal.Title>📝 Donation Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedDonation && (
              <>
                <p><strong>Item:</strong> {selectedDonation.item}</p>
                <p><strong>Quantity:</strong> {selectedDonation.quantity}</p>
                <p><strong>Type:</strong> {selectedDonation.type}</p>
                <p><strong>Status:</strong> {selectedDonation.status}</p>
                <p><strong>Delivery Method:</strong> {selectedDonation.deliveryMethod}</p>
                <p><strong>Receipt Number:</strong> {selectedDonation.receiptNumber}</p>
                <p><strong>Donor Email:</strong> {selectedDonation.donorEmail}</p>
                {selectedDonation.delivererEmail && <p><strong>Deliverer:</strong> {selectedDonation.delivererEmail}</p>}
                {selectedDonation.description && <p><strong>Description:</strong> {selectedDonation.description}</p>}
                {selectedDonation.createdAt && <p><strong>Created At:</strong> {new Date(selectedDonation.createdAt).toLocaleString()}</p>}
              </>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setSelectedDonation(null)}>
              {t.close}
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  );
}
