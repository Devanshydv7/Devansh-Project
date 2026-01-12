import car from "../../../assets/Car/image 35.png";
import Sidebar from "../Sidebar";

function OffersMode() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      
   
      <h1 className="text-2xl font-semibold mb-8">Setting</h1>

      <div className="flex gap-8 items-start">
        
       
        <aside className="w-64 shrink-0">
          <Sidebar />
        </aside>

       
        <div className="w-px bg-gray-200 self-stretch" />

       
        <div className="flex-1">
          
          <h2 className="text-xl font-semibold mb-6">
            Offers Mode
          </h2>

         
          <div className="max-w-sm bg-white border rounded-2xl p-4">
            
           
            <span className="inline-block bg-orange-500 text-white text-xs px-2 py-1 rounded mb-3">
              Offer Mode
            </span>

           
            <div className="bg-blue-50 rounded-xl p-4 mb-3">
              <img
                src={car}
                alt="car"
                className="w-full object-contain"
              />
            </div>

           
            <span className="inline-block bg-green-600 text-white text-xs px-2 py-1 rounded mb-3">
              Offer Price : Rs. 7,50,000
            </span>

           
            <h3 className="text-sm font-semibold leading-5 mb-3">
              Skoda Kylaq Style 1.0L TSI
              <br />
              <span className="text-xs text-gray-500">
                MT VNA2502140
              </span>
            </h3>

           
            <div className="flex justify-between text-xs text-gray-500 mb-4">
              <span>📍 Gurugram</span>
              <span>⛽ Petrol</span>
              <span>📅 2024</span>
              <span>🚗 13 kms</span>
            </div>

            
            <div className="flex gap-3">
              <button className="flex-1 border border-[#003DA6] text-[#003DA6] py-2 rounded-lg text-sm font-medium">
                Make Offer
              </button>

              <button className="flex-1 bg-[#003DA6] text-white py-2 rounded-lg text-sm font-medium">
                Edit Offer
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default OffersMode;
