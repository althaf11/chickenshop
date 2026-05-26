// const steps = ["Pending", "Packed", "Out for Delivery", "Delivered"];

// export default function Orders({ orders }) {
//   return (
//     <div className="p-4">
//       {orders.map((o, i) => {
//         const current = steps.indexOf(o.status);

//         return (
//           <div key={i} className="border p-4 mb-4 rounded-lg">
//             <p className="font-bold">₹{o.total}</p>

//             {/* Progress */}
//             <div className="flex justify-between mt-4">
//               {steps.map((step, index) => (
//                 <div key={index} className="text-center">
//                   <div className={`w-6 h-6 rounded-full ${
//                     index <= current ? "bg-green-600" : "bg-gray-300"
//                   }`} />
//                   <p className="text-xs">{step}</p>
//                 </div>
//               ))}
//             </div>

//             {/* ETA */}
//             <p className="mt-3 text-sm text-gray-600">
//               Estimated delivery: 30-45 mins
//             </p>
//           </div>
//         );
//       })}
//     </div>
//   );
// }





// import { useEffect, useState } from "react";
// import { useLocation, Link } from "react-router-dom";
// import { db } from "../firebase";
// import { collection, getDocs, updateDoc, doc, orderBy, query } from "firebase/firestore";

// const STATUS_STEPS = ["Pending", "Packed", "Out for Delivery", "Delivered"];

// const STATUS_META = {
//   Pending:           { color: "text-amber-600",  bg: "bg-amber-50",  border: "border-amber-200", dot: "bg-amber-500",  icon: "⏳" },
//   Packed:            { color: "text-blue-600",   bg: "bg-blue-50",   border: "border-blue-200",  dot: "bg-blue-500",   icon: "📦" },
//   "Out for Delivery":{ color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200",dot: "bg-orange-500", icon: "🛵" },
//   Delivered:         { color: "text-emerald-600",bg: "bg-emerald-50",border: "border-emerald-200",dot: "bg-emerald-500",icon: "✅" },
// };

// function StatusTracker({ status }) {
//   const currentIdx = STATUS_STEPS.indexOf(status);

//   return (
//     <div className="mt-5">
//       <div className="flex items-center justify-between relative">
//         {/* Progress line */}
//         <div className="absolute left-0 right-0 top-4 h-0.5 bg-gray-200 z-0" />
//         <div
//           className="absolute left-0 top-4 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 z-0 transition-all duration-700"
//           style={{ width: `${(currentIdx / (STATUS_STEPS.length - 1)) * 100}%` }}
//         />

//         {STATUS_STEPS.map((step, idx) => {
//           const done = idx <= currentIdx;
//           const active = idx === currentIdx;
//           return (
//             <div key={step} className="relative z-10 flex flex-col items-center gap-2 flex-1">
//               <div
//                 className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black border-2 transition-all duration-500 ${
//                   done
//                     ? "bg-gradient-to-br from-red-500 to-orange-500 border-transparent text-white shadow-md"
//                     : "bg-white border-gray-300 text-gray-400"
//                 } ${active ? "ring-4 ring-red-200 scale-110" : ""}`}
//               >
//                 {done ? (idx === currentIdx ? STATUS_META[step].icon : "✓") : idx + 1}
//               </div>
//               <div className={`text-center px-1 transition-all duration-300 ${done ? "opacity-100" : "opacity-40"}`}>
//                 <p className={`text-[9px] font-black leading-tight ${done ? "text-gray-900" : "text-gray-400"}`}>
//                   {step === "Out for Delivery" ? "Out for\nDelivery" : step}
//                 </p>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// function OrderCard({ order, isAdmin, onStatusUpdate }) {
//   const [updating, setUpdating] = useState(false);
//   const [expanded, setExpanded] = useState(false);
//   const meta = STATUS_META[order.status] || STATUS_META.Pending;
//   const currentIdx = STATUS_STEPS.indexOf(order.status);
//   const nextStatus = STATUS_STEPS[currentIdx + 1];

//   const date = new Date(order.createdAt);
//   const timeStr = date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
//   const dateStr = date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

//   const handleAdvance = async () => {
//     if (!nextStatus) return;
//     setUpdating(true);
//     try {
//       await updateDoc(doc(db, "orders", order.id), { status: nextStatus });
//       onStatusUpdate(order.id, nextStatus);
//     } catch (err) {
//       console.error("Update failed:", err);
//       alert("Failed to update order status.");
//     } finally {
//       setUpdating(false);
//     }
//   };

//   const handleSetStatus = async (status) => {
//     setUpdating(true);
//     try {
//       await updateDoc(doc(db, "orders", order.id), { status });
//       onStatusUpdate(order.id, status);
//     } catch (err) {
//       alert("Failed to update status.");
//     } finally {
//       setUpdating(false);
//     }
//   };

//   return (
//     <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
//       {/* Header */}
//       <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100">
//         <div>
//           <div className="flex items-center gap-2 flex-wrap">
//             <p className="font-black text-gray-900 text-sm">Order #{order.id.slice(-8).toUpperCase()}</p>
//             <span className={`${meta.bg} ${meta.border} ${meta.color} border text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1`}>
//               <span>{meta.icon}</span>
//               {order.status}
//             </span>
//             <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${order.payment === "COD" ? "bg-gray-100 text-gray-600" : "bg-green-50 text-green-700 border border-green-200"}`}>
//               {order.payment === "COD" ? "💵 COD" : "💳 Online"}
//             </span>
//           </div>
//           <p className="text-gray-400 text-xs mt-1">{dateStr} at {timeStr}</p>
//         </div>
//         <div className="flex items-center gap-3">
//           <p className="text-red-500 font-black text-xl">₹{order.total}</p>
//           <button
//             onClick={() => setExpanded((e) => !e)}
//             className="text-gray-400 hover:text-gray-700 text-lg transition-transform duration-200"
//             style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}
//           >
//             ▾
//           </button>
//         </div>
//       </div>

//       {/* Status Tracker */}
//       <div className="px-5 py-4">
//         <StatusTracker status={order.status} />

//         {order.status !== "Delivered" && (
//           <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 flex items-center gap-2">
//             <span className="text-amber-500">🕐</span>
//             <p className="text-amber-700 text-xs font-bold">
//               {order.status === "Pending" && "Estimated: Your order is being confirmed"}
//               {order.status === "Packed" && "Estimated: Ready for pickup by delivery partner"}
//               {order.status === "Out for Delivery" && "Estimated: Arriving in 20–30 minutes"}
//             </p>
//           </div>
//         )}

//         {order.status === "Delivered" && (
//           <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 flex items-center gap-2">
//             <span>✅</span>
//             <p className="text-emerald-700 text-xs font-bold">Order delivered! Enjoy your fresh meat.</p>
//           </div>
//         )}
//       </div>

//       {/* Expanded: Items + Address + Admin */}
//       {expanded && (
//         <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-4">
//           {/* Items */}
//           <div>
//             <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Items Ordered</p>
//             <div className="space-y-2">
//               {order.items.map((item, i) => (
//                 <div key={i} className="flex items-center justify-between text-sm">
//                   <div className="flex items-center gap-2">
//                     <span className="text-xs bg-gray-100 text-gray-600 font-bold px-1.5 py-0.5 rounded">×{item.qty}</span>
//                     <span className="font-semibold text-gray-800">{item.name}</span>
//                     <span className="text-gray-400 text-xs">{item.category}</span>
//                   </div>
//                   <span className="font-bold text-gray-700">₹{item.price * item.qty}</span>
//                 </div>
//               ))}
//             </div>
//             <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between text-sm">
//               <span className="font-black text-gray-900">Total</span>
//               <span className="font-black text-red-500">₹{order.total}</span>
//             </div>
//           </div>

//           {/* Address */}
//           {order.address && (
//             <div>
//               <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-1">Delivery To</p>
//               <p className="text-sm text-gray-700 bg-gray-50 rounded-xl px-3 py-2">{order.address}</p>
//               {order.phone && <p className="text-xs text-gray-500 mt-1">📞 {order.phone}</p>}
//             </div>
//           )}

//           {/* Admin panel */}
//           {isAdmin && (
//             <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-4">
//               <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">🛠️ Admin Controls</p>
//               <div className="flex flex-wrap gap-2 mb-3">
//                 {STATUS_STEPS.map((s) => (
//                   <button
//                     key={s}
//                     onClick={() => handleSetStatus(s)}
//                     disabled={updating || order.status === s}
//                     className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
//                       order.status === s
//                         ? "bg-red-500 text-white cursor-default"
//                         : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//                     }`}
//                   >
//                     {s}
//                   </button>
//                 ))}
//               </div>
//               {nextStatus && (
//                 <button
//                   onClick={handleAdvance}
//                   disabled={updating}
//                   className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-black py-2.5 rounded-xl text-xs transition-all hover:from-red-600 hover:to-orange-600 disabled:opacity-50 flex items-center justify-center gap-2"
//                 >
//                   {updating ? (
//                     <span className="flex items-center gap-2">
//                       <span className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" />
//                       Updating...
//                     </span>
//                   ) : (
//                     <>Advance to "{nextStatus}" →</>
//                   )}
//                 </button>
//               )}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default function Orders() {
//   const location = useLocation();
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [isAdmin, setIsAdmin] = useState(false);
//   const [adminPin, setAdminPin] = useState("");
//   const [pinError, setPinError] = useState("");

//   const successState = location.state?.success;
//   const paymentMode = location.state?.mode;

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   const fetchOrders = async () => {
//     setLoading(true);
//     try {
//       const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
//       const snap = await getDocs(q);
//       const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
//       setOrders(data);
//     } catch (err) {
//       console.error("Fetch orders failed:", err);
//       // Fallback for demo if Firebase is not connected
//       setOrders([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const onStatusUpdate = (orderId, newStatus) => {
//     setOrders((prev) =>
//       prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
//     );
//   };

//   const handleAdminLogin = () => {
//     if (adminPin === "1234") {
//       setIsAdmin(true);
//       setPinError("");
//     } else {
//       setPinError("Incorrect PIN. Try again.");
//     }
//   };

//   return (
//     <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
//       {/* Success Banner */}
//       {successState && (
//         <div className="mb-8 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-2xl p-6 flex items-start gap-4 shadow-xl shadow-emerald-200 animate-[fadeIn_0.5s_ease]">
//           <span className="text-4xl">🎉</span>
//           <div>
//             <h2 className="font-black text-xl">Order Placed Successfully!</h2>
//             <p className="opacity-90 mt-1">
//               {paymentMode === "COD"
//                 ? "Your order is confirmed! Please keep cash ready on delivery."
//                 : "Payment successful! Your order is being prepared."}
//             </p>
//             <p className="opacity-75 text-sm mt-2">
//               Estimated delivery: 45–60 minutes 🛵
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
//         <div>
//           <h1 className="text-3xl font-black text-gray-900 tracking-tight">My Orders</h1>
//           <p className="text-gray-500 mt-1">Track your fresh meat deliveries</p>
//         </div>
//         <div className="flex gap-3">
//           <button
//             onClick={fetchOrders}
//             className="flex items-center gap-2 text-gray-600 border border-gray-200 bg-white hover:bg-gray-50 font-bold px-4 py-2 rounded-xl text-sm transition-colors"
//           >
//             🔄 Refresh
//           </button>
//           {!isAdmin && (
//             <button
//               onClick={() => setAdminPin("toggle")}
//               className="text-gray-500 border border-gray-200 bg-white hover:bg-gray-50 font-bold px-4 py-2 rounded-xl text-sm transition-colors"
//             >
//               🛠️ Admin
//             </button>
//           )}
//           {isAdmin && (
//             <span className="flex items-center gap-1.5 bg-red-50 border border-red-200 text-red-600 font-black px-4 py-2 rounded-xl text-sm">
//               🛠️ Admin Mode
//               <button onClick={() => setIsAdmin(false)} className="ml-2 text-red-400 hover:text-red-600">✕</button>
//             </span>
//           )}
//         </div>
//       </div>

//       {/* Admin Login */}
//       {adminPin === "toggle" && !isAdmin && (
//         <div className="mb-6 bg-gray-900 rounded-2xl p-5">
//           <p className="text-white font-black text-sm mb-3">🔐 Admin Login</p>
//           <div className="flex gap-3">
//             <input
//               type="password"
//               value={adminPin === "toggle" ? "" : adminPin}
//               onChange={(e) => setAdminPin(e.target.value)}
//               placeholder="Enter admin PIN"
//               className="flex-1 bg-gray-800 text-white border border-gray-700 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-red-500"
//               onKeyDown={(e) => e.key === "Enter" && handleAdminLogin()}
//             />
//             <button
//               onClick={handleAdminLogin}
//               className="bg-red-500 hover:bg-red-600 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-colors"
//             >
//               Login
//             </button>
//           </div>
//           {pinError && <p className="text-red-400 text-xs mt-2">{pinError}</p>}
//           <p className="text-gray-600 text-xs mt-2">Demo PIN: 1234</p>
//         </div>
//       )}

//       {/* Loading */}
//       {loading ? (
//         <div className="space-y-4">
//           {[1, 2, 3].map((i) => (
//             <div key={i} className="bg-white rounded-2xl h-32 animate-pulse border border-gray-100" />
//           ))}
//         </div>
//       ) : orders.length === 0 ? (
//         <div className="text-center py-20">
//           <div className="text-7xl mb-5">📦</div>
//           <h2 className="text-2xl font-black text-gray-900 mb-3">No orders yet</h2>
//           <p className="text-gray-500 mb-8">Your orders will appear here once placed.</p>
//           <Link
//             to="/"
//             className="bg-gradient-to-r from-red-500 to-orange-500 text-white font-black px-8 py-4 rounded-2xl shadow-xl shadow-red-200 hover:scale-105 active:scale-95 transition-all inline-block"
//           >
//             🍗 Start Shopping
//           </Link>
//         </div>
//       ) : (
//         <div className="space-y-5">
//           {orders.map((order) => (
//             <OrderCard
//               key={order.id}
//               order={order}
//               isAdmin={isAdmin}
//               onStatusUpdate={onStatusUpdate}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }



// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { db } from "../firebase";
// import { collection, getDocs, orderBy, query } from "firebase/firestore";

// const STATUS_STEPS = ["Pending", "Packed", "Out for Delivery", "Delivered"];

// const STATUS_META = {
//   Pending: { color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", icon: "⏳" },
//   Packed: { color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-200", icon: "📦" },
//   "Out for Delivery": { color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200", icon: "🛵" },
//   Delivered: { color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200", icon: "✅" },
// };

// function StatusTracker({ status, timeline }) {
//   const currentIdx = STATUS_STEPS.indexOf(status);

//   const formatTime = (t) => {
//     if (!t) return "--";
//     return new Date(t).toLocaleTimeString("en-IN", {
//       hour: "2-digit",
//       minute: "2-digit"
//     });
//   };


//   return (
//    <div className="mt-4">
//       <div className="flex items-center justify-between relative">
//         <div className="absolute left-0 right-0 top-4 h-0.5 bg-gray-200" />

//         <div
//           className="absolute left-0 top-4 h-0.5 bg-red-500 transition-all"
//           style={{ width: `${(currentIdx / (STATUS_STEPS.length - 1)) * 100}%` }}
//         />

//         {STATUS_STEPS.map((step, idx) => (
//           <div key={step} className="flex flex-col items-center flex-1">
//             <div
//               className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
//                 idx <= currentIdx
//                   ? "bg-red-500 text-white"
//                   : "bg-gray-200 text-gray-400"
//               }`}
//             >
//               {idx < currentIdx ? "✓" : idx + 1}
//             </div>

//             <p className="text-[10px] mt-1 text-center">{step}</p>

//             {/* ⏱️ TIME */}
//             <p className="text-[9px] text-gray-400">
//               {formatTime(timeline?.[step])}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// function OrderCard({ order }) {
//   const meta = STATUS_META[order.status] || STATUS_META.Pending;

//   const date = order.createdAt
//     ? new Date(order.createdAt)
//     : new Date();

//   return (
//     <div className="bg-white rounded-xl shadow border p-4 space-y-4">
      
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <div>
//           <p className="font-bold text-sm">
//             Order #{order.id?.slice(-6).toUpperCase()}
//           </p>
//           <p className="text-xs text-gray-400">
//             {date.toLocaleString()}
//           </p>
//         </div>

//         <span className={`${meta.bg} ${meta.color} px-3 py-1 rounded-full text-xs font-bold`}>
//           {meta.icon} {order.status}
//         </span>
//       </div>

//       {/* Status Tracker */}
//       <StatusTracker
//   status={order.status}
//   timeline={order.statusTimeline}
// />
// <div className="bg-yellow-50 border border-yellow-200 rounded p-2 text-xs font-bold text-yellow-700">
//   🕐 Estimated Delivery:{" "}
//   {order.createdAt
//     ? new Date(order.createdAt + 45 * 60000).toLocaleTimeString("en-IN", {
//         hour: "2-digit",
//         minute: "2-digit"
//       })
//     : "Calculating..."}
// </div>
// <div className="text-xs font-bold text-gray-600">
//   {order.status === "Pending" && "Your order is being prepared"}
//   {order.status === "Packed" && "Your order is packed"}
//   {order.status === "Out for Delivery" && "Delivery partner is on the way"}
//   {order.status === "Delivered" && "Order delivered successfully"}
// </div>
//       {/* Items */}
//       <div>
//         <p className="text-xs font-bold mb-2">Items</p>
//         {order.items?.map((item, i) => (
//           <div key={i} className="flex justify-between text-sm">
//             <span>{item.name} × {item.qty}</span>
//             <span>₹{item.price * item.qty}</span>
//           </div>
//         ))}
//       </div>

//       {/* Total */}
//       <div className="flex justify-between font-bold">
//         <span>Total</span>
//         <span className="text-red-500">₹{order.total}</span>
//       </div>

//       {/* Address */}
//       {order.address && (
//         <div className="text-sm bg-gray-50 p-2 rounded">
//           📍 {order.address}
//         </div>
//       )}

//       {/* Call Button */}
//       {order.phone && (
//         <a
//           href={`tel:${order.phone}`}
//           className="block text-center bg-green-500 text-white py-2 rounded font-bold"
//         >
//           📞 Call for Enquiry
//         </a>
//       )}
//     </div>
//   );
// }

// export default function Orders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   const fetchOrders = async () => {
//     try {
//       const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
//       const snap = await getDocs(q);

//       const data = snap.docs.map(doc => ({
//         id: doc.id,
//         ...doc.data(),
//       }));

//       setOrders(data);
//     } catch (err) {
//       console.error("Error fetching orders:", err);
//       setOrders([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return <p className="text-center mt-10">Loading orders...</p>;
//   }

//   if (orders.length === 0) {
//     return (
//       <div className="text-center mt-20">
//         <p>No orders yet</p>
//         <Link to="/" className="text-red-500 font-bold">
//           Go Shopping
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-3xl mx-auto p-4 space-y-4">
//       <h1 className="text-2xl font-bold mb-4">My Orders</h1>

//       {orders.map(order => (
//         <OrderCard key={order.id} order={order} />
//       ))}
//     </div>
//   );
// }

/**
 * MyOrders.jsx — Complete standalone page
 * Fresh Chicken / Mutton Shop
 *
 * Fixes from original:
 *  ✅ Auth race condition fixed with onAuthStateChanged
 *  ✅ Placeholder image replaced with initials avatar
 *  ✅ <a href> replaced with <Link> / signOut wired up
 *  ✅ Timestamp parsing for all Firestore formats
 *  ✅ Composite index fallback (no crash while index builds)
 *  ✅ Orders actually rendered (were never shown in original)
 *  ✅ Tab filter + expandable order items
 *  ✅ Skeleton loading + permission-denied error state
 *  ✅ Mobile responsive with hamburger sidebar
 *  ✅ Real user name/email pulled from Firebase Auth
 */

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { toast } from "react-hot-toast";
import { doc, updateDoc } from "firebase/firestore";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function parseTimestamp(value) {
  if (!value) return null;
  if (typeof value?.toDate === "function") return value.toDate();
  if (value instanceof Date) return value;
  if (typeof value === "number")
    return new Date(value < 1e10 ? value * 1000 : value);
  if (typeof value === "string") {
    const d = new Date(value);
    return isNaN(d.getTime()) ? null : d;
  }
  return null;
}

function formatDate(value) {
  const d = parseTimestamp(value);
  if (!d) return "—";
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatPrice(val) {
  const n = parseFloat(val ?? 0);
  return isNaN(n) ? "0.00" : n.toFixed(2);
}

// ─── Constants ────────────────────────────────────────────────────────────────

const TABS = ["All", "Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

const STATUS_CFG = {
  pending:    { pill: "bg-amber-100 text-amber-700 border-amber-200",   icon: "🕐", step: 0 },
  processing: { pill: "bg-blue-100 text-blue-700 border-blue-200",      icon: "⚙️", step: 1 },
  shipped:    { pill: "bg-indigo-100 text-indigo-700 border-indigo-200",icon: "🚚", step: 2 },
  delivered:  { pill: "bg-green-100 text-green-700 border-green-200",   icon: "✅", step: 3 },
  cancelled:  { pill: "bg-red-100 text-red-600 border-red-200",         icon: "❌", step: -1 },
};

const STEPS = ["Placed", "Processing", "Shipped", "Delivered"];

const cfg = (status) =>
  STATUS_CFG[(status ?? "").toLowerCase()] ?? STATUS_CFG.pending;

// ─── Sub-components ───────────────────────────────────────────────────────────

function Avatar({ user }) {
  const [imgError, setImgError] = useState(false);
  const initial = (user?.displayName || user?.email || "U")[0].toUpperCase();

  if (user?.photoURL && !imgError) {
    return (
      <img
        src={user.photoURL}
        alt="Profile"
        onError={() => setImgError(true)}
        className="w-20 h-20 rounded-full border-4 border-white/40 object-cover shadow-lg"
      />
    );
  }
  return (
    <div className="w-20 h-20 rounded-full border-4 border-white/40 bg-white/20 flex items-center justify-center shadow-lg">
      <span className="text-white font-bold text-3xl">{initial}</span>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-2">
          <div className="h-4 w-32 bg-gray-200 rounded-full" />
          <div className="h-3 w-24 bg-gray-100 rounded-full" />
        </div>
        <div className="h-6 w-20 bg-gray-100 rounded-full" />
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-3 w-full bg-gray-100 rounded" />
        <div className="h-3 w-3/4 bg-gray-100 rounded" />
      </div>
      <div className="flex justify-between pt-3 border-t border-gray-100">
        <div className="h-4 w-20 bg-gray-100 rounded" />
        <div className="h-5 w-24 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

function ProgressStepper({ status }) {
  const s = cfg(status);
  if (s.step === -1) {
    return <p className="text-xs text-red-400 font-medium py-1">Order cancelled</p>;
  }
  return (
    <div className="flex items-center overflow-x-auto py-2">
      {STEPS.map((step, i) => {
        const active = i <= s.step;
        const isLast = i === STEPS.length - 1;
        return (
          <div key={step} className="flex items-center flex-shrink-0">
            <div className="flex flex-col items-center">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  active ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-400"
                }`}
              >
                {active ? "✓" : i + 1}
              </div>
              <span
                className={`text-[10px] mt-1 whitespace-nowrap font-semibold ${
                  active ? "text-orange-500" : "text-gray-400"
                }`}
              >
                {step}
              </span>
            </div>
            {!isLast && (
              <div
                className={`w-10 sm:w-14 h-0.5 mb-4 mx-1 transition-colors ${
                  i < s.step ? "bg-orange-400" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

const canCancelOrder = (createdAt, status) => {
  if ((status || "").toLowerCase() !== "pending") return false;

  const orderTime =
    typeof createdAt === "number"
      ? createdAt
      : createdAt?.toDate
      ? createdAt.toDate().getTime()
      : new Date(createdAt).getTime();

  const now = Date.now();
  const fiveMinutes = 5 * 60 * 1000;

  return now - orderTime <= fiveMinutes;
};

function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false);
  const items = Array.isArray(order.items) ? order.items : [];
  const visible = expanded ? items : items.slice(0, 2);
  const statusCfg = cfg(order.status);
  const total = formatPrice(order.total ?? order.totalAmount ?? order.totalPrice);
const handleCancelOrder = async () => {
  try {
    await updateDoc(doc(db, "orders", order.id), {
      status: "Cancelled",
      cancelledAt: Date.now(),
    });

    toast.success("Order cancelled successfully");
  } catch (error) {
    console.error(error);
    toast.error("Failed to cancel order");
  }
};
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 p-5 pb-3">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-mono text-sm font-bold text-gray-800 tracking-wider">
              #{(order.id ?? "").slice(-8).toUpperCase()}
            </span>
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full border ${statusCfg.pill}`}
            >
              {statusCfg.icon}{" "}
              <span className="capitalize">{order.status ?? "Pending"}</span>
            </span>
          </div>
          <p className="text-xs text-gray-400">{formatDate(order.createdAt)}</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold text-gray-900">₹{total}</p>
          <p className="text-xs text-gray-400 mt-0.5">
            {items.length} item{items.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="px-5">
        <ProgressStepper status={order.status} />
      </div>

      {/* Items */}
      {items.length > 0 && (
        <div className="px-5 pt-2 pb-3 border-t border-gray-50 space-y-2">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            Items
          </p>
          {visible.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {item.image || item.imageURL ? (
                  <img
                    src={item.image ?? item.imageURL}
                    alt={item.name ?? "Item"}
                    onError={(e) => { e.target.style.display = "none"; }}
                    className="w-10 h-10 rounded-xl object-cover border border-gray-100 flex-shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-xl flex-shrink-0">
                    🍗
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-semibold text-gray-800 truncate">
                    {item.name ?? item.title ?? "Item"}
                  </p>
                  {item.weight && (
                    <p className="text-xs text-gray-400">{item.weight}</p>
                  )}
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="font-bold text-gray-800">₹{formatPrice(item.price)}</p>
                <p className="text-xs text-gray-400">
                  Qty: {item.qty ?? item.quantity ?? 1}
                </p>
              </div>
            </div>
          ))}
          {items.length > 2 && (
            <button
              onClick={() => setExpanded((p) => !p)}
              className="text-xs font-bold text-orange-500 hover:text-orange-600 transition-colors pt-1"
            >
              {expanded
                ? "↑ Show less"
                : `↓ +${items.length - 2} more item${items.length - 2 !== 1 ? "s" : ""}`}
            </button>
          )}
        </div>
      )}

     
      {/* Footer */}
<div className="bg-gray-50 px-5 py-3 text-xs text-gray-400 space-y-3">
  <div className="flex items-center justify-between">
    <span>
      {order.payment
        ? `Paid via ${order.payment}`
        : "Payment details unavailable"}
    </span>

    {order.address && (
      <span className="truncate max-w-[150px]">📍 {order.address}</span>
    )}
  </div>

  {canCancelOrder(order.createdAt, order.status) && (
    <button
      onClick={handleCancelOrder}
      className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 rounded-xl transition-all active:scale-95"
    >
      Cancel Order
    </button>
  )}
</div>
    </div>
  );
}

// ─── Sidebar Nav Item ─────────────────────────────────────────────────────────

function NavItem({ to, icon, label, active, onClick }) {
  const base =
    "flex items-center gap-3 px-4 py-3.5 rounded-2xl font-medium text-sm transition-all duration-150 w-full text-left";
  const activeClass = "bg-orange-50 text-orange-600 font-semibold";
  const inactiveClass = "text-gray-600 hover:bg-gray-50 hover:text-gray-900";

  if (onClick) {
    return (
      <button onClick={onClick} className={`${base} ${active ? activeClass : inactiveClass}`}>
        <span className="text-base">{icon}</span>
        {label}
        {active && <span className="ml-auto w-2 h-2 rounded-full bg-orange-500" />}
      </button>
    );
  }

  return (
    <Link to={to} className={`${base} ${active ? activeClass : inactiveClass}`}>
      <span className="text-base">{icon}</span>
      {label}
      {active && <span className="ml-auto w-2 h-2 rounded-full bg-orange-500" />}
    </Link>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(undefined);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // ── FIX #1: Resolve auth state before querying ────────────────────────────
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      console.log("[MyOrders] Auth resolved:", user?.uid ?? "not logged in");
      setCurrentUser(user ?? null);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  // ── FIX #2: Subscribe to Firestore only after auth is ready ───────────────
  useEffect(() => {
    if (currentUser === undefined) return; // still resolving
    if (currentUser === null) {
      setLoading(false);
      navigate("/login");
      return;
    }

    console.log("[MyOrders] Querying orders for uid:", currentUser.uid);

    let unsubscribe;

    const listenOrdered = () => {
      const q = query(
        collection(db, "orders"),
        where("userId", "==", currentUser.uid),
        orderBy("createdAt", "desc")
      );
      unsubscribe = onSnapshot(
        q,
        (snap) => {
          const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          console.log("[MyOrders] Orders loaded:", docs.length, docs);
          setOrders(docs);
          setLoading(false);
          setError(null);
        },
        (err) => {
          console.error("[MyOrders] Snapshot error:", err.code, err.message);
          if (err.code === "failed-precondition") {
            // ── FIX #3: Fallback while index builds ──────────────────────
            console.warn("[MyOrders] Index not ready — using fallback query.");
            toast("Composite index building — using unordered results for now.", { icon: "ℹ️" });
            listenUnordered();
          } else if (err.code === "permission-denied") {
            setError("permission-denied");
            setLoading(false);
            toast.error("Access denied. Check Firestore security rules.");
          } else {
            setError("unknown");
            setLoading(false);
            toast.error("Failed to load orders.");
          }
        }
      );
    };

    const listenUnordered = () => {
      const q = query(
        collection(db, "orders"),
        where("userId", "==", currentUser.uid)
      );
      unsubscribe = onSnapshot(
        q,
        (snap) => {
          const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          // ── FIX #4: Client-side sort as fallback ─────────────────────
          docs.sort((a, b) => {
            const ta = parseTimestamp(a.createdAt)?.getTime() ?? 0;
            const tb = parseTimestamp(b.createdAt)?.getTime() ?? 0;
            return tb - ta;
          });
          console.log("[MyOrders] Fallback orders:", docs.length);
          setOrders(docs);
          setLoading(false);
        },
        (err) => {
          console.error("[MyOrders] Fallback error:", err);
          setError("unknown");
          setLoading(false);
        }
      );
    };

    listenOrdered();
    return () => unsubscribe?.();
  }, [currentUser, navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch {
      toast.error("Logout failed. Try again.");
    }
  };

  // ── Tab filtering ─────────────────────────────────────────────────────────
  const tabCount = (tab) =>
    tab === "All"
      ? orders.length
      : orders.filter(
          (o) => (o.status ?? "").toLowerCase() === tab.toLowerCase()
        ).length;

  const filtered =
    activeTab === "All"
      ? orders
      : orders.filter(
          (o) => (o.status ?? "").toLowerCase() === activeTab.toLowerCase()
        );

  // ── Shared loading skeleton ───────────────────────────────────────────────
  const isLoading = authLoading || loading;

  // ── Sidebar content (shared between mobile + desktop) ────────────────────
  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Profile card */}
      <div className="bg-gradient-to-br from-orange-500 to-rose-500 rounded-2xl p-6 mb-6 flex flex-col items-center text-center">
        <div className="relative mb-3">
          <Avatar user={currentUser} />
          <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full" />
        </div>
        {/* ── FIX #5: Real name/email from Firebase Auth ─────────────── */}
        <h2 className="text-white font-bold text-lg leading-tight">
          {currentUser?.displayName || currentUser?.email?.split("@")[0] || "User"}
        </h2>
        <p className="text-orange-100 text-xs mt-0.5 truncate max-w-full">
          {currentUser?.email ?? ""}
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1">
        <NavItem to="/profile"    icon="👤" label="My Profile" />
        <NavItem to="/orders"     icon="📦" label="My Orders"    active />
        <NavItem to="/addresses"  icon="📍" label="Saved Addresses" />
      </nav>

      <div className="pt-4 border-t border-gray-100 mt-4">
        <NavItem icon="🚪" label="Logout" onClick={handleLogout} />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile top bar */}
      <div className="lg:hidden bg-white shadow-sm px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
          aria-label="Open menu"
        >
          <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <span className="font-bold text-gray-800">My Orders</span>
        <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center overflow-hidden">
          <Avatar user={currentUser} />
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}>
          <div className="absolute inset-0 bg-black/40" />
          <div
            className="absolute top-0 left-0 h-full w-72 bg-white shadow-2xl p-5 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="mb-4 p-2 rounded-xl hover:bg-gray-100 float-right"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
            <div className="clear-both pt-2">
              <SidebarContent />
            </div>
          </div>
        </div>
      )}

      {/* Layout */}
      <div className="max-w-7xl mx-auto flex gap-6 p-4 lg:p-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-72 flex-shrink-0">
          <div className="bg-white rounded-2xl shadow-sm p-5 sticky top-8">
            <SidebarContent />
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0 space-y-5">

          {/* ── Loading state ─────────────────────────────────────────── */}
          {isLoading ? (
            <>
              <div className="bg-white rounded-2xl shadow-sm p-5 animate-pulse">
                <div className="h-6 w-40 bg-gray-200 rounded" />
              </div>
              {Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)}
            </>
          ) : error === "permission-denied" ? (
            // ── Permission denied ────────────────────────────────────────
            <div className="bg-white rounded-2xl shadow-sm p-16 text-center">
              <div className="text-5xl mb-4">🚫</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Access Denied</h3>
              <p className="text-gray-400 text-sm max-w-xs mx-auto mb-6">
                Your Firestore security rules are blocking this query.
                Make sure the <code className="bg-gray-100 px-1 rounded">orders</code> collection
                allows reads where <code className="bg-gray-100 px-1 rounded">userId == auth.uid</code>.
              </p>
              <button
                onClick={() => window.location.reload()}
                className="bg-orange-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-orange-600 transition-colors"
              >
                Retry
              </button>
            </div>
          ) : error ? (
            // ── Generic error ────────────────────────────────────────────
            <div className="bg-white rounded-2xl shadow-sm p-16 text-center">
              <div className="text-5xl mb-4">⚠️</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Something went wrong</h3>
              <p className="text-gray-400 text-sm mb-6">Check the browser console for details.</p>
              <button
                onClick={() => window.location.reload()}
                className="bg-orange-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-orange-600 transition-colors"
              >
                Retry
              </button>
            </div>
          ) : (
            // ── Orders UI ────────────────────────────────────────────────
            <>
              {/* Header */}
              <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-bold text-gray-900">My Orders</h1>
                  <p className="text-sm text-gray-400 mt-0.5">
                    {orders.length} order{orders.length !== 1 ? "s" : ""} placed
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-green-600 font-semibold bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Live
                </div>
              </div>

              {/* Tabs */}
              <div
                className="flex gap-2 overflow-x-auto pb-0.5"
                style={{ scrollbarWidth: "none" }}
              >
                {TABS.map((tab) => {
                  const count = tabCount(tab);
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-shrink-0 text-xs font-bold px-4 py-2 rounded-full transition-all duration-200 ${
                        activeTab === tab
                          ? "bg-orange-500 text-white shadow-md shadow-orange-100"
                          : "bg-white text-gray-500 border border-gray-200 hover:border-orange-300 hover:text-orange-500"
                      }`}
                    >
                      {tab}
                      {count > 0 && (
                        <span className={`ml-1.5 ${activeTab === tab ? "opacity-80" : "text-gray-400"}`}>
                          ({count})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* ── FIX #6: Actually render the orders ─────────────────── */}
              {filtered.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm py-20 text-center">
                  <div className="text-7xl mb-5">{activeTab === "All" ? "📦" : "🔍"}</div>
                  <h2 className="text-xl font-bold text-gray-700 mb-2">
                    {activeTab === "All" ? "No orders yet" : `No ${activeTab.toLowerCase()} orders`}
                  </h2>
                  <p className="text-gray-400 text-sm max-w-xs mx-auto">
                    {activeTab === "All"
                      ? "Place your first order — fresh chicken or mutton delivered to your door!"
                      : `You have no orders with status "${activeTab}".`}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filtered.map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}
                </div>
              )}
            </>
          )}
        </main>
        
      </div>
      
         {/* Floating Call Button */}
      <a
        href="tel:+918688198816"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-black px-4 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 sm:px-5 sm:py-3"
      >
        <span className="text-xl">📞</span>
        <span className="hidden sm:inline">Call Now</span>
      </a>

    </div>
  );
}