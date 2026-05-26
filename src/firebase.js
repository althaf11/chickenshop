// // Import the functions you need
// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";
// import { getAnalytics, isSupported } from "firebase/analytics";
// import { getStorage } from "firebase/storage"; // ✅ IMPORTANT
// import { getAuth } from "firebase/auth";    
// const firebaseConfig = {
//   apiKey: "AIzaSyDnVc59K17WY-Z2brmOVshiNjfb8a13Ers",
//   authDomain: "chickenshop-f46df.firebaseapp.com",
//   projectId: "chickenshop-f46df",
//   storageBucket: "chickenshop-f46df.appspot.com", // ✅ FIXED (important)
//   messagingSenderId: "383553200450",
//   appId: "1:383553200450:web:a3ef539234c7e3d036a8db",
//   measurementId: "G-NRPSSPQN9H"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // ✅ Firestore
// export const db = getFirestore(app);

// // ✅ Storage (for image upload)
// export const storage = getStorage(app);

// // ✅ Analytics (safe for all environments)
// isSupported().then((yes) => {
//   if (yes) getAnalytics(app);
// });

// // ✅ CREATE AUTH
// export const auth = getAuth(app);

// // already existing (keep them)
// export const db = getFirestore(app);
// export const storage = getStorage(app);

// Import the functions you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDnVc59K17WY-Z2brmOVshiNjfb8a13Ers",
  authDomain: "chickenshop-f46df.firebaseapp.com",
  projectId: "chickenshop-f46df",
  storageBucket: "chickenshop-f46df.appspot.com",
  messagingSenderId: "383553200450",
  appId: "1:383553200450:web:a3ef539234c7e3d036a8db",
  measurementId: "G-NRPSSPQN9H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ EXPORT ONLY ONCE
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);

// ✅ Analytics (optional)
isSupported().then((yes) => {
  if (yes) getAnalytics(app);
});