// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBj8_yC-IUdlItdW_gyibRFbvhsn6xV1Rc",
  authDomain: "swapmyskill-d25e2.firebaseapp.com",
  projectId: "swapmyskill-d25e2",
  storageBucket: "swapmyskill-d25e2.firebasestorage.app",
  messagingSenderId: "157533081952",
  appId: "1:157533081952:web:489953d88779c22af6ce05",
  measurementId: "G-KEF8Q81MHL",
  databaseURL: "https://swapmyskill-d25e2-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

// Initialize Realtime Database and get a reference to the service
export const database = getDatabase(app);

// Initialize Firebase Storage and get a reference to the service
export const storage = getStorage(app);