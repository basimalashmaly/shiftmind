// ============================================================
// ShiftMind – Firebase Configuration
// Replace the values below with your own Firebase project keys
// found in: Firebase Console > Project Settings > Your Apps
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth }        from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore }   from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey:            "AIzaSyDLrZNovTEpQACKQTO77p2OiKrPkuRH1qU",
  authDomain:        "shiftmind-49060.firebaseapp.com",
  projectId:         "shiftmind-49060",
  storageBucket:     "shiftmind-49060.firebasestorage.app",
  messagingSenderId: "749931746476",
  appId:             "1:749931746476:web:3ba6348b117962a2e67b09"

};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db   = getFirestore(app);
