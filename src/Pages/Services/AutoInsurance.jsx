import heroImg from "../../assets/Car/image 94.png";

import { useState } from "react";

function AutoInsurance() {
  const [policyType, setPolicyType] = useState("new");

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        
        <div className="max-w-md">

          <div className="flex items-center gap-2 mb-2">
            {/* <span className="text-xl cursor-pointer">←</span> */}
            <h1 className="text-2xl font-semibold">Sell Car</h1>
          </div>

          <p className="text-gray-500 mb-6">
            Sell your car with confidence, ease, and zero hassle.
          </p>

          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center">
                ✓
              </span>
              <span className="text-sm">Personal details</span>
            </div>
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="w-5 h-5 rounded-full border border-gray-300"></span>
            <span className="text-sm text-gray-400">Car details</span>
          </div>

         
          <div className="flex gap-6 mb-6">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                checked={policyType === "new"}
                onChange={() => setPolicyType("new")}
              />
              New Policy
            </label>

            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                checked={policyType === "renewal"}
                onChange={() => setPolicyType("renewal")}
              />
              Renewal
            </label>
          </div>

         
          <Input label="Full Name*" placeholder="Full Name" />
          <Input label="Email*" placeholder="Email Address" />

         
          <div className="mb-4">
            <label className="label">Mobile Number*</label>
            <div className="flex gap-2">
              <div className="border border-gray-300 rounded-lg px-3 flex items-center">
                🇮🇳
              </div>
              <input
                type="tel"
                placeholder="Mobile Number"
                className="input flex-1"
              />
            </div>
          </div>

          <Select label="State*"/>
          <Select label="City*" />
          <Input label="RTO Code*" placeholder="RTO Code" />

       
          {policyType === "new" && (
            <>
              <Input label="Purchase Date" type="date" />
              <FileInput label="Copy of vehicle sales invoice" />
            </>
          )}

          {policyType === "renewal" && (
            <>
              <Input label="Policy Expiry Date" type="date" />
              <Select label="Did you make a claim in your previous policy" />
            </>
          )}

          
          <button className="w-full bg-blue-700 text-white py-3 rounded-lg font-medium hover:bg-blue-800 mt-4">
            Submit
          </button>

        </div>

       
       <div className="hidden lg:flex justify-center m-15">
                        
                                  <img src={heroImg} alt="Sell Car" className="w-full max-w-md" />
                                </div>

      </div>

      
    </section>
  );
}

export default AutoInsurance;



function Input({ label, placeholder, type = "text" }) {
  return (
    <div className="mb-4">
      <label className="label">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="input"
      />
    </div>
  );
}

function Select({ label }) {
  return (
    <div className="mb-4">
      <label className="label">{label}</label>
      <select className="input text-gray-500">
        <option>Select</option>
      </select>
    </div>
  );
}

function FileInput({ label }) {
  return (
    <div className="mb-4">
      <label className="label">{label}</label>
      <div className="border border-gray-300 rounded-lg px-3 py-2">
        <input type="file" />
      </div>
    </div>
  );
}

