import React, { useState } from "react";

import api from "../services/api";

import {
  useNavigate,
  Link,
} from "react-router-dom";

import { toast } from "react-toastify";

import {
  useDispatch,
} from "react-redux";

import {
  loginSuccess,
} from "../redux/slices/authSlice";

const Register = () => {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");



  // =========================
  // REGISTER
  // =========================

  const handleRegister =
    async (e) => {

      e.preventDefault();



      //  PASSWORD CHECK

      if (
        password !==
        confirmPassword
      ) {

        toast.error(
          "Passwords do not match ❌",
          {
            autoClose: 1000,
          }
        );

        return;
      }



      try {

        //  CHECK EMAIL EXISTS

        const res =
          await api.get("/users");

        const existingUser =
          res.data.find(
            (user) =>
              user.email === email
          );

        if (existingUser) {

          toast.error(
            "Email already exists ❌",
            {
              autoClose: 1000,
            }
          );

          return;
        }



        //  CREATE USER

        const newUser = {

          name,

          email,

          password,
        };

        const response =
          await api.post(
            "/users",
            newUser
          );



        //  AUTO LOGIN

        dispatch(
          loginSuccess(
            response.data
          )
        );



        //  SUCCESS TOAST

        toast.success(
          "Account Created Successfully 🎉",
          {
            autoClose: 1000,
          }
        );



        //  REDIRECT HOME

        navigate("/");



      } catch (error) {

        console.log(error);
      }
    };



  return (

    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <form
        onSubmit={handleRegister}
        className="w-[400px] bg-white p-6 rounded-xl shadow"
      >

        <h1 className="text-3xl font-bold text-center mb-5">

          Register

        </h1>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
          className="w-full border p-3 mb-4 rounded"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          className="w-full border p-3 mb-4 rounded"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          className="w-full border p-3 mb-4 rounded"
          required
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(
              e.target.value
            )
          }
          className="w-full border p-3 mb-4 rounded"
          required
        />

        <button className="bg-black text-white w-full py-3 rounded hover:bg-gray-800">

          Register

        </button>

        <p className="mt-4 text-center">

          Already have an account?

          <Link
            to="/login"
            className="text-blue-500 ml-2"
          >
            Login
          </Link>

        </p>

      </form>

    </div>
  );
};

export default Register;