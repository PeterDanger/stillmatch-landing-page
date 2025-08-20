import React from 'react';
import rectangleImg from '../assets/Rectangle 1.png';
import EmailChoice from './EmailChoice';

export default function Hero() {
  return (
    <section className="hero" style={{backgroundImage: `url(${rectangleImg})`}}>
      <div className="hero-overlay">
        <div className="container">
        <h1>
          Bridge-Builders Connecting <br />
          Talent Across Africa
        </h1>
        <p>
          We strategically connect motivated interns with international entrepreneurs across Africa. 
          We prepare, match, and transform professional trajectories through meaningful connections.
        </p>
        <div className="hero-buttons">
          <EmailChoice subject="Inquiry from Website">
            <div className="btn btn-primary">
              Get in Touch
            </div>
          </EmailChoice>
        </div>
        </div>
      </div>
    </section>
  );
}