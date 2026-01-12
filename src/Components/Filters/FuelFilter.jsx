import { CiSearch } from "react-icons/ci";


import { useState } from "react";

const states = [
  "Petrol",
  "Diesel",
   "CNG",
   "Electric",
   "Hybrid",
   "LPG",
];

function FuelFilter() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  return (
    <div className="border border-gray-300 p-3 mb-4 rounded-md w-full">
      
      <div
        className="flex justify-between cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <p className="font-semibold text-sm">By Fuel Type
        </p>
        <span className="text-lg font-semibold">
          {open ? "−" : "+"}
        </span>
      </div>

      {open && (
        <div className="mt-3">
          
          <div className="flex items-center border rounded-md px-2 mb-3">
            <span className="text-gray-500"><CiSearch /></span>
            <input
              type="text"
              placeholder="Search state"
              className="flex-1 p-2.5 text-sm outline-none ml-2"
            />
          </div>

          
          <ul className="space-y-2 text-sm">
            {states.map((state, index) => (
              <li
                key={index}
                onClick={() => setSelected(index)}
                className="flex items-center gap-3 cursor-pointer"
              >
                
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center
                    ${
                      selected === index
                        ? "border-black"
                        : "border-gray-400"
                    }`}
                >
                  {selected === index && (
                    <span className="w-2.5 h-2.5 bg-black rounded-full"></span>
                  )}
                </span>

                {state}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default FuelFilter;