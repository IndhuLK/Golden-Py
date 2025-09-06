import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from './Components/Home/Home';
import Navbar from './NavFoot/Navbar';
import Footer from './NavFoot/Footer';
import Price from './Components/PriceList/Price';


function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <Router>
    <Navbar />
    <Routes>
      <Route  path="/" element={<Home />} />
      <Route  path="/price" element={<Price />} />
    </Routes>
    <Footer/>
   </Router>
   </>
  )
}

export default App
