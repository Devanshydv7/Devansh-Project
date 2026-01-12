import AuthLayout from "../../Components/auth/AuthLayout";
import logo from "../../assets/images/auth/Layer_1 (1).png";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function EmailLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "https://api.escuelajs.co/api/v1/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("authToken", res.data.access_token);
      navigate("/");
      console.log("Login successful", res);
    } catch (error) {
      alert("Invalid email or password");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md mx-auto px-4 sm:px-6">
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Logo" className="h-8 sm:h-10" />
        </div>

        <h2 className="text-xl sm:text-2xl font-semibold text-center mb-2">
          Login with Email
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Enter your email and password
        </p>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 px-4 py-2.5 rounded-lg mb-4 text-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-600"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-300 px-4 py-2.5 rounded-lg mb-2 text-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-600"
        />

        <div className="text-right mb-4">
          <Link
            to="/forget-password"
            className="text-sm text-blue-600 hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Continue"}
        </button>

        <p className="text-sm text-center mt-4">
          Login with{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Mobile
          </Link>
        </p>

        <p className="text-sm text-center mt-6 text-gray-500">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-medium hover:underline"
          >
            Create account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default EmailLogin;
