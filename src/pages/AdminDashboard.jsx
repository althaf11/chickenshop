// import { useEffect, useState } from "react";
// import { db } from "../firebase";
// import {
//   collection,
//   addDoc,
//   getDocs,
//   deleteDoc,
//   doc,
//   updateDoc
// } from "firebase/firestore";

// export default function AdminProducts() {
//   const [products, setProducts] = useState([]);
//   const [form, setForm] = useState({
//     name: "",
//     price: "",
//     image: "",
//     category: ""
//   });
//   const [editId, setEditId] = useState(null);

//   // 🔄 Fetch products
//   const fetchProducts = async () => {
//     const data = await getDocs(collection(db, "products"));
//     setProducts(data.docs.map(d => ({ ...d.data(), id: d.id })));
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // ➕ Add / Update product
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (editId) {
//       await updateDoc(doc(db, "products", editId), form);
//       setEditId(null);
//     } else {
//       await addDoc(collection(db, "products"), {
//         ...form,
//         price: Number(form.price),

//         // UI fields
//         emoji: form.category === "Chicken" ? "🐔" : "🥩",
//         tag: "Fresh",
//         tagColor: "bg-green-500",
//         desc: "Fresh & hygienic meat",
//         rating: 4.7,
//         reviews: 100,
//         originalPrice: Number(form.price) + 50,
//         weight: "500g"
//       });
//     }

//     setForm({ name: "", price: "", image: "", category: "" });
//     fetchProducts();
//   };

//   // ✏️ Edit
//   const handleEdit = (p) => {
//     setForm(p);
//     setEditId(p.id);
//   };

//   // ❌ Delete
//   const handleDelete = async (id) => {
//     await deleteDoc(doc(db, "products", id));
//     fetchProducts();
//   };

//   return (
//     <div className="p-6 max-w-3xl mx-auto">
//       <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>

//       {/* FORM */}
//       <form onSubmit={handleSubmit} className="space-y-3 mb-6">
//         <input
//           type="text"
//           placeholder="Product Name"
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//           className="w-full border p-2"
//           required
//         />

//         <input
//           type="number"
//           placeholder="Price"
//           value={form.price}
//           onChange={(e) => setForm({ ...form, price: e.target.value })}
//           className="w-full border p-2"
//           required
//         />

//         <input
//           type="text"
//           placeholder="Image URL"
//           value={form.image}
//           onChange={(e) => setForm({ ...form, image: e.target.value })}
//           className="w-full border p-2"
//         />

//         <select
//           value={form.category}
//           onChange={(e) => setForm({ ...form, category: e.target.value })}
//           className="w-full border p-2"
//           required
//         >
//           <option value="">Select Category</option>
//           <option value="Chicken">Chicken</option>
//           <option value="Mutton">Mutton</option>
//         </select>

//         <button className="bg-green-600 text-white px-4 py-2 rounded">
//           {editId ? "Update Product" : "Add Product"}
//         </button>
//       </form>

//       {/* PRODUCTS */}
//       <div className="space-y-3">
//         {products.map((p) => (
//           <div key={p.id} className="border p-3 flex justify-between items-center">
//             <div>
//               <p className="font-bold">{p.name}</p>
//               <p>₹{p.price}</p>
//               <p className="text-sm text-gray-500">{p.category}</p>
//             </div>

//             <div className="space-x-2">
//               <button
//                 onClick={() => handleEdit(p)}
//                 className="bg-blue-500 text-white px-3 py-1"
//               >
//                 Edit
//               </button>

//               <button
//                 onClick={() => handleDelete(p.id)}
//                 className="bg-red-500 text-white px-3 py-1"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

















// import { useEffect, useState } from "react";
// import { db, storage } from "../firebase";
// import {
//   collection,
//   addDoc,
//   getDocs,
//   deleteDoc,
//   doc,
//   updateDoc
// } from "firebase/firestore";
// import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

// const STATUS = ["Pending", "Packed", "Out for Delivery", "Delivered"];

// export default function AdminDashboard() {
//   const [tab, setTab] = useState("products");

//   return (
//     <div className="min-h-screen bg-gray-50 p-4 text-center ml-20 mr-20 md:p-6">
//       <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-6">
//         🛠️ Admin Dashboard
//       </h1>

//       {/* Tabs */}
//       <div className="flex gap-3 mb-6">
//         <button
//           onClick={() => setTab("products")}
//           className={`px-4 py-2 rounded-xl font-bold ${
//             tab === "products"
//               ? "bg-red-500 text-white"
//               : "bg-white border"
//           }`}
//         >
//           Products
//         </button>

//         <button
//           onClick={() => setTab("orders")}
//           className={`px-4 py-2 rounded-xl font-bold ${
//             tab === "orders"
//               ? "bg-red-500 text-white"
//               : "bg-white border"
//           }`}
//         >
//           Orders
//         </button>
//       </div>

//       {tab === "products" ? <ProductsPanel /> : <OrdersPanel />}
//     </div>
//   );
// }

// /* ================= PRODUCTS ================= */

// function ProductsPanel() {
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState(["Chicken", "Mutton"]);
//   const [form, setForm] = useState({
//     name: "",
//     price: "",
//     imageFile: null,
//     category: ""
//   });
//   const [editId, setEditId] = useState(null);

//   const fetchProducts = async () => {
//     const data = await getDocs(collection(db, "products"));
//     setProducts(data.docs.map(d => ({ ...d.data(), id: d.id })));
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // 📤 Upload Image
//   const uploadImage = async (file) => {
//     const storageRef = ref(storage, `products/${Date.now()}-${file.name}`);
//     await uploadBytes(storageRef, file);
//     return await getDownloadURL(storageRef);
//   };

//   // ➕ Add / Update
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     let imageUrl = "";

//     if (form.imageFile) {
//       imageUrl = await uploadImage(form.imageFile);
//     }

//     const payload = {
//       name: form.name,
//       price: Number(form.price),
//       category: form.category,
//       image: imageUrl || form.image || "",
//       emoji: "🍗",
//       tag: "Fresh",
//       tagColor: "bg-green-500",
//       desc: "Fresh & hygienic meat",
//       rating: 4.7,
//       reviews: 100,
//       originalPrice: Number(form.price) + 50,
//       weight: "500g"
//     };

//     if (editId) {
//       await updateDoc(doc(db, "products", editId), payload);
//       setEditId(null);
//     } else {
//       await addDoc(collection(db, "products"), payload);
//     }

//     setForm({ name: "", price: "", imageFile: null, category: "" });
//     fetchProducts();
//   };

//   const handleDelete = async (id) => {
//     await deleteDoc(doc(db, "products", id));
//     fetchProducts();
//   };

//   const addCategory = () => {
//     const newCat = prompt("Enter new category (e.g. Eggs, Fish)");
//     if (newCat) setCategories(prev => [...prev, newCat]);
//   };

//   return (
//     <div className="space-y-6">
//       {/* FORM */}
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-4 rounded-xl shadow space-y-3"
//       >
//         <input
//           type="text"
//           placeholder="Product Name"
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//           className="w-full border p-2 rounded"
//           required
//         />

//         <input
//           type="number"
//           placeholder="Price"
//           value={form.price}
//           onChange={(e) => setForm({ ...form, price: e.target.value })}
//           className="w-full border p-2 rounded"
//           required
//         />

//         {/* Upload */}
//         <input
//           type="file"
//           onChange={(e) =>
//             setForm({ ...form, imageFile: e.target.files[0] })
//           }
//           className="w-full"
//         />

//         <div className="flex gap-2">
//           <select
//             value={form.category}
//             onChange={(e) => setForm({ ...form, category: e.target.value })}
//             className="w-full border p-2 rounded"
//             required
//           >
//             <option value="">Select Category</option>
//             {categories.map((c, i) => (
//               <option key={i}>{c}</option>
//             ))}
//           </select>

//           <button
//             type="button"
//             onClick={addCategory}
//             className="bg-gray-200 px-3 rounded"
//           >
//             +
//           </button>
//         </div>

//         <button className="bg-red-500 text-white px-4 py-2 rounded w-full">
//           {editId ? "Update Product" : "Add Product"}
//         </button>
//       </form>

//       {/* LIST */}
//       <div className="grid md:grid-cols-2 gap-4">
//         {products.map((p) => (
//           <div key={p.id} className="bg-white p-4 rounded-xl shadow flex justify-between">
//             <div>
//               <p className="font-bold">{p.name}</p>
//               <p>₹{p.price}</p>
//               <p className="text-sm">{p.category}</p>
//             </div>

//             <div className="flex flex-col gap-2">
//               <button
//                 onClick={() => {
//                   setForm(p);
//                   setEditId(p.id);
//                 }}
//                 className="bg-blue-500 text-white px-3 py-1 rounded"
//               >
//                 Edit
//               </button>

//               <button
//                 onClick={() => handleDelete(p.id)}
//                 className="bg-red-500 text-white px-3 py-1 rounded"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ================= ORDERS ================= */

// function OrdersPanel() {
//   const [orders, setOrders] = useState([]);

//   const fetchOrders = async () => {
//     const data = await getDocs(collection(db, "orders"));
//     setOrders(data.docs.map(d => ({ ...d.data(), id: d.id })));
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   const updateStatus = async (id, status) => {
//     await updateDoc(doc(db, "orders", id), { status });
//     fetchOrders();
//   };

//   return (
//     <div className="space-y-4">
//       {orders.map((o) => (
//         <div key={o.id} className="bg-white p-4 rounded-xl shadow space-y-3">
//           <div className="flex justify-between">
//             <p className="font-bold">#{o.id.slice(-6)}</p>
//             <p className="text-red-500 font-bold">₹{o.total}</p>
//           </div>

//           <p className="text-sm">{o.address}</p>

//           {/* Items */}
//           {o.items?.map((i, idx) => (
//             <p key={idx} className="text-sm">
//               {i.name} × {i.qty}
//             </p>
//           ))}

//           {/* Status Buttons */}
//           <div className="flex flex-wrap gap-2">
//             {STATUS.map((s) => (
//               <button
//                 key={s}
//                 onClick={() => updateStatus(o.id, s)}
//                 className={`px-3 py-1 rounded text-xs ${
//                   o.status === s
//                     ? "bg-red-500 text-white"
//                     : "bg-gray-200"
//                 }`}
//               >
//                 {s}
//               </button>
//             ))}
//           </div>

//           {/* Call */}
//           {o.phone && (
//             <a
//               href={`tel:${o.phone}`}
//               className="block bg-green-500 text-white text-center py-2 rounded"
//             >
//               📞 Call Customer
//             </a>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }















import { Outlet, Link, useLocation } from "react-router-dom";

export default function AdminDashboardt() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* SIDEBAR */}
      <div className="w-64 bg-gray-900 text-white p-6 hidden md:block">
        <h1 className="text-2xl font-black mb-8">FreshCuts Admin</h1>

        <nav className="space-y-3">
          <Link
            to="/admin/products"
            className={`block px-4 py-2 rounded-lg font-semibold ${
              location.pathname.includes("products")
                ? "bg-red-500"
                : "hover:bg-gray-800"
            }`}
          >
            📦 Products
          </Link>

          <Link
            to="/admin/orders"
            className={`block px-4 py-2 rounded-lg font-semibold ${
              location.pathname.includes("orders")
                ? "bg-red-500"
                : "hover:bg-gray-800"
            }`}
          >
            🧾 Orders
          </Link>
        </nav>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 p-6 bg-white">
        <Outlet />
      </div>

    </div>
  );
}