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
export const ADMIN_EMAIL = "eliagirindra@gmail.com";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC9_V3WJL4Qj2wdn2TvwLyYds3wkjLuY1I",
  authDomain: "rummy-pizza-4920b.firebaseapp.com",
  projectId: "rummy-pizza-4920b",
  storageBucket: "rummy-pizza-4920b.firebasestorage.app",
  messagingSenderId: "629310644708",
  appId: "1:629310644708:web:9c315caba7d3a2d48b67f1",
  measurementId: "G-5TYY97KTQH"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export {
  doc, setDoc, getDoc, updateDoc, collection, onSnapshot, query, orderBy,
  signInWithEmailAndPassword, signOut, onAuthStateChanged
};
