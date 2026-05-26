/**
 * Profile.jsx — Complete profile page
 *
 * ROOT CAUSE FIX:
 * The sidebar "My Orders" click was NOT switching activeSection — it was using
 * <Link to="/orders"> which navigated to a separate route, so the OrderHistory
 * component there received a DIFFERENT auth timing / query context than the one
 * embedded here. The profile page sidebar must use onClick to switch sections
 * in-place, NOT navigate away.
 *
 * Also fixed: OrderHistory inside here uses its own onAuthStateChanged so it
 * never misses the auth state, regardless of when the parent mounts.
 */

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";

import ProfileOverview from "../Components/profile/ProfileOverview";
import EditProfile from "../Components/profile/EditProfile";
import AddressManager from "../Components/profile/AddressManager";
import OrderHistory from "../Components/profile/OrderHistory";

const SECTIONS = {
  OVERVIEW: "overview",
  ORDERS: "orders",
  ADDRESSES: "addresses",
  EDIT: "edit",
};

const NAV = [
  {
    key: SECTIONS.OVERVIEW,
    label: "My Profile",
    icon: "👤",
  },
  {
    key: SECTIONS.ORDERS,
    label: "My Orders",
    icon: "📦",
  },
  {
    key: SECTIONS.ADDRESSES,
    label: "Saved Addresses",
    icon: "📍",
  },
];

function Avatar({ user, size = "lg" }) {
  const [err, setErr] = useState(false);
  const initial = (user?.displayName || user?.email || "U")[0].toUpperCase();

  const sizeClass =
    size === "lg"
      ? "w-20 h-20 text-3xl border-4"
      : "w-9 h-9 text-sm border-2";

  if (user?.photoURL && !err) {
    return (
      <img
        src={user.photoURL}
        alt="avatar"
        onError={() => setErr(true)}
        className={`${sizeClass} rounded-full border-white/40 object-cover shadow-lg`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full border-white/20 bg-white/20 flex items-center justify-center shadow-lg font-bold text-white`}
    >
      {initial}
    </div>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const location = useLocation();

  const initialSection =
    location.state?.section === "orders" ? SECTIONS.ORDERS : SECTIONS.OVERVIEW;

  const [user, setUser] = useState(undefined);
  const [userData, setUserData] = useState(null);
  const [section, setSection] = useState(initialSection);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (location.state?.section === "orders") {
      setSection(SECTIONS.ORDERS);
    }
  }, [location.state]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        navigate("/login");
        return;
      }

      setUser(firebaseUser);

      try {
        const ref = doc(db, "users", firebaseUser.uid);
        const snap = await getDoc(ref);

        if (!snap.exists()) {
          const newDoc = {
            name: firebaseUser.displayName || "",
            email: firebaseUser.email || "",
            phone: firebaseUser.phoneNumber || "",
            photoURL: firebaseUser.photoURL || "",
            createdAt: serverTimestamp(),
          };

          await setDoc(ref, newDoc);
          setUserData(newDoc);
        } else {
          setUserData(snap.data());
        }
      } catch (e) {
        console.error("[Profile] Firestore error:", e);
      }
    });

    return () => unsub();
  }, [navigate]);

  const refreshUser = async () => {
    if (!user) return;

    try {
      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists()) setUserData(snap.data());
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const changeSection = (key) => {
    setSection(key);
    setSidebarOpen(false);
  };

  if (user === undefined) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const renderSection = () => {
    switch (section) {
      case SECTIONS.OVERVIEW:
        return (
          <ProfileOverview
            user={user}
            userData={userData}
            onEditClick={() => setSection(SECTIONS.EDIT)}
          />
        );

      case SECTIONS.EDIT:
        return (
          <EditProfile
            user={user}
            userData={userData}
            onSaved={() => {
              refreshUser();
              setSection(SECTIONS.OVERVIEW);
            }}
            onCancel={() => setSection(SECTIONS.OVERVIEW)}
          />
        );

      case SECTIONS.ADDRESSES:
        return <AddressManager user={user} />;

      case SECTIONS.ORDERS:
        return <OrderHistory user={user} />;

      default:
        return null;
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="bg-gradient-to-br from-orange-500 to-rose-500 rounded-2xl p-6 mb-5 flex flex-col items-center text-center">
        <div className="relative mb-3">
          <Avatar user={user} size="lg" />
          <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full" />
        </div>

        <h2 className="text-white font-bold text-lg leading-snug">
          {userData?.name ||
            user?.displayName ||
            user?.email?.split("@")[0] ||
            "User"}
        </h2>

        <p className="text-orange-100 text-xs mt-0.5 truncate max-w-full">
          {user?.email}
        </p>
      </div>

      <nav className="flex-1 space-y-1">
        {NAV.map((item) => (
          <button
            key={item.key}
            onClick={() => changeSection(item.key)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
              section === item.key
                ? "bg-orange-50 text-orange-600"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}

            {section === item.key && (
              <span className="ml-auto w-2 h-2 rounded-full bg-orange-500" />
            )}
          </button>
        ))}
      </nav>

      <div className="pt-4 border-t border-gray-100 mt-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all"
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-rose-50">
      <div className="lg:hidden bg-white shadow-sm px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
        >
          ☰
        </button>

        <span className="font-bold text-gray-800">
          {section === SECTIONS.ORDERS
            ? "My Orders"
            : section === SECTIONS.ADDRESSES
            ? "Saved Addresses"
            : "My Account"}
        </span>

        <Avatar user={user} size="sm" />
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="absolute inset-0 bg-black/40" />

          <div
            className="absolute top-0 left-0 h-full w-72 bg-white shadow-2xl p-5 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="mb-4 p-2 rounded-xl hover:bg-gray-100 float-right text-gray-500"
              onClick={() => setSidebarOpen(false)}
            >
              ✕
            </button>

            <div className="clear-both pt-2">
              <SidebarContent />
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-6 lg:py-10 lg:px-8">
        <div className="flex gap-6 lg:gap-8">
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-lg p-5 sticky top-8">
              <SidebarContent />
            </div>
          </aside>

          <main className="flex-1 min-w-0">{renderSection()}</main>
        </div>
      </div>

      <a
        href="tel:+919876543210"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-black px-4 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 sm:px-5 sm:py-3"
      >
        <span className="text-xl">📞</span>
        <span className="hidden sm:inline">Call Now</span>
      </a>
    </div>
  );
}