import { FiMapPin, FiHeart, FiShare2 } from "react-icons/fi";
import { BsFuelPump } from "react-icons/bs";
import { MdOutlineSpeed } from "react-icons/md";
import { SlCalender } from "react-icons/sl";

function CarSummary({ data }) {
  return (
    <div className="bg-white rounded-2xl p-6 border sticky top-24">

      <div className="flex justify-between items-start gap-4">
        <div>
          <h1 className="text-xl font-semibold leading-snug">

            {data.title}
            <br />
            <span className="text-gray-500 text-sm">{data.stockId}</span>
          </h1>
        </div>

        <div className="flex gap-2">
          <button className="p-2 rounded-full bg-gray-100">
            <FiShare2 />
          </button>
          <button className="p-2 rounded-full bg-gray-100">
            <FiHeart />
          </button>
        </div>
      </div>

      <p className="text-blue-700 text-2xl font-bold mt-4">
{data.price}</p>

      <div className="flex flex-wrap gap-5 text-sm text-gray-600 mt-4">

        <Meta icon={<FiMapPin />} label={data.city} />
        <Meta icon={<BsFuelPump />} label={data.fuel} />
        <Meta icon={<SlCalender />} label={data.year} />
        <Meta icon={<MdOutlineSpeed />} label={data.kms} />
      </div>

     <button className="w-full mt-6 bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl font-semibold transition">
  Make offer
</button>

    </div>
  );
}

function Meta({ icon, label }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </div>
  );
}

export default CarSummary;
