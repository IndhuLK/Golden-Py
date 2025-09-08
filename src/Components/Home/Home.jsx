import React from "react";
import HeroSection from "./HeroSection";
import InfoCards from "./InfoCards";
import FestiveSpecials from "./FestiveSpecials";
import MostLove from "./MostLove";
import Favorites from "./Favorites";
import BigBoomSale from "./BigBoomSale";
import QuickOrder from "./QuickOrder";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <InfoCards />
      <FestiveSpecials />
      <MostLove />
      <Favorites />
      <BigBoomSale /> 

      <QuickOrder />
    </div>
  );
};

export default Home;
