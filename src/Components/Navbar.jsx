// import { Link } from "react-router-dom";

// export default function Navbar({ cart }) {
//   return (
//     <div className="flex justify-between p-4 bg-green-600 text-white">
//       <h1 className="text-xl font-bold">Chicken Shop</h1>
//       <Link to="/cart">Cart ({cart.length})</Link>
//     </div>
//   );
// }

// import { Link, useLocation } from "react-router-dom";

// export default function Navbar({ cartCount }) {
//   const { pathname } = useLocation();

//   const navLink = (to, label) => (
//     <Link
//       to={to}
//       className={`relative text-sm font-bold tracking-wide transition-colors duration-200 ${
//         pathname === to
//           ? "text-red-500"
//           : "text-gray-600 hover:text-red-500"
//       }`}
//     >
//       {label}
//       {pathname === to && (
//         <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-red-500 rounded-full" />
//       )}
//     </Link>
//   );

//   return (
//   <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="flex items-center justify-between h-16">

//         {/* LEFT: Logo */}
//         <Link to="/" className="flex items-center gap-2.5 group">
//           <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-orange-400 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition">
//             <span className="text-white text-lg">🍗</span>
//           </div>
//           <div>
//             <p className="font-black text-gray-900 text-lg leading-none tracking-tight">
//               FreshCuts
//             </p>
//             <p className="text-[9px] text-red-500 font-bold tracking-widest uppercase">
//               Premium Meat Shop
//             </p>
//           </div>
//         </Link>

//         {/* CENTER: Nav Links */}
//         <div className="hidden md:flex items-center gap-10">
//           {navLink("/", "Home")}
//           {navLink("/orders", "My Orders")}
//         </div>

//         {/* RIGHT: Actions */}
//         <div className="flex items-center gap-4">

//           {/* Cart */}
//           <Link
//             to="/cart"
//             className="relative flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition shadow-md"
//           >
//             <span>🛒</span>
//             <span className="hidden sm:block">Cart</span>

//             {cartCount > 0 && (
//               <span className="absolute -top-2 -right-2 bg-amber-400 text-gray-900 text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center">
//                 {cartCount}
//               </span>
//             )}
//           </Link>

//           {/* Login */}
//           <Link
//             to="/auth"
//             className="border border-red-500 text-red-500 px-4 py-2 rounded-xl font-bold text-sm hover:bg-red-50 transition"
//           >
//             Login
//           </Link>

//         </div>
//       </div>

//       {/* Mobile Nav */}
//       <div className="md:hidden flex justify-center gap-6 pb-3 border-t border-gray-100 pt-2">
//         {navLink("/", "Home")}
//         {navLink("/orders", "My Orders")}
//       </div>
//     </div>
//   </nav>
// );
// }


import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export default function Navbar({ cartCount }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [open, setOpen] = useState(false);

  // ✅ Auth + Firestore sync
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);

      if (u) {
        const snap = await getDoc(doc(db, "users", u.uid));
        if (snap.exists()) {
          setUserData(snap.data());
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // ✅ Logout
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/auth");
  };

  const navLink = (to, label) => (
    <Link
      to={to}
      className={`relative text-sm font-bold tracking-wide transition-colors duration-200 ${
        pathname === to
          ? "text-red-500"
          : "text-gray-600 hover:text-red-500"
      }`}
    >
      {label}
      {pathname === to && (
        <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-red-500 rounded-full" />
      )}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-orange-400 rounded-xl flex items-center justify-center">
              🍗
            </div>
            <div>
              <p className="font-black text-gray-900 text-lg">FreshCuts</p>
              <p className="text-[9px] text-red-500 font-bold uppercase">
                Premium Meat Shop
              </p>
            </div>
          </Link>

          {/* Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLink("/", "Home")}
            {navLink("/orders", "My Orders")}
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">

            {/* Cart */}
            <Link to="/cart" className="relative bg-red-500 text-white px-4 py-2 rounded-xl font-bold text-sm">
              🛒
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-400 text-[10px] rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* ✅ PROFILE */}
            {user ? (
              <div className="relative">
  {/* PROFILE IMAGE */}
  <img
    src={userData?.photoURL || "https://i.pravatar.cc/40"}
    alt="profile"
    className="w-10 h-10 rounded-full cursor-pointer border-2 border-red-500 object-cover"
    onClick={() => setOpen((prev) => !prev)}
  />

  {/* DROPDOWN */}
  {open && (
    <div className="absolute right-0 mt-3 w-48 bg-white shadow-2xl border border-gray-100 rounded-2xl p-2 z-50">

      <p className="text-xs text-gray-400 px-3 py-2 truncate border-b">
        {userData?.email}
      </p>

      <button
        onClick={() => {
          navigate("/profile");
          setOpen(false);
        }}
        className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-gray-100 transition"
      >
        👤 Profile
      </button>

      <button
        onClick={() => {
          navigate("orders");
          setOpen(false);
        }}
        className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-gray-100 transition"
      >
        📦 Orders
      </button>

      <button
        onClick={handleLogout}
        className="w-full text-left px-3 py-2.5 rounded-xl text-red-500 hover:bg-red-50 transition"
      >
        🚪 Logout
      </button>
    </div>
  )}
</div>
            ) : (
              <Link to="/auth" className="border border-red-500 text-red-500 px-4 py-2 rounded-xl">
                Login
              </Link>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
}