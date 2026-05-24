
import React, {
  useEffect,
  useState,
} from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  removeFromCartRedux,
  increaseQuantity,
  decreaseQuantity,
  setCart,
} from "../redux/slices/cartSlice";

import { Link } from "react-router-dom";

import api from "../services/api";

import { toast } from "react-toastify";

// Newly added

import {
  useNavigate,
} from "react-router-dom";

const Cart = () => {

  const dispatch = useDispatch();

  const [loading, setLoading] =
    useState(true);

  const { cartItems } = useSelector(
    (state) => state.cart
  );

  const { user } = useSelector(
    (state) => state.auth
  );

  const navigate = useNavigate();

  useEffect(() => {

    const fetchCart =
      async () => {

        if (!user) {

          setLoading(false);

          return;
        }

        try {

          setLoading(true);

          const res =
            await api.get(
              `/cart?userId=${user.id}`
            );

          dispatch(
            setCart(res.data)
          );

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);
        }
    };

    fetchCart();

  }, []);

  //  REMOVE CART ITEM

  const handleRemove =
    async (id) => {

      try {

        await api.delete(
          `/cart/${id}`
        );

        dispatch(
          removeFromCartRedux(id)
        );

        toast.success(
          "Removed from Cart 🗑️"
        );

      } catch (error) {

        console.log(error);
      }
  };

  //  TOTAL PRICE

  const totalPrice =
    cartItems.reduce(
      (total, item) =>
        total +
        item.price *
        item.quantity,
      0
    );

  //  LOADING UI

  if (loading) {

    return (
      <div className="p-5">

        <h1 className="text-2xl font-bold">
          Loading Cart...
        </h1>

      </div>
    );
  }

  return (

    <div className="p-5 min-h-screen bg-gray-100">

      <h1 className="text-3xl font-bold mb-6">
        Cart
      </h1>

      {cartItems.length === 0 ? (

        <div className="bg-white p-10 rounded-xl shadow text-center">

          <h2 className="text-2xl font-bold">
            Your Cart is Empty 🛒
          </h2>

          <p className="text-gray-500 mt-2">
            Add products to continue shopping
          </p>

        </div>

      ) : (

        <div className="grid gap-5">

          {cartItems.map((item) => (

            <div
              key={item.id}
              className="bg-white p-5 rounded-xl shadow flex items-center justify-between"
            >

              <div className="flex items-center gap-5">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-cover rounded-lg"
                />

                <div>

                  <h2 className="text-xl font-bold">
                    {item.name}
                  </h2>

                  <p className="text-gray-500">
                    ₹{item.price}
                  </p>

                  <div className="flex items-center gap-3 mt-3">

                    <button
                      onClick={() =>
                        dispatch(
                          decreaseQuantity(
                            item.id
                          )
                        )
                      }
                      className="bg-gray-200 px-3 py-1 rounded"
                    >
                      -
                    </button>

                    <span className="font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        dispatch(
                          increaseQuantity(
                            item.id
                          )
                        )
                      }
                      className="bg-gray-200 px-3 py-1 rounded"
                    >
                      +
                    </button>

                  </div>

                </div>

              </div>

              <button
                onClick={() =>
                  handleRemove(item.id)
                }
                className="bg-red-500 text-white px-5 py-2 rounded-lg"
              >
                Remove
              </button>

            </div>

          ))}

          <div className="bg-white p-5 rounded-xl shadow mt-5">

            <h2 className="text-2xl font-bold mb-4">

              Total: ₹{totalPrice}

            </h2>

            <Link to="/checkout">

              <button
                onClick={() =>
                  navigate("/checkout")
                }
                className="bg-black text-white px-6 py-3 rounded"
              >
                Proceed To Checkout
              </button>

            </Link>

          </div>

        </div>

      )}

    </div>
  );
};

export default Cart;