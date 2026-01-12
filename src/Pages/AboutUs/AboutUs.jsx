import car1 from "../../assets/Aboutus/image 102.png";
import car2 from "../../assets/Aboutus/Frame 1686561332.png";
import car3 from "../../assets/Aboutus/image 104.png";

import CustomerReview from "../../Components/CustomerReview";

import { FaCar } from "react-icons/fa";


function AboutUs() {
  return (
    <div className="bg-white overflow-hidden">
      <section className="bg-[#F7FAFD] py-20 relative">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-start relative">
          <div className="max-w-xl">
            <p className="text-blue-600 font-medium mb-3">About Us</p>
            <h1 className="text-[40px] leading-[52px] font-bold">
              Building the future of car-buying experiences
            </h1>
          </div>

          <div className="absolute right-0 top-0 text-[200px] font-extrabold text-blue-600/10 leading-none select-none">
            121
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Providing innovative solutions to make car ownership easier.
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed mb-5">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem quae
            odio vero sunt quis ratione maiores iusto, ipsum a rem ut similique
            nemo dignissimos repellat soluta nobis adipisci veritatis aliquam
            recusandae eius blanditiis consequuntur sed. Amet similique, illum
            cumque adipisci blanditiis quibusdam esse, minus sed quaerat porro
            nisi ullam cum deserunt dignissimos! Corrupti earum, sequi iste
            totam possimus ipsum! Distinctio repellendus repellat nobis officia
            similique, necessitatibus praesentium nulla tempora dolorem animi
            aspernatur voluptatem voluptatum incidunt quidem suscipit voluptas
            iusto, debitis qui aliquam velit eum. Voluptatem ipsam accusamus
            aperiam exercitationem minus quaerat id magnam optio ipsum maiores
            explicabo, qui corporis dolorem iste eligendi! Eum, mollitia sed
            voluptas ipsa deserunt harum similique. Aut et maiores sit? Totam
            officia aliquid rem neque maxime voluptates amet? Nobis quis
            nostrum, nemo vitae non, autem error aperiam at ratione repellat,
            minus impedit numquam molestias facere voluptatem.
          </p>

          <p className="text-gray-600 text-sm leading-relaxed">
            Standard dummy text ever since the when an unknown printer took a
            galley of type and scrambled it to make a type specimen book. It has
            survived not only five centuries but also the leap into electronic
            typescript.
          </p>
        </div>

        <div className="relative h-[420px]">
          <img
            src={car1}
            alt="car"
            className="absolute right-0 top-0 w-[420px] rounded-xl object-cover"
          />

          <img
            src={car2}
            alt="car"
            className="absolute top-10 right-16 w-[180px] rounded-xl shadow-lg border-2 border-white"
          />

          <img
            src={car3}
            alt="car"
            className="absolute bottom-0 left-0 w-[220px] rounded-xl shadow-lg border-4 border-white mt-28"
          />
        </div>
      </section>

      <section className="relative">
        <div className="absolute inset-x-0 bottom-0 h-[160px] bg-[#3B8CFF]" />

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <h2 className="text-2xl font-semibold mb-4">Why Choose Us</h2>

          <p className="text-gray-600 text-sm max-w-2xl mb-16">
            We care about the environment and implement eco-friendly practices
            in our shop. From recycling used oil and parts to using
            energy-efficient equipment.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl p-8 text-center shadow-lg"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                  
<FaCar />
                </div>

                <h4 className="font-semibold mb-3">
                  Extensive Selection of Vehicles
                </h4>

                <p className="text-sm text-gray-500">
                  We offer a wide range of vehicles across multiple brands, body
                  types, and price points.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CustomerReview />
    </div>
  );
}

export default AboutUs;
