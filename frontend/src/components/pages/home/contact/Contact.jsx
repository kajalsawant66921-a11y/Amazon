import React from 'react';
import "./contact.css"

const Contact = () => {
  return (
    <>
    <div className="contact-page">

      <h1>Contact Us</h1>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Get In Touch</h3>
          <p>Email: support@amazonclone.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Address: Mumbai, Maharashtra, India</p>
        </div>

        <div className="contact-form">
          <form>
            <input type="text" placeholder="Enter Your Name" />
            <input type="email" placeholder="Enter Your Email" />
           

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>

      </div>

    </div>

    </>
)
}

export default Contact;