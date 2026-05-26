const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-start gap-4 py-4 border-b border-gray-100 last:border-0">
    <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center flex-shrink-0 text-orange-500">
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">{label}</p>
      <p className="text-gray-800 font-medium truncate">{value || <span className="text-gray-400 italic">Not provided</span>}</p>
    </div>
  </div>
);

export default function ProfileOverview({ user, userData, onEditClick }) {
  const displayName = userData?.name || user?.displayName || "User";
  const photoURL = userData?.photoURL || user?.photoURL || "";
  const createdAt = userData?.createdAt?.toDate?.()?.toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  }) || "—";

  return (
    <div className="space-y-6">
      {/* Hero Card */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-orange-400 via-rose-400 to-pink-500" />
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-12 mb-4">
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
              {photoURL ? (
                <img src={photoURL} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-orange-500 font-bold text-4xl">
                  {displayName[0]?.toUpperCase()}
                </span>
              )}
            </div>
            <button
              onClick={onEditClick}
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-orange-200 hover:-translate-y-0.5 sm:mb-0"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit Profile
            </button>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">{displayName}</h1>
          <p className="text-gray-400 text-sm mt-0.5 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Member since {createdAt}
          </p>
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-base font-bold text-gray-800 mb-1">Contact Information</h2>
        <p className="text-sm text-gray-400 mb-4">Your personal details</p>

        <InfoRow
          label="Full Name"
          value={userData?.name}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          }
        />
        <InfoRow
          label="Email Address"
          value={userData?.email || user?.email}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          }
        />
        <InfoRow
          label="Phone Number"
          value={userData?.phone}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          }
        />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: "Total Orders", value: "—", color: "orange" },
          { label: "Saved Addresses", value: "—", color: "rose" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl shadow-lg p-5 flex flex-col items-center text-center">
            <div className={`text-3xl font-bold text-${stat.color}-500 mb-1`}>{stat.value}</div>
            <p className="text-gray-500 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}