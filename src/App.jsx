import { Route, Routes } from "react-router";
import ProductDetails from "@/Pages/ProductDetails";
import ProductList from "@/Pages/ProductList";
import Navbar from "@/Components/Navbar";
import CreateProduct from "@/Pages/CreateProduct";
import Login from "@/Components/Login";
import NotFound from "@/Pages/NotFound";
import Cart from "@/Pages/Cart";
import SignUp from "./Components/SignUp";

function App() {
  return (
    <>
      <main>
        <Navbar />
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/create" element={<CreateProduct />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
