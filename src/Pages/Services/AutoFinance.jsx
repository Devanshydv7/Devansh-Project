import heroImg from "../../assets/Car/image 94.png";

function AutoFinance() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="max-w-md">
          <h1 className="text-2xl font-semibold mb-1">Auto Finance</h1>
          <p className="text-gray-500 mb-6">
            Finance your car with confidence.
          </p>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Full Name*</label>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Email*</label>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Mobile Number*
            </label>
            <div className="flex gap-2">
              <div className="border border-gray-300 rounded-lg px-3 flex items-center">
                🇮🇳
              </div>
              <input
                type="tel"
                placeholder="Mobile Number"
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">State*</label>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-500">
              <option>Select State</option>
              <option>Uttar Pradesh</option>
              <option>New Delhi</option>
              <option>Mumbai</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">City*</label>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-500">
              <option>Select City</option>
              <option>Noida</option>
              <option>Meerut</option>
              <option>Muzaffarnagar</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">
              Employment Type*
            </label>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-500">
              <option>Select Employment Type</option>
            </select>
          </div>

          <button className="w-full bg-blue-700 text-white py-3 rounded-lg font-medium hover:bg-blue-800">
            Submit
          </button>
        </div>

        <div className="hidden lg:flex justify-center">
          <img src={heroImg} alt="Sell Car" className="w-full max-w-md" />
        </div>
      </div>
    </section>
  );
}

export default AutoFinance;
