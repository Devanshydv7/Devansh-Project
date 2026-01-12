import logo from "../../assets/images/auth/Layer_1 (1).png";
import AuthLayout from "../../Components/auth/AuthLayout";
import { useNavigate, Link } from "react-router-dom";

function ForgetPassword() {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("authToken", "121cars_user_logged_in");
    navigate("/");
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md mx-auto px-4 sm:px-6">
        
       
        <div className="flex justify-center mb-6">
          <img src={logo} alt="logo" className="h-8 sm:h-10" />
        </div>

        
        <h2 className="text-xl sm:text-2xl font-semibold text-center mb-2">
          Forgot Password?
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Enter your email address below
        </p>

        
        <input
          type="email"
          placeholder="Enter Email"
          className="w-full border border-gray-300 px-4 py-2.5 rounded-lg mb-4 text-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-600"
        />

        
        <Link to="/otp-verification">
          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition"
          >
            Send OTP
          </button>
        </Link>

      </div>
    </AuthLayout>
  );
}

export default ForgetPassword;

