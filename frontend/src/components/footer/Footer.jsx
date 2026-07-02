import React from 'react'

import './footer.css'

const Footer = () => {
  return (
    <>  
    
      <footer className="footer">
      
      <div className="col-md-4 mb-4">
              <center>  <h3><b>My Websites</b></h3></center>
                <p>
                    We provide quality services and solutions to help
                    businesses grow and succeed in the digital world.
                </p>
            </div>

   
    

            <div className="col-md-2 mb-4">
                <h3 className="fw-bold">Links</h3>
                <ul className="list-unstyled">
                    <li><a href="/" class="text-decoration-none text-light">sell</a></li>
                    <li><a href="./about" class="text-decoration-none text-light">Fashion</a></li>
                    <li><a href="./services" class="text-decoration-none text-light">Home & kitchen</a></li>
                    <li><a href="./contact" class="text-decoration-none text-light">Contact</a></li>
                </ul>
            </div>

        
            <div className="col-md-3 mb-4">
                <h3 className="fw-bold">Services</h3>
                <ul className="list-unstyled">
                    <li>Online Services</li>
                    <li>COD Avilable</li>
                    <li>Digital Marketing</li>
                    <li>All India</li>
                </ul>
            </div>

           
            <div className="col-md-3 mb-4">
                <h3 className="fw-bold">Contact Us</h3>
                <p>📍 Mumbai, India</p>
                <p>📧 info@example.com</p>
                <p>📞 +91 98765 43210</p>
            </div>

      
   
     </footer>
     </>

    

  )
}
export default Footer