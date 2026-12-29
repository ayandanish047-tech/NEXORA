
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBD9NCfLTtH-ZyKVKxBTk2Qr_sxc9tj1b0",
  authDomain: "nexora-aa341.firebaseapp.com",
  projectId: "nexora-aa341",
  storageBucket: "nexora-aa341.firebasestorage.app",
  messagingSenderId: "89891829693",
  appId: "1:89891829693:web:f4731a0876fb76956044d4",
  measurementId: "G-WGMLLQ3TSK"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
};
