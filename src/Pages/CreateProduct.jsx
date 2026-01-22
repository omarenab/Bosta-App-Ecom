// export default CreateProduct_copy;
import { useState, useEffect, useContext } from "react";
import { ProductContext } from "@/Context/ProductContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

const CreateProduct_copy = () => {
  const { categories, fetchCategories } = useContext(ProductContext);
  const navigate = useNavigate();
  const { baseURL } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    image: "",
    category: "",
  });

  const [status, setStatus] = useState({
    loading: false,
    error: null,
    success: false,
  });

  useEffect(() => {
    if (categories.length === 0) fetchCategories();
  }, []);

  const isNotEmpty = (v) => v !== "" && v.toString().trim() !== "";

  const isFormValid =
    isNotEmpty(formData.title) &&
    isNotEmpty(formData.price) &&
    isNotEmpty(formData.category) &&
    isNotEmpty(formData.description);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.price <= 0) {
      setStatus({ ...status, error: "Price must be a positive number." });
      return;
    }

    setStatus({ loading: true, error: null, success: false });

    try {
      await axios.post(`${baseURL}/products`, formData);
      setTimeout(() => navigate("/"), 2000);
    } catch(err) {
      setStatus({
        loading: false,
        error: "Failed to create product. Try again.",
        success: false,
      });
      console.error(err)
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-product-card">
      <div className="bg-white  p-5 sm:p-8 rounded-3xl shadow-xl border-2">
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-6">
          List a New <span className="text-(--color-purplito)">Product</span>
        </h2>

        {status.success && (
          <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl border font-bold animate-pulse text-sm sm:text-base">
            🎉 Product created successfully! Redirecting...
          </div>
        )}

        {status.error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border text-sm sm:text-base">
            {status.error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-bold text-black mb-1">
              Product Title*
            </label>
            <input
              placeholder="Play Station 5"
              type="text"
              required
              className="w-full p-3 bg-gray-100 border rounded-xl focus:ring-2 focus:ring-(--color-purplito)"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
          </div>

          {/* Price & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-black mb-1">
                Price ($)*
              </label>
              <input
                type="number"
                placeholder="50$"
                required
                className="w-full p-3 bg-gray-100 border rounded-xl"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-black mb-1">
                Category*
              </label>
              <select
                required
                className="w-full p-3 bg-gray-100 border rounded-xl"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
              >
                <option value="">Select...</option>
                {categories.map((cat) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Image */}
          <div>
            <label className="block text-sm font-bold text-black mb-1">
              Image URL*
            </label>
            <input
              type="url"
              required
              placeholder="https://images/image.com"
              className="w-full p-3 bg-gray-100 border rounded-xl"
              value={formData.image}
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-bold text-black mb-1">
              Description*
            </label>
            <textarea
              rows="4"
              required
              placeholder="Details For Product .."
              className="w-full p-3 bg-gray-100 border rounded-xl"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          {!isFormValid && (
            <p className="text-xs sm:text-sm text-red-700 font-bold">
              Please fill all required fields
            </p>
          )}

          <button
            type="submit"
            disabled={status.loading || !isFormValid}
            className={`w-full py-3 sm:py-4 font-bold rounded-2xl transition-all
              ${
                status.loading || !isFormValid
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gray-900 cursor-pointer text-white hover:bg-green-900 hover:text-black shadow-lg active:scale-95"
              }`}
          >
            {status.loading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto" />
            ) : (
              "Create Product"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct_copy;
