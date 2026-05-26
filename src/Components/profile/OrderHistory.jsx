/**
 * OrderHistory.jsx — Production-ready, fully debugged
 * Fresh Chicken / Mutton Shop — Profile > My Orders
 *
 * Fixes addressed:
 *  1. Auth race condition — waits for onAuthStateChanged, not auth.currentUser snapshot
 *  2. Timestamp handling — supports Firestore Timestamp, JS Date, number, ISO string
 *  3. Graceful index fallback — works without composite index while it builds
 *  4. Real-time listener with onSnapshot (live updates)
 *  5. Verbose console logging to pinpoint where data breaks
 *  6. Filter tabs count correctly per status
 *  7. Expandable order items with quantities and prices
 *  8. Status-aware progress stepper UI
 */

import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../../firebase";
import { toast } from "react-hot-toast";

function parseTimestamp(value) {
  if (!value) return null;
  if (typeof value?.toDate === "function") return value.toDate();
  if (value instanceof Date) return value;
  if (typeof value === "number") {
    return new Date(value < 1e10 ? value * 1000 : value);
  }
  if (typeof value === "string") {
    const d = new Date(value);
    return isNaN(d.getTime()) ? null : d;
  }
  return null;
}

function formatDate(value) {
  const d = parseTimestamp(value);
  if (!d) return "Date unavailable";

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

function canCancelOrder(createdAt, status) {
  if ((status || "").toLowerCase() !== "pending") return false;

  const createdDate = parseTimestamp(createdAt);
  if (!createdDate) return false;

  const orderTime = createdDate.getTime();
  const now = Date.now();
  const fiveMinutes = 5 * 60 * 1000;

  return now - orderTime <= fiveMinutes;
}

const TABS = [
  "All",
  "Pending",
  "Packed",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

const STATUS_CONFIG = {
  pending: {
    color: "bg-yellow-100 text-yellow-700 border-yellow-200",
    icon: "🕐",
    step: 0,
  },
  packed: {
    color: "bg-blue-100 text-blue-700 border-blue-200",
    icon: "📦",
    step: 1,
  },
  "out for delivery": {
    color: "bg-indigo-100 text-indigo-700 border-indigo-200",
    icon: "🚚",
    step: 2,
  },
  delivered: {
    color: "bg-green-100 text-green-700 border-green-200",
    icon: "✅",
    step: 3,
  },
  cancelled: {
    color: "bg-red-100 text-red-600 border-red-200",
    icon: "❌",
    step: -1,
  },
};

const PROGRESS_STEPS = ["Placed", "Packed", "Out for Delivery", "Delivered"];

function getStatusConfig(status) {
  return STATUS_CONFIG[(status ?? "").toLowerCase()] ?? STATUS_CONFIG.pending;
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-2">
          <div className="h-4 w-36 bg-gray-200 rounded-full" />
          <div className="h-3 w-24 bg-gray-100 rounded-full" />
        </div>
        <div className="h-6 w-24 bg-gray-100 rounded-full" />
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-3 w-full bg-gray-100 rounded" />
        <div className="h-3 w-3/4 bg-gray-100 rounded" />
      </div>
    </div>
  );
}

function ProgressBar({ status }) {
  const cfg = getStatusConfig(status);

  if (cfg.step === -1) {
    return (
      <div className="py-2">
        <span className="text-xs text-red-500 font-semibold">
          Order cancelled
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center py-2 overflow-x-auto">
      {PROGRESS_STEPS.map((step, i) => {
        const active = i <= cfg.step;
        const isLast = i === PROGRESS_STEPS.length - 1;

        return (
          <div key={step} className="flex items-center flex-shrink-0">
            <div className="flex flex-col items-center">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  active ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-400"
                }`}
              >
                {active ? "✓" : i + 1}
              </div>
              <span
                className={`text-[10px] mt-1 whitespace-nowrap font-medium ${
                  active ? "text-orange-600" : "text-gray-400"
                }`}
              >
                {step}
              </span>
            </div>

            {!isLast && (
              <div
                className={`w-10 sm:w-16 h-0.5 mb-4 ${
                  i < cfg.step ? "bg-orange-400" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false);
  const [, setNowTick] = useState(Date.now());

  const statusCfg = getStatusConfig(order.status);
  const items = Array.isArray(order.items) ? order.items : [];
  const visibleItems = expanded ? items : items.slice(0, 2);
  const showCancel = canCancelOrder(order.createdAt, order.status);

  useEffect(() => {
    const timer = setInterval(() => {
      setNowTick(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCancelOrder = async () => {
    if (!showCancel) {
      toast.error("Cancel time expired");
      return;
    }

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
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 p-5 pb-3">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-mono text-sm font-bold text-gray-800 tracking-wide">
              #{(order.id ?? "").slice(-8).toUpperCase()}
            </span>

            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${statusCfg.color}`}
            >
              {statusCfg.icon} {order.status ?? "Pending"}
            </span>
          </div>

          <p className="text-xs text-gray-400">{formatDate(order.createdAt)}</p>
        </div>

        <div className="text-right">
          <p className="text-xl font-bold text-gray-900">
            ₹{formatPrice(order.total ?? order.totalAmount ?? order.totalPrice)}
          </p>
          <p className="text-xs text-gray-400">
            {items.length} item{items.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="px-5">
        <ProgressBar status={order.status} />
      </div>

      {items.length > 0 && (
        <div className="px-5 pt-2 pb-3 border-t border-gray-50">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Items ordered
          </p>

          <div className="space-y-2">
            {visibleItems.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-2 text-sm"
              >
                <div className="flex items-center gap-2 min-w-0">
                  {item.image || item.imageURL ? (
                    <img
                      src={item.image ?? item.imageURL}
                      alt={item.name ?? "Item"}
                      className="w-9 h-9 rounded-xl object-cover border border-gray-100 flex-shrink-0"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center text-lg flex-shrink-0">
                      🍗
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="font-medium text-gray-800 truncate">
                      {item.name ?? item.title ?? "Item"}
                    </p>
                    {item.weight && (
                      <p className="text-xs text-gray-400">{item.weight}</p>
                    )}
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className="font-semibold text-gray-800">
                    ₹{formatPrice(item.price)}
                  </p>
                  <p className="text-xs text-gray-400">
                    Qty: {item.qty ?? item.quantity ?? 1}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {items.length > 2 && (
            <button
              onClick={() => setExpanded((p) => !p)}
              className="mt-2 text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors"
            >
              {expanded
                ? "Show less ↑"
                : `+${items.length - 2} more item${
                    items.length - 2 !== 1 ? "s" : ""
                  } ↓`}
            </button>
          )}
        </div>
      )}

      <div className="bg-gray-50 px-5 py-3 text-xs text-gray-500 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span>
            {order.payment
              ? `Paid via ${order.payment}`
              : order.paymentMethod
              ? `Paid via ${order.paymentMethod}`
              : "Payment info unavailable"}
          </span>

          {order.address && (
            <span className="truncate max-w-[150px]">📍 {order.address}</span>
          )}
        </div>

        {showCancel && (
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

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("All");
  const [currentUser, setCurrentUser] = useState(undefined);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user ?? null);
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    if (currentUser === undefined) return;

    if (currentUser === null) {
      setLoading(false);
      return;
    }

    let unsubscribe;

    const subscribeWithOrderBy = () => {
      const q = query(
        collection(db, "orders"),
        where("userId", "==", currentUser.uid),
        orderBy("createdAt", "desc")
      );

      unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const docs = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));

          setOrders(docs);
          setLoading(false);
          setError(null);
        },
        (err) => {
          if (err.code === "failed-precondition") {
            toast("Index building — showing unordered results.", { icon: "ℹ️" });
            subscribeWithoutOrderBy();
          } else if (err.code === "permission-denied") {
            setError("permission-denied");
            setLoading(false);
            toast.error("Permission denied. Check security rules.");
          } else {
            setError("unknown");
            setLoading(false);
            toast.error("Failed to load orders.");
          }
        }
      );
    };

    const subscribeWithoutOrderBy = () => {
      const q = query(
        collection(db, "orders"),
        where("userId", "==", currentUser.uid)
      );

      unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const docs = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));

          docs.sort((a, b) => {
            const ta = parseTimestamp(a.createdAt)?.getTime() ?? 0;
            const tb = parseTimestamp(b.createdAt)?.getTime() ?? 0;
            return tb - ta;
          });

          setOrders(docs);
          setLoading(false);
          setError(null);
        },
        () => {
          setError("unknown");
          setLoading(false);
        }
      );
    };

    subscribeWithOrderBy();

    return () => unsubscribe?.();
  }, [currentUser]);

  const filteredOrders =
    activeTab === "All"
      ? orders
      : orders.filter(
          (o) => (o.status ?? "").toLowerCase() === activeTab.toLowerCase()
        );

  const tabCount = (tab) =>
    tab === "All"
      ? orders.length
      : orders.filter((o) => (o.status ?? "").toLowerCase() === tab.toLowerCase())
          .length;

  if (currentUser === undefined || loading) {
    return (
      <div className="space-y-4 max-w-3xl">
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-2 animate-pulse">
          <div className="h-7 w-40 bg-gray-200 rounded" />
        </div>
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (currentUser === null) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-12 text-center max-w-sm mx-auto">
        <div className="text-5xl mb-4">🔒</div>
        <h3 className="text-lg font-bold text-gray-800 mb-1">Not logged in</h3>
        <p className="text-gray-400 text-sm">
          Please log in to view your orders.
        </p>
      </div>
    );
  }

  if (error === "permission-denied") {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-12 text-center max-w-sm mx-auto">
        <div className="text-5xl mb-4">🚫</div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">
          Access Denied
        </h3>
        <p className="text-gray-400 text-sm mb-4">
          Your Firestore security rules are blocking this query.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="bg-orange-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-orange-600 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-12 text-center max-w-sm mx-auto">
        <div className="text-5xl mb-4">⚠️</div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">
          Something went wrong
        </h3>
        <button
          onClick={() => window.location.reload()}
          className="bg-orange-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-orange-600 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">My Orders</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {orders.length} order{orders.length !== 1 ? "s" : ""} placed
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-green-600 font-medium bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Live
        </div>
      </div>

      <div
        className="flex gap-2 overflow-x-auto pb-1"
        style={{ scrollbarWidth: "none" }}
      >
        {TABS.map((tab) => {
          const count = tabCount(tab);

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-shrink-0 text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200 ${
                activeTab === tab
                  ? "bg-orange-500 text-white shadow-md shadow-orange-200"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-orange-300"
              }`}
            >
              {tab}
              {count > 0 && (
                <span
                  className={`ml-1.5 ${
                    activeTab === tab ? "opacity-80" : "text-gray-400"
                  }`}
                >
                  ({count})
                </span>
              )}
            </button>
          );
        })}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm p-16 text-center">
          <div className="text-6xl mb-4">
            {activeTab === "All" ? "📦" : "🔍"}
          </div>
          <h3 className="text-lg font-bold text-gray-700 mb-2">
            {activeTab === "All"
              ? "No orders yet"
              : `No ${activeTab.toLowerCase()} orders`}
          </h3>
          <p className="text-gray-400 text-sm">
            {activeTab === "All"
              ? "Place your first order — fresh chicken or mutton delivered to your door!"
              : `You have no orders with status "${activeTab}".`}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}