import carImage from "../../assets/Images/auth/image 92.png"; 

function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex">
      
   
      <div className="w-full lg:w-1/2 flex items-center justify-center">
        {children}
      </div>

     
      <div className="hidden lg:flex w-1/2 items-center justify-center bg-gray-100">
        <img
          src={carImage}
          alt="Car"
          className="w-full h-full object-cover"
        />
      </div>

    </div>
  );
}

export default AuthLayout;