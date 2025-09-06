import React from 'react'
import HeroSection from './HeroSection'
import InfoCards from './InfoCards'
import FestiveSpecials from './FestiveSpecials'
import MostLove from './MostLove'
import Favorites from './Favorites'
import BigBoomSale from './BigBoomSale'


const Home = () => {
  return (
    <div>
      <HeroSection />
      <InfoCards />
      <FestiveSpecials />
    <MostLove />
    <Favorites />
    <BigBoomSale />
    
    </div>
  )
}

export default Home