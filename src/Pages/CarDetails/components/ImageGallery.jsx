import { useState } from "react";
import { FiChevronRight } from "react-icons/fi";

function ImageGallery({ images }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-8">

      <div className="grid grid-cols-[1fr_110px] gap-4 items-stretch">
        
  
        <div className="relative h-[480px]">
          <img
            src={images[activeIndex]}
            alt="car"
            className="w-full h-full object-cover rounded-2xl"
          />

     
          <div className="absolute top-4 left-4 bg-black/60 text-white text-xs px-3 py-1 rounded-md">
            {activeIndex + 1}/{images.length}
          </div>

       
          <button
            onClick={() =>
              setActiveIndex((prev) =>
                prev === images.length - 1 ? 0 : prev + 1
              )
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md"
          >
            <FiChevronRight size={20} />
          </button>
        </div>

       
        <div className="flex flex-col justify-between h-[480px]">
          {images.slice(0, 4).map((img, index) => (
            <img
              key={index}
              src={img}
              alt="thumbnail"
              onClick={() => setActiveIndex(index)}
              className={`h-[100px] w-full object-cover rounded-xl cursor-pointer border-2
                ${
                  activeIndex === index
                    ? "border-blue-600"
                    : "border-transparent"
                }`}
            />
          ))}

        
          <div className="relative h-[100px] rounded-xl overflow-hidden cursor-pointer">
            <img
              src={images[4]}
              alt="view-all"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-sm font-semibold">
              View All
            </div>
          </div>
        </div>
      </div>

    
      <div className="bg-white border rounded-2xl px-6 py-5">
  <h3 className="text-lg font-semibold text-gray-900 mb-3">
    Car Description
  </h3>

  <p className="text-gray-600 text-sm leading-relaxed max-w-5xl">
    Tata Harrier Adventure Plus Dark Edition 2.0L Kryotec BS6 Phase 2,
    Diesel, with Automatic Transmission, in Oberon Black Colour,
    Registered in Sep 2024, First Owner, 18,000 Kms driven, HR26 RTO,
    Car in Immaculate condition, Minor Scratches, Loaded with Panoramic,
    Push button.
  </p>
</div>

    </div>
  );
}

export default ImageGallery;
