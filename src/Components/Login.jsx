import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "@/Context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login, authLoading } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const isInvalid = !formData.username.trim() || !formData.password.trim();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (authLoading) return;

    const success = await login(formData.username, formData.password);
    if (success) {
      navigate("/");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen  px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-gray-900">
            Welcome <span className="text-green-600">Back</span>
          </h2>
          <p className="text-gray-500 font-medium mt-1">
            Login to your account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="username"
              className="block text-gray-700 font-bold mb-1.5 text-sm"
            >
              Username
            </label>
            <input
              type="text"
              name="username"
              id="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="mor_2314"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-gray-900"
              required
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-gray-700 font-bold mb-1.5 text-sm"
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="83r5^_"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-gray-900"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isInvalid || authLoading}
            className={`w-full py-4 font-bold rounded-2xl transition-all shadow-lg active:scale-95 flex items-center justify-center
              ${
                isInvalid || authLoading
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed shadow-none"
                  : "bg-green-600 text-white hover:bg-black cursor-pointer"
              }`}
          >
            {authLoading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-8">
          Don't have an account?{" "}
          <span
            className="text-green-600 font-bold cursor-pointer hover:underline"
            onClick={() => navigate("/signup")}
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
