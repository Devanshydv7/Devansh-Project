import newCar from "../data/newCar";
import LocationFilter from "../Components/Filters/LocationFilter";
import BrandFilter from "../Components/Filters/BrandFilter";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { useState, useEffect } from "react";
import FuelFilter from "../Components/Filters/FuelFilter";
import TransmisionFilter from "../Components/Filters/TransmisionFilter"

function NewCar() {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (carItem) => {
    const exists = wishlist.find((item) => item.id === carItem.id);

    if (exists) {
      setWishlist(wishlist.filter((item) => item.id !== carItem.id));
    } else {
      setWishlist([...wishlist, carItem]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">


      <aside className="w-full lg:w-1/4">
        <h3 className="border border-gray-300 p-2 font-semibold mb-4 rounded-md">Filters</h3>

        <div className="border border-gray-300 p-2 mb-4 rounded-md">
          <p className="text-sm font-medium mb-2">Budget</p>

          <input type="range" className="w-full mb-2" />

          <span className="border border-gray-300 p-1 rounded-md inline-block w-1/2 text-center">
            Rs 50,000
          </span>

          <span className="border border-gray-300 p-1  rounded-md inline-block w-1/2 text-center">
            Rs 15,00,000
          </span>
        </div>

        
          <div><LocationFilter/></div>

          
        <div><BrandFilter/></div>

        

         <div className="mb-4 border border-gray-300 p-2 rounded-md flex items-center justify-between">
           <p className="font-semibold text-sm">By Kilometers Driven (kMs)</p>
           <span className="text-lg font-semibold">+</span>
        </div>

         
        <div><FuelFilter/></div>

         <div className="mb-4 border border-gray-300 p-2 rounded-md flex items-center justify-between">
           <p className="font-semibold text-sm">By Owner</p>
           <span className="text-lg font-semibold">+</span>
        </div>

         {/* <div className="mb-4 border border-gray-300 p-2 rounded-md flex items-center justify-between">
           <p className="font-semibold text-sm">By Transmission</p>
           <span className="text-lg font-semibold">+</span>
        </div> */}
        <div><TransmisionFilter/></div>

      </aside>
      

      <section className="w-full lg:w-3/4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newCar.map((newCar) => (
            <div
              key={newCar.id}
              className="border border-gray-300 rounded-lg hover:shadow-md transition"
            >
              
              <div className="relative">
                <img
                  src={newCar.image}
                  alt={newCar.name}
                  className="bg-blue-50 w-full h-40 rounded-lg cursor-pointer"
                />

                <button
                  onClick={() => toggleWishlist(newCar)}
                  className="absolute top-2 right-2 bg-white p-2 rounded-full shadow"
                >
                  {wishlist.some((item) => item.id === newCar.id) ? (
                    <FaHeart className="text-red-500" />
                  ) : (
                    <FiHeart />
                  )}
                </button>
              </div>

              <div className="p-3">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium text-sm">{newCar.name}</h3>
                  <p className="text-blue-600 font-semibold text-sm">
                    {newCar.price}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-xs text-gray-500 justify-between">
                  <span>{newCar.loaction}</span>
                  <span>{newCar.fuel}</span>
                  <span>{newCar.calendar}</span>
                  <span>{newCar.km}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default NewCar;