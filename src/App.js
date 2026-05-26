// import { useState } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./Components/Navbar";
// import Home from "./pages/Home";
// import Cart from "./pages/Cart";
// import Orders from "./pages/Orders";
// import { db } from "./firebase";
// import { collection, addDoc } from "firebase/firestore";

// function App() {
//   const [cart, setCart] = useState([]);

//   const addToCart = (p) => setCart([...cart, p]);

//   const placeOrder = async (type) => {
//     const total = cart.reduce((a, b) => a + b.price, 0);

//     await addDoc(collection(db, "orders"), {
//       items: cart,
//       total,
//       status: "Pending",
//       payment: type
//     });

//     alert("Order placed!");
//     setCart([]);
//   };

//   return (
//     <BrowserRouter>
//       {/* <Navbar cart={cart} /> */}
//       <Routes>
//         <Route path="/" element={<Home addToCart={addToCart} />} />
//         <Route path="/cart" element={<Cart cart={cart} placeOrder={placeOrder} />} />
//         <Route path="/orders" element={<Orders />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

// import { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./Components/Navbar";
// import Home from "./pages/Home";
// import Cart from "./pages/Cart";
// import Orders from "./pages/Orders";
// // import AdminProducts from "./pages/AdminDashboard";
// import AuthPage from "./pages/AuthPage";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth } from "./firebase";
// import ProductsPage from "./pages/ProductsPage";
// import OrdersPage from "./pages/OrdersPage";
// import AdminDashboardt from "./pages/AdminDashboard";
// import { Toaster } from "react-hot-toast";
// import Profile from "./pages/Profile";


// export default function App() {
//   const [cart, setCart] = useState([]);

// onAuthStateChanged(auth, (user) => {
//   if (user) {
//     console.log("User Logged In:", user.email);
//   } else {
//     console.log("User Logged Out");
//   }
// });

// const updateCart = (product, delta) => {
//   setCart(prev => {
//     const existing = prev.find(item => item.id === product.id);

//     if (existing) {
//       return prev
//         .map(item =>
//           item.id === product.id
//             ? { ...item, qty: item.qty + delta }
//             : item
//         )
//         .filter(item => item.qty > 0);
//     } else {
//       if (delta > 0) {
//         return [...prev, { ...product, qty: 1 }];
//       }
//       return prev;
//     }
//   });
// };

//   const removeFromCart = (id) => {
//     setCart((prev) => prev.filter((i) => i.id !== id));
//   };

//   const updateQty = (id, delta) => {
//     setCart((prev) =>
//       prev
//         .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
//         .filter((i) => i.qty > 0)
//     );
//   };

//   const clearCart = () => setCart([]);

//   const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

//   return (
//     <Router>
//        <Toaster position="top-center" />
//       <div className="min-h-screen bg-[#f8f5f0]" style={{ fontFamily: "'Nunito', 'Segoe UI', sans-serif" }}>
//         <Navbar cartCount={cartCount} />
//         <Routes>
//           <Route path="/" element={<Home updateCart={updateCart} cart={cart} />} />
         
//           <Route
//             path="/cart"
//             element={
//               <Cart
//                 cart={cart}
//                 removeFromCart={removeFromCart}
//                 updateQty={updateQty}
//                 clearCart={clearCart}
//               />
//             }

//           />
//           <Route path="/orders" element={<Orders />} />
//           <Route path="/admin" element={<AdminDashboardt />} >
//           <Route path="products" element={<ProductsPage />} />
// <Route path="orders" element={<OrdersPage />} />
// </Route>
//           <Route path="/auth" element={<AuthPage />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
//           <Route path="/profile" element={<Profile/>} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }




import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { Toaster } from "react-hot-toast";

import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import AuthPage from "./pages/AuthPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProductsPage from "./pages/ProductsPage";
import OrdersPage from "./pages/OrdersPage";
import AdminDashboard from "./pages/AdminDashboard";
import Profile from "./pages/Profile";

import { auth } from "./firebase";

export default function App() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log("User Logged In:", user.email);
      } else {
        console.log("User Logged Out");
      }
    });

    return () => unsubscribe();
  }, []);

  const updateCart = (product, delta) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev
          .map((item) =>
            item.id === product.id
              ? { ...item, qty: item.qty + delta }
              : item
          )
          .filter((item) => item.qty > 0);
      }

      if (delta > 0) {
        return [...prev, { ...product, qty: 1 }];
      }

      return prev;
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <Router>
      <Toaster position="top-center" />

      <div
        className="min-h-screen bg-[#f8f5f0]"
        style={{ fontFamily: "'Nunito', 'Segoe UI', sans-serif" }}
      >
        <Navbar cartCount={cartCount} />

        <Routes>
          <Route
            path="/"
            element={<Home updateCart={updateCart} cart={cart} />}
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                removeFromCart={removeFromCart}
                updateQty={updateQty}
                clearCart={clearCart}
              />
            }
          />

          <Route path="/orders" element={<Profile />} />

          <Route path="/admin" element={<AdminDashboard />}>
            <Route index element={<ProductsPage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="orders" element={<OrdersPage />} />
          </Route>

          <Route path="/auth" element={<AuthPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}