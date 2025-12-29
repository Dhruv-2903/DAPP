import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDPhxwh9V5VxqNx3KJRwmZrEHO76GyWcQs",
  authDomain: "campus-credential-dapp.firebaseapp.com",
  projectId: "campus-credential-dapp",
  storageBucket: "campus-credential-dapp.firebasestorage.app",
  messagingSenderId: "533333451996",
  appId: "1:533333451996:web:d87687315829e830524019"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
