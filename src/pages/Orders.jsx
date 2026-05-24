import React, { useEffect } from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import api from "../services/api";

import { setOrders } from "../redux/slices/orderSlice";

const Orders = () => {

  const dispatch = useDispatch();

  const { orders } = useSelector(
    (state) => state.orders
  );

  const { user } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {

    if (!user) return;

    const fetchOrders = async () => {

      try {

        const res = await api.get(
          `/orders?userId=${user.id}`
        );

        dispatch(setOrders(res.data));

      } catch (error) {

        console.log(error);
      }
    };

    fetchOrders();

  }, [dispatch, user]);

  return (
    <div className="p-5 min-h-screen bg-gray-100">

      <h1 className="text-3xl font-bold mb-6">
        My Orders
      </h1>

      {orders.length === 0 ? (

        <div className="bg-white p-10 rounded-xl shadow text-center">

          <h2 className="text-2xl font-bold">
            No Orders Found 📦
          </h2>

          <p className="text-gray-500 mt-2">
            Start shopping now
          </p>

        </div>

      ) : (

        <div className="space-y-6">

          {orders.map((order) => (

            <div
              key={order.id}
              className="bg-white p-5 rounded-xl shadow"
            >

              <div className="flex justify-between items-center mb-4">

                <div>

                  <p className="font-bold text-lg">
                    Order Date:
                    {" "}
                    {order.orderDate}
                  </p>

                  <p className="text-green-600 font-bold mt-1">
                    Total:
                    {" "}
                    ₹{order.totalPrice}
                  </p>

                </div>

                <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-semibold">
                  Delivered
                </div>

              </div>

              <div className="space-y-4">

                {order.items.map((item) => (

                  <div
                    key={item.id}
                    className="flex items-center gap-5 border-t pt-4"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />

                    <div>

                      <h2 className="font-bold text-lg">
                        {item.name}
                      </h2>

                      <p className="text-gray-500">
                        Quantity:
                        {" "}
                        {item.quantity}
                      </p>

                      <p className="text-green-600 font-bold">
                        ₹{item.price}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default Orders;