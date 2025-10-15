
import React from 'react';
import './contact.css';

function Contact() {
  return (
    <section className="contact-container">
      <h1>Contact Us</h1>

      <div className="contact-card">
        <h2>📍 Our Address</h2>
        <address>
          2nd Floor, Spline Arcade,<br />
          Ayyappa Society Main Rd, Sri Sai Nagar,<br />
          Madhapur, Hyderabad, Telangana 500081
        </address>
        {/* 🗺️ Google Maps iframe */}
        <div className="map-container">
          <iframe
            title="Vagarious Solutions Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.3941008888694!2d78.38358587410184!3d17.43979368301045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91b44e2a2e29%3A0x2d1321523c2768f2!2sSpline%20Arcade%2C%20Ayyappa%20Society%2C%20Sri%20Sai%20Nagar%2C%20Madhapur%2C%20Hyderabad%2C%20Telangana%20500081!5e0!3m2!1sen!2sin!4v1696920996904!5m2!1sen!2sin"
            width="100%"
            height="300"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      <div className="contact-card">
        <h2>✉️ Email Us</h2>
        <p>
          <a href="mailto:ops@vagarioussolutions.com">ops@vagarioussolutions.com</a>
        </p>
      </div>

      <div className="contact-card">
        <h2>📞 Call Us</h2>
        <p><a href="tel:+918919801095">+91 8919801095</a></p>
        <p><a href="tel:+916304244117">+91 6304244117</a></p>
      </div>
    </section>
  );
}

export default Contact;
