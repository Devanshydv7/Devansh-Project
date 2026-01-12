import logo from "../../assets/images/auth/Layer_1 (1).png";
import AuthLayout from "../../Components/auth/AuthLayout";
import { useNavigate, Link } from "react-router-dom";

function CreateAccount() {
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
          Create Account
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Create an account and enjoy exclusive offers
        </p>

        
        <div className="space-y-4">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-600"
          />

          <input
            type="text"
            placeholder="Mobile Number"
            className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-600"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-600"
          />

          <select
            className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm text-gray-500
                       focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option>Select State</option>
            <option>Uttar Pradesh</option>
            <option>Haryana</option>
            <option>Rajasthan</option>
            <option>Madhya Pradesh</option>
          </select>

          <select
            className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm text-gray-500
                       focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option>Select City</option>
            <option>Noida</option>
            <option>Greater Noida</option>
            <option>Gurugram</option>
            <option>Delhi</option>
          </select>

          <input
            type="password"
            placeholder="New Password"
            className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-600"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        
        <button
          onClick={handleLogin}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition"
        >
          Continue
        </button>

        
        <p className="text-sm text-center mt-4 text-gray-500">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>

      </div>
    </AuthLayout>
  );
}

export default CreateAccount;

