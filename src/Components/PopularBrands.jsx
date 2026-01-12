function PopularBrands() {
  // const Brands = [, Hyindai, Tata, KIA , audi ,Jeep , Skoda , Ford , BMW ,Renault ,Nissan , mercedes , Volvo , Toyota];
  const brands = [
    "/Frame 1686561135.png",
    "/Frame 1686561136.png",
    "/Frame 1686561137.png",
    "/Frame 1686561138.png",
    "/Frame 1686561139.png",
    "/Frame 1686561140.png",
    "/Frame 1686561142.png",
    "/Frame 1686561135 (2).png",
    "/Frame 1686561136 (1).png",
    "/Frame 1686561137 (1).png",
    "/Frame 1686561138 (1).png",
    "/Frame 1686561139 (1).png",
    "/Frame 1686561140 (1).png",
    "/Frame 1686561142 (1).png",
  ];

  return (
    <section className="mx-6 mt-12">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-bold">Popular Brands</h2>
          <p className="text-sm text-gray-500">
            Discover vehicles from the most sought-after manufacturers.
          </p>
        </div>
        <span className="text-blue-600 cursor-pointer">View all</span>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-7 mx-3 gap-6">
        {brands.map((img, idx) => (
          <div
            key={idx}
            className="h-28 border rounded-lg flex items-center justify-center overflow-hidden hover:shadow-md transition"
          >
            <div className="w-full h-full">
              <img
                src={img}
                alt="brand"
                className = "bg-cover w-[190px] h-[110px]"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularBrands;
