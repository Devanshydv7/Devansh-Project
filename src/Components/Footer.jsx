import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-[#26323d] text-gray-300 pt-32">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-10 pb-12">

        {/* i used this for logo and descriptions */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-blue-600 text-white px-3 py-1 font-bold text-lg">
              1 2 1
            </div>
            <span className="text-sm tracking-widest">CARS</span>
          </div>

          <p className="text-sm leading-relaxed mb-4">
            A used car seller is always at mercy of local car dealers.
            Risks – no standardized technical evaluation of the vehicle,
            no market price benchmarking.
          </p>

          {/* used this for social icons */}
          <div className="flex gap-3">
            <FaInstagram className="w-8 h-8 p-2 bg-gray-700 rounded-full hover:bg-blue-600 cursor-pointer" />
            <FaFacebookF className="w-8 h-8 p-2 bg-gray-700 rounded-full hover:bg-blue-600 cursor-pointer" />
            <FaYoutube className="w-8 h-8 p-2 bg-gray-700 rounded-full hover:bg-blue-600 cursor-pointer" />
            <FaXTwitter className="w-8 h-8 p-2 bg-gray-700 rounded-full hover:bg-blue-600 cursor-pointer" />
          </div>
        </div>

        {/*used this for featuren limks */}
        <div>
          <h4 className="font-semibold mb-4">Feature Links</h4>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Blogs</li>
            <li>Subscription Plans</li>
            <li>How it works</li>
            <li>FAQ's</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* used this for top brands */}
        <div>
          <h4 className="font-semibold mb-4">Top Brands</h4>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            <li>Maruti Suzuki</li>
            <li>Hyundai</li>
            <li>Tata</li>
            <li>Mahindra</li>
            <li>Kia</li>
            <li>Toyota</li>
            <li>Honda</li>
            <li>Volkswagen</li>
            <li>Skoda</li>
            <li>Jeep</li>
            <li>MG</li>
            <li>Nissan</li>
            <li>Mercedes benz</li>
            <li>BMW</li>
            <li>Audi</li>
            <li>Jaguar</li>
            <li>Land Rover</li>
            <li>Volvo</li>
            <li>Porsche</li>
          </ul>
        </div>

        {/* used this for contact */}
        <div>
          <h4 className="font-semibold mb-4">Contact Us</h4>
          <p className="text-sm mb-3">
            <strong>Address</strong><br />
            D-219, 2nd Floor, JMD Megapolis,<br />
            Sector 48, Sohna Road,<br />
            Gurugram, Haryana - 122 018
          </p>

          <p className="text-sm mb-2">
            <strong>Mail</strong><br />
            contactus@121cars.in
          </p>

          <p className="text-sm">
            <strong>Call</strong><br />
            080 6900 3500
          </p>
        </div>

      </div>

      {/*used this for bottom bar  */}
      <div className="border-t border-gray-600 py-4 px-6 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>
          © Copyright 121CARS | Autoconcepts India Private Limited
        </p>
        <p className="mt-2 md:mt-0">
          Terms & Conditions | Privacy Policy
        </p>
      </div>
    </footer>
  );
}

export default Footer;
