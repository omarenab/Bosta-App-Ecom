import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ProductProvider } from "./Context/ProductProvider";
import { BrowserRouter } from "react-router";
import { CartProvider } from "./Context/CartProvider.jsx";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "./Context/AuthProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
    <BrowserRouter>
      <CartProvider>
        <ProductProvider>
        <ToastContainer position="bottom-right" autoClose={2000} />
          <App />
        </ProductProvider>
      </CartProvider>
    </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
);
