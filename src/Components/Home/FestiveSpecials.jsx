import React from "react";
import { Star } from "lucide-react";
import Fest from '../../assets/Fest.png'

const products = [
  {
    id: 1,
    title: "Happy Holi (smoke fountain new)",
    box: "1 Box",
    image: Fest, // Replace with your image
    price: "₹450",
    oldPrice: "₹1000",
    discount: "55% OFF",
    rating: 4,
    badge: "Best Seller",
  },
  {
    id: 2,
    title: "Happy Holi (smoke fountain new)",
    box: "1 Box",
    image: Fest,
    price: "₹450",
    oldPrice: "₹1000",
    discount: "55% OFF",
    rating: 4,
    badge: "Best Seller",
  },
  {
    id: 3,
    title: "Happy Holi (smoke fountain new)",
    box: "1 Box",
    image: Fest,
    price: "₹450",
    oldPrice: "₹1000",
    discount: "55% OFF",
    rating: 4,
    badge: "Best Seller",
  },
  {
    id: 4,
    title: "Happy Holi (smoke fountain new)",
    box: "1 Box",
    image: Fest,
    price: "₹450",
    oldPrice: "₹1000",
    discount: "55% OFF",
    rating: 4,
    badge: "Best Seller",
  },
];

const FestiveSpecials = () => {
  return (
    <section className="py-10 md:px-30 px-10 font-family">
      {/* Heading */}
      <h2 className="text-2xl font-bold mb-2">Festive Specials</h2>
      <p className="text-gray-500 mb-8">
        Exclusive festive deals to make your celebrations grand.
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="p-4 relative hover:shadow-xl transition-all duration-300 
              text-center bg-card rounded-lg"
          >
            {/* Badge */}
            <div className="border border-gray-200  rounded-lg">
            {product.badge && (
              <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                {product.badge}
              </span>
            )}

            {/* Image */}
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-40 object-contain mt-4 mb-4"
            />
            </div>

            {/* Title */}
            <h3 className="font-semibold text-gray-800 text-sm text-center">
              {product.title}
            </h3>
            <p className="text-gray-500 text-xs mb-2 text-center">{product.box}</p>

            {/* Rating */}
            <div className="flex items-center mb-2 justify-center">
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

            {/* Price */}
            <div className="mb-4 text-center">
              <span className="text-lg font-bold text-gray-800 mr-2">
                {product.price}
              </span>
              <span className="line-through text-gray-400 text-sm mr-2">
                {product.oldPrice}
              </span>
              <span className="text-white text-sm font-semibold bg-red-500 px-3 rounded py-1">
                {product.discount}
              </span>
            </div>

            {/* Button */}
            <button className="w-full border border-gray-400 rounded-lg py-2 
            text-sm hover:bg-gray-100  cursor-pointer">
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FestiveSpecials;
