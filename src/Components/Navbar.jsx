import Logo121 from "../assets/ions/Layer_1 (1).png";
import { useState } from "react";
import { FiHeart, FiUser } from "react-icons/fi";
import { Link, NavLink } from "react-router-dom";
import { IoIosSearch } from "react-icons/io";
import { IoChevronDown } from "react-icons/io5";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "New Cars", path: "/new-cars" },
    { name: "Used Cars", path: "/used-cars" },
    { name: "Sell Car", path: "/sell-car" },
    { name: "Auctions", path: "/auctions" },
  ];

  return (
    <header className="w-full bg-[#0b4a9e]">
      <div className="max-w-[1400px] mx-auto px-4 h-[72px] flex items-center justify-between">

     
        <div className="flex items-center gap-6 flex-1">
          <img src={Logo121} alt="121 Car Logo" className="h-10 w-auto" />

       
          <div className="hidden lg:flex items-center bg-white rounded-full px-5 h-11 shadow w-full max-w-[520px]">
            <select className="bg-transparent text-sm outline-none cursor-pointer text-gray-700">
              <option>Noida</option>
              <option>Greater Noida</option>
              <option>Gurugram</option>
              <option>New Delhi</option>
              <option>Mumbai</option>
            </select>

            <IoIosSearch className="ml-3 text-gray-500 text-lg" />

            <input
              type="text"
              placeholder="Search"
              className="flex-1 text-sm outline-none ml-3 text-gray-700 placeholder-gray-400"
            />
          </div>
        </div>

     
        <nav className="hidden lg:flex items-center gap-7 text-white text-sm font-medium">

          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "font-semibold border-b-2 border-white pb-1"
                  : "hover:text-white/80"
              }
            >
              {item.name}
            </NavLink>
          ))}

        
          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-white/80">
              Services
              <IoChevronDown className="text-xs mt-[2px]" />
            </button>

            <div className="absolute top-full left-0 mt-3 w-48 bg-white text-gray-700 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <Link
                to="/auto-finance"
                className="block px-4 py-3 hover:bg-gray-100 rounded-t-xl"
              >
                Auto Finance
              </Link>
              <Link
                to="/auto-insurance"
                className="block px-4 py-3 hover:bg-gray-100 rounded-b-xl"
              >
                Auto Insurance
              </Link>
            </div>
          </div>
        </nav>

      
        <div className="hidden lg:flex items-center gap-4 ml-6">
          <Link to="/wishlist">
            <button className="w-10 h-10 rounded-full border border-white flex items-center justify-center hover:bg-white/10">
              <FiHeart className="text-lg text-white" />
            </button>
          </Link>

          <Link to="/login">
            <button className="flex items-center gap-2 border border-white px-4 py-2 rounded-full text-white hover:bg-white hover:text-[#0b4a9e] transition text-sm">
              <FiUser />
              Login / Register
            </button>
          </Link>
        </div>

      
        <button
          className="lg:hidden text-2xl text-white"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

     
      {open && (
        <nav className="lg:hidden bg-white shadow-lg rounded-2xl mx-4 mb-4 p-4 space-y-4">
          <div className="flex gap-4 items-center">
            <FiHeart className="text-xl" />
            <Link to="/login" onClick={() => setOpen(false)}>
              <FiUser className="text-xl" />
            </Link>
          </div>

          <div className="flex flex-col divide-y">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-sm font-medium text-gray-700"
              >
                {item.name}
              </NavLink>
            ))}

            <button
              onClick={() => setServiceOpen(!serviceOpen)}
              className="px-4 py-3 text-sm font-medium flex justify-between items-center"
            >
              Services
              <IoChevronDown />
            </button>

            {serviceOpen && (
              <div className="ml-4 flex flex-col text-sm">
                <Link
                  to="/auto-finance"
                  onClick={() => setOpen(false)}
                  className="py-2 text-gray-600"
                >
                  Auto Finance
                </Link>
                <Link
                  to="/auto-insurance"
                  onClick={() => setOpen(false)}
                  className="py-2 text-gray-600"
                >
                  Auto Insurance
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;




// {open && ( )}
// If open is true, then show what’s inside the brackets.”

// {item}  display on screen,

// const nums = [1, 2, 3];

// nums.map(n => n * 2);
//  → [2, 4, 6]

// nums.filter(n => n > 1);
// → [2, 3]

// Another way to use hamburger -->
// let [visible, setVisible] = useState(false)

// return (

//   <div className="">
//     {visible ?<div className="">
//       <div className="">Login</div>
//       <div className="">sign up</div>
//       <div className="">List your home</div>
//       <div className="">help centre</div>
//       <div className="">yes or no</div>
//     </div>: <div></div>}  -->> this div after : we use here terniary operator when value is false then it show this div means
//     nothing if true then shoe upper div

//     <button className=""
//     onClick={()=>{
//       setvisible(prev=>!prev)
//     }} >
//     </button>

//   </div>
// )

// how to import react icons--> go to react icon website and after search copy the import code on the nav or
// whereever you want to use and after that <MdOutLineWhatShot/> smething like import between div's
