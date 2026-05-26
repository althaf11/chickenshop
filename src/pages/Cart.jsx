// export default function Cart({ cart, placeOrder }) {
//   const total = cart.reduce((a, b) => a + b.price, 0);

//   return (
//     <div className="p-4">
//       {cart.map((item, i) => (
//         <div key={i} className="flex justify-between border-b py-2">
//           <p>{item.name}</p>
//           <p>₹{item.price}</p>
//         </div>
//       ))}

//       <h2 className="mt-4 font-bold">Total: ₹{total}</h2>

//       <button
//         onClick={() => placeOrder("COD")}
//         className="bg-blue-500 text-white px-4 py-2 mt-2"
//       >
//         Order (COD)
//       </button>

//       <button
//         onClick={() => placeOrder("ONLINE")}
//         className="bg-green-600 text-white px-4 py-2 mt-2 ml-2"
//       >
//         Pay Online
//       </button>
//     </div>
//   );
// }
// Cart.jsx — Smart Coupon System integrated
// ✅ No duplicate variables  ✅ No ESLint errors  ✅ Production-ready

// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { db, auth } from "../firebase";
// import { addDoc, collection } from "firebase/firestore";
// import { validateCoupon, markCouponUsed } from "../utils/validateCoupon";
// // import { auth } from "../firebase";
// import { toast } from "react-hot-toast"; // optional
// // import { useNavigate } from "react-router-dom";
// export default function Cart({ cart, removeFromCart, updateQty, clearCart,product }) {
//   const navigate = useNavigate();

//   // ── UI State ──────────────────────────────────────────────────────────────
//   const [placing, setPlacing]           = useState(false);
//   const [address, setAddress]           = useState("");
//   const [phone, setPhone]               = useState("");
//   const [errors, setErrors]             = useState({});

//   // ── Coupon State ──────────────────────────────────────────────────────────
//   const [couponCode, setCouponCode]     = useState("");
//   const [appliedCoupon, setAppliedCoupon] = useState(null);
//   const [couponError, setCouponError]   = useState("");
//   const [couponLoading, setCouponLoading] = useState(false);

//   // ── Restore coupon claimed via promo flow (e.g. spin-wheel) ───────────────
//   useEffect(() => {
//     const saved = localStorage.getItem("claimedCoupon");
//     if (saved && !appliedCoupon) {
//       // We don't auto-apply here — just pre-fill the input so user taps Apply
//       setCouponCode(saved);
//     }
//   }, []); // eslint-disable-line react-hooks/exhaustive-deps

//   useEffect(() => {
//   if (!auth.currentUser) {
//     toast("Please login to access cart");
//     navigate("/auth");
//   }
// }, []);

//   // ── Price Calculations (single source of truth) ───────────────────────────
//   const subtotal     = cart.reduce((s, i) => s + i.price * i.qty, 0);
//   const deliveryFee  = subtotal > 499 ? 0 : 40;
//   const savings      = cart.reduce((s, i) => s + (i.originalPrice - i.price) * i.qty, 0);

//   const discountAmount = (() => {
//     if (!appliedCoupon) return 0;
//     let amount =
//       appliedCoupon.type === "percent"
//         ? (subtotal * appliedCoupon.discount) / 100
//         : appliedCoupon.discount;
//     // Respect maxDiscount cap if set on the coupon
//     if (appliedCoupon.maxDiscount != null) {
//       amount = Math.min(amount, appliedCoupon.maxDiscount);
//     }
//     return Math.round(amount);
//   })();

//   const total = subtotal + deliveryFee - discountAmount;

//   // ── Apply Coupon ──────────────────────────────────────────────────────────
//   const handleApplyCoupon = async () => {
//     const code = couponCode.trim().toUpperCase();
//     if (!code) {
//       setCouponError("Please enter a coupon code.");
//       return;
//     }
//     if (!auth.currentUser) {
//       setCouponError("Please log in to apply a coupon.");
//       return;
//     }

//     setCouponLoading(true);
//     setCouponError("");

//     const result = await validateCoupon(code, auth.currentUser.uid, subtotal);

//     if (!result.valid) {
//       setCouponError(result.message);
//       setAppliedCoupon(null);
//       setCouponLoading(false);
//       return;
//     }

//     const c = result.coupon;
//     setAppliedCoupon({
//       id:          c.id,
//       code:        c.code,
//       discount:    c.value,
//       type:        c.discountType,
//       maxDiscount: c.maxDiscount ?? null,
//     });
//     setCouponError("");
//     setCouponLoading(false);
//   };

//   // ── Remove Coupon ─────────────────────────────────────────────────────────
//   const handleRemoveCoupon = () => {
//     setAppliedCoupon(null);
//     setCouponCode("");
//     setCouponError("");
//   };

//   // ── Form Validation ───────────────────────────────────────────────────────
//   const validate = () => {
//     const errs = {};
//     if (!address.trim() || address.trim().length < 10)
//       errs.address = "Please enter a valid delivery address (min 10 chars).";
//     if (!phone.trim() || !/^[6-9]\d{9}$/.test(phone.trim()))
//       errs.phone = "Please enter a valid 10-digit mobile number.";
//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   // ── Save Order to Firestore ───────────────────────────────────────────────
//   const saveOrder = async (paymentMode) => {
//     const orderData = {
//       userId:      auth.currentUser.uid,
//       items:       cart.map((i) => ({
//         id:       i.id,
//         name:     i.name,
//         price:    i.price,
//         qty:      i.qty,
//         category: i.category,
//       })),
//       subtotal,
//       deliveryFee,
//       discountAmount,
//       couponCode:  appliedCoupon?.code ?? null,
//       total,
//       address:     address.trim(),
//       phone:       phone.trim(),
//       status:      "Pending",
//       payment:     paymentMode,
//       createdAt:   Date.now(),
//     };

//     const ref = await addDoc(collection(db, "orders"), orderData);

//     // Mark coupon as used AFTER order is saved (non-blocking)
//     if (appliedCoupon?.id) {
//       markCouponUsed(appliedCoupon.id, auth.currentUser.uid);
//       localStorage.removeItem("claimedCoupon");
//     }

//     return ref.id;
//   };

//   // ── Cash on Delivery ──────────────────────────────────────────────────────
//   const handleCOD = async () => {
//     if (!auth.currentUser) {
//       alert("Please login to place order");
//       navigate("/auth");
//       return;
//     }
//     if (!validate()) return;
//     setPlacing(true);
//     try {
//       await saveOrder("COD");
//       clearCart();
//       navigate("/orders", { state: { success: true, mode: "COD" } });
//     } catch (err) {
//       console.error("Order failed:", err);
//       alert("Failed to place order. Please try again.");
//     } finally {
//       setPlacing(false);
//     }
//   };

//   // ── Pay Online (Razorpay) ─────────────────────────────────────────────────
//   const handlePayOnline = async () => {
//     if (!auth.currentUser) {
//       alert("Please login to place order");
//       navigate("/auth");
//       return;
//     }
//     if (!validate()) return;
//     setPlacing(true);

//     const options = {
//       key:         "rzp_test_SjCztkKtowSwLG",
//       amount:      total * 100,
//       currency:    "INR",
//       name:        "FreshCuts",
//       description: "Fresh Meat Order",
//       image:       "https://via.placeholder.com/60x60?text=FC",
//       handler: async (response) => {
//         try {
//           await saveOrder("ONLINE");
//           clearCart();
//           navigate("/orders", {
//             state: {
//               success:   true,
//               mode:      "ONLINE",
//               paymentId: response.razorpay_payment_id,
//             },
//           });
//         } catch (err) {
//           console.error("Order save failed after payment:", err);
//           alert("Payment done but order save failed. Contact support.");
//         } finally {
//           setPlacing(false);
//         }
//       },
//       prefill: { contact: phone },
//       theme:   { color: "#ef4444" },
//       modal:   { ondismiss: () => setPlacing(false) },
//     };

//     if (window.Razorpay) {
//       new window.Razorpay(options).open();
//     } else {
//       // Fallback / demo mode
//       console.warn("Razorpay SDK not found. Simulating payment success.");
//       try {
//         await saveOrder("ONLINE");
//         clearCart();
//         navigate("/orders", {
//           state: { success: true, mode: "ONLINE", paymentId: "sim_" + Date.now() },
//         });
//       } catch (err) {
//         alert("Failed to place order.");
//       } finally {
//         setPlacing(false);
//       }
//     }
//   };

//   // ── Empty Cart ────────────────────────────────────────────────────────────
//   if (cart.length === 0) {
//     return (
//       <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-20">
//         <div className="text-8xl mb-6 animate-bounce">🛒</div>
//         <h2 className="text-3xl font-black text-gray-900 mb-3 tracking-tight">Your cart is empty</h2>
//         <p className="text-gray-500 mb-8 text-lg">Add some fresh chicken or mutton to get started!</p>
//         <Link
//           to="/"
//           className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-black px-8 py-4 rounded-2xl text-base shadow-xl shadow-red-200 transition-all hover:scale-105 active:scale-95"
//         >
//           🍗 Browse Products
//         </Link>
//       </div>
//     );
//   }

//   // ── Render ────────────────────────────────────────────────────────────────
//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
//       <div className="mb-8">
//         <h1 className="text-3xl font-black text-gray-900 tracking-tight">Your Cart</h1>
//         <p className="text-gray-500 mt-1">
//           {cart.length} item type{cart.length > 1 ? "s" : ""} ·{" "}
//           {cart.reduce((s, i) => s + i.qty, 0)} units
//         </p>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

//         {/* ── Cart Items + Delivery Details ─────────────────────────────── */}
//         <div className="lg:col-span-2 space-y-4">

//           {cart.map((item) => (
//             <div
//               key={item.id}
//               className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4 hover:shadow-md transition-shadow"
//             >
//               <div className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden shadow-sm">
//                 <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
//               </div>

//               <div className="flex-1 min-w-0">
//                 <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{item.category}</p>
//                 <h3 className="font-black text-gray-900 text-sm leading-tight truncate">{item.name}</h3>
//                 <p className="text-gray-400 text-xs mt-0.5">{item.weight}</p>
//                 <div className="flex items-center gap-2 mt-2">
//                   <span className="text-red-500 font-black text-lg">₹{item.price}</span>
//                   <span className="text-gray-400 text-xs line-through">₹{item.originalPrice}</span>
//                   <span className="text-emerald-600 text-[10px] font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
//                     Save ₹{(item.originalPrice - item.price) * item.qty}
//                   </span>
//                 </div>
//               </div>

//               <div className="flex flex-col items-end gap-3">
//                 <button
//                   onClick={() => removeFromCart(item.id)}
//                   className="text-gray-300 hover:text-red-400 transition-colors text-lg leading-none"
//                   aria-label="Remove item"
//                 >✕</button>
//                 <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-2 py-1.5">
//                   <button
//                     onClick={() => updateQty(item.id, -1)}
//                     className="w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-black flex items-center justify-center transition-colors"
//                   >−</button>
//                   <span className="font-black text-gray-800 text-sm w-5 text-center">{item.qty}</span>
//                   <button
//                     onClick={() => updateQty(item.id, 1)}
//                     className="w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-black flex items-center justify-center transition-colors"
//                   >+</button>
//                 </div>
//                 <p className="font-black text-gray-700 text-sm">₹{item.price * item.qty}</p>
//               </div>
//             </div>
//           ))}

//           {/* Delivery Details */}
//           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
//             <h3 className="font-black text-gray-900 text-base mb-4">📍 Delivery Details</h3>
//             <div className="space-y-4">
//               <div>
//                 <label className="text-xs font-bold text-gray-600 uppercase tracking-wide block mb-1.5">
//                   Phone Number *
//                 </label>
//                 <input
//                   type="tel"
//                   value={phone}
//                   onChange={(e) => setPhone(e.target.value)}
//                   placeholder="10-digit mobile number"
//                   maxLength={10}
//                   className={`w-full px-4 py-3 rounded-xl border-2 ${
//                     errors.phone ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-red-400"
//                   } focus:ring-4 focus:ring-red-100 outline-none font-semibold text-sm transition-all`}
//                 />
//                 {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
//               </div>
//               <div>
//                 <label className="text-xs font-bold text-gray-600 uppercase tracking-wide block mb-1.5">
//                   Delivery Address *
//                 </label>
//                 <textarea
//                   value={address}
//                   onChange={(e) => setAddress(e.target.value)}
//                   placeholder="House no., Street, Area, City, Pincode"
//                   rows={3}
//                   className={`w-full px-4 py-3 rounded-xl border-2 ${
//                     errors.address ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-red-400"
//                   } focus:ring-4 focus:ring-red-100 outline-none font-semibold text-sm resize-none transition-all`}
//                 />
//                 {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── Order Summary Sidebar ─────────────────────────────────────── */}
//         <div className="space-y-5">

//           {/* Coupon Input */}
//           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
//             <p className="text-xs font-bold text-gray-600 mb-3 uppercase tracking-wide">🏷️ Apply Coupon</p>
//             <div className="flex gap-2">
//               <input
//                 type="text"
//                 value={couponCode}
//                 onChange={(e) => { setCouponCode(e.target.value); setCouponError(""); }}
//                 placeholder="Enter code"
//                 disabled={!!appliedCoupon}
//                 className="flex-1 px-3 py-2 border-2 border-gray-200 rounded-xl text-sm font-semibold focus:border-red-400 outline-none disabled:bg-gray-50 disabled:text-gray-400 transition-all"
//               />
//               {!appliedCoupon ? (
//                 <button
//                   onClick={handleApplyCoupon}
//                   disabled={couponLoading}
//                   className="bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white px-4 py-2 rounded-xl text-sm font-black transition-all"
//                 >
//                   {couponLoading ? "..." : "Apply"}
//                 </button>
//               ) : (
//                 <button
//                   onClick={handleRemoveCoupon}
//                   className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-4 py-2 rounded-xl text-sm font-black transition-all"
//                 >
//                   Remove
//                 </button>
//               )}
//             </div>

//             {/* Error */}
//             {couponError && (
//               <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
//                 <span>⚠️</span> {couponError}
//               </p>
//             )}

//             {/* Applied badge */}
//             {appliedCoupon && (
//               <div className="mt-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 flex items-center justify-between">
//                 <span className="text-emerald-700 text-xs font-black">
//                   ✅ {appliedCoupon.code} applied!
//                 </span>
//                 <span className="text-emerald-600 text-xs font-bold">
//                   −₹{discountAmount}
//                 </span>
//               </div>
//             )}
//           </div>

//           {/* Savings banner */}
//           {(savings > 0 || discountAmount > 0) && (
//             <div className="bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl px-5 py-4 flex items-center gap-3 shadow-md shadow-emerald-200">
//               <span className="text-2xl">🎉</span>
//               <div>
//                 <p className="text-white font-black text-sm">
//                   You're saving ₹{savings + discountAmount}!
//                 </p>
//                 <p className="text-emerald-100 text-xs">Great picks — best market prices</p>
//               </div>
//             </div>
//           )}

//           {/* Summary card */}
//           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
//             <h3 className="font-black text-gray-900 text-lg mb-5">Order Summary</h3>

//             <div className="space-y-3 text-sm mb-5">
//               <div className="flex justify-between text-gray-600">
//                 <span>Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
//                 <span className="font-bold">₹{subtotal}</span>
//               </div>
//               <div className="flex justify-between text-gray-600">
//                 <span>Delivery Fee</span>
//                 {deliveryFee === 0 ? (
//                   <span className="font-bold text-emerald-600">FREE</span>
//                 ) : (
//                   <span className="font-bold">₹{deliveryFee}</span>
//                 )}
//               </div>
//               {savings > 0 && (
//                 <div className="flex justify-between text-emerald-600">
//                   <span>Item Savings</span>
//                   <span className="font-bold">−₹{savings}</span>
//                 </div>
//               )}
//               {discountAmount > 0 && (
//                 <div className="flex justify-between text-emerald-600">
//                   <span>Coupon ({appliedCoupon.code})</span>
//                   <span className="font-bold">−₹{discountAmount}</span>
//                 </div>
//               )}
//               {deliveryFee > 0 && (
//                 <p className="text-xs text-gray-400 bg-blue-50 px-3 py-2 rounded-lg">
//                   💡 Add ₹{500 - subtotal} more for FREE delivery
//                 </p>
//               )}
//             </div>

//             <div className="border-t border-gray-100 pt-4 mb-6">
//               <div className="flex justify-between items-center">
//                 <span className="font-black text-gray-900 text-lg">Total</span>
//                 <span className="font-black text-red-500 text-2xl">₹{total}</span>
//               </div>
//               <p className="text-xs text-gray-400 mt-1">Inclusive of all taxes</p>
//             </div>

//             <div className="space-y-3">
//               <button
//                 onClick={handlePayOnline}
//                 disabled={placing}
//                 className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 disabled:opacity-60 text-white font-black py-4 rounded-2xl text-sm shadow-xl shadow-red-200 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
//               >
//                 {placing ? (
//                   <span className="flex items-center gap-2">
//                     <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
//                     Processing...
//                   </span>
//                 ) : (
//                   <>💳 Pay Online — ₹{total}</>
//                 )}
//               </button>

//               <button
//                 onClick={handleCOD}
//                 disabled={placing}
//                 className="w-full bg-gray-900 hover:bg-gray-800 disabled:opacity-60 text-white font-black py-4 rounded-2xl text-sm transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
//               >
//                 💵 Cash on Delivery
//               </button>
//             </div>

//             <div className="flex justify-center gap-6 mt-5 pt-4 border-t border-gray-100">
//               {["🔒 Secure", "✅ Hygienic", "⚡ Fast"].map((b) => (
//                 <div key={b} className="text-center">
//                   <p className="text-[10px] font-bold text-gray-500">{b}</p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <Link
//             to="/"
//             className="flex items-center justify-center gap-2 text-red-500 font-bold text-sm hover:underline"
//           >
//             ← Continue Shopping
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }



import { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { db, auth } from "../firebase";
import { addDoc, collection, doc, getDoc, setDoc } from "firebase/firestore";
import { validateCoupon, markCouponUsed } from "../utils/validateCoupon";
import { toast } from "react-hot-toast";

export default function Cart({ 
  cart, 
  removeFromCart, 
  updateQty, 
  clearCart 
}) {
  const navigate = useNavigate();

  // ── UI State ──────────────────────────────────────────────────────────────
  const [placing, setPlacing] = useState(false);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});

  // ── Coupon State ──────────────────────────────────────────────────────────
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);

  // ── Auth Protection ───────────────────────────────────────────────────────
  useEffect(() => {
    if (!auth.currentUser) {
      toast.error("Please login to access cart");
      navigate("/auth", { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
  const fetchSavedAddress = async () => {
    const user = auth.currentUser;
    if (!user) return;

    const userRef = doc(db, "users", user.uid);
    const snap = await getDoc(userRef);

    if (snap.exists()) {
      const data = snap.data();

      if (data.savedAddress) {
        setAddress(data.savedAddress);
      }

      if (data.savedPhone) {
        setPhone(data.savedPhone);
      }
    }
  };

  fetchSavedAddress();
}, []);
  // ── Restore Claimed Coupon (e.g. from spin wheel) ─────────────────────────
  useEffect(() => {
    const saved = localStorage.getItem("claimedCoupon");
    if (saved && !appliedCoupon) {
      setCouponCode(saved);
      // Optional: Auto-apply after restore
      // setTimeout(() => handleApplyCoupon(), 400);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Price Calculations (Memoized) ─────────────────────────────────────────
  const { subtotal, deliveryFee, savings, discountAmount, total } = useMemo(() => {
    const subtotalCalc = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const delivery = subtotalCalc > 499 ? 0 : 40;
    const savingsCalc = cart.reduce(
      (sum, item) => sum + (item.originalPrice - item.price) * item.qty,
      0
    );

    let discount = 0;
    if (appliedCoupon) {
      discount =
        appliedCoupon.type === "percent"
          ? (subtotalCalc * appliedCoupon.discount) / 100
          : appliedCoupon.discount;

      if (appliedCoupon.maxDiscount != null) {
        discount = Math.min(discount, appliedCoupon.maxDiscount);
      }
      discount = Math.round(discount);
    }

    return {
      subtotal: subtotalCalc,
      deliveryFee: delivery,
      savings: savingsCalc,
      discountAmount: discount,
      total: subtotalCalc + delivery - discount,
    };
  }, [cart, appliedCoupon]);

  // ── Apply Coupon ──────────────────────────────────────────────────────────
  const handleApplyCoupon = async () => {
    const code = couponCode.trim().toUpperCase();
    if (!code) {
      setCouponError("Please enter a coupon code.");
      return;
    }
    if (!auth.currentUser) {
      setCouponError("Please log in to apply a coupon.");
      return;
    }

    setCouponLoading(true);
    setCouponError("");

    const result = await validateCoupon(code, auth.currentUser.uid, subtotal);

    if (!result.valid) {
      setCouponError(result.message);
      setAppliedCoupon(null);
      setCouponLoading(false);
      return;
    }

    const c = result.coupon;
    setAppliedCoupon({
      id: c.id,
      code: c.code,
      discount: c.value,
      type: c.discountType,
      maxDiscount: c.maxDiscount ?? null,
    });
    setCouponError("");
    setCouponLoading(false);
    toast.success(`${c.code} applied successfully!`);
  };

  // ── Remove Coupon ─────────────────────────────────────────────────────────
  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
    setCouponError("");
  };

  // ── Form Validation ───────────────────────────────────────────────────────
  const validate = () => {
    const errs = {};

    if (!address.trim() || address.trim().length < 10) {
      errs.address = "Please enter a valid delivery address (min 10 chars).";
    }
    if (!phone.trim() || !/^[6-9]\d{9}$/.test(phone.trim())) {
      errs.phone = "Please enter a valid 10-digit mobile number.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // ── Save Order ────────────────────────────────────────────────────────────
//   const saveOrder = async (paymentMode) => {
//     const orderData = {
//       userId: auth.currentUser.uid,
//       items: cart.map((item) => ({
//         id: item.id,
//         name: item.name,
//         price: item.price,
//         qty: item.qty,
//         category: item.category,
//       })),
//       subtotal,
//       deliveryFee,
//       discountAmount,
//       couponCode: appliedCoupon?.code ?? null,
//       total,
//       address: address.trim(),
//       phone: phone.trim(),
//       status: "Pending",
//       payment: paymentMode,
//       createdAt: Date.now(),
//     };
// await setDoc(
//   doc(db, "users", auth.currentUser.uid),
//   {
//     savedAddress: address.trim(),
//     savedPhone: phone.trim(),
//   },
//   { merge: true }
// );

//     const ref = await addDoc(collection(db, "orders"), orderData);

//     // Mark coupon as used
//     if (appliedCoupon?.id) {
//       markCouponUsed(appliedCoupon.id, auth.currentUser.uid);
//       localStorage.removeItem("claimedCoupon");
//     }

//     return ref.id;
//   };
const saveOrder = async (paymentMode) => {
  await setDoc(
    doc(db, "users", auth.currentUser.uid),
    {
      savedAddress: address.trim(),
      savedPhone: phone.trim(),
    },
    { merge: true }
  );

  const orderData = {
    userId: auth.currentUser.uid,
    items: cart.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      qty: item.qty,
      category: item.category,
    })),
    subtotal,
    deliveryFee,
    discountAmount,
    couponCode: appliedCoupon?.code ?? null,
    total,
    address: address.trim(),
    phone: phone.trim(),
    status: "Pending",
    payment: paymentMode,
    createdAt: Date.now(),
  };

  const ref = await addDoc(collection(db, "orders"), orderData);

  if (appliedCoupon?.id) {
    markCouponUsed(appliedCoupon.id, auth.currentUser.uid);
    localStorage.removeItem("claimedCoupon");
  }

  return ref.id;
};
  // ── Place Order Handlers ──────────────────────────────────────────────────
  const handleCOD = async () => {
    if (!validate()) return;
    setPlacing(true);

    try {
      await saveOrder("COD");
      clearCart();
      navigate("/profile", { state: { section: "orders" } });
      toast.success("Order placed successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to place order. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  const handlePayOnline = async () => {
    if (!validate()) return;
    setPlacing(true);

    const options = {
      key: "rzp_test_SjCztkKtowSwLG",
      amount: total * 100,
      currency: "INR",
      name: "FreshCuts",
      description: "Fresh Meat Order",
      image: "https://via.placeholder.com/60x60?text=FC",
      handler: async (response) => {
        try {
          await saveOrder("ONLINE");
          clearCart();
         navigate("/profile", {
  state: {
    section: "orders",
    success: true,
    mode: "ONLINE",
    paymentId: response.razorpay_payment_id,
  },
});
          toast.success("Payment successful! Order placed.");
        } catch (err) {
          console.error(err);
          toast.error("Payment done but order failed. Contact support.");
        } finally {
          setPlacing(false);
        }
      },
      prefill: { contact: phone },
      theme: { color: "#ef4444" },
      modal: { ondismiss: () => setPlacing(false) },
    };

    if (window.Razorpay) {
      new window.Razorpay(options).open();
    } else {
      // Demo fallback
      console.warn("Razorpay not loaded - using demo mode");
      try {
        await saveOrder("ONLINE");
        clearCart();
        navigate("/orders", {
          state: { success: true, mode: "ONLINE", paymentId: "sim_" + Date.now() },
        });
      } catch (err) {
        toast.error("Failed to place order.");
      } finally {
        setPlacing(false);
      }
    }
  };

  // ── Empty Cart View ───────────────────────────────────────────────────────
  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-20">
        <div className="text-8xl mb-6 animate-bounce">🛒</div>
        <h2 className="text-3xl font-black text-gray-900 mb-3">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 text-lg">Add some fresh chicken or mutton to get started!</p>
        <Link
          to="/"
          className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-black px-8 py-4 rounded-2xl text-base shadow-xl shadow-red-200 transition-all hover:scale-105 active:scale-95"
        >
          🍗 Browse Products
        </Link>
      </div>
    );
  }

  // ── Main UI ───────────────────────────────────────────────────────────────
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Your Cart</h1>
        <p className="text-gray-500 mt-1">
          {cart.length} item{cart.length > 1 ? "s" : ""} •{" "}
          {cart.reduce((s, i) => s + i.qty, 0)} units
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Section - Items + Delivery */}
        <div className="lg:col-span-8 space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex gap-5 hover:shadow-md transition-shadow"
            >
              <div className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  {item.category}
                </p>
                <h3 className="font-black text-gray-900 leading-tight mt-1">{item.name}</h3>
                <p className="text-gray-500 text-sm mt-0.5">{item.weight}</p>

                <div className="flex items-center gap-3 mt-3">
                  <span className="text-red-500 font-black text-xl">₹{item.price}</span>
                  <span className="text-gray-400 line-through">₹{item.originalPrice}</span>
                </div>
              </div>

              <div className="flex flex-col items-end justify-between">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-gray-400 hover:text-red-500 text-xl leading-none"
                >
                  ✕
                </button>

                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="w-7 h-7 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center justify-center font-black"
                  >
                    −
                  </button>
                  <span className="font-black w-6 text-center">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="w-7 h-7 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center justify-center font-black"
                  >
                    +
                  </button>
                </div>

                <p className="font-black text-lg">₹{item.price * item.qty}</p>
              </div>
            </div>
          ))}

          {/* Delivery Details */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-black text-lg mb-5">📍 Delivery Details</h3>
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5">Phone Number *</label>
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98xxxxxxxx"
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:ring-4 focus:ring-red-100 outline-none text-sm font-semibold transition-all ${
                    errors.phone ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-red-400"
                  }`}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5">Full Address *</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House no., Street, Area, Landmark, Pincode"
                  rows={4}
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:ring-4 focus:ring-red-100 outline-none text-sm font-semibold resize-none transition-all ${
                    errors.address ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-red-400"
                  }`}
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {/* Coupon Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <p className="text-xs font-bold text-gray-600 mb-3 uppercase tracking-wide">🏷️ Apply Coupon</p>
            
            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => {
                  setCouponCode(e.target.value);
                  setCouponError("");
                }}
                placeholder="Enter coupon code"
                disabled={!!appliedCoupon}
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl text-sm font-semibold focus:border-red-400 outline-none disabled:bg-gray-50"
              />
              {!appliedCoupon ? (
                <button
                  onClick={handleApplyCoupon}
                  disabled={couponLoading}
                  className="bg-red-500 hover:bg-red-600 disabled:opacity-70 text-white px-6 py-3 rounded-xl font-black text-sm transition-all"
                >
                  {couponLoading ? "..." : "Apply"}
                </button>
              ) : (
                <button
                  onClick={handleRemoveCoupon}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-black text-sm transition-all"
                >
                  Remove
                </button>
              )}
            </div>

            {couponError && <p className="text-red-500 text-xs mt-3">⚠️ {couponError}</p>}

            {appliedCoupon && (
              <div className="mt-3 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 flex justify-between items-center">
                <span className="text-emerald-700 font-black">✅ {appliedCoupon.code}</span>
                <span className="text-emerald-600 font-bold">-₹{discountAmount}</span>
              </div>
            )}
          </div>

          {/* Savings Banner */}
          {(savings > 0 || discountAmount > 0) && (
            <div className="bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-2xl p-5 shadow-md">
              <p className="font-black text-lg">🎉 You're saving ₹{savings + discountAmount}!</p>
              <p className="text-emerald-100 text-sm mt-1">Excellent choice!</p>
            </div>
          )}

          {/* Order Summary */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-6">
            <h3 className="font-black text-xl mb-6">Order Summary</h3>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery Fee</span>
                {deliveryFee === 0 ? (
                  <span className="text-emerald-600 font-bold">FREE</span>
                ) : (
                  <span>₹{deliveryFee}</span>
                )}
              </div>

              {savings > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Item Savings</span>
                  <span className="font-bold">-₹{savings}</span>
                </div>
              )}

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Coupon Discount</span>
                  <span className="font-bold">-₹{discountAmount}</span>
                </div>
              )}

              <div className="border-t pt-4 flex justify-between text-lg font-black">
                <span>Total</span>
                <span className="text-red-500">₹{total}</span>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <button
                onClick={handlePayOnline}
                disabled={placing}
                className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-black py-4 rounded-2xl transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {placing ? "Processing..." : `💳 Pay Online • ₹${total}`}
              </button>

              <button
                onClick={handleCOD}
                disabled={placing}
                className="w-full bg-gray-900 hover:bg-black text-white font-black py-4 rounded-2xl transition-all active:scale-95 disabled:opacity-70"
              >
                💵 Cash on Delivery
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}