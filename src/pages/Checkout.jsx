
import React, { useState } from "react";

import {
  useSelector,
  useDispatch,
} from "react-redux";

import {
  useNavigate,
} from "react-router-dom";

import api from "../services/api";

import {
  addOrder,
} from "../redux/slices/orderSlice";

import {
  clearCart,
} from "../redux/slices/cartSlice";

const Checkout = () => {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const { cartItems } = useSelector(
    (state) => state.cart
  );

  const { user } = useSelector(
    (state) => state.auth
  );



  // =========================
  // FORM STATE
  // =========================

  const [formData, setFormData] =
    useState({

      fullName:
        user?.name || "",

      phone: "",

      address: "",

      street: "",

      city: "",

      pincode: "",

      paymentMethod:
        "Cash on Delivery",
    });



  // =========================
  // TOTAL PRICE
  // =========================

  const totalPrice =
    cartItems.reduce(
      (total, item) =>
        total +
        item.price *
          item.quantity,
      0
    );



  // =========================
  // INPUT CHANGE
  // =========================

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };



  // =========================
  // PLACE ORDER
  // =========================

  const handlePlaceOrder =
    async (e) => {

      e.preventDefault();

      const newOrder = {

        userId: user.id,

        customerDetails:
          formData,

        items: cartItems,

        totalPrice,

        orderDate:
          new Date().toLocaleDateString(),

        status:
          "Order Placed",
      };



      try {

        //  SAVE ORDER

        const res =
          await api.post(
            "/orders",
            newOrder
          );



        //  REDUX UPDATE

        dispatch(
          addOrder(
            res.data
          )
        );



        //  DELETE CART ITEMS FROM DB

        const cartRes =
          await api.get(
            `/cart?userId=${user.id}`
          );

        for (const item of cartRes.data) {

          await api.delete(
            `/cart/${item.id}`
          );
        }



        //  CLEAR REDUX CART

        dispatch(clearCart());



        //  SUCCESS PAGE

        navigate(
          "/order-success"
        );

      } catch (error) {

        console.log(error);
      }
    };



  // return (

  //   <div className="min-h-screen bg-gray-100 p-5 flex justify-center">

  //     <form
  //       onSubmit={handlePlaceOrder}
  //       className="bg-white w-full max-w-2xl p-6 rounded-xl shadow"
  //     >

  //       <h1 className="text-3xl font-bold mb-6">

  //         Checkout

  //       </h1>



  //       {/* ADDRESS FORM */}

  //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

  //         <input
  //           type="text"
  //           name="fullName"
  //           placeholder="Full Name"
  //           value={formData.fullName}
  //           onChange={handleChange}
  //           className="border p-3 rounded"
  //           required
  //         />

  //         <input
  //           type="text"
  //           name="phone"
  //           placeholder="Phone Number"
  //           value={formData.phone}
  //           onChange={handleChange}
  //           className="border p-3 rounded"
  //           required
  //         />

  //         <input
  //           type="text"
  //           name="address"
  //           placeholder="Address"
  //           value={formData.address}
  //           onChange={handleChange}
  //           className="border p-3 rounded"
  //           required
  //         />

  //         <input
  //           type="text"
  //           name="street"
  //           placeholder="Street"
  //           value={formData.street}
  //           onChange={handleChange}
  //           className="border p-3 rounded"
  //           required
  //         />

  //         <input
  //           type="text"
  //           name="city"
  //           placeholder="City"
  //           value={formData.city}
  //           onChange={handleChange}
  //           className="border p-3 rounded"
  //           required
  //         />

  //         <input
  //           type="text"
  //           name="pincode"
  //           placeholder="Pincode"
  //           value={formData.pincode}
  //           onChange={handleChange}
  //           className="border p-3 rounded"
  //           required
  //         />

  //       </div>



  //       {/* PAYMENT */}

  //       <div className="mt-5">

  //         <h2 className="font-semibold mb-3 text-lg">

  //           Payment Method

  //         </h2>

  //         <select
  //           name="paymentMethod"
  //           value={
  //             formData.paymentMethod
  //           }
  //           onChange={handleChange}
  //           className="border p-3 rounded w-full"
  //         >

  //           <option>
  //             Cash on Delivery
  //           </option>

  //           <option>
  //             UPI
  //           </option>

  //           <option>
  //             Debit Card
  //           </option>

  //         </select>

  //       </div>



  //       {/* ORDER ITEMS */}

  //       <div className="mt-8">

  //         {cartItems.map((item) => (

  //           <div
  //             key={item.id}
  //             className="border p-4 rounded mb-4"
  //           >

  //             <h2 className="text-xl font-semibold">

  //               {item.name}

  //             </h2>

  //             <p>
  //               Quantity:
  //               {" "}
  //               {item.quantity}
  //             </p>

  //             <p>
  //               ₹
  //               {item.price *
  //                 item.quantity}
  //             </p>

  //           </div>

  //         ))}

  //       </div>



  //       {/* TOTAL */}

  //       <div className="bg-gray-100 p-4 rounded-lg mt-5">

  //         <h2 className="text-2xl font-bold">

  //           Total: ₹{totalPrice}

  //         </h2>

  //       </div>



  //       {/* BUTTON */}

  //       <button
  //         className="bg-black text-white w-full py-3 rounded-lg mt-6 hover:bg-gray-800"
  //       >

  //         Place Order

  //       </button>

  //     </form>

  //   </div>
  // );

  return (

  <div className="min-h-screen bg-gray-100 py-10 px-4">

    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

      {/* LEFT SIDE */}

      <form
        onSubmit={handlePlaceOrder}
        className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-lg"
      >

        <h1 className="text-4xl font-bold mb-8">
          Checkout
        </h1>

        {/* SHIPPING ADDRESS */}

        <div>

          <h2 className="text-2xl font-semibold mb-5">
            Shipping Address
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="border p-4 rounded-xl outline-none focus:ring-2 focus:ring-black"
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="border p-4 rounded-xl outline-none focus:ring-2 focus:ring-black"
              required
            />

            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              className="border p-4 rounded-xl outline-none focus:ring-2 focus:ring-black md:col-span-2"
              required
            />

            <input
              type="text"
              name="street"
              placeholder="Street"
              value={formData.street}
              onChange={handleChange}
              className="border p-4 rounded-xl outline-none focus:ring-2 focus:ring-black"
              required
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              className="border p-4 rounded-xl outline-none focus:ring-2 focus:ring-black"
              required
            />

            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={formData.pincode}
              onChange={handleChange}
              className="border p-4 rounded-xl outline-none focus:ring-2 focus:ring-black"
              required
            />

          </div>

        </div>

        {/* PAYMENT METHOD */}

        <div className="mt-10">

          <h2 className="text-2xl font-semibold mb-5">
            Payment Method
          </h2>

          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            className="border p-4 rounded-xl w-full outline-none focus:ring-2 focus:ring-black"
          >

            <option>
              Cash on Delivery
            </option>

            <option>
              UPI
            </option>

            <option>
              Debit Card
            </option>

          </select>

        </div>

        {/* PLACE ORDER BUTTON */}

        <button
          className="bg-black text-white w-full py-4 rounded-xl mt-10 text-lg font-semibold hover:bg-gray-800 transition"
        >

          Place Order

        </button>

      </form>

      {/* RIGHT SIDE */}

      <div className="bg-white p-6 rounded-2xl shadow-lg h-fit sticky top-24">

        <h2 className="text-2xl font-bold mb-6">
          Order Summary
        </h2>

        {/* PRODUCTS */}

        <div className="space-y-5">

          {cartItems.map((item) => (

            <div
              key={item.id}
              className="flex gap-4 border-b pb-4"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg"
              />

              <div className="flex-1">

                <h3 className="font-semibold text-lg">
                  {item.name}
                </h3>

                <p className="text-gray-500">
                  Qty: {item.quantity}
                </p>

                <p className="font-bold text-green-600 mt-1">
                  ₹
                  {item.price *
                    item.quantity}
                </p>

              </div>

            </div>

          ))}

        </div>

        {/* TOTAL */}

        <div className="mt-8 border-t pt-5">

          <div className="flex justify-between text-lg mb-3">

            <span>
              Subtotal
            </span>

            <span>
              ₹{totalPrice}
            </span>

          </div>

          <div className="flex justify-between text-lg mb-3">

            <span>
              Delivery
            </span>

            <span className="text-green-600">
              Free
            </span>

          </div>

          <div className="flex justify-between text-2xl font-bold mt-5">

            <span>
              Total
            </span>

            <span>
              ₹{totalPrice}
            </span>

          </div>

        </div>

      </div>

    </div>

  </div>
);

};

export default Checkout;