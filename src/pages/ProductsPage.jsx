import { useEffect, useState } from "react";
import { db, storage } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["Chicken", "Mutton"]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    imageFile: null,
    category: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const data = await getDocs(collection(db, "products"));
    setProducts(data.docs.map(d => ({ ...d.data(), id: d.id })));
  };

  const uploadImage = async (file) => {
    const storageRef = ref(storage, `products/${Date.now()}-${file.name}`);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let imageUrl = "";

    if (form.imageFile) {
      imageUrl = await uploadImage(form.imageFile);
    }

    const payload = {
      name: form.name,
      price: Number(form.price),
      category: form.category,
      image: imageUrl,
      emoji: "🍗",
      tag: "Fresh",
      tagColor: "bg-green-500",
      desc: "Fresh & hygienic meat",
      rating: 4.7,
      reviews: 100,
      originalPrice: Number(form.price) + 50,
      weight: "500g"
    };

    if (editId) {
      await updateDoc(doc(db, "products", editId), payload);
      setEditId(null);
    } else {
      await addDoc(collection(db, "products"), payload);
    }

    setForm({ name: "", price: "", imageFile: null, category: "" });
    fetchProducts();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "products", id));
    fetchProducts();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow space-y-3">

        <input
          className="w-full border p-2"
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="w-full border p-2"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          type="file"
          onChange={(e) =>
            setForm({ ...form, imageFile: e.target.files[0] })
          }
        />

        <select
          className="w-full border p-2"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="">Select Category</option>
          {categories.map((c, i) => (
            <option key={i}>{c}</option>
          ))}
        </select>

        <button className="bg-red-500 text-white px-4 py-2 w-full">
          {editId ? "Update Product" : "Add Product"}
        </button>
      </form>

      {/* LIST */}
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white p-4 shadow rounded flex justify-between">
            <div>
              <p className="font-bold">{p.name}</p>
              <p>₹{p.price}</p>
              <p className="text-sm">{p.category}</p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  setForm(p);
                  setEditId(p.id);
                }}
                className="bg-blue-500 text-white px-2 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(p.id)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}