// src/components/Header.js
import { Link } from 'react-router-dom';
import './Header.css'; // Import the stylesheet

function Header() {
  const headerStyle = {
  background: '#333',
  color: '#fff',
  padding: '15px'
};

const logoContainer = {
  display: 'flex',
  alignItems: 'center',
  marginBottom: '10px'
};

const logoStyle = {
  height: '70px',
  width: '110px',
  borderRadius: '50%' // Optional: Make it round
};

const linkStyle = {
  color: '#fff',
  marginRight: '15px',
  textDecoration: 'none',
  fontWeight: 'bold'
};

  return (
    <header style={headerStyle}>
      <div style={logoContainer}>
        <img src="./vagarious.png" alt="Company Logo" style={logoStyle} />
        <h3 style={{ marginLeft: '10px' }}>Welcome To Vagarious Solutions Pvt Limited</h3>
      </div>
      
      <nav>
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/services" className="nav-link">Services</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
      </nav>

    </header>
  );
}
export default Header;
