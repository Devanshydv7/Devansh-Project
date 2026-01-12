import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import Sidebar from "../Sidebar";

function PasswordSecurity() {
  const [show, setShow] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
     
      <h1 className="text-2xl font-semibold mb-6">Setting</h1>

      <div className="flex gap-8">
       
        <aside className="w-64 shrink-0">
          <Sidebar />
        </aside>

        
        <div className="w-px bg-gray-200" />

       
        <div className="flex-1">
          <h2 className="text-xl font-semibold mb-8">
            Password & Security
          </h2>

         
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
           
            <div>
              <label className="block text-sm font-medium mb-1">
                New Password
              </label>
              <div className="relative">
                <input
                  type={show ? "text" : "password"}
                  placeholder="Password"
                  className="w-full h-[44px] border border-gray-300 rounded-lg px-4 pr-10"
                />
                <button
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-3 text-gray-500"
                >
                  {show ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            
            <div>
              <label className="block text-sm font-medium mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={show ? "text" : "password"}
                  placeholder="Confirm Password"
                  className="w-full h-[44px] border border-gray-300 rounded-lg px-4 pr-10"
                />
                <button
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-3 text-gray-500"
                >
                  {show ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>
          </div>

          
          <div className="mt-10 max-w-3xl flex justify-end">
            <button className="bg-[#003DA6] text-white px-12 py-2 rounded-md">
              Update
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PasswordSecurity;
