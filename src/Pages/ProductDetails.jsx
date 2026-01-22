import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext } from "@/Context/ProductContext";
import Loader from "@/Components/Loader";
import { CartContext } from "@/Context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedProduct, loading, getProductById, setSelectedProduct } =
    useContext(ProductContext);
  const [isGoingBack, setIsGoingBack] = useState(false);
  const { addToCart } = useContext(CartContext);

  //Product Details fetch
  useEffect(() => {
    getProductById(id);
    return () => setSelectedProduct(null);
  }, [id]);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );

  if (!selectedProduct)
    return (
      <div className="flex items-center justify-center min-h-[70vh] text-center">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Product not found
          </h2>
          <p className="text-gray-500">
            The product you’re looking for doesn’t exist or was removed.
          </p>
        </div>
      </div>
    );

  const handleBackButton = () => {
    setIsGoingBack(true);
    setTimeout(() => {
      navigate("/");
    }, 400);
  };

  if (loading || isGoingBack) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-16">
      {/* Back Button */}
      <button
        onClick={handleBackButton}
        className="
    inline-flex items-center gap-2
    px-6 py-4
    rounded-2xl
    sm:text-lg
    text-md
    text-green-600
    bg-white
    opacity-90
    border-2
    hover:bg-black
    hover:text-white
    transition-all
    duration-300
    font-bold
    cursor-pointer
    mb-8
  "
      >
        <span className="text-2xl leading-none ">↩</span>
        Back to Products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-6 md:p-12 rounded-3xl shadow-xl border border-gray-100">
        {/* Product Image */}
        <div className="flex justify-center items-center bg-white p-8 rounded-2xl animate-product-card">
          <img
            src={selectedProduct.image}
            alt={selectedProduct.title}
            className="max-h-100 object-contain hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Product Info */}
        <div
          className="flex flex-col justify-center space-y-6 animate-product-card"
          style={{ animationDelay: "0.1s" }}
        >
          <div>
            <span className="text-(--color-primary) font-bold uppercase tracking-widest text-sm">
              {selectedProduct.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-black text-gray-900 mt-2 leading-tight">
              {selectedProduct.title}
            </h1>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 ">
            <p className="p-2 text-2xl mb-2 font-bold rounded-2xl">
              Description
            </p>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {selectedProduct.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-gray-100">
            <span className="text-4xl font-black text-gray-900">
              ${selectedProduct.price}
            </span>
            <button
              onClick={() => addToCart(selectedProduct)}
              className="bg-green-600 cursor-pointer duration-300 text-(--color-text) px-8 py-4 rounded-2xl font-bold hover:bg-black  transition-all shadow-lg active:scale-95"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
