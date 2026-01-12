import heroImg from "../../assets/Car/image 94.png";

// image 94.png

import { useState } from "react";

import PersonalDetails from "./steps/PersonalDetails";
import CarDetails from "./steps/CarDetails";
import UploadImages from "./steps/UploadImages";

function SellCarForm() {
  const [page, setPage] = useState(0);

  const [formData, setFormData] = useState({
    // Ppersonal ki details
    email: "",
    address: "",
    address1: "",
    pincode: "",
    state: "",
    city: "",

    // car ki detail
    registrationNumber: "",
    registrationYear: "",
    owners: "",
    kmsDriven: "",
    color: "",
    regState: "",
    regCity: "",
    insurance: "",
    expectedPrice: "",

    // image
    images: [],
  });

  const FormTitles = [
    "Personal Details",
    "Car Details",
    "Upload Images",
  ];

  // it control which form is show in the UI
  const PageDisplay = () => {
    if (page === 0) {
      return (
        <PersonalDetails
          formData={formData}
          setFormData={setFormData}
        />
      );
    } else if (page === 1) {
      return (
        <CarDetails
          formData={formData}
          setFormData={setFormData}
        />
      );
    } else {
      return (
        <UploadImages
          formData={formData}
          setFormData={setFormData}
        />
      );
    }
  };

 return (
  <div className="max-w-7xl mx-auto px-4 py-10">
    <h1 className="text-2xl font-semibold mb-1">Sell Car</h1>
    <p className="text-gray-500 mb-8">
      Sell your car with confidence, ease, and zero hassle.
    </p>

    {/* Step Progress means when we go from personal detail to car detail it change this is upside bar  */}
    <div className="flex items-center gap-6 mb-8">
      {FormTitles.map((title, index) => (
        <div key={index} className="flex items-center gap-2">
          <div
            className={`w-4 h-4 rounded-full border-2 ${
              page >= index
                ? "bg-blue-600 border-blue-600"
                : "border-gray-300"
            }`}
          />
          <span
            className={`text-sm ${
              page >= index ? "text-blue-600" : "text-gray-400"
            }`}
          >
            {title}
          </span>
        </div>
      ))}
    </div>

   
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
      
      
      <div className="bg-white p-6 rounded-lg shadow">
        {PageDisplay()}

        <div className="flex justify-between mt-8">
          <button
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
            className="px-6 py-2 border rounded disabled:opacity-50"
          >
            Prev
          </button>

          <button
            onClick={() => {
              if (page === FormTitles.length - 1) {
                console.log(formData);
                alert("Car Submitted Successfully");
              } else {
                setPage((p) => p + 1);
              }
            }}
            className="px-8 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {page === FormTitles.length - 1 ? "Submit" : "Continue"}
          </button>
        </div>
      </div>

      {/* right side area for image  */}
      <div className="hidden lg:flex justify-center">
        
                  <img src={heroImg} alt="Sell Car" className="w-full max-w-md" />
                </div>
        
      </div>
   
  </div>
);

}

export default SellCarForm;
