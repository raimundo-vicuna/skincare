import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const day = new Date()
  .toLocaleDateString("en-US", { weekday: "long" })
  .toLowerCase();

document.querySelector(".head-h1").textContent = `${day.charAt(0).toUpperCase() + day.slice(1)} routine`;

export async function loadRoutine() {
  const ref = doc(db, day, "routine");
  const snap = await getDoc(ref);

  if (!snap.exists()) return null;
  return snap.data();
}
