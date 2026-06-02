import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCJUPp8AvPG6wOB0hqpM6DjMHOZEAlkReM",
  authDomain: "wecare-hospital-a0b12.firebaseapp.com",
  projectId: "wecare-hospital-a0b12",
  storageBucket: "wecare-hospital-a0b12.firebasestorage.app",
  messagingSenderId: "729518893921",
  appId: "1:729518893921:web:93e099426668a838d67320"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
