const Header = () => {
  return (
    <header className="w-full">
      
      <div className="bg-[#1f2a33] text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">

          
          <div className="text-gray-200 text-xs sm:text-sm">
            Become a Partner :{" "}
            <span className="font-semibold text-white cursor-pointer hover:underline">
              Register as a Dealer
            </span>
          </div>

          
          <div className="flex items-center gap-4 sm:gap-8 text-gray-200 text-xs sm:text-sm">

            
            <span className="hidden sm:block">
              <span className="font-semibold text-white">Call Us:</span>{" "}
              080 6900 3500
            </span>

            
            <span className="whitespace-nowrap cursor-pointer">
              <span className="font-semibold text-white">Email Us:</span>{" "}
              contactus@121cars.in
            </span>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

