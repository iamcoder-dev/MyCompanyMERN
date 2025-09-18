import React from 'react'
import './css/Home.css'

function Hero() {
  return (
    <>
    
    <section className="hero-section">
    <div className="hero-content">
        <div className="hero-text">
            <div className="pre-title">Innovative Solutions</div>
            <h1>Innovating the Future with Technology & Digital Excellence</h1>
            <p>At Bheema Infotech Pvt. Ltd., we are committed to delivering world-class digital solutions that empower businesses to thrive in the modern era. As a leading global software development company, we specialize in MERN stack, Node.js, Core technologies, and enterprise-grade software development. Our expertise extends beyond development to comprehensive digital marketing strategies, ensuring our clients not only get cutting-edge solutions but also achieve measurable business growth.</p>
            
            <div className="btn-container">
                <button className="btn-primary">
                    <i className="fas fa-rocket"></i> Explore Services
                </button>
                <button className="btn-secondary">
                    <i className="fas fa-play-circle"></i> Watch Demo
                </button>
            </div>

            <div className="stats-container">
                <div className="stat-item">
                    <div className="stat-value">500+</div>
                    <div className="stat-label">PROJECTS COMPLETED</div>
                </div>
                <div className="stat-item">
                    <div className="stat-value">98%</div>
                    <div className="stat-label">CLIENT SATISFACTION</div>
                </div>
                <div className="stat-item">
                    <div className="stat-value">24/7</div>
                    <div className="stat-label">SUPPORT AVAILABLE</div>
                </div>
            </div>
        </div>
        
        <div className="features-container">
            <div className="feature-box">
                <div className="feature-icon">
                    <i className="fas fa-shield-alt"></i>
                </div>
                <h3 className="feature-title">Secure & Reliable</h3>
                <p className="feature-desc">Enterprise-grade security with 99.9% uptime guarantee</p>
            </div>
            
            <div className="feature-box">
                <div className="feature-icon">
                    <i className="fas fa-tachometer-alt"></i>
                </div>
                <h3 className="feature-title">High Performance</h3>
                <p className="feature-desc">Lightning fast processing with optimized algorithms</p>
            </div>
            
            <div className="feature-box">
                <div className="feature-icon">
                    <i className="fas fa-users"></i>
                </div>
                <h3 className="feature-title">Expert Team</h3>
                <p className="feature-desc">Certified professionals with 10+ years of experience</p>
            </div>
            
            <div className="feature-box">
                <div className="feature-icon">
                    <i className="fas fa-trophy"></i>
                </div>
                <h3 className="feature-title">Award Winning</h3>
                <p className="feature-desc">Recognized by industry leaders for innovation</p>
            </div>
        </div>
    </div>
</section>
    
    </>
  )
}

export default Hero