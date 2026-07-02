import React from 'react'
import "./toys.css";

import toy from "../../../../assets/toy.webp"
import toy1 from "../../../../assets/toy1.webp"
import toy3 from "../../../../assets/toy3.webp"
import toy2 from "../../../../assets/toy2.webp"

const Toys = () => {
  return (
    <>

      <div className="Toy-container">
      
            <div className="toy-card">
              <img src={toy} alt="Men" />
              <h4>Junior</h4>
            </div>

            <div className="toy-card">
              <img src={toy1} alt="Men" />
              <h4>Toddlers</h4>
            </div>

            <div className="toy-card">
              <img src={toy} alt="Men" />
              <h4>Junior</h4>
            </div>

            <div className="toy-card">
              <img src={toy1} alt="Men" />
              <h4>Toddlers</h4>
            </div>

            <div className="toy-card">
              <img src={toy} alt="Men" />
              <h4>Junior</h4>
            </div>

            <div className="toy-card">
              <img src={toy1} alt="Men" />
              <h4>Toddlers</h4>
            </div>

             <div className="toy-card">
              <img src={toy} alt="Men" />
              <h4>Junior</h4>
            </div>

             <div className="toy-card">
              <img src={toy1} alt="Men" />
              <h4>Toddlers</h4>
            </div>
      
      
       <div className="container cards-container">
      
              <div className="card mt-5" style={{ width: "18rem" }}>
                <img src={toy} className="card-img-top dress-img" alt="Dress" />
      
                <div className="card-body">
                  <h5 className="card-title">Gaming</h5>
                  <p className="card-text"> 8 to 10 year old kids</p>
                  <a href="#" className="btn btn-primary">
                    Add to Cart
                  </a>
                </div>
              </div>

               <div className="card mt-5" style={{ width: "18rem" }}>
                <img src={toy3} className="card-img-top dress-img" alt="Dress" />
      
                <div className="card-body">
                  <h5 className="card-title">Gaming</h5>
                  <p className="card-text"> 8 to 10 year old kids</p>
                  <a href="#" className="btn btn-primary">
                    Add to Cart
                  </a>
                </div>
              </div>

               <div className="card mt-5" style={{ width: "18rem" }}>
                <img src={toy2} className="card-img-top dress-img" alt="Dress" />
      
                <div className="card-body">
                  <h5 className="card-title">Gaming</h5>
                  <p className="card-text"> 8 to 10 year old kids</p>
                  <a href="#" className="btn btn-primary">
                    Add to Cart
                  </a>
                </div>
              </div>

               <div className="card mt-5" style={{ width: "18rem" }}>
                <img src={toy3} className="card-img-top dress-img" alt="Dress" />
      
                <div className="card-body">
                  <h5 className="card-title">Gaming</h5>
                  <p className="card-text"> 8 to 10 year old kids</p>
                  <a href="#" className="btn btn-primary">
                    Add to Cart
                  </a>
                </div>
              </div>

              <div className="card mt-5" style={{ width: "18rem" }}>
                <img src={toy1} className="card-img-top dress-img" alt="Dress" />
      
                <div className="card-body">
                  <h5 className="card-title">Gaming</h5>
                  <p className="card-text"> 8 to 10 year old kids</p>
                  <a href="#" className="btn btn-primary">
                    Add to Cart
                  </a>
                </div>
              </div>
          
        </div>
      </div>

    </>
  )
}

export default Toys
