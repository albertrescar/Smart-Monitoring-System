// ========================================
// Firebase SDK
// ========================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {

    getDatabase,

    ref,

    onValue

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";


// ========================================
// FIREBASE CONFIG
// ========================================

const firebaseConfig = {
  apiKey: "AIzaSyBq0SoH9cvELN3DD8zYDZO-W40t-zCBLFQ",
  authDomain: "smarttrashbin-1c00f.firebaseapp.com",
  databaseURL: "https://smarttrashbin-1c00f-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smarttrashbin-1c00f",
  storageBucket: "smarttrashbin-1c00f.firebasestorage.app",
  messagingSenderId: "179520822099",
  appId: "1:179520822099:web:c0e64994ccb42972761fa6",
  measurementId: "G-S378P6D4TM"
};

// ========================================
// Initialize Firebase
// ========================================

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);


// ========================================
// EXPORT DATABASE
// ========================================

export { db, ref, onValue };