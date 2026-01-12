import { useState, useEffect } from "react";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";

function CarSimilar({ cars }) {
  const [auctionData, setAuctionData] = useState(cars);

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const updateBid = (id, newBid) => {
    setAuctionData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, openingBid: newBid } : item
      )
    );
  };

  const toggleWishlist = (car) => {
    const exists = wishlist.find(
      (item) => item.id === car.id && item.type === "auction"
    );

    if (exists) {
      setWishlist(
        wishlist.filter(
          (item) => !(item.id === car.id && item.type === "auction")
        )
      );
    } else {
      setWishlist([...wishlist, { ...car, type: "auction" }]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Heading */}
      <h2 className="text-xl font-semibold mb-1">Auction</h2>
      <p className="text-sm text-gray-500 mb-6">
        Get More Value with Our Pre-Owned Selection
      </p>

      {/* ✅ HORIZONTAL SCROLL */}
      <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
        {auctionData.map((car) => (
          <div
            key={car.id}
            className="min-w-[300px] max-w-[300px] border rounded-lg hover:shadow-md transition flex-shrink-0"
          >
            {/* Image */}
            <div className="relative">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-40 rounded-t-lg bg-blue-50 object-contain"
              />

              {car.isLive && (
                <div className="absolute top-2 left-2 flex items-center gap-1 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                  LIVE
                  <span className="bg-white text-red-600 px-1 rounded-full text-[10px] font-bold">
                    {car.liveCount}
                  </span>
                </div>
              )}

              <button
                onClick={() => toggleWishlist(car)}
                className="absolute top-2 right-2 bg-white p-2 rounded-full shadow"
              >
                {wishlist.some(
                  (item) => item.id === car.id && item.type === "auction"
                ) ? (
                  <FaHeart className="text-red-500" />
                ) : (
                  <FiHeart />
                )}
              </button>
            </div>

            {/* Content */}
            <div className="p-4 space-y-3">
              <span className="inline-block bg-green-600 text-white text-xs px-2 py-1 rounded">
                Opening Bid: Rs. {car.openingBid}
              </span>

              <h3 className="text-sm font-semibold leading-snug">
                {car.name}
                <br />
                <span className="text-xs text-gray-500">{car.code}</span>
              </h3>

              {/* Bid controls */}
              <div className="flex justify-between items-center border rounded-lg px-3 py-2">
                <button
                  className="text-xl bg-gray-100 rounded-md px-2"
                  onClick={() => updateBid(car.id, car.openingBid - 5000)}
                >
                  −
                </button>

                <span className="text-sm font-medium">
                  {car.openingBid}
                </span>

                <button
                  className="text-xl bg-gray-100 rounded-md px-2"
                  onClick={() => updateBid(car.id, car.openingBid + 5000)}
                >
                  +
                </button>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 border border-blue-600 text-blue-600 py-2 rounded-xl text-sm">
                  Make Offer
                </button>
                <button className="flex-1 bg-blue-600 text-white py-2 rounded-xl text-sm">
                  Bid
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 pb-4 flex justify-between text-xs text-gray-500">
              <span>{car.loaction}</span>
              <span>{car.fuel}</span>
              <span>{car.year}</span>
              <span>{car.km} km</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CarSimilar;
