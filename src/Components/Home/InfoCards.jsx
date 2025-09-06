import React, { useState, useEffect } from "react";
import bannerImg from "../../assets/banner.jpg";

const colorSets = [
  ["bg-red-100", "bg-yellow-100", "bg-blue-100"],
  ["bg-green-100", "bg-pink-100", "bg-purple-100"],
  ["bg-orange-100", "bg-teal-100", "bg-indigo-100"],
];

const InfoCards = () => {
  const [colorIndex, setColorIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setColorIndex((prev) => (prev + 1) % colorSets.length);
    }, 3000); // 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div >
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center px-16 py-6 font-family">
      <div
        className={`p-6 rounded-lg shadow-md transition-all duration-700 ${colorSets[colorIndex][0]}`}
      >
        <h3 className="font-bold text-lg">Minimum Order</h3>
        <p>Rs.3,000/- for TAMIL NADU & PONDICHERRY</p>
      </div>

      <div
        className={`p-6 rounded-lg shadow-md transition-all duration-700 ${colorSets[colorIndex][1]}`}
      >
        <h3 className="font-bold text-lg">Minimum Order</h3>
        <p>Rs.5,000/- for Other States</p>
      </div>

      <div
        className={`p-6 rounded-lg shadow-md transition-all duration-700 ${colorSets[colorIndex][2]}`}
      >
        <h3 className="font-bold text-lg">90% Discount</h3>
        <p>With Assured Packing Quality</p>
      </div>
    </div>

    {/*Banner */}
    <div className="px-6">
    <div className="relative w-full h-64 md:h-80 rounded-lg overflow-hidden my-8 px-6">
      {/* Background Image */}
      <img
        src={bannerImg}
        alt="Fireworks Banner"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center 
      text-center h-full px-4 text-white">
        <p className="text-lg md:text-2xl font-style mb-2 text-blue-100">
          Experience amazing vibrant sounds, colorful sky shots,
          <br /> mega displays, and delightful children’s cracklings
        </p> 
        <p className="text-sm md:text-base mb-4 text-yellow-300 font-style">
          now with up to 90% discount on all products!
        </p>
        <button className="px-6 py-2 bg-yellow-400 hover:bg-yellow-500 text-black 
        font-semibold rounded-lg shadow-md transition-transform hover:scale-105 cursor-pointer">
          Shop Now
        </button>
      </div>
    </div>
    </div>
    </div>
  );
};

export default InfoCards;
