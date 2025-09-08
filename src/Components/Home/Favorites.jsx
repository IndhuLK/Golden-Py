import React from "react";
import card1 from '../../assets/card1.jpg'
import card2 from '../../assets/card2.jpg'
import card3 from '../../assets/card3.jpg'
import card4 from '../../assets/card4.jpg'
import card5 from '../../assets/card5.jpg'

const categories = [
  { title: "Day Time Crackers", image: card1 },
  { title: "Night Time Crackers", image: card2 },
  { title: "Kids Collection Crackers", image: card3 },
  { title: "Aerial Shots", image: card4},
  { title: "New Arrival", image: card5 },
];

const Favorites = () => {
  return (
    <div className=" text-center font-family">
        {/* Heading */}
        <div className="py-6 px-6 md:px-16">
      <h2 className="text-2xl md:text-3xl font-bold mb-2">
        Choose Your Favorites
      </h2>
      <p className="text-gray-600 mb-10">
        Your festival, your choice — explore and enjoy.
      </p>
      </div>
    <section className=" w-full py-6 bg-gradient-to-r from-yellow-100 via-pink-100 to-red-100 px-10 shadow-lg
    ">

      {/* Categories */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 place-items-center">
        {categories.map((cat, index) => (
          <div key={index} className="text-center group">
            {/* Circle Card */}
            <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden shadow-md 
            mx-auto group-hover:scale-105 transition-transform duration-300">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover"
              />

              {/* Overlay text inside circle */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 ">
                <span className="text-white text-sm font-semibold px-2 drop-shadow-lg 
                bg-yellow-500/20 backdrop-blur-sm rounded">
                  {cat.title}
                </span>
              </div>
            </div>

            {/* Shop Now Button */}
            <button className="mt-4 text-sm font-semibold text-black hover:text-red-500 cursor-pointer">
              Shop Now
            </button>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
};

export default Favorites;
