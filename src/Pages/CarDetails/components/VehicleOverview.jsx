import {MdOutlineCalendarToday,  MdOutlineSpeed,} from "react-icons/md";
import { FiUser, FiMapPin } from "react-icons/fi";
import { BsCarFront, BsFuelPump } from "react-icons/bs";
import { TbManualGearbox } from "react-icons/tb";

const icons = {
  registeredYear: <MdOutlineCalendarToday />,
  owner: <FiUser />,
  kilometers: <MdOutlineSpeed />,
  make: <BsCarFront />,
  model: <BsCarFront />,
  variant: <BsCarFront />,
  transmission: <TbManualGearbox />,
  fuelType: <BsFuelPump />,
  color: <BsCarFront />,
  city: <FiMapPin />,
  expectedPrice: <BsCarFront />,
};

function VehicleOverview({ data }) {
  return (
    <div className="bg-white rounded-2xl border p-6">
      <h2 className="text-xl font-semibold mb-6">
        Vehicle Overview
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {Object.entries(data).map(([key, value]) => (
          <OverviewItem
            key={key}
            icon={icons[key]}
            label={key}
            value={value}
          />
        ))}
      </div>
    </div>
  );
}

function OverviewItem({ icon, label, value }) {
  return (
    <div className="flex gap-3">
      <span className="text-xl text-blue-600">{icon}</span>
      <div>
        <p className="text-gray-500 text-sm capitalize">
          {label.replace(/([A-Z])/g, " $1")}
        </p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
}

export default VehicleOverview;
