import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC_0Dl2lCN8UEfW3nilmxasYYC5gDvf2vs",
  authDomain: "mercado-trucho-cef50.firebaseapp.com",
  projectId: "mercado-trucho-cef50",
  storageBucket: "mercado-trucho-cef50.firebasestorage.app",
  messagingSenderId: "291209266034",
  appId: "1:291209266034:web:959a00a2727d39599353eb",
  measurementId: "G-ND4392XFWE"
};

//initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);