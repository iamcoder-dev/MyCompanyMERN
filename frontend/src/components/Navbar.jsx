import React, { useRef } from 'react'
import './css/Home.css'
import { Link } from 'react-router-dom';


function Navbar() {

  const navListRef = useRef(null);

  const handleMenuClick = () => {
    if (navListRef.current) {
      navListRef.current.classList.toggle("active");
    }
  };

  return (
    <>
    
  <div className="top-header">
    <div className="contact-info">
        <a href="mailto:info@bheemainfotech.com">
            <i className="fas fa-envelope"></i> info@bheemainfotech.com
        </a>
        <a href="tel:+919487453893">
            <i className="fas fa-phone"></i> +91 9487453893
        </a>
    </div>
    <div className="social-links">
        <a href="#"><i className="fab fa-facebook-f"></i></a>
        <a href="#"><i className="fab fa-twitter"></i></a>
        <a href="#"><i className="fab fa-instagram"></i></a>
        <a href="#"><i className="fab fa-linkedin-in"></i></a>
    </div>
</div>

{/* <!-- Main Navigation --> */}
<nav className="main-navbar">
    <div className="logo">BHEEMA <span>INFOTECH</span></div>
    <ul className="nav-list" ref={navListRef}>
        <li><Link to="/">Home</Link></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Portfolio</a></li>
        <li><a href="#">Team</a></li>
         <li className="dropdown">
            <a href="#">Inquiries <i className="fas fa-chevron-down"></i></a>
            <div className="dropdown-content">
                <Link to="/student">Student / Job Inquiry</Link>
                <Link to="/client">Client / Project Inquiry</Link>
            </div>
        </li>
        <li className="dropdown">
            <a href="#">Skills <i className="fas fa-chevron-down"></i></a>
            <div className="dropdown-content">
                <a href="#">Web Development</a>
                <a href="#">Mobile Apps</a>
                <a href="#">UI/UX Design</a>
                <a href="#">Digital Marketing</a>
            </div>
        </li>
        <li><a href="#">Contact</a></li>
    </ul>
    <button className="mobile-menu-btn" onClick={handleMenuClick}>
        <i className="fas fa-bars"></i>
    </button>
</nav>
    
    </>
  )
}

export default Navbar