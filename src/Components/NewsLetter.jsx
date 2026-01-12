function NewsLetter() {
  return (
    <section className="w-full px-6 -mb-24 relative z-10">
      <div className="max-w-7xl mx-auto bg-gradient-to-r from-[#020b17] to-[#0a1b2e] rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
        <div className="text-white max-w-lg">
          <h2 className="text-2xl md:text-3xl font-bold">
            Join our newsletter for updates and insights!
          </h2>
          <p className="text-gray-300 mt-2">
            Stay updated with the latest news with offers!
          </p>
        </div>

        
        <div className="w-full flex items-center bg-white rounded-full p-2 shadow-md">

        <input
          type="email"
          placeholder="Enter Email Address"
          className="flex-1 px-4 outline-none text-sm"
        ></input>

        <button className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-blue-700">
          Subscribe Now
        </button>
        </div>
        
      </div>
    </section>
  );
}

export default NewsLetter;
