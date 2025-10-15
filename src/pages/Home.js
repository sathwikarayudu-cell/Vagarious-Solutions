import React from 'react';
import './Home.css'; // make sure this file exists

function Home() {
  return (
    <div className="home-container">
      {/* 🔲 Image with text overlay */}
      <div className="image-with-text">
        <img src="./devworld.jpg" alt="Development World" className="overlay-image" />
        <div className="overlay-text">
          <h1>Welcome to Vagarious Solutions</h1>
          <p>Empowering Your Digital Transformation</p>
        </div>
      </div>

      {/* 🧾 More content below */}
      <section className="content-section">
      <div className="image-with-text">
        <img src="./coworking.jpg" alt="design" className="overlay-image"/>
        <div className="overlay-text">
        <h2>Vagarious Solutions</h2>
        <p>
          Vagarious Solutions is a solitary point IT Staffing and Software solutions 
          provider from small scale businesses to Multi-National organizations.
          Our solutions do not come out of a box ready to plug and play.
          We pride ourselves on distinguishing the challenges quickly and designing strategies 
          to address them, continually keeping top of mind our client as requirements 
          for insignificant disruption.
        </p>
        </div>
      </div>
      </section>
    </div>
  );
}

export default Home;

