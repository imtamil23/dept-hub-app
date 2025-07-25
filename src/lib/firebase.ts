// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAsJUwbFVZVppSfXKIbyKdziD3VWMrRsmE",
  authDomain: "depthub-dtx61.firebaseapp.com",
  projectId: "depthub-dtx61",
  storageBucket: "depthub-dtx61.firebasestorage.app",
  messagingSenderId: "46707634562",
  appId: "1:46707634562:web:21dea0618428d3ea2f9f9b",
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
