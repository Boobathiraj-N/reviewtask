
import React from "react";

import { Link } from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  addToCartRedux,
} from "../redux/slices/cartSlice";

import {
  addToWishlist,
  removeFromWishlist,
} from "../redux/slices/wishlistSlice";

import { toast } from "react-toastify";

import api from "../services/api";

const ProductCard = ({ item }) => {

  const dispatch = useDispatch();

  const { wishlistItems } = useSelector(
    (state) => state.wishlist
  );

  // productId use pannanum
  const isWishlisted =
    wishlistItems.some(
      (product) =>
        product.productId === item.id
    );



  // =========================
  // ADD TO CART
  // =========================

  const handleAddToCart =
    async () => {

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

        const cartItem = {

          userId: user.id,

          productId: item.id,

          name: item.name,

          image: item.image,

          price: item.price,

          quantity: 1,
        };

        //  already exist check

        const cartRes =
          await api.get(
            `/cart?userId=${user.id}`
          );

        const existingItem =
          cartRes.data.find(
            (product) =>
              product.productId ===
              item.id
          );

        if (existingItem) {

          toast.info(
            "Already in Cart 🛒"
          );

          return;
        }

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
          "Added to Cart 🛒",
          {
            autoClose: 1000,
          }
        );

      } catch (error) {

        console.log(error);
      }
    };



  // =========================
  // WISHLIST
  // =========================

  const handleWishlist =
    async () => {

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

        //  remove wishlist

        if (isWishlisted) {

          const res =
            await api.get(
              `/wishlist?userId=${user.id}`
            );

          const existingItem =
            res.data.find(
              (product) =>
                product.productId ===
                item.id
            );

          if (existingItem) {

            await api.delete(
              `/wishlist/${existingItem.id}`
            );

            dispatch(
              removeFromWishlist(
                existingItem.id
              )
            );

            toast.info(
              "Removed from Wishlist 💔",
              {
                autoClose: 1000,
              }
            );
          }

        } else {

          //  add wishlist

          const wishlistItem = {

            userId: user.id,

            productId: item.id,

            name: item.name,

            image: item.image,

            price: item.price,

            category: item.category,
          };

          // db.json save

          const response =
            await api.post(
              "/wishlist",
              wishlistItem
            );

          // redux update

          dispatch(
            addToWishlist(
              response.data
            )
          );

          toast.success(
            "Added to Wishlist ❤️",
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

    <div className="bg-white border p-4 rounded-xl shadow hover:scale-105 transition relative">

      <button
        onClick={handleWishlist}
        title={
          isWishlisted
            ? "Remove from Wishlist"
            : "Add to Wishlist"
        }
        className="absolute top-4 right-4 text-3xl"
      >
        {isWishlisted ? "❤️" : "🤍"}
      </button>

      <Link
        to={`/product/${item.id}`}
      >

        <img
          loading="lazy"
          src={item.image}
          alt={item.name}
          className="w-full h-64 object-cover rounded"
        />

        <h2 className="text-xl font-semibold mt-3">
          {item.name}
        </h2>

      </Link>

      <p className="text-gray-500 mt-2">
        {item.category}
      </p>

      <p className="text-green-600 font-bold text-lg mt-2">
        ₹{item.price}
      </p>

      <button
        type="button"
        onClick={handleAddToCart}
        className="bg-black text-white w-full py-2 rounded-lg mt-4"
      >
        Add To Cart
      </button>

    </div>
  );
};

export default ProductCard;