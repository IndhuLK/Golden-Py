import React from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Most from "../../assets/Most.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const products = [
  { id: 1, title: "Happy Holi (smoke fountain new)", box: "1 Box", image: Most, price: "₹450", oldPrice: "₹1000", discount: "55% OFF", rating: 4, badge: "Loved" },
  { id: 2, title: "Happy Holi (smoke fountain new)", box: "1 Box", image: Most, price: "₹450", oldPrice: "₹1000", discount: "55% OFF", rating: 4, badge: "Loved" },
  { id: 3, title: "Happy Holi (smoke fountain new)", box: "1 Box", image: Most, price: "₹450", oldPrice: "₹1000", discount: "55% OFF", rating: 4, badge: "Loved" },
  { id: 4, title: "Happy Holi (smoke fountain new)", box: "1 Box", image: Most, price: "₹450", oldPrice: "₹1000", discount: "55% OFF", rating: 4, badge: "Loved" },
  { id: 5, title: "Happy Holi (smoke fountain new)", box: "1 Box", image: Most, price: "₹450", oldPrice: "₹1000", discount: "55% OFF", rating: 4, badge: "Loved" },
];

const MostLove = () => {
  return (
    <section className="py-10 md:px-30 px-10 font-family relative bg-background">
      <h2 className="text-2xl font-bold mb-2 text-foreground">Most Loved</h2>
      <p className="text-muted-foreground mb-8">The crackers everyone is talking about.</p>

      <div className="relative">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            prevEl: ".swiper-button-prev-custom",
            nextEl: ".swiper-button-next-custom",
          }}
          loop={true}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          className="py-2"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="p-4 relative hover:shadow-xl transition-all duration-300 
              text-center bg-card rounded-lg ">
                <div className="border border-gray-200  rounded-lg">
                  {product.badge && (
                    <span className="absolute top-2 left-2 bg-firework-gold text-black 
                    text-xs px-2 py-1 rounded-xl font-medium z-10">
                      {product.badge}
                    </span>
                  )}
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-40 object-contain mt-4 mb-4"
                  />
                </div>

                <h3 className="font-semibold text-gray-800 text-sm text-center mb-1">
                  {product.title}
                </h3>
                <p className="text-gray-500  text-xs mb-2 text-center">{product.box}</p>

                <div className="flex items-center mb-2 justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < product.rating ? "text-yellow-400" : "text-gray-300"}`}
                      fill={i < product.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>

                <div className="mb-4 text-center">
                  <span className="text-lg font-bold text-gray-800 mr-2">{product.price}</span>
                  <span className="line-through text-gray-400 text-sm mr-2">{product.oldPrice}</span>
                  <span className="text-white text-sm font-semibold bg-red-500 px-3  rounded py-1">
                    {product.discount}
                  </span>
                </div>

                <button className="w-full border border-gray-300 rounded-lg py-2 text-sm hover:bg-gray-100 cursor-pointer">
                  Add to cart
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <button
          className="swiper-button-prev-custom absolute left-[-14px] top-1/2 transform 
          -translate-y-1/2 z-20 bg-gray-100  cursor-pointer p-2 rounded-full 
          shadow-md hover:bg-gray-200 transition-colors"
          aria-label="Previous"
        >
          <ChevronLeft className="w-6 h-6 text-foreground" />
        </button>

        <button
          className="swiper-button-next-custom absolute right-[-14px] top-1/2 transform 
          -translate-y-1/2 z-20 bg-gray-100  cursor-pointer p-2 rounded-full 
          shadow-md hover:bg-gray-200 transition-colors"
          aria-label="Next"
        >
          <ChevronRight className="w-6 h-6 text-foreground" />
        </button>
      </div>
    </section>
  );
};

export default MostLove;
