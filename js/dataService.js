import { db } from "./firebaseConfig.js";
import { collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const colRef = collection(db, "nilaiMahasiswa");

export async function simpanData(data) {
  await addDoc(colRef, data);
}

export async function ambilData() {
  const snapshot = await getDocs(colRef);
  return snapshot.docs.map(doc => doc.data());
}
