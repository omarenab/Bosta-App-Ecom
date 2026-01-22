import { useState } from "react";
import { toast } from "react-toastify";
import { CartContext } from "@/Context/CartContext";

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    const exist = cartItems.find((item) => item.id === product.id);
    if (exist) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
      toast.info(`Another ${product.title.substring(0, 15)}... added to cart`, {
        position: "bottom-right",
        autoClose: 1500,
      });
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
      // Success Toast for new item
      toast.success(`${product.title.substring(0, 20)} added to cart!`, {
        position: "bottom-right",
        autoClose: 2000,
        style: {
          borderRadius: "12px",
          background: "#f0fdf4",
          color: "#16a34a",
        },
      });
    }
}
    const updateQuantity = (productId, amount) => {
  setCartItems((prevItems) =>
    prevItems.map((item) =>
      item.id === productId
        ? { ...item, quantity: Math.max(1, item.quantity + amount) }
        : item
    )
  );
};

    const removeFromCart = (id) => {
      setCartItems(cartItems.filter((item) => item.id !== id));
    };

    const clearCart = () => setCartItems([]);

    const totalPrice = cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
    const contextValue = {
      cartItems,
      addToCart,
      removeFromCart,
      clearCart,
      totalPrice,
      updateQuantity
    };

    return (
      <CartContext.Provider value={contextValue}>
        {children}
      </CartContext.Provider>
    );
  };
