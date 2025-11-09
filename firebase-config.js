// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA_wrR22Jr5BhdRgjZXr-b8xZ6AkliN4Vc",
  authDomain: "abhijit-b665a.firebaseapp.com",
  databaseURL: "https://abhijit-b665a-default-rtdb.firebaseio.com",
  projectId: "abhijit-b665a",
  storageBucket: "abhijit-b665a.firebasestorage.app",
  messagingSenderId: "428910322047",
  appId: "1:428910322047:web:6e1e4178ae6b07f968ba4a",
  measurementId: "G-BTMJ2REEEZ"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };