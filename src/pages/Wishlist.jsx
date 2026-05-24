
import React from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  removeFromWishlist,
} from "../redux/slices/wishlistSlice";

import {
  addToCartRedux,
} from "../redux/slices/cartSlice";

import { toast } from "react-toastify";

import api from "../services/api";

const Wishlist = () => {

  const dispatch = useDispatch();

  const { wishlistItems } = useSelector(
    (state) => state.wishlist
  );



  // =========================
  // REMOVE WISHLIST
  // =========================

  const handleRemoveWishlist =
    async (id) => {

      try {

        //  remove from db.json

        await api.delete(
          `/wishlist/${id}`
        );

        //  redux update

        dispatch(
          removeFromWishlist(id)
        );

        toast.info(
          "Removed from Wishlist 💔",
          {
            autoClose: 1000,
          }
        );

      } catch (error) {

        console.log(error);
      }
    };



  // =========================
  // ADD TO CART
  // =========================

  const handleAddToCart =
    async (item) => {

      try {

        const user = JSON.parse(
          localStorage.getItem("user")
        );

        if (!user) {

          toast.error(
            "Please Login First"
          );

          return;
        }

        //  already exist check

        const cartRes =
          await api.get(
            `/cart?userId=${user.id}`
          );

        const existingItem =
          cartRes.data.find(
            (product) =>
              product.productId ===
              item.productId
          );

        if (existingItem) {

          toast.info(
            "Already in Cart 🛒"
          );

          return;
        }

        const cartItem = {

          userId: user.id,

          productId:
            item.productId,

          name: item.name,

          image: item.image,

          price: item.price,

          quantity: 1,
        };

        //  db.json save

        const response =
          await api.post(
            "/cart",
            cartItem
          );

        //  redux update

        dispatch(
          addToCartRedux(
            response.data
          )
        );

        toast.success(
          "Added To Cart 🛒",
          {
            autoClose: 1000,
          }
        );

      } catch (error) {

        console.log(error);
      }
    };



  return (

    <div className="p-5">

      <h1 className="text-3xl font-bold mb-5">
        My Wishlist ❤️
      </h1>

      {wishlistItems.length === 0 ? (

        <div className="text-center mt-20">

          <h2 className="text-3xl font-bold">
            Wishlist is Empty
          </h2>

          <p className="text-gray-500 mt-2">
            Add your favorite shoes
          </p>

        </div>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {wishlistItems.map((item) => (

            <div
              key={item.id}
              className="bg-white border p-4 rounded-xl shadow"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-full h-64 object-cover rounded"
              />

              <h2 className="text-xl font-semibold mt-3">
                {item.name}
              </h2>

              <p className="text-green-600 font-bold mt-2">
                ₹{item.price}
              </p>

              <button
                onClick={() =>
                  handleAddToCart(item)
                }
                className="bg-black text-white w-full py-2 rounded-lg mt-4"
              >
                Add To Cart
              </button>

              <button
                onClick={() =>
                  handleRemoveWishlist(
                    item.id
                  )
                }
                className="bg-red-500 text-white w-full py-2 rounded-lg mt-3"
              >
                Remove
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default Wishlist;