import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCrX8qYR0QX08qqYMoAgMuOylCHazm110U",
  authDomain: "skincare-c56a8.firebaseapp.com",
  projectId: "skincare-c56a8",
  storageBucket: "skincare-c56a8.firebasestorage.app",
  messagingSenderId: "338050759946",
  appId: "1:338050759946:web:421161453e7bb961ba4ef3"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
