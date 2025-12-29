// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBUSCOTbBvIw1bG3IeKmeFXhAjLPIuHMpA",
  authDomain: "todo-app-firebase-aa135.firebaseapp.com",
  projectId: "todo-app-firebase-aa135",
  storageBucket: "todo-app-firebase-aa135.firebasestorage.app",
  messagingSenderId: "879821537711",
  appId: "1:879821537711:web:afe24a2527c3a55f886f5a",
  measurementId: "G-NTF5ZER3WR"
};

const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db };