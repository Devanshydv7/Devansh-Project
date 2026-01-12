import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi2";
import blogs from "../data/blog";

function LatestBlog() {
  return (
    <section className="w-full py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
      
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Latest Blogs
            </h2>
            <p className="text-gray-500 mt-2">
              Stay updated with our newest insights.
            </p>
          </div>

          <div className="flex gap-2">
            <button className="blog-prev w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100">
              <HiArrowLeft />
            </button>
            <button className="blog-next w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100">
              <HiArrowRight />
            </button>
          </div>
        </div>

       
        <Swiper
          className="w-full"
          modules={[Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          navigation={{
            prevEl: ".blog-prev",
            nextEl: ".blog-next",
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {blogs.map((blog) => (
            <SwiperSlide key={blog.id}>
              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden h-full flex flex-col hover:shadow-lg transition-shadow duration-300">

              
                <img
                  src={blog.img}
                  alt={blog.title}
                  className="w-full h-56 object-cover"
                />

               
                <div className="p-5 flex flex-col flex-1">
                  
                  <p className="text-xs text-gray-400 mb-2">
                    {blog.date}
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 leading-snug mb-3 line-clamp-2">
                    {blog.title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-5 line-clamp-3">
                    {blog.desc}
                  </p>

                  <a
                    href="#"
                    className="mt-auto text-sm font-semibold text-blue-600 hover:underline"
                  >
                    Read more
                  </a>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default LatestBlog;



//we use HiArrowLeft and HiArrowRight only to get custom arrow button if we dont use this then we get predefine arrow button 
//so conclusion is it is not mandatory to use this when we use navigation 






