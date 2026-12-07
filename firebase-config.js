// ============================================================
// KONFIGURASI FIREBASE
// Ganti nilai "GANTI-..." dengan data dari Firebase Console:
// Project settings > Your apps > Web app > firebaseConfig
// ============================================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore, doc, setDoc, getDoc, updateDoc, collection, onSnapshot, query, orderBy
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import {
  getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Email penjual (harus sama dengan user yang dibuat di Authentication
// dan dengan email di Firestore Rules)
export const ADMIN_EMAIL = "GANTI-DENGAN-EMAIL-PENJUAL@gmail.com";

const firebaseConfig = {
  apiKey: "GANTI-API-KEY",
  authDomain: "GANTI-PROJECT-ID.firebaseapp.com",
  projectId: "GANTI-PROJECT-ID",
  storageBucket: "GANTI-PROJECT-ID.firebasestorage.app",
  messagingSenderId: "GANTI-SENDER-ID",
  appId: "GANTI-APP-ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export {
  doc, setDoc, getDoc, updateDoc, collection, onSnapshot, query, orderBy,
  signInWithEmailAndPassword, signOut, onAuthStateChanged
};
