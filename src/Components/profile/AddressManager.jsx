import { useState, useEffect, useCallback } from "react";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
// import { db } from "../../firebase/config";
import { db } from "../../firebase";
const EMPTY_FORM = {
  label: "Home",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
};

const ADDRESS_LABELS = ["Home", "Work", "Other"];

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 animate-pulse">
      <div className="flex justify-between mb-3">
        <div className="h-5 w-16 bg-gray-200 rounded-full" />
        <div className="flex gap-2">
          <div className="h-8 w-16 bg-gray-100 rounded-lg" />
          <div className="h-8 w-16 bg-gray-100 rounded-lg" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-4 w-3/4 bg-gray-200 rounded" />
        <div className="h-4 w-1/2 bg-gray-100 rounded" />
      </div>
    </div>
  );
}

function AddressForm({ initial, onSave, onCancel, saving }) {
  const [form, setForm] = useState(initial || EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.line1.trim()) e.line1 = "Address line 1 is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.state.trim()) e.state = "State is required";
    if (!form.pincode.trim()) e.pincode = "Pincode is required";
    else if (!/^\d{6}$/.test(form.pincode)) e.pincode = "Enter a valid 6-digit pincode";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSave(form);
  };

  const Field = ({ name, label, placeholder, required, half }) => (
    <div className={half ? "sm:col-span-1" : "sm:col-span-2"}>
      <label className="block text-xs font-semibold text-gray-600 mb-1">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <input
        name={name}
        value={form[name]}
        onChange={(e) => { setForm((p) => ({ ...p, [name]: e.target.value })); setErrors((p) => ({ ...p, [name]: "" })); }}
        placeholder={placeholder}
        className={`w-full border rounded-xl px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-shadow ${errors[name] ? "border-red-400 bg-red-50" : "border-gray-200"}`}
      />
      {errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="bg-orange-50 border border-orange-100 rounded-2xl p-5 space-y-4">
      <h3 className="font-bold text-gray-800 text-sm">
        {initial ? "Edit Address" : "Add New Address"}
      </h3>

      {/* Label selector */}
      <div className="flex gap-2">
        {ADDRESS_LABELS.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setForm((p) => ({ ...p, label: l }))}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${form.label === l ? "bg-orange-500 text-white shadow" : "bg-white text-gray-600 border border-gray-200 hover:border-orange-300"}`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field name="line1" label="Address Line 1" placeholder="House / Flat no., Street" required />
        <Field name="line2" label="Address Line 2" placeholder="Area, Landmark (optional)" />
        <Field name="city" label="City" placeholder="e.g. Hyderabad" required half />
        <Field name="state" label="State" placeholder="e.g. Telangana" required half />
        <Field name="pincode" label="Pincode" placeholder="500001" required half />
        <Field name="country" label="Country" placeholder="India" half />
      </div>

      <div className="flex gap-3 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-white transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-colors disabled:opacity-60"
        >
          {saving && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
          {initial ? "Update" : "Save Address"}
        </button>
      </div>
    </form>
  );
}

const LABEL_ICONS = {
  Home: "🏠",
  Work: "🏢",
  Other: "📍",
};

export default function AddressManager({ user }) {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const addressesRef = collection(db, "users", user.uid, "addresses");

  const fetchAddresses = useCallback(async () => {
    try {
      const snap = await getDocs(addressesRef);
      setAddresses(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      setError("Failed to load addresses.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user.uid]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { fetchAddresses(); }, [fetchAddresses]);

  const handleSave = async (form) => {
    setSaving(true);
    setError("");
    try {
      if (editingAddress) {
        await updateDoc(doc(db, "users", user.uid, "addresses", editingAddress.id), form);
      } else {
        await addDoc(addressesRef, { ...form, createdAt: serverTimestamp() });
      }
      setShowForm(false);
      setEditingAddress(null);
      await fetchAddresses();
    } catch (err) {
      setError("Failed to save address.");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this address?")) return;
    setDeletingId(id);
    try {
      await deleteDoc(doc(db, "users", user.uid, "addresses", id));
      setAddresses((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      setError("Failed to delete address.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Saved Addresses</h1>
          <p className="text-sm text-gray-400 mt-0.5">{addresses.length} address{addresses.length !== 1 ? "es" : ""} saved</p>
        </div>
        {!showForm && !editingAddress && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-orange-200 hover:-translate-y-0.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New
          </button>
        )}
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      )}

      {/* Add Form */}
      {showForm && (
        <AddressForm
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
          saving={saving}
        />
      )}

      {/* Address List */}
      <div className="space-y-4">
        {loading ? (
          Array.from({ length: 2 }).map((_, i) => <SkeletonCard key={i} />)
        ) : addresses.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-5xl mb-4">📍</div>
            <h3 className="text-lg font-bold text-gray-700 mb-1">No Addresses Yet</h3>
            <p className="text-gray-400 text-sm mb-5">Add a delivery address to get started</p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-orange-500 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-orange-600 transition-colors"
            >
              Add Address
            </button>
          </div>
        ) : (
          addresses.map((addr) =>
            editingAddress?.id === addr.id ? (
              <AddressForm
                key={addr.id}
                initial={addr}
                onSave={handleSave}
                onCancel={() => setEditingAddress(null)}
                saving={saving}
              />
            ) : (
              <div
                key={addr.id}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 hover:shadow-xl transition-shadow duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg">{LABEL_ICONS[addr.label] || "📍"}</span>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      addr.label === "Home" ? "bg-green-100 text-green-700" :
                      addr.label === "Work" ? "bg-blue-100 text-blue-700" :
                      "bg-gray-100 text-gray-600"
                    }`}>
                      {addr.label || "Other"}
                    </span>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() => setEditingAddress(addr)}
                      className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg text-orange-600 border border-orange-200 hover:bg-orange-50 transition-colors font-semibold"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(addr.id)}
                      disabled={deletingId === addr.id}
                      className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg text-red-500 border border-red-200 hover:bg-red-50 transition-colors font-semibold disabled:opacity-50"
                    >
                      {deletingId === addr.id ? (
                        <div className="w-3.5 h-3.5 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      )}
                      Delete
                    </button>
                  </div>
                </div>
                <div className="text-gray-700 text-sm leading-relaxed">
                  <p className="font-medium">{addr.line1}</p>
                  {addr.line2 && <p className="text-gray-500">{addr.line2}</p>}
                  <p className="text-gray-500">
                    {[addr.city, addr.state, addr.pincode].filter(Boolean).join(", ")}
                  </p>
                  <p className="text-gray-400">{addr.country}</p>
                </div>
              </div>
            )
          )
        )}
      </div>
    </div>
  );
}