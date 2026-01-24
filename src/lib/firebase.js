import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyApmkupagqIVAk4iBZgYPC-L-PkWeH9ctY",
  authDomain: "skyretieducore.firebaseapp.com",
  projectId: "skyretieducore",
  storageBucket: "skyretieducore.firebasestorage.app",
  messagingSenderId: "1000782227477",
  appId: "1:1000782227477:web:bb58a7c99b7b87e4d9861c"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app); // ✅ REQUIR