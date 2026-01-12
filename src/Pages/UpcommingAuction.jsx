import AuctionFilter from "../Components/Filters/AuctionFilter";
import LocationFilter from "../Components/Filters/LocationFilter";
import BrandFilter from "../Components/Filters/BrandFilter";
import upcommingauction from "../data/upcommingauction";

import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";

import { useState, useEffect } from "react";

function UpcommingAuction() {


  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

 
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

 
  const toggleWishlist = (item) => {
    const exists = wishlist.some(
      (w) => w.id === item.id && w.type === "upcommingauction"
    );

    if (exists) {
      setWishlist(
        wishlist.filter(
          (w) => !(w.id === item.id && w.type === "upcommingauction")
        )
      );
    } else {
      setWishlist([...wishlist, { ...item, type: "upcommingauction" }]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">

      
 <aside className="w-full lg:w-1/4">
        <h3 className="border p-2 font-semibold mb-4 rounded-md">Filters</h3>

        <AuctionFilter />

        <div className="border p-2 mb-4 rounded-md">
          <p className="text-sm font-medium mb-2">Budget</p>
          <input type="range" className="w-full mb-2" />
          <div className="flex gap-2">
            <span className="border p-1 rounded-md w-1/2 text-center">
              Rs 50,000
            </span>
            <span className="border p-1 rounded-md w-1/2 text-center">
              Rs 15,00,000
            </span>
          </div>
        </div>

        <LocationFilter />
        <BrandFilter />

        <div className="mb-4 border p-2 rounded-md flex items-center justify-between">
          <p className="font-semibold text-sm">By Kilometers Driven (kMs)</p>
          <span className="text-lg font-semibold">+</span>
        </div>

        <div className="mb-4 border p-2 rounded-md flex items-center justify-between">
          <p className="font-semibold text-sm">By Fuel Type</p>
          <span className="text-lg font-semibold">+</span>
        </div>

        <div className="mb-4 border p-2 rounded-md flex items-center justify-between">
          <p className="font-semibold text-sm">By Owner</p>
          <span className="text-lg font-semibold">+</span>
        </div>

        <div className="mb-4 border p-2 rounded-md flex items-center justify-between">
          <p className="font-semibold text-sm">By Transmission</p>
          <span className="text-lg font-semibold">+</span>
        </div>
      </aside>

      
      <section className="w-full lg:w-3/4">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold">Upcomming Auction</h2>
            <p className="text-sm text-gray-500">
              Get More Value with Our Pre-Owned Selection
            </p>
          </div>

          <select className="border px-4 py-2 rounded text-sm">
            <option>sort by: Recently Added</option>
            <option>price: high to low</option>
            <option>price: low to high</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcommingauction.map((item) => (
            <div
              key={item.id}
              className="border rounded-lg hover:shadow-md transition w-full h-full"
            >
              
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-40 rounded-lg"
                />

                <button
                  onClick={() => toggleWishlist(item)}
                  className="absolute top-2 right-2 bg-white p-2 rounded-full shadow"
                >
                  {wishlist.some(
                    (w) =>
                      w.id === item.id &&
                      w.type === "upcommingauction"
                  ) ? (
                    <FaHeart className="text-red-500" />
                  ) : (
                    <FiHeart />
                  )}
                </button>
              </div>

             
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 gap-1">
                <h3 className="text-sm font-semibold">
                  {item.name}
                  <br />
                  <span className="text-sm font-semibold">
                    {item.code}
                  </span>
                </h3>

                <p className="text-blue-600 font-semibold text-sm mb-2">
                  {item.price}
                </p>
              </div>

             
              <div className="p-3 flex flex-wrap gap-2 justify-between text-xs text-gray-500">
                <span>{item.loaction}</span>
                <span>{item.fuel}</span>
                <span>{item.year}</span>
                <span>{item.km}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default UpcommingAuction;
