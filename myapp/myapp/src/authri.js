// authri.js
import { auth, db } from "./firebase"; // ✅ Use your firebase.js setup
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

// 🔹 Function to start environment actions
export function startEnvironment(user) {
  const envElement = document.getElementById("environmentMessage");
  if (envElement) {
    envElement.innerText = "✅ Environment Started for " + user.email;
  }
  console.log("✅ Environment actions started...");
}

// 🔹 Function to stop environment actions
export function stopEnvironment() {
  const envElement = document.getElementById("environmentMessage");
  if (envElement) {
    envElement.innerText = "❌ Environment Stopped";
  }
  console.log("❌ Environment actions stopped...");
}

// 🔹 Function to fetch user's first name by email
export async function fetchFirstName(email) {
  try {
    const userDocRef = doc(db, "users", email);
    const userDoc = await getDoc(userDocRef);

    const welcomeMsg = document.getElementById("welcomeMessage");
    if (userDoc.exists()) {
      const userData = userDoc.data();
      if (welcomeMsg) welcomeMsg.innerText = `Welcome, ${userData.firstname || "User"}!`;
    } else {
      if (welcomeMsg) welcomeMsg.innerText = "Welcome, User!";
    }
  } catch (error) {
    console.error("Error fetching user:", error);
  }
}

// 🔹 Authentication & Redirect Handling
export function protectPage() {
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      stopEnvironment();
      window.location.href = "/login"; // Redirect to login page
    } else {
      fetchFirstName(user.email);
      startEnvironment(user);
    }
  });
}

// 🔹 Logout function
export function logoutUser() {
  signOut(auth)
    .then(() => {
      console.log("✅ User logged out");
      stopEnvironment();
      window.location.href = "/login"; // Redirect to login page
    })
    .catch((error) => {
      console.error("❌ Error signing out:", error);
    });
}
