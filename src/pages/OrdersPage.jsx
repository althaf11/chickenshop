import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  doc,
  updateDoc,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";

const STATUS = [
  "Pending",
  "Packed",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const orderList = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));

      setOrders(orderList);
    });

    return () => unsubscribe();
  }, []);

  const updateStatus = async (id, status) => {
    await updateDoc(doc(db, "orders", id), { status });
  };

  return (
    <div className="p-4 md:p-6 space-y-4">
      <h1 className="text-2xl font-black text-gray-900">
        🧾 Orders Management
      </h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">No orders found</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div
              key={o.id}
              className={`bg-white p-4 rounded-xl shadow space-y-3 border ${
                o.status === "Cancelled" ? "opacity-70 border-red-300" : ""
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-black text-gray-800">#{o.id.slice(-6)}</p>
                  <p
                    className={`text-xs font-bold mt-1 ${
                      o.status === "Cancelled"
                        ? "text-red-500"
                        : "text-green-600"
                    }`}
                  >
                    {o.status}
                  </p>
                </div>

                <p className="text-red-500 font-black text-lg">₹{o.total}</p>
              </div>

              <p className="text-sm text-gray-600">📍 {o.address}</p>

              {o.phone && (
                <p className="text-sm text-gray-600">📞 {o.phone}</p>
              )}

              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="font-bold text-sm mb-2">Items:</p>

                {o.items?.map((i, idx) => (
                  <p key={idx} className="text-sm text-gray-700">
                    🍗 {i.name} × {i.qty}
                  </p>
                ))}
              </div>

              {o.status !== "Cancelled" ? (
                <div className="flex flex-wrap gap-2">
                  {STATUS.filter((s) => s !== "Cancelled").map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(o.id, s)}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                        o.status === s
                          ? "bg-red-500 text-white"
                          : "bg-gray-200 hover:bg-gray-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="bg-red-50 border border-red-200 text-red-600 text-sm font-bold p-3 rounded-lg">
                  ❌ This order was cancelled by customer
                </div>
              )}

              {o.phone && (
                <a
                  href={`tel:${o.phone}`}
                  className="block bg-green-500 hover:bg-green-600 text-white text-center py-2 rounded-lg font-bold transition"
                >
                  📞 Call Customer
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}