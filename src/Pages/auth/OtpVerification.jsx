import logo from "../../assets/images/auth/Layer_1 (1).png";
import AuthLayout from "../../Components/auth/AuthLayout";
import { Link , useNavigate} from "react-router-dom";


function OtpVerification() {


const navigate = useNavigate();

  const handleVerify = () => {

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
          OTP Verification
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Enter the 6-digit OTP sent to your mobile
        </p>

        
        <div className="flex justify-between gap-2 mb-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <input
              key={i}
              type="text"
              inputMode="numeric"
              pattern="[0-9]"
              maxLength="1"
              className="w-12 h-12 border border-gray-300 rounded-lg text-center text-lg
                         focus:outline-none focus:ring-2 focus:ring-blue-600"
              onChange={(e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, "");
              }}
            />
          ))}
        </div>

        
        <button onClick={handleVerify} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition">
          Verify
        </button>

        
        <p className="text-sm text-center mt-6 text-gray-500">
          Did't receive OTP?{" "}
          <Link
            to="/otp-verification"
            className="text-blue-600 font-medium hover:underline"
          >
            Resend
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default OtpVerification;

