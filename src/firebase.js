import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBSyOvclrWUXwkZWZ5awt_z2iB-X0jzxK0",
  authDomain: "taylor-swift-song-quiz.firebaseapp.com",
  projectId: "taylor-swift-song-quiz",
  storageBucket: "taylor-swift-song-quiz.firebasestorage.app",
  messagingSenderId: "140955422193",
  appId: "1:140955422193:web:e77559d26d3f494afc0850",
};

const app = initializeApp(firebaseConfig);

// ✅ THIS LINE IS THE CRITICAL FIX
export const db = getFirestore(app);