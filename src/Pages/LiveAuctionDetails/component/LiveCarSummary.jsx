import { FiHeart, FiShare2, FiMapPin } from "react-icons/fi";

export default function LiveCarSummary() {
  return (
    <div className="border rounded-xl p-4 shadow-sm bg-white sticky top-4">
      
   
      <div className="inline-block bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
        Opening Bid: Rs. 7,50,000
      </div>

  
      <h2 className="text-lg font-semibold leading-snug">
        Skoda Kylq Style 1.0L TSI MT
      </h2>
      <p className="text-sm text-gray-500 mb-3">
        VNA2502140
      </p>


      <div className="flex items-center gap-3 absolute top-4 right-4">
        <button className="p-2 rounded-full border hover:bg-gray-100">
          <FiShare2 size={16} />
        </button>
        <button className="p-2 rounded-full border hover:bg-gray-100">
          <FiHeart size={16} />
        </button>
      </div>

   
      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
        <div className="flex items-center gap-1">
          <FiMapPin size={14} />
          Gurugram
        </div>
        <div>Petrol</div>
        <div>2024</div>
        <div>13 kms</div>
      </div>

     
      <div className="flex items-center justify-between bg-gray-100 rounded-lg mb-4">
        <button className="px-4 py-2 text-lg font-semibold">−</button>
        <span className="text-blue-700 font-semibold text-lg">
          Rs. 7,50,000
        </span>
        <button className="px-4 py-2 text-lg font-semibold">+</button>
      </div>

  
      <div className="flex items-center justify-between mb-4">
        <label className="text-sm text-gray-600">
          Auto Bid: <span className="text-gray-400">Enter Amount</span>
        </label>
        <input type="checkbox" className="toggle toggle-primary" />
      </div>

   
      <div className="flex gap-3">
        <button className="w-1/2 border border-blue-700 text-blue-700 font-medium py-2 rounded-lg hover:bg-blue-50">
          Make offer
        </button>
        <button className="w-1/2 bg-blue-700 text-white font-medium py-2 rounded-lg hover:bg-blue-800">
          Bid
        </button>
      </div>

    </div>
  );
}
