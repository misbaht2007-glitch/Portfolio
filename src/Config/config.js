// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBpsKiffe3Zj5AE_K8zHZXk0DLVSpX1CW4",
  authDomain: "portfolio-657d5.firebaseapp.com",
  projectId: "portfolio-657d5",
  storageBucket: "portfolio-657d5.firebasestorage.app",
  messagingSenderId: "521746117074",
  appId: "1:521746117074:web:beadeeec00666b4f23d80b"
};

// Initialize Firebase inside this file
const app = initializeApp(firebaseConfig);

// Export Firestore instance
export const firestore = getFirestore(app);


