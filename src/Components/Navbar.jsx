import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Menu, X } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import Loader from "./Loader";
import { CartContext } from "@/Context/CartContext";
import { AuthContext } from "@/Context/AuthContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const { cartItems } = useContext(CartContext);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsNavigating(false);
    setOpen(false);
  }, [location.pathname]);

  // setup for navigating with loader function in Navbar also at each button
  const navigateWithLoader = (path) => {
    if (location.pathname === path) return;
    setIsNavigating(true);
    setTimeout(() => {
      navigate(path);
    }, 300);
  };

  return (
    <>
      {isNavigating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur>">
          <Loader />
        </div>
      )}
      <nav className="sticky top-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link
            onClick={() => navigateWithLoader("/")}
            className="text-2xl font-black text-black"
          >
            Grapes
            <span className="text-(--color-purplito)">Store</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              onClick={() => navigateWithLoader("/")}
              className="text-sm font-bold bg-green-700 px-5 py-2.5 rounded-xl text-white hover:bg-green-800 transition"
            >
              Products
            </Link>

            <Link
              onClick={() => navigateWithLoader("/create")}
              className="bg-green-700 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-green-800 transition"
            >
              + Add Product
            </Link>

            {!user ? (
              <Link
                onClick={() => navigateWithLoader("/login")}
                className="px-4 py-2 text-sm font-bold rounded-lg bg-green-700 text-white hover:bg-green-800 transition"
              >
                Login
              </Link>
            ) : (
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-2 text-white font-bold">
                  <User className="w-5 h-5" />
                  {user.username}
                </span>
                {/* Logout button */}
                <button
                  onClick={logout}
                  className="px-4  cursor-pointer py-2 bg-green-700 hover:bg-green-800 text-xs font-bold text-white rounded-lg"
                >
                  Logout
                </button>
              </div>
            )}

            <Link
              onClick={() => {
                navigateWithLoader("/cart");
              }}
              className="relative"
            >
              <ShoppingCart className="w-7 h-7 text-white hover:text-green-700 duration-300" />
              {cartCount >= 0 && (
                <span className="absolute -top-2 -right-2 bg-green-600  text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white cursor-pointer"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`
          md:hidden
          fixed top-16 left-0 w-full
          bg-black/60 backdrop-blur-md
          transition-all ease-out duration-300
          overflow-hidden
          ${open ? "max-h-96 opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-3 pointer-events-none"}
        `}
        >
          <div className="px-6 py-5 space-y-4">
            <Link
              onClick={() => {
                navigateWithLoader("/");
              }}
              className="block text-white font-bold hover:text-green-400 transition"
            >
              Products
            </Link>

            <Link
              onClick={() => {
                navigateWithLoader("/create");
              }}
              className="block text-white font-bold hover:text-green-400 transition"
            >
              + Add Product
            </Link>

            {!user ? (
              <Link
                onClick={() => {
                  navigateWithLoader("/login");
                }}
                className="block text-white font-bold hover:text-green-400 transition"
              >
                Login
              </Link>
            ) : (
              <>
                <div className="flex items-center gap-2 text-white font-bold">
                  <User className="w-10 h-10" />
                  {user.username}
                </div>
                <button
                  onClick={logout}
                  className="text-red-400 font-bold hover:text-red-300 transition"
                >
                  Logout
                </button>
              </>
            )}

            <Link
              onClick={() => {
                navigateWithLoader("/cart");
              }}
              className="flex items-center gap-2 text-white font-bold hover:text-green-400 transition"
            >
              <ShoppingCart className=" w-8 h-8" />({cartCount})
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
