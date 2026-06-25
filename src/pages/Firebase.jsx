// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA1MrthW96dsH0CVDDWCowVWm-cQr6MDIg",
  authDomain: "auth-18-04-06.firebaseapp.com",
  projectId: "auth-18-04-06",
  storageBucket: "auth-18-04-06.firebasestorage.app",
  messagingSenderId: "946034063217",
  appId: "1:946034063217:web:a503efb1975a0c0f11e8d0",
  measurementId: "G-PKZBVVH1HW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export default app;