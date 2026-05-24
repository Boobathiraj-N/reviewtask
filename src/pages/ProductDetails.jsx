import React, { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import api from "../services/api";

import { useDispatch } from "react-redux";

import { addToCartRedux } from "../redux/slices/cartSlice";

const ProductDetails = () => {

  const { id } = useParams();

  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const res = await api.get(
          `/products/${id}`
        );

        console.log(res.data);
        setProduct(res.data);

      } catch (error) {

        console.log(error);
      }
    };

    fetchProduct();

  }, [id]);

  if (!product) {
    return <h1 className="p-5">Loading...</h1>;
  }

  // const handleAddToCart = () => {

  //   dispatch(
  //     addToCartRedux({
  //       ...product,
  //       quantity,
  //     })
  //   );
  // };

  const handleAddToCart =
  async () => {

    try {

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      if (!user) return;

      const cartItem = {

        userId: user.id,

        productId: product.id,

        name: product.name,

        image: product.image,

        price: product.price,

        quantity,
      };

      //  save in db.json

      const res = await api.post(
        "/cart",
        cartItem
      );

      //  redux update

      dispatch(
        addToCartRedux(
          res.data
        )
      );

    } catch (error) {

      console.log(error);
    }
};

  return (
    <div className="p-10">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-xl shadow-lg"
          />
        </div>

        <div>

          <h1 className="text-4xl font-bold mb-4">
            {product.name}
          </h1>

          <p className="text-gray-500 text-lg mb-3">
            Category: {product.category}
          </p>

          <p className="text-3xl text-green-600 font-bold mb-5">
            ₹{product.price}
          </p>

          <p className="text-gray-700 mb-5">
            High quality sports shoes for
            running and training.
          </p>

          <div className="flex items-center gap-4 mb-6">

            <button
              onClick={() =>
                quantity > 1 &&
                setQuantity(quantity - 1)
              }
              className="bg-gray-300 px-4 py-2 rounded"
            >
              -
            </button>

            <span className="text-xl font-bold">
              {quantity}
            </span>

            <button
              onClick={() =>
                setQuantity(quantity + 1)
              }
              className="bg-gray-300 px-4 py-2 rounded"
            >
              +
            </button>

          </div>

          <button
            onClick={handleAddToCart}
            className="bg-black text-white px-8 py-3 rounded-lg"
          >
            Add To Cart
          </button>

        </div>

      </div>

    </div>
  );
};

export default ProductDetails;