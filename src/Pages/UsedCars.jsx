import car from "../data/car";
import LocationFilter from "../Components/Filters/LocationFilter";
import BrandFilter from "../Components/Filters/BrandFilter";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { useState, useEffect } from "react";

function UsedCars() {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (carItem) => {
    const exists = wishlist.find((item) => item.id === carItem.id);//(check inside the wishlist box is ther any car with same ID)

    if (exists) {
      setWishlist(wishlist.filter((item) => item.id !== carItem.id)); //if match then remove from the cart(here car is already in the wishlist)
    } else {
      setWishlist([...wishlist, carItem]);//if not match then add this car card to the wistlist(here car is not in the wishlist) 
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

         <div className="mb-4 border border-gray-300 p-2 rounded-md flex items-center justify-between">
           <p className="font-semibold text-sm">By Fuel Type</p>
           <span className="text-lg font-semibold">+</span>
        </div>

         <div className="mb-4 border border-gray-300 p-2 rounded-md flex items-center justify-between">
           <p className="font-semibold text-sm">By Owner</p>
           <span className="text-lg font-semibold">+</span>
        </div>

         <div className="mb-4 border border-gray-300 p-2 rounded-md flex items-center justify-between">
           <p className="font-semibold text-sm">By Transmission</p>
           <span className="text-lg font-semibold">+</span>
        </div>

      </aside>
      

      <section className="w-full lg:w-3/4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {car.map((car) => (
            <div
              key={car.id}
              className="border border-gray-300 rounded-lg hover:shadow-md transition"
            >
              
              <div className="relative">
                <img
                  src={car.image}
                  alt={car.name}
                  className="bg-blue-50 w-full h-40 rounded-lg cursor-pointer"
                />

                <button
                  onClick={() => toggleWishlist(car)}
                  className="absolute top-2 right-2 bg-white p-2 rounded-full shadow"
                >
                  {wishlist.some((item) => item.id === car.id) ? ( // is this car inside the wishlist -> if yes ->red if no->grey
                    <FaHeart className="text-red-500" />
                  ) : (
                    <FiHeart />
                  )}
                </button>
              </div>

              <div className="p-3">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium text-sm">{car.name}</h3>
                  <p className="text-blue-600 font-semibold text-sm">
                    {car.price}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-xs text-gray-500 justify-between">
                  <span>{car.loaction}</span>
                  <span>{car.fuel}</span>
                  <span>{car.calendar}</span>
                  <span>{car.km}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default UsedCars;

