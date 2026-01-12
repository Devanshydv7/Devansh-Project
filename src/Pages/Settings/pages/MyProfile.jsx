import { useState } from "react";
import Sidebar from "../Sidebar";

function MyProfile() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    customerId: "",
    customerType: "",
    mobile: "",
    state: "",
    city: "",
    pincode: "",
    address: "",
    address1: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
   
      <h1 className="text-2xl font-semibold mb-6">Setting</h1>

      <div className="flex gap-8">
      
        <aside className="w-64 shrink-0">
          <Sidebar />
        </aside>

   
        <div className="w-px bg-gray-200" />

       
        <div className="flex-1">
     
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-semibold">
              My Profile{" "}
              <span className="text-sm font-normal text-gray-500 ml-1">
                Member Since Nov 08, 2025
              </span>
            </h2>

            <button className="bg-[#003DA6] text-white px-8 py-2 rounded-md">
              Edit
            </button>
          </div>

        
          <div className="flex justify-center mb-10">
            <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-[#003DA6]" />
            </div>
          </div>

    
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 max-w-4xl">
         
            <div>
              <label className="block text-sm font-medium mb-1">
                Full Name
              </label>
              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter Your Name"
                className="w-full h-[44px] border border-gray-300 rounded-lg px-4"
              />
            </div>

     
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-sm font-medium">Email</label>
                <span className="text-xs text-red-500">
                  Email not verified
                </span>
              </div>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Email Address"
                className="w-full h-[44px] border border-gray-300 rounded-lg px-4"
              />
            </div>

     
            <div>
              <label className="block text-sm font-medium mb-1">
                Customer ID
              </label>
              <input
                name="customerId"
                value={formData.customerId}
                onChange={handleChange}
                placeholder="Enter Your Id"
                className="w-full h-[44px] border border-gray-300 rounded-lg px-4"
              />
            </div>

      
            <div>
              <label className="block text-sm font-medium mb-1">
                Customer Type
              </label>
              <input
                name="customerType"
                value={formData.customerType}
                onChange={handleChange}
                placeholder="Enter Your Type"
                className="w-full h-[44px] border border-gray-300 rounded-lg px-4"
              />
            </div>

         
            <div>
              <label className="block text-sm font-medium mb-1">
                Mobile
              </label>
              <input
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter Your Mobile Number"
                className="w-full h-[44px] border border-gray-300 rounded-lg px-4"
              />
            </div>

         
            <div>
              <label className="block text-sm font-medium mb-1">
                State
              </label>
              <input
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="State"
                className="w-full h-[44px] border border-gray-300 rounded-lg px-4"
              />
            </div>

      
            <div>
              <label className="block text-sm font-medium mb-1">
                City
              </label>
              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter Your City"
                className="w-full h-[44px] border border-gray-300 rounded-lg px-4"
              />
            </div>

          
            <div>
              <label className="block text-sm font-medium mb-1">
                Pincode
              </label>
              <input
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="Enter Your PinCode"
                className="w-full h-[44px] border border-gray-300 rounded-lg px-4"
              />
            </div>

           
            <div>
              <label className="block text-sm font-medium mb-1">
                Address
              </label>
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter Your Address"
                className="w-full h-[44px] border border-gray-300 rounded-lg px-4"
              />
            </div>

           
            <div>
              <label className="block text-sm font-medium mb-1">
                Address 1
              </label>
              <input
                name="address1"
                value={formData.address1}
                onChange={handleChange}
                placeholder="Address"
                className="w-full h-[44px] border border-gray-300 rounded-lg px-4"
              />
            </div>
          </div>

          
          <div className="mt-14 max-w-4xl">
            <h3 className="text-lg font-semibold mb-1">
              Delete Account
            </h3>
            <p className="text-sm text-gray-500 mb-2">
              Permanently delete your 121Cars account.
            </p>
            <button className="text-red-600 font-medium">
              Delete account
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MyProfile;
