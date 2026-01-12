import AuctionFilter from "../Components/Filters/AuctionFilter";
import LocationFilter from "../Components/Filters/LocationFilter";
import BrandFilter from "../Components/Filters/BrandFilter";
import auction from "../data/auction";
import { useState, useEffect } from "react";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";

function Auctions() {
  const [auctionData, setAuctionData] = useState(auction);

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const updateBid = (id, newBid) => {
    const updatedAuction = auctionData.map((auc) =>
      auc.id === id ? { ...auc, openingBid: newBid } : auc
    );
    setAuctionData(updatedAuction);
  };

  const toggleWishlist = (auctionItem) => {
    const exists = wishlist.find(
      (item) => item.id === auctionItem.id && item.type === "auction"
    );

    if (exists) {
      setWishlist(
        wishlist.filter(
          (item) => !(item.id === auctionItem.id && item.type === "auction")
        )
      );
    } else {
      setWishlist([...wishlist, { ...auctionItem, type: "auction" }]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">
      <aside className="w-full lg:w-1/4">
        <h3 className="border border-gray-300 p-2 font-semibold mb-4 rounded-md">Filters</h3>

        <AuctionFilter />

        <div className="border p-2 mb-4 rounded-md border border-gray-300">
          <p className="text-sm font-medium mb-2 ">Budget</p>
          <input type="range" className="w-full mb-2" />
          <div className="flex gap-2">
            <span className="border border-gray-300 p-1 rounded-md w-1/2 text-center">
              Rs 50,000
            </span>
            <span className="border border-gray-300 p-1 rounded-md w-1/2 text-center">
              Rs 15,00,000
            </span>
          </div>
        </div>

        <LocationFilter />
        <BrandFilter />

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
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold">Auction</h2>
            <p className="text-sm text-gray-500">
              Get More Value with Our Pre-Owned Selection
            </p>
          </div>

          <select className=" my-4 border border-gray-300 px-4 py-2 rounded text-sm">
            <option>sort by: Recently Added</option>
            <option>price: high to low</option>
            <option>price: low to high</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {auctionData.map((auction) => (
            <div
              key={auction.id}
              className="border border-gray-300 rounded-lg hover:shadow-md transition"
            >
              <div className="relative">
                <img
                  src={auction.image}
                  alt={auction.name}
                  className="w-full h-40 rounded-lg cursor-pointer bg-blue-50"
                />

                {auction.isLive && (
                  <div className="absolute top-2 left-2 flex items-center gap-1 bg-red-600 text-white text-xs font-semibold px-1 py-0 rounded-full shadow">
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                    LIVE
                    <span className="bg-white text-red-600 px-1.5    rounded-full text-[10px] font-bold">
                      {auction.liveCount}
                    </span>
                  </div>
                )}

                <button
                  onClick={() => toggleWishlist(auction)}
                  className="absolute top-2 right-2 bg-white p-2 rounded-full shadow"
                >
                  {wishlist.some(
                    (item) => item.id === auction.id && item.type === "auction"
                  ) ? (
                    <FaHeart className="text-red-500" />
                  ) : (
                    <FiHeart />
                  )}
                </button>
              </div>

              <div className="p-4 space-y-3">
                <span className="inline-block bg-green-600 text-white text-xs px-2 py-1 rounded">
                  Opening Bid: Rs. {auction.openingBid}
                </span>

                <h3 className="text-sm font-semibold">
                  {auction.name}
                  <br />
                  <span className="text-xs text-gray-500">{auction.code}</span>
                </h3>

                <div className="flex justify-between items-center border border-gray-300 rounded-lg px-3 py-2">
                  <button
                    className="text-xl bg-gray-100 rounded-md px-2"
                    onClick={() =>
                      updateBid(auction.id, auction.openingBid - 5000)
                    }
                  >
                    -
                  </button>

                  <span>{auction.openingBid}</span>

                  <button
                    className="text-xl bg-gray-100 rounded-md px-2"
                    onClick={() =>
                      updateBid(auction.id, auction.openingBid + 5000)
                    }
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

              <div className="p-3 flex flex-wrap gap-2 justify-between text-xs text-gray-500">
                <span>{auction.loaction}</span>
                <span>{auction.fuel}</span>
                <span>{auction.year}</span>
                <span>{auction.km}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Auctions;
