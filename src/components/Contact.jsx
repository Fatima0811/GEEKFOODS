import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        
        {/* Left Side: Info */}
        <div className="contact-info">
          <span className="sub-title">Contact Us</span>
          <h2>GET IN TOUCH WITH US</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eius tempor 
            incididunt ut labore et dolore magna aliqua. Ut enim adiqua minim veniam quis 
            nostrud exercitation ullamco
          </p>

          <div className="info-item">
            <div className="icon-box">
              <i className="fas fa-home"></i>
            </div>
            <div>
              <h4>Our Location</h4>
              <p>99 S.t Jomblo Park Pekanbaru 28292. <br /> Indonesia</p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon-box">
              <i className="fas fa-phone-alt"></i>
            </div>
            <div>
              <h4>Phone Number</h4>
              <p>(+62)81 414 257 9980</p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon-box">
              <i className="fas fa-envelope"></i>
            </div>
            <div>
              <h4>Email Address</h4>
              <p>info@yourdomain.com</p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="contact-form-container">
          <form className="contact-form">
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <input type="text" placeholder="Your Phone" />
            <textarea placeholder="Your Message" rows="5"></textarea>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
          {/* Decorative Dots Background */}
          <div className="dots-decoration top-right"></div>
          <div className="dots-decoration bottom-left"></div>
        </div>

      </div>
    </section>
  );
};

export default Contact;