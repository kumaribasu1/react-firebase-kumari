import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA8netgfahiV0S9vXXFBxm7GZOx0gS2S90",
  authDomain: "react-firebase-kumari.firebaseapp.com",
  projectId: "react-firebase-kumari",
  storageBucket: "react-firebase-kumari.firebasestorage.app",
  messagingSenderId: "204053721766",
  appId: "1:204053721766:web:fb9af8328af43d132c7a67"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
