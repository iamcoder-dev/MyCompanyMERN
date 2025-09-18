import React from 'react';
import '../components/css/Home.css';
import { FaAward, FaArrowRight, FaUsers, FaProjectDiagram, FaCalendarAlt } from 'react-icons/fa';
import LogoRotation from '../components/ LogoRotation';

function About() {
  return (
    <div className="about-container">
      <section className='about-section'>
        <div className="about-content">
          <div className="about-text">
            <h1>Driving Digital Transformation, Building Global Success</h1>
            <p>At Bheema Infotech Pvt. Ltd., we believe technology is more than just code – it’s about creating solutions that empower businesses, transform industries, and inspire innovation. Founded with a vision to become a global leader in IT services, we specialize in MERN, Node.js, Core technologies, software development, and digital marketing solutions that deliver measurable business impact.</p>
            <p>With a highly skilled team of developers, designers, and digital marketers, we provide end-to-end technology solutions tailored to startups, enterprises, and organizations worldwide. From building scalable web and mobile applications to driving digital growth strategies, we ensure that every project we deliver is a step toward our client’s success.</p>
            
            <hr className="divider" />
            
            <div className="stats-container">
              <div className="stat-item">
                <div className="stat-icon">
                  <FaCalendarAlt />
                </div>
                <h2>15+</h2>
                <p>Years Experience</p>
              </div>
              <div className="stat-item">
                <div className="stat-icon">
                  <FaProjectDiagram />
                </div>
                <h2>450+</h2>
                <p>Projects Completed</p>
              </div>
              <div className="stat-item">
                <div className="stat-icon">
                  <FaUsers />
                </div>
                <h2>25</h2>
                <p>Team Members</p>
              </div>
            </div>
             <div className="about-buttons">
              <button className="btn btn-primary">
                Discover our work <FaArrowRight className="btn-icon" />
              </button>
              <button className="btn btn-secondary">
                Meet our team <FaArrowRight className="btn-icon" />
              </button>
            </div>
          </div>

          <div className="about-visual">
            <div className="image-container">
              <div className="team-image-placeholder">
                {/* <FaLaptop className="laptop-icon" /> */}
                {/* <p>Team collaborating</p> */}
              </div>
            </div>
            
            <div className="award-container">
              <div className="award-icon">
                <FaAward />
              </div>
              <div className="award-text">
                <p className="award-title">Excellence Award</p>
                <p className="award-subtitle">Digital Innovation 2023</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Logo Rotation */}

<LogoRotation />

    </div>
  );
}

export default About;