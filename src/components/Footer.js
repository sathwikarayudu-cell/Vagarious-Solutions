// src/components/Footer.js
import React from 'react';

function Footer() {
  return (
    <footer style={{
      background: '#222',
      color: '#fff',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>
      <div style={{
        maxWidth: '100%',
        width: '100%',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '30px',
        marginBottom: '20px',
      }}>
        {/* Google Map Embed */}
        <div style={{ flex: '1 1 300px', minWidth: '300px', maxWidth: '500px' }}>
          <iframe
            title="Company Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.3941008888694!2d78.38358587410184!3d17.43979368301045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91b44e2a2e29%3A0x2d1321523c2768f2!2sSpline%20Arcade%2C%20Ayyappa%20Society%2C%20Sri%20Sai%20Nagar%2C%20Madhapur%2C%20Hyderabad%2C%20Telangana%20500081!5e0!3m2!1sen!2sin!4v1696920996904!5m2!1sen!2sin"
            width="100%"
            height="200"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Address */}
        <div style={{ flex: '1 1 300px', minWidth: '300px', color: '#ccc', textAlign: 'left' }}>
          <h3 style={{ color: '#fff' }}>Vagarious Solutions PVT LTD</h3>
          <p>
            Vagarious Solutions Pvt.Ltd
            2nd Floor, Spline Arcade,
            Ayyappa Society Main Rd
            Sri Sai Nagar, Madhapur,
            Hyderabad, Telangana-500081


          </p>
          <p>Email: contact@vagarious.com</p>
          <p>Phone: +91-9876543210</p>
        </div>
      </div>

      {/* Copyright */}
      <p style={{ borderTop: '1px solid #444', paddingTop: '10px', fontSize: '14px' }}>
        © 2025 Vagarious Solutions PVT LTD. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
