import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../../firebase";

const NAV_ITEMS = [
  {
    key: "overview",
    label: "My Profile",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    key: "orders",
    label: "My Orders",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    key: "addresses",
    label: "Saved Addresses",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function ProfileSidebar({ 
  user, 
  userData, 
  activeSection, 
  onSectionChange, 
  onClose 
}) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const displayName = userData?.name || user?.displayName || user?.email?.split("@")[0] || "User";
  const displayEmail = userData?.email || user?.email || "";
  const photoURL = userData?.photoURL || user?.photoURL || "";

  return (
    <aside className="h-full lg:h-auto bg-white rounded-none lg:rounded-3xl shadow-none lg:shadow-xl overflow-hidden flex flex-col">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between px-5 py-4 border-b">
        <span className="font-bold text-lg">Menu</span>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl">
          ✕
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-gradient-to-br from-orange-500 to-red-500 px-6 py-8 flex flex-col items-center text-center">
        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/40 shadow-inner">
            {photoURL ? (
              <img 
                src={photoURL} 
                alt="Profile" 
                className="w-full h-full object-cover" 
              />
            ) : (
              <div className="w-full h-full bg-white/20 flex items-center justify-center">
                <span className="text-white text-4xl font-bold">
                  {displayName[0]?.toUpperCase()}
                </span>
              </div>
            )}
          </div>
          <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-400 border-[2.5px] border-white rounded-full" />
        </div>

        <h2 className="text-white font-bold text-xl">{displayName}</h2>
        <p className="text-orange-100 text-sm mt-1 break-all">{displayEmail}</p>
        {userData?.phone && (
          <p className="text-orange-100 text-xs mt-1">{userData.phone}</p>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            onClick={() => onSectionChange(item.key)}
            className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl text-left font-medium transition-all group ${
              activeSection === item.key
                ? "bg-orange-50 text-orange-600 font-semibold"
                : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            <span className={`transition-colors ${activeSection === item.key ? "text-orange-500" : "text-gray-400 group-hover:text-gray-500"}`}>
              {item.icon}
            </span>
            {item.label}
            
            {activeSection === item.key && (
              <div className="ml-auto w-2 h-2 rounded-full bg-orange-500" />
            )}
          </button>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="px-3 pb-6">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl text-red-600 hover:bg-red-50 font-medium transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </button>
      </div>
    </aside>
  );
}