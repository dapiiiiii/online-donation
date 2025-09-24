// src/pages/Receiver/CompletedPage.jsx
import React, { useEffect, useState, useRef } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db, auth } from "../../firebase";
import { protectPage } from "../../authri";
import ReciverNavbar from "../../pages/reciverpages/ReciverNavbar";
import "bootstrap/dist/css/bootstrap.min.css";

export default function CompletedPage() {
  const [completed, setCompleted] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState(localStorage.getItem("language") || "en");
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const printRef = useRef();

  const t = {
    en: {
      title: "✅ Completed Donations",
      search: "Search completed...",
      noMatch: "No matches.",
      details: "Details",
      print: "🧾 Print Receipt",
      close: "Close",
      receipt: "Receipt",
      item: "Item",
      quantity: "Quantity",
      description: "Description",
      donor: "Donor",
      transporter: "Transporter",
      approvedBy: "Approved By",
      status: "Status",
      completedAt: "Completed At",
      categories: "Categories",
      eventName: "Event Name",
      eventType: "Event Type",
      eventDate: "Scheduled At",
      thankYou: "Thank you for your kindness!",
    },
    am: {
      title: "✅ ተጠናቀቁ የስጦታ ስራዎች",
      search: "የተጠናቀቁትን ፈልግ...",
      noMatch: "ምንም ተመሳሳይ ነገር አልተገኘም።",
      details: "ዝርዝር",
      print: "🧾 ደረሰኝ አትም",
      close: "ዝጋ",
      receipt: "ደረሰኝ ቁጥር",
      item: "እቃ",
      quantity: "ብዛት",
      description: "መግለጫ",
      donor: "ስጦታ ሰጪ",
      transporter: "መጓጓዣ",
      approvedBy: "የተፈቀደው በ",
      status: "ሁኔታ",
      completedAt: "የተጠናቀቀበት ጊዜ",
      categories: "ምድቦች",
      eventName: "የክስተቱ ስም",
      eventType: "ዓይነት",
      eventDate: "ቀጠሮ",
      thankYou: "ለቸርነትዎ እናመሰግናለን!",
    },
  }[language];

  useEffect(() => {
    protectPage();
    fetchCompleted();
  }, []);

  const fetchCompleted = async () => {
    const snap = await getDocs(collection(db, "donations"));
    setCompleted(
      snap.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(d => d.status === "completed")
    );
  };

  const filtered = completed.filter(d =>
    d.item.toLowerCase().includes(search.toLowerCase())
  );

  const handlePrint = () => {
    const content = printRef.current.innerHTML;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>Receipt – ${selected.receiptNumber}</title>
          <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        </head>
        <body class="p-4">
          <div class="text-center mb-4">
            <h3>🔔 ${t.receipt}</h3>
            <p><strong>${t.receipt}:</strong> ${selected.receiptNumber}</p>
          </div>
          ${content}
          <hr />
          <p class="text-center">${t.thankYou}</p>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className={`${darkMode ? "bg-dark text-light" : "bg-light text-dark"} min-vh-100 p-4`}>
      <ReciverNavbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        language={language}
        setLanguage={setLanguage}
      />

      <div className="container">
        <h4 className="mb-3">{t.title}</h4>
        <input
          className="form-control mb-3"
          placeholder={t.search}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <ul className="list-group">
          {filtered.length === 0 ? (
            <li className="list-group-item">{t.noMatch}</li>
          ) : (
            filtered.map(d => (
              <li key={d.id} className="list-group-item d-flex justify-content-between">
                <span>{d.item} — {d.quantity}</span>
                <button
                  className="btn btn-outline-info btn-sm"
                  onClick={() => setSelected(d)}
                >
                  🔍 {t.details}
                </button>
              </li>
            ))
          )}
        </ul>
      </div>

      {/* Modal */}
      {selected && (
        <div className="modal fade show" style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className={`modal-content ${darkMode ? "bg-dark text-light" : "bg-white text-dark"}`}>
              <div className="modal-header">
                <h5 className="modal-title">🧾 {t.receipt}</h5>
                <button className="btn-close" onClick={() => setSelected(null)}></button>
              </div>
              <div className="modal-body" ref={printRef}>
                <table className="table table-bordered">
                  <tbody>
                    <tr><th>{t.receipt}</th><td>{selected.receiptNumber}</td></tr>
                    <tr><th>{t.item}</th><td>{selected.item}</td></tr>
                    <tr><th>{t.quantity}</th><td>{selected.quantity}</td></tr>
                    <tr><th>{t.description}</th><td>{selected.description || "N/A"}</td></tr>
                    <tr><th>{t.donor}</th><td>{selected.donorEmail}</td></tr>
                    <tr><th>{t.transporter}</th><td>{selected.transporterEmail || "N/A"}</td></tr>
                    <tr><th>{t.approvedBy}</th><td>{selected.approvedBy}</td></tr>
                    <tr><th>{t.status}</th><td>{selected.status}</td></tr>
                    <tr><th>{t.completedAt}</th><td>{new Date(selected.completedAt).toLocaleString()}</td></tr>
                    <tr><th>{t.categories}</th><td>{selected.categories?.join(", ") || "N/A"}</td></tr>

                    {/* Show Event Info if available */}
                    {selected.event && (
                      <>
                        <tr><th>{t.eventName}</th><td>{selected.event.name || "N/A"}</td></tr>
                        <tr><th>{t.eventType}</th><td>{selected.event.type || "N/A"}</td></tr>
                        <tr><th>{t.eventDate}</th><td>{selected.event.scheduledAt ? new Date(selected.event.scheduledAt).toLocaleString() : "N/A"}</td></tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="modal-footer">
                <button className="btn btn-primary" onClick={handlePrint}>{t.print}</button>
                <button className="btn btn-secondary" onClick={() => setSelected(null)}>{t.close}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
