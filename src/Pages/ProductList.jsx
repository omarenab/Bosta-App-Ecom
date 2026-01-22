import { useContext, useState, useEffect } from "react";
import { ProductContext } from "@/Context/ProductContext";
import { Link } from "react-router";
import Loader from "@/Components/Loader";
import { CartContext } from "@/Context/CartContext";
import ScrollToTop from "../Components/scrollToTop";

const ProductList = () => {
  const { products, loading, error } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);

  const [sortType, setSortType] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [currentPage]);

  const productsPerPage = 10;

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center min-h-[40vh] p-4">
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded shadow-md text-center">
          <p className="text-red-700 font-bold">Error Occurred</p>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  if (products.length === 0)
    return (
      <div className="text-center py-20">
        <p className="text-green-500 text-xl font-light">No products found.</p>
      </div>
    );

  // Sorting Logic
  const sortedProducts = [...products].sort((a, b) => {
    if (sortType === "price-asc") return a.price - b.price;
    if (sortType === "price-desc") return b.price - a.price;
    if (sortType === "category") return a.category.localeCompare(b.category);
    return 0;
  });

  //Pagination Logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentItems = sortedProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct,
  );
  const totalPages = Math.ceil(products.length / productsPerPage);


  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 md:mb-12 gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-(--color-text-main) tracking-tight">
            Grapes
            <span className=" text-3xl md:text-4xl lg:text-5xl text-(--color-purplito)">
              Store
            </span>
            <span className="text-2xl text-(--color-purplito) animate-[pulse_1s_ease-in-out_infinite]">
              {" "}
              ©
            </span>
          </h1>
          <p className=" bold text-3xl md:text-2xl mt-5">
            Discover <span className="font-bold"> {products.length}</span>{" "}
            products chosen for you.
          </p>
        </div>

        <div className="w-full sm:w-auto">
          <label className="text-lg font-bold uppercase  mb-0.5 block">
            Sort By
          </label>
          <select
            onChange={(e) => setSortType(e.target.value)}
            className="cursor-pointer w-full sm:w-56 bg-gray-100 border border-transparent text-green-700 hover:border-green-600 mt-2  px-6 py-3 rounded-xl shadow-sm focus:ring-2  outline-none text-md font-semibold transition-all"
          >
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="category">Category</option>
          </select>
        </div>
      </div>

      {/* Responsive Grid: 1 col mobile, 2 col tablet, 3-4 col desktop */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
        {currentItems.map((product, index) => (
          <div
            key={product.id}
            className="opacity-0 animate-fade-up group bg-green-50 rounded-2xl shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            {/* Image Container: Square aspect ratio is better for grid consistency */}
            <div className="relative aspect-square w-full p-6 overflow-hidden bg-white rounded-t-2xl border-b border-gray-50">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content: Adjusted text sizes for mobile */}

            {/* Content Container */}
            <div className="p-4 md:p-6 flex flex-col grow">
              {/* Category Label */}
              <span className="text-[10px] font-bold text-(--color-primary) uppercase tracking-widest mb-1">
                {product.category}
              </span>

              {/* Title - Increased height and margin to prevent overlap */}
              <h3 className="text-gray-800 font-bold text-sm md:text-base line-clamp-3 min-h-10 md:min-h-12 mb-2 leading-tight">
                {product.title}
              </h3>

              {/* Price - Explicitly positioned */}
              <div className="mb-4">
                <span className="text-xl md:text-2xl font-black text-gray-900">
                  ${product.price}
                </span>
              </div>

              {/* Button Group - Pushed to bottom with mt-auto */}
              <div className="mt-auto flex flex-col sm:flex-row items-center gap-3">
                <Link to={`/product/${product.id}`} className="w-full sm:w-1/2">
                  <button className="w-full cursor-pointer px-4 py-1 text-xs md:text-sm font-bold text-green-700 bg-white border-2 border-green-700 rounded-xl hover:bg-green-50 transition-colors active:scale-95">
                    View Details
                  </button>
                </Link>

                <button
                  onClick={() => addToCart(product)}
                  className="w-full cursor-pointer sm:w-1/2 px-4 py-1 text-xs md:text-sm font-bold text-white bg-green-700 border-2 border-green-700 rounded-xl hover:bg-green-800 hover:border-green-800 shadow-md transition-all active:scale-95"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Responsive Pagination */}
      <div className="mt-16 flex justify-center items-center gap-4">
        <button
          disabled={currentPage === 1}
          onClick={() => {
            setCurrentPage((p) => p - 1);
          }}
          className="cursor-pointer flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-green-700 rounded-xl hover:bg-green-800 disabled:opacity-30 disabled:hover:bg-green-700 transition-all shadow-md active:scale-95"
        >
          <span>&larr;</span> <span className="hidden sm:inline">Prev</span>
        </button>

        <span className="text-sm font-medium text-gray-500 bg-gray-100 px-4 py-2 rounded-full">
          Page <span className="text-green-700 font-bold">{currentPage}</span>{" "}
          of <span className="font-bold">{totalPages}</span>
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => {
            setCurrentPage((p) => p + 1);
          }}
          className="cursor-pointer flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-green-700 rounded-xl hover:bg-green-800 disabled:opacity-30 disabled:hover:bg-green-700 transition-all shadow-md active:scale-95"
        >
          <span className="hidden sm:inline">Next</span> <span>&rarr;</span>
        </button>
      </div>
      <ScrollToTop/>
    </div>
  );
};

export default ProductList;
