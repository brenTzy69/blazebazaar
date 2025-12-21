import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDUm1WDs4zo2FAko9KcTXJj9x9AZc0kjYI",
  authDomain: "blazebazaar-1253a.firebaseapp.com",
  projectId: "blazebazaar-1253a",
  storageBucket: "blazebazaar-1253a.firebasestorage.app",
  messagingSenderId: "419862515358",
  appId: "1:419862515358:web:1db5aab04d6551955e758f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
