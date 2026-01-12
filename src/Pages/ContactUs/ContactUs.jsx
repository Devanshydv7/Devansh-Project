import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

function ContactUs() {
  return (
    <div className="bg-white">
    
      <section className="bg-[#F7FAFD] py-14">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row justify-between items-center gap-10">
          
       
          <div>
            <p className="text-blue-600 font-medium mb-2">Contact Us</p>
            <h1 className="text-4xl font-bold leading-snug">
              We would love <br /> hear you
            </h1>
          </div>

          
          <div className="flex gap-6">
            <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-xl shadow-sm">
              <div className="w-10 h-10 flex items-center justify-center bg-blue-100 rounded-full">
                <FiPhone className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-semibold">Call Us</p>
                <p className="text-sm text-gray-600">080 6900 3500</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-xl shadow-sm">
              <div className="w-10 h-10 flex items-center justify-center bg-blue-100 rounded-full">
                <FiMail className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-semibold">Mail Us</p>
                <p className="text-sm text-gray-600">contactus@121cars.in</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-14">
        
        
        <div>
          <h2 className="text-2xl font-semibold mb-2">Send us a message</h2>
          <p className="text-gray-500 mb-8">
            Fill out the form and our team will get back to you as quickly as we can.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <FaFacebookF className="text-blue-600 text-xl" />
              <div>
                <p className="text-sm font-medium">Facebook</p>
                <p className="text-xs text-gray-500">Autoconcepts121CARS</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaInstagram className="text-pink-500 text-xl" />
              <div>
                <p className="text-sm font-medium">Instagram</p>
                <p className="text-xs text-gray-500">121cars.in</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FiMapPin className="text-blue-600 text-xl mt-1" />
              <div>
                <p className="text-sm font-medium">Corporate Office</p>
                <p className="text-xs text-gray-500 leading-relaxed">
                  D-219, 2nd Floor, JMD Megapolis, <br />
                  Sector 48, Sohna Road, <br />
                  Gurugram, Haryana - 122 018
                </p>
              </div>
            </div>

            
            <div className="w-full h-48 rounded-xl overflow-hidden border">
              <iframe
                title="map"
                src="https://maps.google.com/maps?q=JMD%20Megapolis%20Gurugram&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

       
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium">Full Name*</label>
              <input
                className="w-full mt-1 border rounded-lg px-4 py-2"
                placeholder="Full Name"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Mobile Number*</label>
              <input
                className="w-full mt-1 border rounded-lg px-4 py-2"
                placeholder="Mobile Number"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                className="w-full mt-1 border rounded-lg px-4 py-2"
                placeholder="Email Address"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Type Of Query*</label>
              <select className="w-full mt-1 border rounded-lg px-4 py-2">
                <option>Select</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Describe Your Query*</label>
            <textarea
              className="w-full mt-1 border rounded-lg px-4 py-3 h-32"
              placeholder="Describe here"
            />
          </div>

          <div className="flex justify-between items-center">
            <div className="border rounded px-4 py-2 text-sm text-gray-500">
              I'm not a robot
            </div>

            <button className="bg-[#003DA6] text-white px-10 py-2 rounded-lg font-medium">
              Submit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactUs;
