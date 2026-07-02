import React from 'react'
import{BrowserRouter,Route,Routes} from 'react-router-dom';
import Home from "./components/pages/home/home/Home";
import About from "./components/pages/home/about/About";
import Services from "./components/pages/home/services/Services";
import Contact from "./components/pages/home/contact/Contact";
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import Toys from "./components/pages/home/toys/Toys";

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Navbar/>
      <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={ <About />}/>
      <Route path="/services" element={ <Services />}/>
      <Route path="/toys" element={ <Toys />}/>
      <Route path="/contact" element={ <Contact />}/>
     
     
    </Routes>
    <Footer />


    </BrowserRouter>
    
    </>  
  
  
  )
}

export default App
