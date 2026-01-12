import { BsCarFront, BsShieldCheck } from "react-icons/bs";
import { FiMapPin } from "react-icons/fi";
import { MdEventSeat } from "react-icons/md";

const icons = {
  bodyType: <BsCarFront />,
  registrationCity: <FiMapPin />,
  registrationType: <BsCarFront />,
  seatingCapacity: <MdEventSeat />,
  engineCapacity: <BsCarFront />,
  upholstery: <MdEventSeat />,
  cylinders: <BsCarFront />,
  interiorColor: <BsCarFront />,
  accidentFree: <BsShieldCheck />,
  warranty: <BsShieldCheck />,
  insurance: <BsShieldCheck />,
};

function CarDetailsInfo({ data }) {
  return (
    <div className="bg-white rounded-2xl border p-6 mt-10">
      <h2 className="text-xl font-semibold mb-6">
        Car Details
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {Object.entries(data).map(([key, value]) => (
          <DetailItem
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

function DetailItem({ icon, label, value }) {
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

export default CarDetailsInfo;
