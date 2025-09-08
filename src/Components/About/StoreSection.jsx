import React from "react";
import { CheckCircle } from "lucide-react"; // icon
import diwaliImg from "/src/assets/Sivakasi.jpg"; // your right-side image

const StoreSection = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12 font-family">
      {/* Top Section - Two Columns */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Your One-Stop Cracker Store in Sivakasi – Online & Offline
          </h2>
          <p className="text-gray-700 mb-6 leading-loose">
            Goldenpyro Crackers stands as a premier cracker shop in Sivakasi,
            dedicated to offering only the finest quality products. With our
            expertise and customer-first service, we make celebrations easier,
            happier, and more colorful.
          </p>

          {/* Features */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="text-yellow-500 mt-1" />
              <p>
                <span className="font-bold">QUALITY</span> <br />
                Delivering 100% assured quality is our promise.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="text-yellow-500 mt-1" />
              <p>
                <span className="font-bold">SERVICE</span> <br />
                We deliver unmatched service that puts customers first.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="text-yellow-500 mt-1" />
              <p>
                <span className="font-bold">FASTER</span> <br />
                Enjoy quick and reliable delivery anywhere in India.
              </p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={diwaliImg}
            alt="Happy Diwali"
            className="rounded-lg shadow-lg w-full max-w-md"
          />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center mt-16 font-family ">
        <h3 className="text-2xl md:text-3xl font-bold mb-4">
          Celebrate with the Best Crackers at the Best Price
        </h3>
        <p className="text-gray-700 sm:text-sm md:text-base leading-loose">
          We take pride in offering high-quality crackers at the most affordable
          prices. With us, you can shop year-round without waiting for seasonal
          sales. Our online store makes buying easier than ever – no long queues,
          simple selection, and complete product details at your fingertips.
          Let us be a part of your joyful celebrations!
        </p>
      </div>
    </section>
  );
};

export default StoreSection;
