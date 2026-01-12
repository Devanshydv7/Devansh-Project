import Feature from "./Feature";

function WhyChooseUs() {
  return (
    <section className=" mt-9 mx-6 lg:mx-9 bg-blue-100 rounded-2xl py-16 px-6">
      
      <div className="text-left max-w-2xl">
        <h2 className="text-3xl font-bold text-black">
          Why Choose Us
        </h2>
        <p className="mt-3 text-gray-600">
          Where quality, service, and success come together
        </p>
      </div>

      
      <div className="relative mt-16 hidden lg:block">
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-blue-500"></div>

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
          icon="/deal.png"
          title="Get The Best Deal"
          description="Reach Out To The End Buyer / Seller"
        />
        <Feature
          icon="/peace.png"
          title="Peace Of Mind"
          description="Verified Listings, Secured Transactions"
        />
        <Feature
          icon="/process.png"
          title="Hassle Free Process"
          description="Sell From Comfort Of Your Home"
        />
        <Feature
          icon="/docs.png"
          title="Free Documentation"
          description="We Take Care Of Your RTO Documentation"
        />
      </div>

    </section>
  );
}

export  default WhyChooseUs;








//{items.map((item, i) => (
//items is an array of objects

// .map() loops over each item

// For every item → creates one card

{/* <div
  key={i}
  className="bg-white p-6 rounded-xl shadow text-center"
>
Each loop iteration creates one card.

🔸 key={i}
Required by React

Helps React track elements efficiently */}