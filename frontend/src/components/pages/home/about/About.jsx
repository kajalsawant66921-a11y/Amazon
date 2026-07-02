import React from 'react'
import "./about.css";
import photo1 from "../../../../assets/photo1.webp";
import photo2 from "../../../../assets/photo2.webp";
import photo3 from "../../../../assets/photo3.webp";
import photo4 from "../../../../assets/photo4.webp";
import photo5 from "../../../../assets/photo5.webp";
import slider1 from "../../../../assets/slider1.webp";

import slider2 from "../../../../assets/slider2.webp";
import slider3 from "../../../../assets/slider3.webp";





const About = () => {
    return (
  <>
    <div className="fashion-container">

      <div className="fashion-card">
        <img src={photo2} alt="Men" />
        <h4>Men's Clothing</h4>
      </div>

      <div className="fashion-card">
        <img src={photo1} alt="Women" />
        <h4>Women's Clothing</h4>
      </div>

      <div className="fashion-card">
        <img src={photo3} alt="jewellery" />
        <h4>Jewellery</h4>
      </div>

      <div className="fashion-card">
        <img src={photo4} alt="product" />
        <h4>Beauty</h4>
      </div>

      <div className="fashion-card">
        <img src={photo5} alt="product" />
        <h4>Handbag</h4>
      </div>

    </div>

    <div className="slider">
      <div className="slide-track">
        <img src={slider1} alt="slider1" />
        <img src={slider2} alt="slider2" />
        <img src={slider3} alt="slider2" />

      </div>
    </div>
  </>
)
}
export default About;