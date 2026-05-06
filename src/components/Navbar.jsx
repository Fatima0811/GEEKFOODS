import React from 'react';
import { Link } from 'react-router-dom'; // Yeh lazmi import karein
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <img src="https://flowbite.com/docs/images/logo.svg" alt="logo" />
        <span>GeekFoods</span>
      </div>
      <ul className="nav-links">
        {/* "to" attribute wahi path lega jo App.jsx mein hai */}
        <li><Link to="/">Home</Link></li>
        <li><Link to="/quote">Quote</Link></li>
        <li><Link to="/restaurants">Resturants</Link></li>
        <li>Foods</li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      <div className="nav-button">
        <button className="get-started">Get started</button>
      </div>
    </nav>
  );
};

export default Navbar;