
import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import {
  useEffect,
  useState,
} from "react";

import {
  useDispatch,
} from "react-redux";

import api from "./services/api";

import {
  setCart,
} from "./redux/slices/cartSlice";

import {
  setWishlist,
} from "./redux/slices/wishlistSlice";

import {
  setOrders,
} from "./redux/slices/orderSlice";

import Home from "./pages/Home";

import Cart from "./pages/Cart";

import Login from "./pages/Login";

import Navbar from "./components/Navbar";

import Register from "./pages/Register";

import ProtectedRoute from "./routes/ProtectedRoute";

import Checkout from "./pages/Checkout";

import Orders from "./pages/Orders";

import ProductDetails from "./pages/ProductDetails";

import Wishlist from "./pages/Wishlist";

// Newly Added

import OrderSuccess from "./pages/OrderSuccess";

import PublicRoute from "./routes/PublicRoute";

import LoginTask from "./pages/LoginTask";

function App() {

  const dispatch = useDispatch();

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const fetchUserData =
      async () => {

        const user = JSON.parse(
          localStorage.getItem("user")
        );

        // ❌ user இல்லனா loading false
        if (!user) {

          setLoading(false);

          return;
        }

        try {

          //  CART
          const cartRes =
            await api.get(
              `/cart?userId=${user.id}`
            );

          dispatch(
            setCart(
              cartRes.data
            )
          );

          //  WISHLIST
          const wishlistRes =
            await api.get(
              `/wishlist?userId=${user.id}`
            );

          dispatch(
            setWishlist(
              wishlistRes.data
            )
          );

          //  ORDERS
          const ordersRes =
            await api.get(
              `/orders?userId=${user.id}`
            );

          dispatch(
            setOrders(
              ordersRes.data
            )
          );

        } catch (error) {

          console.log(error);

        } finally {

          //  correct loading
          setLoading(false);
        }
      };

    fetchUserData();

  }, [dispatch]);



  //  Loading Screen
  if (loading) {

    return (
      <h2
        style={{
          textAlign: "center",
          marginTop: "50px",
        }}
      >
        Loading...
      </h2>
    );
  }

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/order-success"
          element={<OrderSuccess />}
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/product/:id"
          element={
            <ProductDetails />
          }
        />

        <Route
          path="/wishlist"
          element={
            <ProtectedRoute>
              <Wishlist />
            </ProtectedRoute>
          }
        />

        <Route 
            path="/LoginTask"
            element={<LoginTask/>}
        />
      </Routes>

    </BrowserRouter>
  );
}

export default App;