import React, { useState } from "react";

import api from "../services/api";

import { useDispatch } from "react-redux";

import {
  loginSuccess,
} from "../redux/slices/authSlice";

import {
  setCart,
} from "../redux/slices/cartSlice";

import {
  setWishlist,
} from "../redux/slices/wishlistSlice";

import {
  setOrders,
} from "../redux/slices/orderSlice";

import {
  useNavigate,
  Link,
} from "react-router-dom";

import { toast } from "react-toastify";

const Login = () => {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");



  // =========================
  // LOGIN
  // =========================

  const handleLogin =
    async (e) => {

      e.preventDefault();

      try {

        //  users fetch

        const res =
          await api.get("/users");

        const user =
          res.data.find(
            (item) =>
              item.email.trim() ===
                email.trim() &&
              item.password.trim() ===
                password.trim()
          );



        // =========================
        // SUCCESS LOGIN
        // =========================

        if (user) {

          //  auth update

          dispatch(
            loginSuccess(user)
          );



          //  cart fetch

          const cartRes =
            await api.get(
              `/cart?userId=${user.id}`
            );

          dispatch(
            setCart(
              cartRes.data
            )
          );



          //  wishlist fetch

          const wishlistRes =
            await api.get(
              `/wishlist?userId=${user.id}`
            );

          dispatch(
            setWishlist(
              wishlistRes.data
            )
          );



          //  orders fetch

          const ordersRes =
            await api.get(
              `/orders?userId=${user.id}`
            );

          dispatch(
            setOrders(
              ordersRes.data
            )
          );



          //  toast

          toast.success(
            "Login Successful 🔥",
            {
              autoClose: 1000,
            }
          );



          //  navigate LAST

          navigate("/");



        } else {

          // ❌ invalid

          toast.error(
            "Invalid Credentials ❌",
            {
              autoClose: 1000,
            }
          );
        }

      } catch (error) {

        console.log(error);
      }
    };



  return (

    <div className="flex justify-center items-center h-screen bg-gray-100">

      <form
        onSubmit={handleLogin}
        autoComplete="off"
        className="w-[400px] bg-white border p-6 rounded-xl shadow"
      >

        <h1 className="text-3xl font-bold mb-5 text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          autoComplete="off"
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          className="w-full border p-3 mb-4 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          autoComplete="new-password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          className="w-full border p-3 mb-4 rounded"
        />

        <button className="bg-black text-white w-full py-3 rounded hover:bg-gray-800">

          Login

        </button>

        <p className="mt-4 text-center">

          No account?

          <Link
            to="/register"
            className="text-blue-500 ml-2"
          >
            Register
          </Link>

        </p>

      </form>

    </div>
  );
};

export default Login;