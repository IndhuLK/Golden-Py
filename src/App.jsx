import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from './Components/Home/Home';
import Navbar from './NavFoot/Navbar';
import Footer from './NavFoot/Footer';
import Price from './Components/PriceList/Price';
import About from './Components/About/About';
import SafetyTip from './Components/Safety/SafetyTip';
import Contact from './Components/Contact/Contact';


function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <Router>
    <Navbar />
    <Routes>
      <Route  path="/" element={<Home />} />
      <Route  path="/about" element={<About />} />
      <Route  path="/safety" element={<SafetyTip />} />
      <Route  path="/contact" element={<Contact />} />
      <Route  path="/price" element={<Price />} />
    </Routes>
    <Footer/>
   </Router>
   </>
  )
}

export default App
