import { useState } from "react";
import { useNavigate } from "react-router-dom";

const states = [
  { label: "Auctions", path: "/auctions" },
  { label: "ClosedAuction", path: "/closed-auction" },
  { label: "UpcommingAuction", path: "/upcomming-auction" },
];

function AuctionFilter() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const handleClick = (index, path) => {
    setSelected(index);
    navigate(path);
  };

  return (
    <div className="border border-gray-300 p-3 mb-4 rounded-md w-full">
      <div
        className="flex justify-between cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <p className="font-semibold text-sm">Auction Type</p>
        <span className="text-lg font-semibold">
          {open ? "−" : "+"}
        </span>
      </div>

      {open && (
        <div className="mt-3">
          <ul className="space-y-2 text-sm">
            {states.map((item, index) => (
              <li
                key={index}
                onClick={() => handleClick(index, item.path)}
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

                {item.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default AuctionFilter;
