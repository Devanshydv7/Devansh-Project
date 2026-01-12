import car from "../../../assets/Car/image 35.png";
import Sidebar from "../Sidebar";

function MyListings() {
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
            My Listings
          </h2>

       
          <div className="max-w-sm bg-white border border-gray-200 rounded-2xl p-4">
            
         
            <span className="inline-block bg-blue-600 text-white text-xs px-2 py-1 rounded mb-3">
              Draft
            </span>

         
            <div className="bg-[#F7FAFD] rounded-xl p-4 mb-4">
              <img
                src={car}
                alt="car"
                className="w-full h-[140px] object-contain"
              />
            </div>

         
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-sm font-semibold leading-5">
                Skoda Kylaq Style 1.0L TSI
                <br />
                <span className="text-xs text-gray-500">
                  MT VNA2502140
                </span>
              </h3>

              <span className="text-blue-600 text-sm font-semibold whitespace-nowrap">
                Rs 12.80 Lakh
              </span>
            </div>

          
            <div className="flex justify-between text-xs text-gray-500 mb-4">
              <span>📍 Gurugram</span>
              <span>⛽ Petrol</span>
              <span>📅 2024</span>
              <span>🚗 13 kms</span>
            </div>

            
            <div className="flex gap-3">
              <button className="flex-1 bg-gray-100 text-red-500 py-2 rounded-xl text-sm font-medium">
                Remove
              </button>
              <button className="flex-1 bg-[#003DA6] text-white py-2 rounded-xl text-sm font-medium">
                Edit
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default MyListings;
