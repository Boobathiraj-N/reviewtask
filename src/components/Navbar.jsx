import React from "react";
import { Link } from "react-router-dom";
import { clearCart } from "../redux/slices/cartSlice";
import {
  useNavigate,
} from "react-router-dom";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import { logout } from "../redux/slices/authSlice";
import {
  clearWishlist,
} from "../redux/slices/wishlistSlice";


const Navbar = () => {

  const dispatch = useDispatch();

  const { cartItems } = useSelector(
    (state) => state.cart
  );

  const { wishlistItems } = useSelector(
    (state) => state.wishlist
  );

  const { user } = useSelector(
    (state) => state.auth
  );

  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-black text-white px-8 py-4 flex justify-between items-center shadow-lg">

      <Link
        to="/"
        className="text-2xl font-bold"
      >
        ShoeStore
      </Link>

      <div className="flex gap-6 items-center">

        <Link
          to="/"
          className="hover:text-gray-300"
        >
          Home
        </Link>

        <Link
          to="/wishlist"
          className="relative hover:text-gray-300"
        >
          ❤️ Wishlist

          <span className="absolute -top-3 -right-4 bg-red-500 text-xs px-2 py-1 rounded-full">
            {wishlistItems.length}
          </span>

        </Link>

        <Link
          to="/orders"
          className="hover:text-gray-300"
        >
          Orders
        </Link>

        <Link
          to="/cart"
          className="relative hover:text-gray-300"
        >
          🛒 Cart

          <span className="absolute -top-3 -right-4 bg-red-500 text-xs px-2 py-1 rounded-full">
            {cartItems.length}
          </span>

        </Link>

        <Link to="/LoginTask">Go to LoginTask</Link>

        {user ? (

          <div className="flex items-center gap-3">

            <p className="font-semibold">
              {user.name}
            </p>

            <button
              onClick={() => {

                dispatch(logout());

                dispatch(clearCart());
                
                dispatch(clearWishlist());

                navigate("/login");
              }}
              className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>

          </div>

        ) : (

          <Link
            to="/login"
            className="bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200"
          >
            Login
          </Link>

        )}

      </div>

    </nav>
  );
};

export default Navbar;