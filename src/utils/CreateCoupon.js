// admin/CreateCoupon.jsx
// Simple admin form to create Firestore coupon documents

import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

const DEFAULT_FORM = {
  code:          "",
  discountType:  "percent",
  value:         "",
  expiryDate:    "",
  minOrderValue: "",
  maxDiscount:   "",
  usageLimit:    "",
  isActive:      true,
};

export default function CreateCoupon() {
  const [form, setForm]       = useState(DEFAULT_FORM);
  const [saving, setSaving]   = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError]     = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Basic validation
    if (!form.code.trim())          return setError("Coupon code is required.");
    if (!form.value || +form.value <= 0) return setError("Discount value must be > 0.");
    if (!form.expiryDate)           return setError("Expiry date is required.");
    if (form.discountType === "percent" && +form.value > 100)
      return setError("Percent discount cannot exceed 100.");

    setSaving(true);
    try {
      await addDoc(collection(db, "coupons"), {
        code:          form.code.trim().toUpperCase(),
        discountType:  form.discountType,
        value:         parseFloat(form.value),
        expiryDate:    Timestamp.fromDate(new Date(form.expiryDate)),
        minOrderValue: form.minOrderValue ? parseFloat(form.minOrderValue) : 0,
        maxDiscount:   form.maxDiscount   ? parseFloat(form.maxDiscount)   : null,
        usageLimit:    form.usageLimit    ? parseInt(form.usageLimit, 10)  : null,
        usedCount:     0,
        usedBy:        [],
        isActive:      form.isActive,
        createdAt:     Timestamp.now(),
      });
      setSuccess(`Coupon "${form.code.toUpperCase()}" created successfully!`);
      setForm(DEFAULT_FORM);
    } catch (err) {
      console.error(err);
      setError("Failed to create coupon. Check Firestore permissions.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full px-3 py-2 border-2 border-gray-200 rounded-xl text-sm font-semibold focus:border-red-400 outline-none transition-all";
  const labelClass = "block text-xs font-bold text-gray-600 uppercase tracking-wide mb-1";

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded-2xl shadow-sm border border-gray-100 my-10">
      <h2 className="text-2xl font-black text-gray-900 mb-6">🏷️ Create Coupon</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Code */}
        <div>
          <label className={labelClass}>Coupon Code *</label>
          <input name="code" value={form.code} onChange={handleChange}
            placeholder="e.g. FRESH20" className={inputClass} />
        </div>

        {/* Discount Type + Value */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Discount Type *</label>
            <select name="discountType" value={form.discountType} onChange={handleChange}
              className={inputClass}>
              <option value="percent">Percent (%)</option>
              <option value="fixed">Fixed (₹)</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Value *</label>
            <input name="value" type="number" min="0" value={form.value} onChange={handleChange}
              placeholder={form.discountType === "percent" ? "e.g. 20" : "e.g. 50"}
              className={inputClass} />
          </div>
        </div>

        {/* Expiry */}
        <div>
          <label className={labelClass}>Expiry Date *</label>
          <input name="expiryDate" type="datetime-local" value={form.expiryDate}
            onChange={handleChange} className={inputClass} />
        </div>

        {/* Min Order + Max Discount */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Min Order (₹)</label>
            <input name="minOrderValue" type="number" min="0" value={form.minOrderValue}
              onChange={handleChange} placeholder="e.g. 299" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Max Discount (₹)</label>
            <input name="maxDiscount" type="number" min="0" value={form.maxDiscount}
              onChange={handleChange} placeholder="Optional cap" className={inputClass} />
          </div>
        </div>

        {/* Usage Limit */}
        <div>
          <label className={labelClass}>Usage Limit (total uses)</label>
          <input name="usageLimit" type="number" min="1" value={form.usageLimit}
            onChange={handleChange} placeholder="Leave blank for unlimited"
            className={inputClass} />
        </div>

        {/* Active toggle */}
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input name="isActive" type="checkbox" checked={form.isActive}
            onChange={handleChange} className="w-4 h-4 accent-red-500" />
          <span className="text-sm font-semibold text-gray-700">Coupon is Active</span>
        </label>

        {/* Feedback */}
        {error   && <p className="text-red-500 text-sm font-semibold">⚠️ {error}</p>}
        {success && <p className="text-emerald-600 text-sm font-semibold">✅ {success}</p>}

        <button type="submit" disabled={saving}
          className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 disabled:opacity-60 text-white font-black py-3 rounded-2xl text-sm shadow-lg transition-all hover:scale-[1.01]">
          {saving ? "Creating..." : "Create Coupon"}
        </button>
      </form>
    </div>
  );
}