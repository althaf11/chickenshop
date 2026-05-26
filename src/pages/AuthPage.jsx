// import { useState } from "react";
// import { auth } from "../firebase";
// import {
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
//   GoogleAuthProvider,
//   signInWithPopup,
// } from "firebase/auth";

// const AuthPage = () => {
//   const [isLogin, setIsLogin] = useState(true);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       if (isLogin) {
//         await signInWithEmailAndPassword(auth, email, password);
//         alert("Login Successful ✅");
//       } else {
//         await createUserWithEmailAndPassword(auth, email, password);
//         alert("Account Created ✅");
//       }
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   // 🔥 Google Login
//   const handleGoogleLogin = async () => {
//     try {
//       const provider = new GoogleAuthProvider();
//       await signInWithPopup(auth, provider);
//       alert("Google Login Successful 🚀");
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-100 via-yellow-50 to-orange-100">

//       <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

//         {/* Title */}
//         <h2 className="text-3xl font-bold text-center text-red-500 mb-2">
//           🍗 Chicken Shop
//         </h2>

//         <p className="text-center text-gray-500 mb-6">
//           {isLogin ? "Welcome back!" : "Create your account"}
//         </p>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="space-y-4">

//           <input
//             type="email"
//             placeholder="Email"
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
//           />

//           <button
//             className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition font-semibold"
//           >
//             {isLogin ? "Login" : "Sign Up"}
//           </button>
//         </form>

//         {/* Divider */}
//         <div className="flex items-center my-5">
//           <div className="flex-1 h-px bg-gray-300"></div>
//           <p className="px-3 text-gray-400 text-sm">OR</p>
//           <div className="flex-1 h-px bg-gray-300"></div>
//         </div>

//         {/* Google Button */}
//         <button
//           onClick={handleGoogleLogin}
//           className="w-full flex items-center justify-center gap-3 border py-3 rounded-lg hover:bg-gray-100 transition"
//         >
//           <img
//             src="https://www.svgrepo.com/show/475656/google-color.svg"
//             alt="google"
//             className="w-5 h-5"
//           />
//           Continue with Google
//         </button>

//         {/* Switch */}
//         <p className="text-center mt-5 text-sm">
//           {isLogin ? "Don't have an account?" : "Already have an account?"}
//           <span
//             onClick={() => setIsLogin(!isLogin)}
//             className="text-red-500 ml-1 cursor-pointer font-semibold"
//           >
//             {isLogin ? "Sign Up" : "Login"}
//           </span>
//         </p>

//       </div>
//     </div>
//   );
// };

// export default AuthPage;

import { useState, useEffect } from "react";
import { auth } from "../firebase";
import { db } from "../firebase";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged, // ✅ ADDED
} from "firebase/auth";
import { useNavigate } from "react-router-dom"; // ✅ ADDED

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate(); // ✅ ADDED

  // ✅ AUTO REDIRECT IF ALREADY LOGGED IN
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate("/"); // redirect to home
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    let userCredential;

    if (isLogin) {
      userCredential = await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful ✅");
    } else {
      userCredential = await createUserWithEmailAndPassword(auth, email, password);
      alert("Account Created ✅");
    }

    const user = userCredential.user;

    // ✅ CHECK IF USER EXISTS
    const userRef = doc(db, "users", user.uid);
    const snapshot = await getDoc(userRef);

    if (!snapshot.exists()) {
      // ✅ SAVE NEW USER
      await setDoc(userRef, {
        name: user.displayName || "User",
        email: user.email,
        phone: user.phoneNumber || "",
        photoURL: user.photoURL || "",
        createdAt: serverTimestamp(),
      });
    }

    navigate("/");

  } catch (err) {
    alert(err.message);
  }
};

  // 🔥 Google Login
 const handleGoogleLogin = async () => {
  try {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);

    const user = result.user;

    const userRef = doc(db, "users", user.uid);
    const snapshot = await getDoc(userRef);

    if (!snapshot.exists()) {
      await setDoc(userRef, {
        name: user.displayName,
        email: user.email,
        phone: user.phoneNumber || "",
        photoURL: user.photoURL,
        createdAt: serverTimestamp(),
      });
    }

    alert("Google Login Successful 🚀");
    navigate("/");

  } catch (err) {
    alert(err.message);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-100 via-yellow-50 to-orange-100">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-red-500 mb-2">
          🍗 Chicken Shop
        </h2>

        <p className="text-center text-gray-500 mb-6">
          {isLogin ? "Welcome back!" : "Create your account"}
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
          />

          <button
            className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition font-semibold"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-5">
          <div className="flex-1 h-px bg-gray-300"></div>
          <p className="px-3 text-gray-400 text-sm">OR</p>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Google Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 border py-3 rounded-lg hover:bg-gray-100 transition"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="google"
            className="w-5 h-5"
          />
          Continue with Google
        </button>

        {/* Switch */}
        <p className="text-center mt-5 text-sm">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-red-500 ml-1 cursor-pointer font-semibold"
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>

      </div>
    </div>
  );
};

export default AuthPage;