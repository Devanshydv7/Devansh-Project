import logo from "../assets/Images/Frame.png";
import { useEffect, useState } from "react";

function WishList() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedWishlist = localStorage.getItem("wishlist");
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }
  }, []);

  //  it is empyt state
  if (wishlist.length === 0) {
    return (
      <div className="m-20 min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <h2 className="text-2xl font-semibold mb-2">Wishlist</h2>
          <p className="text-gray-500">
            Your Dream Car, All in One Place – Discover, Shortlist, and Make the
            Perfect Choice
          </p>
        </div>

        <div className="flex justify-center mb-6">
          <img src={logo} alt="wishlist" className="w-20 h-20" />
        </div>

        <h2 className="text-2xl font-semibold mb-2">
          Your Wishlist is empty
        </h2>
        <p className="text-gray-500">
          You can add a car to your favourites by clicking on the ❤️ icon
        </p>
      </div>
    );
  }

  
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-semibold mb-6">My Wishlist ❤️</h2>

      {/* these are the values that we get from the wishlist  */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((car) => (
          <div
            key={car.id}
            className="border rounded-lg hover:shadow-md transition"
          >
            <img
              src={car.image}
              alt={car.name}
              className="w-full h-40 rounded-t-lg bg-blue-50"
            />

            <div className="p-3">
              <div className="flex justify-between mb-2">
                <h3 className="font-medium text-sm">{car.name}</h3>
                <p className="text-blue-600 font-semibold text-sm">
                  {car.price}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-xs text-gray-500 justify-between">
                <span>{car.location}</span>
                <span>{car.fuel}</span>
                <span>{car.calendar}</span>
                <span>{car.km}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WishList;
