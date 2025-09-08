import React from "react";
import safe from "/src/assets/safe.jpg";
import { FaFireExtinguisher, FaTshirt } from "react-icons/fa";
import { GiFireworkRocket, GiBabyFace } from "react-icons/gi";
import firework from "/src/assets/firework.png";

const safetyTips = [
  {
    icon: <GiFireworkRocket className="text-3xl text-red-500" />,
    title: "Use Outdoors Only",
    desc: "Light crackers in open areas to ensure safety for everyone.",
  },
  {
    icon: <GiBabyFace className="text-3xl text-orange-500" />,
    title: "Supervise Children",
    desc: "Never let kids handle fireworks without adult guidance.",
  },
  {
    icon: <FaFireExtinguisher className="text-3xl text-red-600" />,
    title: "Keep Water Nearby",
    desc: "Have a bucket of water or sand handy for emergencies.",
  },
  {
    icon: <FaTshirt className="text-3xl text-yellow-500" />,
    title: "Wear Safe Clothing",
    desc: "Choose cotton clothes and keep a safe distance after lighting.",
  },
];

const tips = [
  {
    title: "Clothes and Shoes",
    desc: "To avoid your clothes getting on fire, it is strictly advised to wear cotton clothes while bursting crackers. You mustn’t wear synthetic clothes since they easily catch fire. You must also ensure that you wear covered shoes to prevent any feet injury.",
  },
  {
    title: "Fire Extinguisher",
    desc: "Always keep a fire extinguisher in close proximity of the place where you are bursting crackers. You can also keep buckets of water and sand handy. In case of a fire accident, immediately inform the fire brigade.",
  },
  {
    title: "Use Crackers wisely",
    desc: "Always purchase good quality crackers. Never burst crackers in any indoor place. Always find a proper outdoor setting to burst crackers. Light crackers at a distance where more people have gathered. Light one cracker at a time and after lighting it, keep a safe distance between yourself and the lighted cracker. Remember these safety tips while playing with crackers.",
  },
  {
    title: "Be Sensitive",
    desc: "As you know that crackers are responsible for air and noise pollution, hence avoid bursting them near hospitals or crowded public places. Always remember that your celebration should not be a reason of discomfort to others.",
  },
  {
    title: "Dispose of Crackers properly",
    desc: "Once the cracker has been completely burnt, remember to dispose of it safely. Put them in a bucket of water or extinguish them by putting sand around them.",
  },
  {
    title: "Supervise and Instruct Children",
    desc: "A very important safety tip for Diwali is to ensure that children play with crackers under strict supervision. You must instruct your kids about the usage of firecrackers and the proper ways of disposing them. Never should you allow any minor to play with crackers alone.",
  },
  {
    title: "First Aid Kit",
    desc: "Always keep a first aid kit handy. In case of minor burns or injuries, you can get immediate medical attention.",
  },
  {
    title: "Candles and Diyas",
    desc: "It is during this time of the year that we decorate our houses with candles and diyas. Do ensure that the candles are away from curtains or other inflammable items at home.",
  },
  {
    title: "Pet Safety",
    desc: "Pets might find a difficult time with so much noise around. As a safety tip, it is recommended that you keep your pets away from crackers.",
  },
  {
    title: "Spread Awareness",
    desc: "Spread the safety tips among all the people around you, so that you can ensure a safe Diwali for all of them.",
  },
];

const Safe = () => {
  return (
    <div className="font-family">
      <div className="relative h-64 md:h-100 flex items-center justify-center overflow-hidden">
        <img
          src={safe}
          alt="About Us Background"
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />
        <div className="absolute inset-0 bg-black/50 -z-10"></div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-semibold text-white drop-shadow-lg">
          Safety Tips
        </h1>
      </div>

      <div
        className="max-w-6xl mx-auto py-10 px-4 grid grid-cols-1 sm:grid-cols-2 
      md:grid-cols-4 gap-6 text-center"
      >
        {safetyTips.map((tip, index) => (
          <div
            key={index}
            className="bg-white hover:shadow-md hover:rounded-lg p-6 flex flex-col items-center"
          >
            <div className="w-16 h-16 flex items-center justify-center bg-gray-800 rounded-full mb-4">
              {tip.icon}
            </div>
            <h3 className="font-semibold text-lg mb-2">{tip.title}</h3>
            <p className="text-sm text-gray-600">{tip.desc}</p>
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Celebrate this Diwali with joy and safety by following these essential
          tips.
        </h2>
        <ul className="list-disc list-outside space-y-6 text-gray-700">
          {tips.map((tip, index) => (
            <li key={index} className="ml-6">
              <span className="font-semibold text-gray-900">
                {tip.title}: <br />
              </span>{" "}
              <span className="leading-loose">{tip.desc}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center py-10 px-2">
        <img
          src={firework}
          alt="firework"
          className="w-100 h-100 object-fit 
  rounded hover:scale-105 hover:shadow-2xl"
        />
      </div>
    </div>
  );
};

export default Safe;
