// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBpsKiffe3Zj5AE_K8zHZXk0DLVSpX1CW4",
  authDomain: "portfolio-657d5.firebaseapp.com",
  projectId: "portfolio-657d5",
  storageBucket: "portfolio-657d5.firebasestorage.app",
  messagingSenderId: "521746117074",
  appId: "1:521746117074:web:beadeeec00666b4f23d80b"
};

const app = initializeApp(firebaseConfig);
export const firestore = getFirestore(app);
