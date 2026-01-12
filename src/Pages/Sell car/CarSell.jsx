import heroImg from "../../assets/Car/image 94.png";
import features from "../../data/features";
import { Link } from "react-router-dom";

function CarSell() {
  return (
    <>
    
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-14 items-center">
      
        <div>
          <h1 className="text-4xl lg:text-[42px] font-bold text-gray-900 leading-tight mb-6">
            Ready to sell your car? Let’s make it the right way
          </h1>

          <p className="text-gray-600 mb-4 leading-relaxed">
            Getting a fair price for your car in used car market is a difficult
            ask. The heartless dealers/ brokers out there just ridicule the worth
            of your car at blink of an eye. Finding the prospect end buyers, who
            may value your car, is even more difficult, leave apart the endless
            hassle of organizing viewings, negotiations etc. amidst your busy
            schedule.
          </p>

          <p className="text-gray-600 mb-4 leading-relaxed">
            121CARS helps you sell your car directly to the end buyer, ensuring
            you get the best value for your car. That too without having to leave
            comfort of your home. Our Sales & Marketing team actively promotes
            your car through our extensive online and offline customer network.
            They reach out to prospect buyers, qualify their offers, negotiate
            and close the best deal for you.
          </p>

          <p className="text-gray-600 mb-6 leading-relaxed">
            So what are you waiting for? List your car with <b>121CARS</b> now.
          </p>

          <Link to="/sell-car-from">
            <button className="px-7 py-3 bg-blue-700 text-white rounded-md font-medium hover:bg-blue-800 transition">
              Sell Your Car
            </button>
          </Link>
        </div>

  
        <div className="flex justify-center">
          <img
            src={heroImg}
            alt="Sell Car"
            className="w-full max-w-lg"
          />
        </div>
      </section>

    
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-blue-50 rounded-2xl px-8 py-14">
          <h2 className="text-2xl font-semibold text-gray-900 text-center mb-2">
            Selling a car was never so easy
          </h2>
          <p className="text-gray-500 text-center mb-12">
            From Listing to Payment — The Easiest Way to Sell Your Car
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {features.map((item) => (
              <div key={item.id} className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="h-12"
                  />
                </div>

                <h3 className="font-semibold text-base mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm max-w-xs">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default CarSell;
