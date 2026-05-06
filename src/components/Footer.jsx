import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo and Description */}
        <div className="footer-logo-section">
          <div className="footer-logo">
            <img src="https://flowbite.com/docs/images/logo.svg" alt="logo" />
            <span>logoipsum</span>
          </div>
          <p className="footer-desc">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. <br />
            Incidunt consequuntur amet culpa cum itaque neque.
          </p>
        </div>

        {/* Navigation Links */}
        <ul className="footer-links">
          <li>About</li>
          <li>Careers</li>
          <li>History</li>
          <li>Services</li>
          <li>Projects</li>
          <li>Blog</li>
        </ul>

        {/* Social Icons */}
        <div className="footer-socials">
          <i className="fab fa-facebook"></i>
          <i className="fab fa-instagram"></i>
          <i className="fab fa-twitter"></i>
          <i className="fab fa-github"></i>
          <i className="fas fa-basketball-ball"></i>
        </div>
      </div>
    </footer>
  );
};

export default Footer;