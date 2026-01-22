import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { ProductContext } from "./ProductContext";
import { AuthContext } from "./AuthContext";

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [categories,setCategories] = useState([])
  const [showScrollTop, setShowScrollTop] = useState(false);
  const {baseURL} = useContext(AuthContext)

  //handling scroll effect with fixed icon in products list page
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`${baseURL}/products`);
        setProducts(response.data);
        setLoading(false);
      } catch (error) {
        setError("Failed to fetch products. Please Check your connection 🔴");
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const getProductById = async (id) => {
    setLoading(true);
    try {
      const res = await axios.get(`${baseURL}/products/${id}`);
      setSelectedProduct(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${baseURL}/products/categories`)
      setCategories(res.data)
    } catch (err) {
      console.log("Categories fetching failed !",err)
    }
  }

  const contextValue = {
    products,
    error,
    loading,
    getProductById,
    selectedProduct,
    setSelectedProduct,
    fetchCategories,
    categories,
    setLoading,
    scrollToTop,
    showScrollTop
  };

  return (
    <ProductContext.Provider value={contextValue}>
      {children}
    </ProductContext.Provider>
  );
};
