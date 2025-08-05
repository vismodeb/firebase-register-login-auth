// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB9AaRSTNffnBpOg3U-BadqhiAAQ4Zv9Ts",
  authDomain: "email-password-auth-ffadf.firebaseapp.com",
  projectId: "email-password-auth-ffadf",
  storageBucket: "email-password-auth-ffadf.firebasestorage.app",
  messagingSenderId: "650205000549",
  appId: "1:650205000549:web:f65f3a7eeeace63d23e78c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
