// firebase.js
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAZVq1Fsuu6X8oTXWF09D7ieWT3wl1SjCM",
  authDomain: "online-donation-platform-636d4.firebaseapp.com",
  projectId: "online-donation-platform-636d4",
  storageBucket: "online-donation-platform-636d4.appspot.com",
  messagingSenderId: "527662241795",
  appId: "1:527662241795:web:c37a41115c2dcb02e21636"
};

// Initialize Firebase only once
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
