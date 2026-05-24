import React from "react";

import {
  Link,
} from "react-router-dom";

const OrderSuccess = () => {

  return (

    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-5">

      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md w-full">

        <div className="text-6xl mb-4">
          ✅
        </div>

        <h1 className="text-3xl font-bold mb-3">
          Order Placed Successfully 🎉
        </h1>

        <p className="text-gray-500 mb-6">
          Your order has been confirmed and will be delivered soon.
        </p>


        <div className="flex flex-col gap-3">

          <Link
            to="/"
            className="bg-black text-white py-3 rounded-lg hover:bg-gray-800"
          >
            Continue Shopping
          </Link>


          <Link
            to="/orders"
            className="border border-black py-3 rounded-lg hover:bg-gray-100"
          >
            View Orders
          </Link>

        </div>

      </div>

    </div>
  );
};

export default OrderSuccess;