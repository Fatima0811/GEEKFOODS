import React from 'react';
import './InfoSection.css';
// 1. Image ko yahan import karein
import housePic from '../assets/pic1.png'; 

const InfoSection = () => {
  return (
    <section className="info-section">
      <div className="info-container">
        {/* Image Side */}
        <div className="info-image">
          {/* 2. Variable ko src mein use karein */}
          <img src={housePic} alt="House" />
        </div>

        {/* Text Content Side */}
        <div className="info-content">
          <div className="content-box">
            <h2>
              Lorem ipsum dolor sit amet, <br />
              consectetur adipisicing elit. Tempore, <br />
              debitis.
            </h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid, molestiae! 
              Quidem est esse numquam odio deleniti, beatae, magni dolores provident 
              quaerat totam eos, aperiam architecto eius quis quibusdam fugiat dicta.
            </p>
            <button className="get-touch-btn">Get in Touch</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;