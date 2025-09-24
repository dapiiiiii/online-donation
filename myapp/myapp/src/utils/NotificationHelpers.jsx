// src/utils/NotificationHelpers.js
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase";

const NotificationHelpers = {
  sendNotification: async (recipientEmail, message) => {
    try {
      await addDoc(collection(db, "notifications"), {
        to: recipientEmail,
        message,
        read: false,
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error("❌ Error sending notification:", error);
    }
  },
};

export default NotificationHelpers;
