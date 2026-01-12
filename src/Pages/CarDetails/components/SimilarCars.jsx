function SimilarCars({ cars }) {
  return (
    <div className="m-6">
     
      <h2 className="text-lg font-semibold text-gray-900 mb-6">
        Similar Cars
      </h2>

     
      <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-3">
        {cars.map((car, index) => (
          <div
            key={index}
            className="min-w-[280px] max-w-[280px] bg-white border border-gray-200 rounded-xl overflow-hidden flex-shrink-0 hover:shadow-md transition"
          >
            
            <div className="p-2">
              <img
                src={car.image}
                alt={car.title}
                className="w-full h-[160px] object-cover rounded-lg"
              />
            </div>

          
            <div className="px-4 pb-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-1 leading-snug line-clamp-2">
                {car.title}
              </h3>

              <p className="text-xs text-gray-500 mb-2">
                {car. Location} ·{car.year} ·{car.year} · {car.fuel} · {car.kms}
              </p>

              <p className="text-sm font-semibold text-blue-700">
                {car.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SimilarCars;
