import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <div className="hero-container">
      <div className="hero-content">
        <h1>Let us find your <br /> <span className="highlight">Forever Food.</span></h1>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
          Nesciunt illo tenetur fuga ducimus numquam ea!
        </p>
        <div className="hero-btns">
          <button className="search-btn">Search Now</button>
          <button className="know-more">Know more</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;