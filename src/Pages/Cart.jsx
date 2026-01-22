//
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { X, ShoppingBag, Trash2 , Plus , Minus} from "lucide-react";
import { useNavigate } from "react-router";

const Cart = () => {
  const { cartItems, removeFromCart, clearCart,updateQuantity, totalPrice } =
    useContext(CartContext);
    const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-gray-100 p-6 rounded-full mb-4">
          <ShoppingBag size={48} className="text-green-700" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Your cart is empty</h2>
        <p className="text-gray-800 mt-2">
          Looks like you haven't added anything yet.
        </p>
        <button onClick={()=> navigate("/")} className="mt-6 px-6 py-2 cursor-pointer bg-green-700 text-white rounded-full font-medium hover:bg-green-800 transition">
          Go Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white/50 backdrop-blur-sm sticky top-0 z-10">
          <h2 className="text-xl font-bold text-gray-800">
            Your Cart ({cartItems.length})
          </h2>
          <button
            onClick={clearCart}
            className="text-sm cursor-pointer text-red-500 hover:text-red-700 flex items-center gap-1 transition"
          >
            <Trash2 size={18} />
            Clear All
          </button>
        </div>

        {/* Item List */}
        <ul className="divide-y divide-gray-100 max-h-112.5 overflow-y-auto">
          {cartItems.map((item) => (
            <li
              key={item.id}
              className="p-4 flex gap-4 hover:bg-gray-50 transition"
            >
              {/* Image Container */}
              <div className="w-20 h-20 shrink-0 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Item Details */}
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800 line-clamp-1">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-2 bg-green-100 w-fit rounded-lg p-1">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-white cursor-pointer rounded-md transition shadow-sm disabled:opacity-30"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={14} className="text-gray-600" />
                      </button>

                      <span className="font-bold text-sm min-w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-white cursor-pointer rounded-md transition shadow-sm"
                      >
                        <Plus size={14} className="text-gray-600" />
                      </button>
                    </div>
                    <p className="text-sm text-black mt-1">
                      Qty: <span className="font-medium">{item.quantity}</span>
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1 cursor-pointer text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex justify-between items-end">
                  <p className="text-green-600 font-bold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <p className="text-xs text-black">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary Footer */}
        <div className="p-6 bg-gray-50 border-t border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-600 text-lg">Total Amount</span>
            <span className="text-2xl font-black text-gray-900">
              ${totalPrice.toFixed(2)}
            </span>
          </div>

          <button className="w-full bg-green-700 text-white py-4 rounded-xl font-bold text-lg cursor-pointer hover:bg-white hover:border-green-600 border-2 hover:text-green-600 shadow-lg shadow-indigo-200 active:scale-[0.98] transition-all">
            Proceed to Checkout
          </button>
          <p className="text-center text-xs text-gray-400 mt-4">
            Shipping and taxes calculated at checkout
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
