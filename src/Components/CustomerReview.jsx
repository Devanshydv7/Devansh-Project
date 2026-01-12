import reviews from "../data/reviews";

function CustomerReview() {
  return (
    <section className="w-screen bg-gray-100 py-16 mt-6">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900">Customer Review </h2>
        <p className="text-gray-500 mt-2">Real experience from real customer</p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {review.text}
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={review.img}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                {/* </img> */}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900">
                  {review.name}
                </h4>
                <p className="text-xs text-gray-500">
                    {review.role}
                  </p>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomerReview;


