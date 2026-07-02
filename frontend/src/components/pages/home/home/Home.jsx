import React from 'react'
import "./homs.css";
import Footer from '../../../footer/Footer';
import img1 from "../../../../assets/sell.webp";
import img2 from "../../../../assets/sell2.webp";
import img3 from "../../../../assets/sell3.webp";
import img4 from "../../../../assets/sell4.webp";

const Home = () => {
  return (
    <>
      <div className='home'>
        <img src={img1} alt="home image" className="home-img" />
      </div>
      <div className='home'>
        <center>
        <h1> Big Savings With The fee Reductions</h1>
        </center>
      </div>

      <div className="container cards-container">
  
        <div className="cards-container">
         <div className="card mt-5" style={{ width: "18rem" }}>

      <img src={img4} className="card-img-top dress-img" alt="Dress" />
       <div className="card-body">
          <h5 className="card-title">Dress</h5>
          <p className="card-text">Cute and sweet dress</p>
          <a href="#" className="btn btn-primary">  Add to Cart </a>
       </div>
         </div>

      <div className="card mt-5" style={{ width: "18rem" }}>
        <img src={img3} className="card-img-top" alt="Cooker" />

        <div className="card-body">
          <h5 className="card-title">Cooker</h5>
          <p className="card-text">Fast and durable pressure cooker.</p>
          <a href="#" className="btn btn-primary">  Add to Cart </a>
        </div>
      </div>

      <div className="card mt-5" style={{ width: "18rem" }}>
        <img src={img2} className="card-img-top" alt="speakar" />

        <div className="card-body">
          <h5 className="card-title">Speakar</h5>
          <p className="card-text">Portable speaker with clear sound. </p>
          <a href="#" className="btn btn-primary">  Add to Cart </a>
        </div>
      </div>

    </div>
    </div>    

    <footer/>
    </>
  )
}

export default Home
