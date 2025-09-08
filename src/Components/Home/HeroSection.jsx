import React, { useEffect, useState } from "react";
import bgImage1 from "/src/assets/Hero.png";
import bgImage2 from "/src/assets/Boom.png";
import bgImage3 from "/src/assets/card5.jpg";

const HeroSection = () => {
  const images = [bgImage1, bgImage2, bgImage3];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Change image every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="md:px-10 px-5 mb-5 font-family">
      <div className="relative h-screen flex items-center justify-center overflow-hidden rounded-lg px-20">
        {/* Background Images (fade effect) */}
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="Background"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 -z-10 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Fireworks Animation */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="firework top-20 left-1/4"></div>
          <div className="firework top-1/3 right-1/4"></div>
          <div className="firework bottom-20 left-1/3"></div>
        </div>

        {/* Center Text */}
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-firework-primary
            to-yellow-700 bg-clip-text text-transparent animate-bounce">GOLDENPYRO</h1>
          <p className="text-4xl font-semibold mb-2">Crackers</p>
          <p className="text-xl text-blue-950 font-semibold">பட்டாசுகள் ஆன்லைன் விற்பனை</p>
        </div>

        {/* Rocket Crackers */}
        <div className="absolute bottom-0 left-10 cracker"></div>
        <div className="absolute bottom-0 right-10 cracker"></div>

        {/* Sparkles */}
        <div className="absolute top-16 left-16 w-2 h-2 bg-firework-gold rounded-full animate-sparkle"></div>
        <div className="absolute top-32 right-12 w-1 h-1 bg-firework-accent rounded-full animate-pulse"></div>
        <div className="absolute bottom-24 left-8 w-3 h-3 bg-firework-primary rounded-full animate-sparkle"></div>
        <div className="absolute bottom-32 right-16 w-2 h-2 bg-firework-gold rounded-full animate-pulse"></div>
        <div className="absolute top-48 left-32 w-1 h-1 bg-firework-secondary rounded-full animate-sparkle"></div>

        {/* Tailwind + Custom CSS */}
        <style>{`
          .cracker {
            width: 6px;
            height: 60px;
            background: linear-gradient(to top, red, yellow);
            animation: shoot 2s linear infinite;
          }

          @keyframes shoot {
            0% { transform: translateY(0); opacity: 1; }
            80% { transform: translateY(-80vh); opacity: 1; }
            100% { transform: translateY(-100vh); opacity: 0; }
          }

          .firework {
            position: absolute;
            width: 5px;
            height: 5px;
            background: transparent;
            border-radius: 50%;
            box-shadow: 
              0 0 #fff, 
              30px 50px #ff0, 
              -30px -40px #f00,
              50px -20px #0f0,
              -50px 20px #0ff,
              20px -60px #f0f,
              -20px 60px #ff8000;
            animation: explode 1.5s ease-out infinite;
          }

          @keyframes explode {
            0% { transform: scale(0); opacity: 1; }
            80% { transform: scale(1.5); opacity: 1; }
            100% { transform: scale(2); opacity: 0; }
          }
        `}</style>
      </div>
    </div>
  );
};

export default HeroSection;
