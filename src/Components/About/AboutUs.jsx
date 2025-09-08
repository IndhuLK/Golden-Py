import React from "react";
import bgImage from "/src/assets/Ahero.jpg"; // use your background image

const AboutUs = () => {
  return (
    <section className="relative w-full font-family">
      {/* Background */}
      <div className="relative h-64 md:h-100 flex items-center justify-center overflow-hidden">
        <img
          src={bgImage}
          alt="About Us Background"
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />
        <div className="absolute inset-0 bg-black/50 -z-10"></div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-semibold text-white drop-shadow-lg">
          About Us
        </h1>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 ">
          Welcome to GOLDENPYRO Crackers, With 32+ Years Of Experience
        </h2>
        <p className="text-gray-700 sm:text-sm md:text-base leading-loose">
          Goldenpyro Crackers emerged as the most popular and trusted cracker
          shop in Sivakasi. Each and every celebration such as victory, wedding,
          birthday, anniversary and all kind of festivals become happier and
          enjoyable with fire crackers. We offer top brand crackers at lowest
          price.
        </p>
        <p className="text-gray-700 sm:text-sm md:text-base leading-loose">
          We have been spreading happiness in the form of crackers to millions
          of our valuable customers with 150+ varieties of crackers.
        </p>
        <p className="text-gray-700 sm:text-sm md:text-base leading-loose">
          We supply the best quality products only. We have a strong base in
          supplying.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;
