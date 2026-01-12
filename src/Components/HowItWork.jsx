import Feature from "./Feature";

function HowItWork() {
  return (
    <section className=" mt-8 mx-6 lg:mx-9 bg-white-100 rounded-2xl py-16 px-6">
      <div className="text-left max-w-2xl">
        <h2 className="text-3xl font-bold">How It's Work</h2>
        <p className="mt-3 text-gray-600">
          Our Seamless Process, design for your convinence, so you can focus on
          what matter most
        </p>
      </div>

      <div className="relative mt-16 hidden lg:block">
        <div className="hidden lg:block absolute top-12 left-0 w-full border-t-2 border-dashed border-gray-300"></div>
        <div className="relative flex justify-between">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="w-6 h-6 rounded-full bg-blue-500 border-4 border-white"
            />
          ))}
        </div>
      </div>

      <div className="mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <Feature
          icon="/Register.png"
          title="Register"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Numc ac elementum nulla"
        />

        <Feature
          icon="/Shortlist Cars.png"
          title="Shortlist Cars"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Numc ac elementum nulla"
        />

        <Feature
          icon="/Inspect & Book your car.png"
          title="Inspect & Book your car"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Numc ac elementum nulla"
        />

        <Feature
          icon="/Buy The Car.png"
          title="Buy The Car"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Numc ac elementum nulla"
        />

      </div>
    </section>
  );
}

export default HowItWork;
