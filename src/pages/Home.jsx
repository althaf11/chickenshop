// import { useState } from "react";

// const products = [
//   {
//     id: 1,
//     name: "Whole Farm Chicken",
//     category: "Chicken",
//     price: 199,
//     originalPrice: 249,
//     weight: "800g–1kg",
//     image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&q=80",
//     tag: "Bestseller",
//     tagColor: "bg-amber-500",
//   },
//   {
//     id: 2,
//     name: "Boneless Breast Fillets",
//     category: "Chicken",
//     price: 279,
//     originalPrice: 329,
//     weight: "500g",
//     image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80",
//     tag: "Fresh",
//     tagColor: "bg-emerald-500",
//   },
//   {
//     id: 3,
//     name: "Chicken Drumsticks",
//     category: "Chicken",
//     price: 159,
//     originalPrice: 199,
//     weight: "6 pcs",
//     image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&q=80",
//     tag: "20% OFF",
//     tagColor: "bg-red-500",
//   },
//   {
//     id: 4,
//     name: "Mutton Curry Cut",
//     category: "Mutton",
//     price: 599,
//     originalPrice: 699,
//     weight: "500g",
//     image: "https://images.unsplash.com/photo-1545579133-99bb5ab189bd?w=400&q=80",
//     tag: "Premium",
//     tagColor: "bg-purple-500",
//   },
//   {
//     id: 5,
//     name: "Mutton Keema",
//     category: "Mutton",
//     price: 449,
//     originalPrice: 499,
//     weight: "500g",
//     image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&q=80",
//     tag: "Chef's Pick",
//     tagColor: "bg-orange-500",
//   },
//   {
//     id: 6,
//     name: "Rohu Fish",
//     category: "Fish",
//     price: 329,
//     originalPrice: 389,
//     weight: "500g",
//     image: "https://images.unsplash.com/photo-1598511726623-d2e9996892f0?w=400&q=80",
//     tag: "Fresh",
//     tagColor: "bg-emerald-500",
//   },
//   {
//     id: 7,
//     name: "Marinated Wings",
//     category: "Chicken",
//     price: 229,
//     originalPrice: 279,
//     weight: "8 pcs",
//     image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
//     tag: "Spicy",
//     tagColor: "bg-red-600",
//   },
//   {
//     id: 8,
//     name: "Pomfret Fish",
//     category: "Fish",
//     price: 499,
//     originalPrice: 599,
//     weight: "400g",
//     image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&q=80",
//     tag: "Premium",
//     tagColor: "bg-purple-500",
//   },
// ];

// const categories = [
//   { name: "All", emoji: "🍽️" },
//   { name: "Chicken", emoji: "🐔" },
//   { name: "Mutton", emoji: "🥩" },
//   { name: "Fish", emoji: "🐟" },
// ];

// const features = [
//   {
//     icon: "✅",
//     title: "100% Fresh",
//     desc: "Sourced daily from certified farms",
//     bg: "from-emerald-50 to-green-100",
//     border: "border-emerald-200",
//     icon_bg: "bg-emerald-500",
//   },
//   {
//     icon: "⚡",
//     title: "Fast Delivery",
//     desc: "Delivered in under 60 minutes",
//     bg: "from-amber-50 to-yellow-100",
//     border: "border-amber-200",
//     icon_bg: "bg-amber-500",
//   },
//   {
//     icon: "🏆",
//     title: "Quality Guaranteed",
//     desc: "FSSAI certified & hygienic cuts",
//     bg: "from-red-50 to-rose-100",
//     border: "border-red-200",
//     icon_bg: "bg-red-500",
//   },
// ];

// export default function Home() {
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [cartCount, setCartCount] = useState(0);
//   const [addedItems, setAddedItems] = useState({});
//   const [searchQuery, setSearchQuery] = useState("");

//   const filteredProducts = products.filter((p) => {
//     const matchesCategory =
//       selectedCategory === "All" || p.category === selectedCategory;
//     const matchesSearch = p.name
//       .toLowerCase()
//       .includes(searchQuery.toLowerCase());
//     return matchesCategory && matchesSearch;
//   });

//   const handleAddToCart = (id) => {
//     setCartCount((c) => c + 1);
//     setAddedItems((prev) => ({ ...prev, [id]: true }));
//     setTimeout(() => {
//       setAddedItems((prev) => ({ ...prev, [id]: false }));
//     }, 1500);
//   };

//   return (
//     <div
//       className="min-h-screen bg-gray-50"
//       style={{ fontFamily: "'Nunito', 'Segoe UI', sans-serif" }}
//     >
//       {/* ─── NAVBAR ─── */}
//       <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16">
//             {/* Logo */}
//             <div className="flex items-center gap-2">
//               <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-md">
//                 <span className="text-white text-lg">🍗</span>
//               </div>
//               <div>
//                 <p className="font-extrabold text-gray-900 text-lg leading-none">
//                   FreshCuts
//                 </p>
//                 <p className="text-[10px] text-red-500 font-semibold leading-none tracking-wide">
//                   PREMIUM MEAT SHOP
//                 </p>
//               </div>
//             </div>

//             {/* Nav links – desktop */}
//             <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-600">
//               <a href="#" className="hover:text-red-500 transition-colors">
//                 Home
//               </a>
//               <a href="#" className="hover:text-red-500 transition-colors">
//                 Products
//               </a>
//               <a href="#" className="hover:text-red-500 transition-colors">
//                 Offers
//               </a>
//               <a href="#" className="hover:text-red-500 transition-colors">
//                 Contact
//               </a>
//             </div>

//             {/* Cart */}
//             <button className="relative flex items-center gap-2 bg-red-500 hover:bg-red-600 active:scale-95 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all shadow-md shadow-red-200">
//               <span>🛒</span>
//               <span className="hidden sm:inline">Cart</span>
//               {cartCount > 0 && (
//                 <span className="absolute -top-2 -right-2 bg-amber-400 text-gray-900 text-xs font-extrabold rounded-full w-5 h-5 flex items-center justify-center shadow">
//                   {cartCount}
//                 </span>
//               )}
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* ─── HERO ─── */}
//       <section className="relative overflow-hidden">
//         <div
//           className="absolute inset-0 bg-cover bg-center"
//           style={{
//             backgroundImage:
//               "url('https://images.unsplash.com/photo-1612871689989-a5ef6ba6a9a2?w=1400&q=85')",
//           }}
//         />
//         {/* Dark gradient overlay */}
//         <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
//         {/* Decorative blobs */}
//         <div className="absolute top-10 right-20 w-72 h-72 bg-red-500/20 rounded-full blur-3xl" />
//         <div className="absolute bottom-0 right-40 w-96 h-96 bg-orange-500/15 rounded-full blur-3xl" />

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-40">
//           <div className="max-w-xl">
//             {/* Badge */}
//             <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white text-xs font-bold rounded-full px-4 py-1.5 mb-6 tracking-wide">
//               <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
//               DELIVERING IN 60 MINUTES
//             </div>

//             <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
//               Fresh Chicken &{" "}
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
//                 Mutton
//               </span>{" "}
//               Delivered to Your Doorstep
//             </h1>
//             <p className="text-gray-300 text-lg mb-8 leading-relaxed">
//               Order hygienic, fresh cuts at the best price — straight from
//               farm to your kitchen.
//             </p>

//             <div className="flex flex-wrap gap-4">
//               <button className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 active:scale-95 text-white font-extrabold px-8 py-4 rounded-2xl text-base shadow-xl shadow-red-500/40 transition-all duration-200">
//                 🛒 Order Now
//               </button>
//               <button className="bg-white/10 backdrop-blur border border-white/30 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-2xl text-base transition-all duration-200">
//                 View Menu →
//               </button>
//             </div>

//             {/* Stats */}
//             <div className="flex flex-wrap gap-8 mt-12">
//               {[
//                 { val: "10K+", label: "Happy Customers" },
//                 { val: "50+", label: "Fresh Products" },
//                 { val: "4.9★", label: "App Rating" },
//               ].map((s) => (
//                 <div key={s.label}>
//                   <p className="text-3xl font-extrabold text-white">{s.val}</p>
//                   <p className="text-gray-400 text-sm">{s.label}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ─── OFFER BANNER ─── */}
//       <section className="bg-gradient-to-r from-red-600 via-rose-500 to-orange-500 py-4">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
//           <div className="flex items-center gap-3">
//             <span className="text-2xl animate-bounce">🎉</span>
//             <div>
//               <p className="text-white font-extrabold text-lg leading-none">
//                 20% OFF on Your First Order!
//               </p>
//               <p className="text-white/80 text-xs">
//                 Use code{" "}
//                 <span className="font-black tracking-widest bg-white/20 px-2 py-0.5 rounded">
//                   FRESH20
//                 </span>{" "}
//                 at checkout
//               </p>
//             </div>
//           </div>
//           <button className="bg-white text-red-600 font-extrabold px-6 py-2 rounded-xl text-sm hover:scale-105 active:scale-95 transition-transform shadow-lg whitespace-nowrap">
//             Claim Offer →
//           </button>
//         </div>
//       </section>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
//         {/* ─── SEARCH ─── */}
//         <div className="relative max-w-2xl mx-auto">
//           <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
//             <span className="text-gray-400 text-lg">🔍</span>
//           </div>
//           <input
//             type="text"
//             placeholder="Search for chicken, mutton, fish..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="w-full pl-12 pr-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 outline-none bg-white text-gray-700 placeholder-gray-400 font-medium text-base shadow-sm transition-all"
//           />
//           {searchQuery && (
//             <button
//               onClick={() => setSearchQuery("")}
//               className="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-gray-600"
//             >
//               ✕
//             </button>
//           )}
//         </div>

//         {/* ─── CATEGORIES ─── */}
//         <section>
//           <h2 className="text-2xl font-extrabold text-gray-900 mb-5">
//             Shop by Category
//           </h2>
//           <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
//             {categories.map((cat) => (
//               <button
//                 key={cat.name}
//                 onClick={() => setSelectedCategory(cat.name)}
//                 className={`flex-shrink-0 flex flex-col items-center gap-2 px-6 py-4 rounded-2xl font-bold text-sm border-2 transition-all duration-200 shadow-sm ${
//                   selectedCategory === cat.name
//                     ? "bg-red-500 border-red-500 text-white shadow-red-200 shadow-lg scale-105"
//                     : "bg-white border-gray-200 text-gray-700 hover:border-red-300 hover:scale-105"
//                 }`}
//               >
//                 <span className="text-3xl">{cat.emoji}</span>
//                 <span>{cat.name}</span>
//               </button>
//             ))}
//           </div>
//         </section>

//         {/* ─── PRODUCT GRID ─── */}
//         <section>
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="text-2xl font-extrabold text-gray-900">
//               {selectedCategory === "All"
//                 ? "All Products"
//                 : `Fresh ${selectedCategory}`}
//               <span className="ml-2 text-base font-semibold text-gray-400">
//                 ({filteredProducts.length})
//               </span>
//             </h2>
//             <button className="text-red-500 font-bold text-sm hover:underline">
//               View All →
//             </button>
//           </div>

//           {filteredProducts.length === 0 ? (
//             <div className="text-center py-16 text-gray-400">
//               <p className="text-5xl mb-4">🔍</p>
//               <p className="text-xl font-bold">No products found</p>
//               <p className="text-sm mt-1">Try a different search or category</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
//               {filteredProducts.map((product) => (
//                 <div
//                   key={product.id}
//                   className="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1"
//                 >
//                   {/* Image */}
//                   <div className="relative overflow-hidden h-44">
//                     <img
//                       src={product.image}
//                       alt={product.name}
//                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                       onError={(e) => {
//                         e.target.src =
//                           "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&q=80";
//                       }}
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
//                     {/* Tag */}
//                     <span
//                       className={`absolute top-3 left-3 ${product.tagColor} text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wide shadow`}
//                     >
//                       {product.tag}
//                     </span>
//                     {/* Weight badge */}
//                     <span className="absolute bottom-3 right-3 bg-black/60 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full backdrop-blur">
//                       {product.weight}
//                     </span>
//                   </div>

//                   {/* Body */}
//                   <div className="p-4">
//                     <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">
//                       {product.category}
//                     </p>
//                     <h3 className="font-extrabold text-gray-900 text-sm leading-snug mb-3 line-clamp-1">
//                       {product.name}
//                     </h3>

//                     <div className="flex items-end justify-between">
//                       <div>
//                         <p className="text-red-500 font-extrabold text-lg leading-none">
//                           ₹{product.price}
//                         </p>
//                         <p className="text-gray-400 text-xs line-through">
//                           ₹{product.originalPrice}
//                         </p>
//                       </div>
//                       <button
//                         onClick={() => handleAddToCart(product.id)}
//                         className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-extrabold transition-all duration-200 active:scale-90 ${
//                           addedItems[product.id]
//                             ? "bg-emerald-500 text-white scale-95"
//                             : "bg-red-500 hover:bg-red-600 text-white shadow-md shadow-red-200 hover:scale-105"
//                         }`}
//                       >
//                         {addedItems[product.id] ? "✓ Added" : "+ Cart"}
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </section>

//         {/* ─── FEATURES ─── */}
//         <section>
//           <h2 className="text-2xl font-extrabold text-gray-900 mb-6 text-center">
//             Why Choose FreshCuts?
//           </h2>
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
//             {features.map((f) => (
//               <div
//                 key={f.title}
//                 className={`bg-gradient-to-br ${f.bg} border ${f.border} rounded-2xl p-6 flex gap-4 items-start hover:scale-105 transition-transform duration-200 shadow-sm`}
//               >
//                 <div
//                   className={`${f.icon_bg} w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-md`}
//                 >
//                   {f.icon}
//                 </div>
//                 <div>
//                   <p className="font-extrabold text-gray-900 text-base">
//                     {f.title}
//                   </p>
//                   <p className="text-gray-600 text-sm mt-1 leading-snug">
//                     {f.desc}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* ─── TESTIMONIALS ─── */}
//         <section>
//           <h2 className="text-2xl font-extrabold text-gray-900 mb-6 text-center">
//             What Our Customers Say
//           </h2>
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
//             {[
//               {
//                 name: "Priya R.",
//                 review:
//                   "Absolutely fresh! The chicken arrived within 45 minutes and was perfectly cleaned. Will order again!",
//                 rating: 5,
//                 avatar: "P",
//                 color: "bg-pink-500",
//               },
//               {
//                 name: "Arjun K.",
//                 review:
//                   "Best mutton in town. The curry cut is so tender. Love the packaging — hygienic and sealed.",
//                 rating: 5,
//                 avatar: "A",
//                 color: "bg-blue-500",
//               },
//               {
//                 name: "Sneha M.",
//                 review:
//                   "Great prices and super fast delivery. The fish was fresh with no smell. Highly recommend!",
//                 rating: 5,
//                 avatar: "S",
//                 color: "bg-purple-500",
//               },
//             ].map((t) => (
//               <div
//                 key={t.name}
//                 className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
//               >
//                 <div className="flex text-amber-400 text-sm mb-3">
//                   {"★".repeat(t.rating)}
//                 </div>
//                 <p className="text-gray-600 text-sm leading-relaxed mb-4">
//                   "{t.review}"
//                 </p>
//                 <div className="flex items-center gap-3">
//                   <div
//                     className={`${t.color} w-9 h-9 rounded-full flex items-center justify-center text-white font-extrabold text-sm`}
//                   >
//                     {t.avatar}
//                   </div>
//                   <p className="font-bold text-gray-800 text-sm">{t.name}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>
//       </div>

//       {/* ─── FOOTER ─── */}
//       <footer className="bg-gray-900 text-gray-400 mt-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
//             <div>
//               <div className="flex items-center gap-2 mb-4">
//                 <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
//                   <span className="text-white text-lg">🍗</span>
//                 </div>
//                 <div>
//                   <p className="font-extrabold text-white text-lg leading-none">
//                     FreshCuts
//                   </p>
//                   <p className="text-[10px] text-red-400 font-semibold leading-none">
//                     PREMIUM MEAT SHOP
//                   </p>
//                 </div>
//               </div>
//               <p className="text-sm leading-relaxed">
//                 Delivering fresh, hygienic meat to your doorstep. FSSAI
//                 certified and trusted by 10,000+ families.
//               </p>
//             </div>
//             <div>
//               <p className="text-white font-bold mb-4">Quick Links</p>
//               <div className="space-y-2 text-sm">
//                 {["Home", "Products", "Offers", "Track Order", "Contact Us"].map(
//                   (l) => (
//                     <a
//                       key={l}
//                       href="#"
//                       className="block hover:text-red-400 transition-colors"
//                     >
//                       {l}
//                     </a>
//                   )
//                 )}
//               </div>
//             </div>
//             <div>
//               <p className="text-white font-bold mb-4">Contact</p>
//               <div className="space-y-2 text-sm">
//                 <p>📞 +91 98765 43210</p>
//                 <p>📧 hello@freshcuts.in</p>
//                 <p>📍 Hyderabad, Telangana</p>
//               </div>
//               <div className="flex gap-3 mt-4">
//                 {["📘", "📸", "🐦"].map((icon, i) => (
//                   <button
//                     key={i}
//                     className="w-9 h-9 bg-gray-800 hover:bg-red-500 rounded-xl flex items-center justify-center transition-colors"
//                   >
//                     {icon}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>
//           <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
//             <p>© 2025 FreshCuts. All rights reserved.</p>
//             <p>Made with ❤️ in Hyderabad</p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }
import { useState } from "react";
import { useEffect } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import toast from "react-hot-toast";
// const PRODUCTS = [
//   // Chicken
//   {
//     id: "c1", name: "Whole Farm Chicken", category: "Chicken",
//     price: 199, originalPrice: 249, weight: "800g–1kg",
//     emoji: "🐔", tag: "Bestseller", tagColor: "bg-amber-500",
//     desc: "Farm-raised, antibiotic-free. Cleaned & ready to cook.",
//     rating: 4.8, reviews: 312,
//   },
//   {
//     id: "c2", name: "Boneless Breast Fillets", category: "Chicken",
//     price: 279, originalPrice: 329, weight: "500g",
//     emoji: "🍗", tag: "Fresh", tagColor: "bg-emerald-500",
//     desc: "Tender boneless fillets, perfect for grills & curries.",
//     rating: 4.7, reviews: 201,
//   },
//   {
//     id: "c3", name: "Chicken Drumsticks", category: "Chicken",
//     price: 159, originalPrice: 199, weight: "6 pcs",
//     emoji: "🍖", tag: "20% OFF", tagColor: "bg-red-500",
//     desc: "Juicy drumsticks, great for tandoor or frying.",
//     rating: 4.6, reviews: 178,
//   },
//   {
//     id: "c4", name: "Marinated Wings", category: "Chicken",
//     price: 229, originalPrice: 279, weight: "8 pcs",
//     emoji: "🔥", tag: "Spicy", tagColor: "bg-orange-600",
//     desc: "Pre-marinated wings in our signature spice blend.",
//     rating: 4.9, reviews: 420,
//   },
//   {
//     id: "c5", name: "Chicken Keema", category: "Chicken",
//     price: 189, originalPrice: 229, weight: "500g",
//     emoji: "🥘", tag: "Chef Pick", tagColor: "bg-purple-500",
//     desc: "Freshly minced chicken, ideal for kebabs and curries.",
//     rating: 4.5, reviews: 134,
//   },
//   {
//     id: "c6", name: "Curry Cut Chicken", category: "Chicken",
//     price: 169, originalPrice: 209, weight: "750g",
//     emoji: "🍲", tag: "Popular", tagColor: "bg-blue-500",
//     desc: "Classic curry-cut pieces, cleaned and ready to cook.",
//     rating: 4.7, reviews: 289,
//   },
//   // Mutton
//   {
//     id: "m1", name: "Mutton Curry Cut", category: "Mutton",
//     price: 599, originalPrice: 699, weight: "500g",
//     emoji: "🥩", tag: "Premium", tagColor: "bg-purple-600",
//     desc: "Tender mutton from pasture-raised goats. Rich & flavorful.",
//     rating: 4.9, reviews: 523,
//   },
//   {
//     id: "m2", name: "Mutton Keema", category: "Mutton",
//     price: 449, originalPrice: 499, weight: "500g",
//     emoji: "🫙", tag: "Fresh", tagColor: "bg-emerald-500",
//     desc: "Freshly minced mutton. Perfect for biryani and kebabs.",
//     rating: 4.8, reviews: 341,
//   },
//   {
//     id: "m3", name: "Mutton Chops", category: "Mutton",
//     price: 649, originalPrice: 749, weight: "4 pcs",
//     emoji: "🍖", tag: "Grill Special", tagColor: "bg-amber-600",
//     desc: "Thick-cut chops marinated in aromatic spices.",
//     rating: 4.9, reviews: 198,
//   },
//   {
//     id: "m4", name: "Mutton Leg Piece", category: "Mutton",
//     price: 799, originalPrice: 899, weight: "~600g",
//     emoji: "🦴", tag: "Slow Cook", tagColor: "bg-red-600",
//     desc: "Full leg pieces for slow-cooked curries and nihari.",
//     rating: 4.7, reviews: 156,
//   },
// ];

const CATEGORIES = [
  { key: "All", emoji: "🍽️", label: "All Items" },
  { key: "Chicken", emoji: "🐔", label: "Chicken" },
  { key: "Mutton", emoji: "🥩", label: "Mutton" },
];

const FEATURES = [
  { icon: "✅", title: "100% Fresh", desc: "Sourced daily from certified farms", bg: "from-emerald-50 to-green-100", accent: "bg-emerald-500", border: "border-emerald-200" },
  { icon: "⚡", title: "60-Min Delivery", desc: "Hot & fresh at your doorstep", bg: "from-amber-50 to-yellow-100", accent: "bg-amber-500", border: "border-amber-200" },
  { icon: "🏆", title: "FSSAI Certified", desc: "Hygienic & quality guaranteed", bg: "from-red-50 to-rose-100", accent: "bg-red-500", border: "border-red-200" },
  { icon: "💰", title: "Best Prices", desc: "Farm-to-table, no middlemen", bg: "from-blue-50 to-sky-100", accent: "bg-blue-500", border: "border-blue-200" },
];

export default function Home({ updateCart, cart }) {
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");
  const [addedMap, setAddedMap] = useState({});
const [products, setProducts] = useState([]);

  useEffect(() => {
  const fetchProducts = async () => {
    try {
      const data = await getDocs(collection(db, "products"));

      const productList = data.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),

        // fallback for your UI
        emoji: "🍗",
        tag: "Fresh",
        tagColor: "bg-green-500",
        desc: "Fresh & hygienic meat",
        rating: 4.7,
        reviews: 100,
        originalPrice: doc.data().price + 50,
        weight: "500g"
      }));

      setProducts(productList);
    } catch (err) {
      console.error(err);
    }
  };

  fetchProducts();
}, []);
  const filtered = products.filter((p) => {
    const mc = activeCat === "All" || p.category === activeCat;
    const ms = p.name.toLowerCase().includes(search.toLowerCase());
    return mc && ms;
  });

  const getQty = (id) => cart.find((i) => i.id === id)?.qty || 0;
const handleAdd = (product) => {
  updateCart(product, 1);

  toast.success(`${product.name} added to cart 🛒`, {
    duration: 2000,
    position: "top-center",
  });

  setAddedMap((prev) => ({
    ...prev,
    [product.id]: true,
  }));

  setTimeout(() => {
    setAddedMap((prev) => ({
      ...prev,
      [product.id]: false,
    }));
  }, 1200);
};

  const discount = (p, o) => Math.round(((o - p) / o) * 100);

  return (
    
    <div>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-red-950 to-orange-950 min-h-[520px] flex items-center">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-500/10 rounded-full blur-3xl -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-20 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl" />
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl">
            {/* Live badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/15 text-white/90 text-xs font-bold rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse inline-block" />
              NOW DELIVERING IN HYDERABAD
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-5 tracking-tight">
              Farm-Fresh Meat,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-400">
                Delivered Fast
              </span>
            </h1>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed max-w-lg">
              Order hygienic, FSSAI-certified chicken & mutton cuts. Delivered to
              your door in under 60 minutes — fresh, clean, and perfectly prepped.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => document.getElementById("products-section").scrollIntoView({ behavior: "smooth" })}
                className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 active:scale-95 text-white font-black px-8 py-4 rounded-2xl text-base shadow-2xl shadow-red-500/30 transition-all duration-200"
              >
                🛒 Order Now
              </button>
              <button
                onClick={() => document.getElementById("map-section").scrollIntoView({ behavior: "smooth" })}
                className="bg-white/10 backdrop-blur border border-white/25 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-2xl text-base transition-all duration-200"
              >
                📍 Find Our Shop
              </button>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-10 mt-14 pt-10 border-t border-white/10">
              {[
                { val: "10K+", label: "Happy Customers" },
                { val: "50+", label: "Fresh Products" },
                { val: "60 min", label: "Avg. Delivery" },
                { val: "4.9 ★", label: "App Rating" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-3xl font-black text-white">{s.val}</p>
                  <p className="text-gray-400 text-xs mt-0.5 font-semibold">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── OFFER STRIP ── */}
      <div className="bg-gradient-to-r from-red-600 via-rose-500 to-orange-500 py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="text-xl animate-bounce">🎉</span>
            <p className="text-white font-black text-sm">
              20% OFF on First Order!{" "}
              <span className="font-semibold opacity-80">Use code</span>{" "}
              <span className="bg-white/20 px-2 py-0.5 rounded font-black tracking-widest">FRESH20</span>
            </p>
          </div>
          <button
  onClick={() => {
    localStorage.setItem("claimedCoupon", "FRESH20");
    alert("🎉 Coupon FRESH20 applied! Go to cart");
  }}
  className="bg-white text-red-600 font-black px-5 py-1.5 rounded-lg text-sm hover:scale-105 transition-transform shadow"
>
  Claim Offer →
</button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">

        {/* ── SEARCH ── */}
        <div className="relative max-w-xl mx-auto">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg pointer-events-none">🔍</span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chicken, mutton, keema..."
            className="w-full pl-12 pr-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 outline-none bg-white text-gray-800 placeholder-gray-400 font-semibold text-sm shadow-sm transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 text-lg"
            >✕</button>
          )}
        </div>

        {/* ── CATEGORIES ── */}
        <section>
          <h2 className="text-2xl font-black text-gray-900 mb-5 tracking-tight">Shop by Category</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCat(cat.key)}
                className={`flex-shrink-0 flex flex-col items-center gap-2.5 px-7 py-4 rounded-2xl font-bold text-sm border-2 transition-all duration-200 shadow-sm ${
                  activeCat === cat.key
                    ? "bg-red-500 border-red-500 text-white shadow-red-200 shadow-lg scale-105"
                    : "bg-white border-gray-200 text-gray-700 hover:border-red-300 hover:scale-105"
                }`}
              >
                <span className="text-3xl">{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* ── PRODUCT GRID ── */}
        <section id="products-section">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">
              {activeCat === "All" ? "All Products" : `Fresh ${activeCat}`}
              <span className="ml-2 text-base font-semibold text-gray-400">
                ({filtered.length} items)
              </span>
            </h2>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-5xl mb-4">🔍</p>
              <p className="text-xl font-bold">No products found</p>
              <p className="text-sm mt-1">Try a different search or category</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {filtered.map((product) => {
                const qty = getQty(product.id);
                const isAdded = addedMap[product.id];
                return (
                  <div
                    key={product.id}
                    className="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
                  >
                    {/* Product image area */}
                    <div className="relative h-40 bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center overflow-hidden">
                   <img
  src={product.image}
  alt={product.name}
  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
/>
                      {/* Tags */}
                      <span className={`absolute top-3 left-3 ${product.tagColor} text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wide shadow`}>
                        {product.tag}
                      </span>
                      <span className="absolute top-3 right-3 bg-white text-green-600 text-[9px] font-black px-2 py-0.5 rounded-full shadow">
                        -{discount(product.price, product.originalPrice)}%
                      </span>
                      <span className="absolute bottom-3 right-3 bg-black/55 text-white text-[9px] font-semibold px-2 py-0.5 rounded-full backdrop-blur">
                        {product.weight}
                      </span>
                    </div>

                    <div className="p-4 flex flex-col flex-1">
                      <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-0.5">
                        {product.category}
                      </p>
                      <h3 className="font-black text-gray-900 text-sm leading-tight mb-1 line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-gray-500 text-[11px] leading-snug mb-3 line-clamp-2 flex-1">
                        {product.desc}
                      </p>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-3">
                        <span className="text-amber-400 text-xs">★</span>
                        <span className="text-xs font-bold text-gray-700">{product.rating}</span>
                        <span className="text-xs text-gray-400">({product.reviews})</span>
                      </div>

                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-red-500 font-black text-lg leading-none">₹{product.price}</p>
                          <p className="text-gray-400 text-[10px] line-through">₹{product.originalPrice}</p>
                        </div>
                        {/* {qty === 0 ? (
                          <button
                            onClick={() => handleAdd(product)}
                            className={`flex items-center gap-1 px-3 py-2 rounded-xl text-[11px] font-black transition-all duration-200 active:scale-90 ${
                              isAdded
                                ? "bg-emerald-500 text-white"
                                : "bg-red-500 hover:bg-red-600 text-white shadow-md shadow-red-200 hover:scale-105"
                            }`}
                          >
                            {isAdded ? "✓ Added" : "+ Cart"}
                          </button>
                        ) : (
                          <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-2 py-1">
                            <button
                              onClick={() => { addToCart({ ...product, qty: -2 }); handleAdd({ ...product, qty: -1 }); }}
                              className="w-5 h-5 bg-red-500 text-white rounded-lg text-xs font-black flex items-center justify-center hover:bg-red-600 transition-colors"
                              onClick={() => {
                                const cartItem = cart.find(i => i.id === product.id);
                                if (cartItem && cartItem.qty === 1) {
                                  // handled via updateQty in parent
                                }
                                addToCart({ ...product, qty: -999 }); // trick — use addToCart properly
                              }}
                            >−</button>
                            <span className="text-red-600 font-black text-sm w-4 text-center">{qty}</span>
                            <button
                              onClick={() => handleAdd(product)}
                              className="w-5 h-5 bg-red-500 text-white rounded-lg text-xs font-black flex items-center justify-center hover:bg-red-600 transition-colors"
                            >+</button>
                          </div>
                        )} */}
                        {qty === 0 ? (
  <button
    onClick={() => handleAdd(product)}
    className="flex items-center gap-1 px-3 py-2 rounded-xl text-[11px] font-black bg-red-500 hover:bg-red-600 text-white shadow-md hover:scale-105 transition-all"
  >
    + Cart
  </button>
) : (
  <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-2 py-1">
    
    {/* MINUS */}
    <button
      onClick={() => updateCart(product, -1)}
      className="w-5 h-5 bg-red-500 text-white rounded-lg text-xs font-black flex items-center justify-center hover:bg-red-600"
    >
      −
    </button>

    {/* QTY */}
    <span className="text-red-600 font-black text-sm w-4 text-center">
      {qty}
    </span>

    {/* PLUS */}
    <button
      onClick={() => handleAdd(product)}
      className="w-5 h-5 bg-red-500 text-white rounded-lg text-xs font-black flex items-center justify-center hover:bg-red-600"
    >
      +
    </button>

  </div>
)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* ── FEATURES ── */}
        <section>
          <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight text-center">
            Why Choose FreshCuts?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className={`bg-gradient-to-br ${f.bg} border ${f.border} rounded-2xl p-5 hover:scale-105 transition-transform duration-200 shadow-sm`}
              >
                <div className={`${f.accent} w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-3 shadow-md`}>
                  {f.icon}
                </div>
                <p className="font-black text-gray-900 text-sm">{f.title}</p>
                <p className="text-gray-600 text-xs mt-1 leading-snug">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── MAP SECTION ── */}
        <section id="map-section">
          <h2 className="text-2xl font-black text-gray-900 mb-2 tracking-tight">📍 Visit Our Shop</h2>
          <p className="text-gray-500 text-sm mb-5">Walk in or call ahead — we're always open 6 AM to 9 PM</p>
          <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200">
            <div className="bg-white px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100">
              <div>
                <p className="font-black text-gray-900">FreshCuts Meat Shop</p>
                <p className="text-gray-500 text-sm">Plot 42, Kukatpally Housing Board, Hyderabad – 500072</p>
              </div>
              <div className="flex gap-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse inline-block" />
                  Open Now
                </div>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-1.5 text-xs font-bold text-red-600 bg-red-50 px-3 py-1.5 rounded-lg hover:bg-red-100 transition-colors"
                >
                  📞 Call Us
                </a>
              </div>
            </div>
            <iframe
              title="FreshCuts Shop Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.3456!2d78.4141!3d17.4947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb918a84f1a2ef%3A0x8e0acf3eb4be5f60!2sKukatpally%2C+Hyderabad%2C+Telangana!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="320"
              style={{ border: 0, display: "block" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section>
          <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight text-center">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { name: "Priya R.", text: "Absolutely fresh! Arrived in 45 mins, perfectly cleaned. Best chicken I've ordered online!", color: "bg-pink-500", rating: 5 },
              { name: "Arjun K.", text: "Best mutton in town. The curry cut is so tender. Love the hygienic sealed packaging.", color: "bg-blue-500", rating: 5 },
              { name: "Sneha M.", text: "Great prices and super fast delivery. The fish was so fresh. Highly recommend FreshCuts!", color: "bg-purple-500", rating: 5 },
            ].map((t) => (
              <div key={t.name} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex text-amber-400 text-sm mb-3">{"★".repeat(t.rating)}</div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`${t.color} w-9 h-9 rounded-full flex items-center justify-center text-white font-black text-sm`}>
                    {t.name[0]}
                  </div>
                  <p className="font-black text-gray-800 text-sm">{t.name}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-950 text-gray-400 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow">
                  <span className="text-white text-lg">🍗</span>
                </div>
                <div>
                  <p className="font-black text-white text-lg leading-none">FreshCuts</p>
                  <p className="text-[9px] text-red-400 font-bold leading-none tracking-widest">PREMIUM MEAT SHOP</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed">FSSAI certified meat delivery. Trusted by 10,000+ families in Hyderabad.</p>
            </div>
            <div>
              <p className="text-white font-black mb-4">Quick Links</p>
              <div className="space-y-2 text-sm">
                {["Home", "My Orders", "Offers", "Contact"].map((l) => (
                  <p key={l} className="hover:text-red-400 cursor-pointer transition-colors">{l}</p>
                ))}
              </div>
            </div>
            <div>
              <p className="text-white font-black mb-4">Contact</p>
              <div className="space-y-2 text-sm">
                <p>📞 +91 98765 43210</p>
                <p>📧 hello@freshcuts.in</p>
                <p>⏰ Mon–Sun: 6 AM – 9 PM</p>
                <p>📍 Kukatpally, Hyderabad</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
            <p>© 2025 FreshCuts. All rights reserved.</p>
            <p>Made with ❤️ in Hyderabad</p>
          </div>
        </div>
      </footer>
    </div>
  );
}