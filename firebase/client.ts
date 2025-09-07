// Import the functions you need from the SDKs you need
import { initializeApp , getApp,getApps} from "firebase/app";


import { getAuth } from 'firebase/auth';
import { getFirestore} from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCDx-QNIo_byAqFaoc6GQmCrn5NKUfiwWY",
  authDomain: "prepsmart-1d4df.firebaseapp.com",
  databaseURL: "https://prepsmart-1d4df-default-rtdb.firebaseio.com",
  projectId: "prepsmart-1d4df",
  storageBucket: "prepsmart-1d4df.firebasestorage.app",
  messagingSenderId: "17773283041",
  appId: "1:17773283041:web:337c20dbf7d3c4bf3b19a0",
  measurementId: "G-26BSV2CB50"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();

export const auth =getAuth(app);
export const db=getFirestore(app);