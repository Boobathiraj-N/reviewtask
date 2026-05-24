import React, {
  useEffect,
  useState,
} from "react";

import api from "../services/api";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  setProducts,
  setLoading,
} from "../redux/slices/productSlice";

import ProductCard from "../components/ProductCard";

const Home = () => {

  const dispatch = useDispatch();

  const { items, loading } =
    useSelector(
      (state) => state.products
    );

  const [searchTerm, setSearchTerm] =
    useState("");

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("");

  const [sortOrder, setSortOrder] =
    useState("");

  const [visibleCount, setVisibleCount] =
    useState(9);

  // =========================
  // FETCH PRODUCTS
  // =========================

  useEffect(() => {

    const fetchProducts =
      async () => {

        dispatch(
          setLoading(true)
        );

        try {

          const res =
            await api.get(
              "/products"
            );

          dispatch(
            setProducts(
              res.data
            )
          );

        } catch (error) {

          console.log(error);

        } finally {

          dispatch(
            setLoading(false)
          );
        }
      };

    fetchProducts();

  }, []);

  // =========================
  // RESET PRODUCT COUNT
  // =========================

  useEffect(() => {

    setVisibleCount(9);

  }, [
    searchTerm,
    selectedCategory,
    sortOrder,
  ]);

  // =========================
  // INFINITE SCROLL
  // =========================

  useEffect(() => {

    const handleScroll = () => {

      if (

        window.innerHeight +
          document.documentElement
            .scrollTop + 1 >=
        document.documentElement
          .scrollHeight

      ) {

        setVisibleCount(
          (prev) => prev + 9
        );
      }
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>

      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);

  // =========================
  // FILTER PRODUCTS
  // =========================

  let filteredProducts = [
    ...items,
  ];

  filteredProducts =
    filteredProducts.filter(
      (product) =>
        product.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )
    );

  // =========================
  // CATEGORY FILTER
  // =========================

  if (selectedCategory) {

    filteredProducts =
      filteredProducts.filter(
        (product) =>
          product.category ===
          selectedCategory
      );
  }

  // =========================
  // SORT PRODUCTS
  // =========================

  if (sortOrder === "lowToHigh") {

    filteredProducts.sort(
      (a, b) =>
        a.price - b.price
    );

  } else if (
    sortOrder ===
    "highToLow"
  ) {

    filteredProducts.sort(
      (a, b) =>
        b.price - a.price
    );
  }

  // =========================
  // LOADING UI
  // =========================

  if (loading) {

    return (

      <div className="flex justify-center items-center h-screen">

        <div className="w-14 h-14 border-4 border-black border-t-transparent rounded-full animate-spin"></div>

      </div>
    );
  }

  return (

    <div className="p-5 bg-gray-100 min-h-screen">

      {/* HERO SECTION */}

      <div className="bg-black text-white p-10 rounded-2xl mb-10 text-center shadow-lg">

        <h1 className="text-5xl font-bold">

          Premium Sports Shoes

        </h1>

        <p className="mt-3 text-lg text-gray-300">

          Run Faster. Train Harder.

        </p>

      </div>

      {/* FILTERS */}

      <div className="flex flex-col md:flex-row gap-4 mb-8">

        <input
          type="text"
          placeholder="Search shoes..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(
              e.target.value
            )
          }
          className="border p-3 rounded-xl flex-1 bg-white outline-none focus:ring-2 focus:ring-black"
        />

        <select
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(
              e.target.value
            )
          }
          className="border p-3 rounded-xl bg-white outline-none focus:ring-2 focus:ring-black"
        >

          <option value="">
            All Categories
          </option>

          <option value="Running">
            Running
          </option>

          <option value="Training">
            Training
          </option>

          <option value="Football">
            Football
          </option>

          <option value="Basketball">
            Basketball
          </option>

          <option value="Casual">
            Casual
          </option>

        </select>

        <select
          value={sortOrder}
          onChange={(e) =>
            setSortOrder(
              e.target.value
            )
          }
          className="border p-3 rounded-xl bg-white outline-none focus:ring-2 focus:ring-black"
        >

          <option value="">
            Sort By
          </option>

          <option value="lowToHigh">
            Price: Low to High
          </option>

          <option value="highToLow">
            Price: High to Low
          </option>

        </select>

      </div>

      {/* NO PRODUCTS */}

      {filteredProducts.length === 0 ? (

        <div className="text-center mt-20">

          <h2 className="text-3xl font-bold">

            No Products Found

          </h2>

          <p className="text-gray-500 mt-2">

            Try another search

          </p>

        </div>

      ) : (

        <>

          {/* PRODUCTS */}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredProducts
              .slice(
                0,
                visibleCount
              ) 
              // Products mapping and displaying 
              .map((item) => (

                <ProductCard
                  key={item.id}
                  item={item}
                />

              ))}

          </div>

          {/* SPINNER */}

          {visibleCount <
            filteredProducts.length && (

            <div className="flex justify-center mt-10">

              <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin"></div>

            </div>
          )}

        </>
      )}

    </div>
  );
};

export default Home;






























