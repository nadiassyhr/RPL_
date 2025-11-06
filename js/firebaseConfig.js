// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCZ2ROMZ_UoNliLlQwHhCD6yQ4iUh9On0I",
  authDomain: "input-nilai-mahasiswa-a6e39.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-a6e39",
  storageBucket: "input-nilai-mahasiswa-a6e39.firebasestorage.app",
  messagingSenderId: "178399706597",
  appId: "1:178399706597:web:4de15182767e56753e030c",
  measurementId: "G-VDEHMQCB9N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
