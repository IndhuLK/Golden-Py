import React, { useRef, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import ProductImg from "../../assets/Boom.png";

const products = [
  { id: 1, title: "Pink Hero Gift Box", box: "1 Box (42Pcs)", image: ProductImg, price: "₹450", oldPrice: "₹1000", discount: "90% OFF", rating: 4, badge: "Sale" },
  { id: 2, title: "Pink Hero Gift Box", box: "1 Box (42Pcs)", image: ProductImg, price: "₹450", oldPrice: "₹1000", discount: "90% OFF", rating: 4, badge: "Sale" },
  { id: 3, title: "Pink Hero Gift Box", box: "1 Box (42Pcs)", image: ProductImg, price: "₹450", oldPrice: "₹1000", discount: "90% OFF", rating: 4, badge: "Sale" },
  { id: 4, title: "Pink Hero Gift Box", box: "1 Box (42Pcs)", image: ProductImg, price: "₹450", oldPrice: "₹1000", discount: "90% OFF", rating: 4, badge: "Sale" },
  { id: 5, title: "Pink Hero Gift Box", box: "1 Box (42Pcs)", image: ProductImg, price: "₹450", oldPrice: "₹1000", discount: "90% OFF", rating: 4, badge: "Sale" },
];

const BigBoomSale = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    if (swiperRef.current && prevRef.current && nextRef.current) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  return (
    <section className="py-12 md:px-30 px-10 font-family relative">
      <h2 className="text-2xl font-bold mb-2">Big Boom Sale</h2>
      <p className="text-gray-500 mb-8">
        Celebrate with explosive discounts up to 90%.
      </p>

      <div className="relative">
        <Swiper
          modules={[Navigation, Autoplay]}
          loop={true}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="p-4 relative hover:shadow-lg transition text-center bg-white rounded-lg">
                <div className="border border-gray-200 rounded-lg">
                  {product.badge && (
                    <span className="absolute top-2 left-2 bg-gradient-to-r to-yellow-400 from-orange-500 
                    text-white text-xs px-2 py-1 rounded shadow-md">
                      {product.badge}
                    </span>
                  )}

                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-40 object-contain mt-4 mb-4"
                  />
                </div>

                <h3 className="font-semibold text-gray-800 text-sm">
                  {product.title}
                </h3>
                <p className="text-gray-500 text-xs mb-2">{product.box}</p>

                <div className="flex items-center justify-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < product.rating ? "text-yellow-400" : "text-gray-300"
                      }`}
                      fill={i < product.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>

                <div className="mb-4 text-center">
                  <span className="text-lg font-bold text-gray-800 mr-2">
                    {product.price}
                  </span>
                  <span className="line-through text-gray-400 text-sm mr-2">
                    {product.oldPrice}
                  </span>
                  <span className="text-white text-xs font-semibold bg-red-500 px-2 py-1 rounded">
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

        {/* Arrows */}
        <button
          ref={prevRef}
          className="absolute left-[-16px] top-1/2 -translate-y-1/2 z-10 bg-gray-100
           hover:bg-gray-200 p-2 rounded-full shadow cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>

        <button
          ref={nextRef}
          className="absolute right-[-16px] top-1/2 -translate-y-1/2 z-10 bg-gray-100
           hover:bg-gray-200 p-2 rounded-full shadow cursor-pointer"
        >
          <ChevronRight className="w-6 h-6 text-gray-700" />
        </button>
      </div>
    </section>
  );
};

export default BigBoomSale;
