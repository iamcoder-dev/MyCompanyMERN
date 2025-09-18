import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleDropdown = (menu) => {
    if (activeDropdown === menu) {
      setActiveDropdown(null);
      setActiveMegaMenu(null);
    } else {
      setActiveDropdown(menu);
      if (menu === 'services') {
        setActiveMegaMenu('development');
      }
    }
  };

  const toggleMegaMenu = (menu) => {
    if (activeMegaMenu === menu) {
      setActiveMegaMenu(null);
    } else {
      setActiveMegaMenu(menu);
    }
  };

  // Close mobile menu when a link is clicked
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setActiveMegaMenu(null);
  };

  return (
    <div className="font-sans">
      {/* Header Navbar (Top Utility Bar) */}
      <div className="bg-gray-900 text-white py-2 text-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0">
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <div className="flex items-center gap-2">
                <i className="fas fa-phone text-yellow-400 text-xs"></i>
                <span>+91 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fas fa-envelope text-yellow-400 text-xs"></i>
                <span>info@bheemainfotech.com</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fas fa-map-marker-alt text-yellow-400 text-xs"></i>
                <span>Indore, India</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <a href="#" className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white hover:text-yellow-400 hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5">
                  <i className="fab fa-linkedin-in text-xs"></i>
                </a>
                <a href="#" className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white hover:text-yellow-400 hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5">
                  <i className="fab fa-twitter text-xs"></i>
                </a>
                <a href="#" className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white hover:text-yellow-400 hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5">
                  <i className="fab fa-github text-xs"></i>
                </a>
                <a href="#" className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white hover:text-yellow-400 hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5">
                  <i className="fab fa-facebook-f text-xs"></i>
                </a>
                <a href="#" className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white hover:text-yellow-400 hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5">
                  <i className="fab fa-instagram text-xs"></i>
                </a>
              </div>
              <div className="h-4 w-px bg-gray-700 hidden md:block"></div>
              <Link to="/student-inquiry" className="bg-blue-600 text-white text-xs px-3 py-1 rounded hover:bg-blue-700 transition-all duration-300 hover:-translate-y-0.5">
                Student Inquiry
              </Link>
              <Link to="/client-inquiry" className="bg-blue-600 text-white text-xs px-3 py-1 rounded hover:bg-blue-700 transition-all duration-300 hover:-translate-y-0.5">
                Client Inquiry
              </Link>
              <div className="flex items-center gap-1 cursor-pointer px-2 py-1 rounded hover:bg-white/10 transition-colors">
                <i className="fas fa-globe text-xs"></i>
                <span>EN</span>
                <i className="fas fa-chevron-down text-xs"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="font-bold text-xl text-blue-600 flex items-center">
                {/* <i className="fas fa-code mr-2"></i> */}
                Bheema<span className="text-yellow-400">Infotech</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6">
              <Link to="/" className="text-gray-800 hover:text-blue-600 font-medium transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full">
                Home
              </Link>

              {/* About Dropdown */}
              <div 
                className="relative group"
                onMouseEnter={() => toggleDropdown('about')}
                onMouseLeave={() => {
                  setActiveDropdown(null);
                  setActiveMegaMenu(null);
                }}
              >
                <button className="text-gray-800 hover:text-blue-600 font-medium flex items-center transition-colors">
                  About <i className="fas fa-chevron-down ml-1 text-xs"></i>
                </button>
                {activeDropdown === 'about' && (
                  <div className="absolute left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-10 animate-fadeIn">
                    <Link to="/about/company-overview" className="flex items-start p-4 hover:bg-gray-50 transition-colors border-l-3 border-transparent hover:border-blue-600">
                      <i className="fas fa-building text-blue-600 mt-1 mr-3"></i>
                      <div>
                        <div className="font-semibold">Company Overview</div>
                        <div className="text-xs text-gray-500">Learn about our history and values</div>
                      </div>
                    </Link>
                    <Link to="/about/mission-vision" className="flex items-start p-4 hover:bg-gray-50 transition-colors border-l-3 border-transparent hover:border-blue-600">
                      <i className="fas fa-bullseye text-blue-600 mt-1 mr-3"></i>
                      <div>
                        <div className="font-semibold">Mission & Vision</div>
                        <div className="text-xs text-gray-500">Our goals and future direction</div>
                      </div>
                    </Link>
                    <Link to="/about/team" className="flex items-start p-4 hover:bg-gray-50 transition-colors border-l-3 border-transparent hover:border-blue-600">
                      <i className="fas fa-users text-blue-600 mt-1 mr-3"></i>
                      <div>
                        <div className="font-semibold">Team / Leadership</div>
                        <div className="text-xs text-gray-500">Meet our experts and leaders</div>
                      </div>
                    </Link>
                    <Link to="/careers" className="flex items-start p-4 hover:bg-gray-50 transition-colors border-l-3 border-transparent hover:border-blue-600">
                      <i className="fas fa-briefcase text-blue-600 mt-1 mr-3"></i>
                      <div>
                        <div className="font-semibold">Careers</div>
                        <div className="text-xs text-gray-500">Join our growing team</div>
                      </div>
                    </Link>
                  </div>
                )}
              </div>

              {/* Services Mega Menu */}
              <div 
                className="relative group"
                onMouseEnter={() => toggleDropdown('services')}
                onMouseLeave={() => {
                  setActiveDropdown(null);
                  setActiveMegaMenu(null);
                }}
              >
                <button className="text-gray-800 hover:text-blue-600 font-medium flex items-center transition-colors">
                  Services <i className="fas fa-chevron-down ml-1 text-xs"></i>
                </button>
                {activeDropdown === 'services' && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-[800px] bg-white rounded-lg shadow-xl border border-gray-200 z-10 overflow-hidden animate-fadeIn">
                    <div className="flex h-96">
                      <div className="w-48 bg-gray-100 p-4 flex flex-col">
                        <button 
                          className={`flex items-center p-3 rounded-lg mb-2 text-left ${activeMegaMenu === 'development' ? 'bg-white text-blue-600 border-l-3 border-blue-600' : 'hover:bg-white/50'}`}
                          onClick={() => toggleMegaMenu('development')}
                        >
                          <i className="fas fa-laptop-code text-blue-600 mr-3"></i>
                          Development
                        </button>
                        <button 
                          className={`flex items-center p-3 rounded-lg mb-2 text-left ${activeMegaMenu === 'engagement' ? 'bg-white text-blue-600 border-l-3 border-blue-600' : 'hover:bg-white/50'}`}
                          onClick={() => toggleMegaMenu('engagement')}
                        >
                          <i className="fas fa-handshake text-blue-600 mr-3"></i>
                          Engagement Models
                        </button>
                        <button 
                          className={`flex items-center p-3 rounded-lg mb-2 text-left ${activeMegaMenu === 'tech' ? 'bg-white text-blue-600 border-l-3 border-blue-600' : 'hover:bg-white/50'}`}
                          onClick={() => toggleMegaMenu('tech')}
                        >
                          <i className="fas fa-layer-group text-blue-600 mr-3"></i>
                          Technical Stacks
                        </button>
                      </div>
                      
                      <div className="flex-1 p-6 overflow-auto">
                        {activeMegaMenu === 'development' && (
                          <div className="animate-fadeIn">
                            <h4 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">Development Services</h4>
                            <div className="grid grid-cols-2 gap-4">
                              <Link to="/services/web-development" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fab fa-react text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">Web Development</div>
                                  <div className="text-xs text-gray-500">Modern, responsive websites</div>
                                </div>
                              </Link>
                              <Link to="/services/mobile-development" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fas fa-mobile-alt text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">Mobile App Development</div>
                                  <div className="text-xs text-gray-500">iOS & Android applications</div>
                                </div>
                              </Link>
                              <Link to="/services/cloud-solutions" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fas fa-cloud text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">Cloud Solutions</div>
                                  <div className="text-xs text-gray-500">Scalable cloud infrastructure</div>
                                </div>
                              </Link>
                              <Link to="/services/ai-ml" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fas fa-brain text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">AI & Machine Learning</div>
                                  <div className="text-xs text-gray-500">Intelligent solutions</div>
                                </div>
                              </Link>
                              <Link to="/services/cybersecurity" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fas fa-shield-alt text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">Cybersecurity</div>
                                  <div className="text-xs text-gray-500">Protection for your data</div>
                                </div>
                              </Link>
                              <Link to="/services/it-consulting" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fas fa-headset text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">IT Consulting</div>
                                  <div className="text-xs text-gray-500">Expert advice & strategy</div>
                                </div>
                              </Link>
                            </div>
                          </div>
                        )}
                        
                        {activeMegaMenu === 'engagement' && (
                          <div className="animate-fadeIn">
                            <h4 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">Engagement Models</h4>
                            <div className="grid grid-cols-2 gap-4">
                              <Link to="/engagement/dedicated-team" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fas fa-users text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">Dedicated Team</div>
                                  <div className="text-xs text-gray-500">Your exclusive development team</div>
                                </div>
                              </Link>
                              <Link to="/engagement/time-material" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fas fa-clock text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">Time & Material</div>
                                  <div className="text-xs text-gray-500">Pay for actual time spent</div>
                                </div>
                              </Link>
                              <Link to="/engagement/fixed-price" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fas fa-file-invoice-dollar text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">Fixed Price</div>
                                  <div className="text-xs text-gray-500">Predictable budgeting</div>
                                </div>
                              </Link>
                              <Link to="/engagement/internship" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fas fa-graduation-cap text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">Internship Program</div>
                                  <div className="text-xs text-gray-500">Train future developers</div>
                                </div>
                              </Link>
                            </div>
                          </div>
                        )}
                        
                        {activeMegaMenu === 'tech' && (
                          <div className="animate-fadeIn">
                            <h4 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">Technical Stacks</h4>
                            <div className="grid grid-cols-2 gap-4">
                              <Link to="/tech-stacks/react" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fab fa-react text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">React</div>
                                  <div className="text-xs text-gray-500">Modern frontend library</div>
                                </div>
                              </Link>
                              <Link to="/tech-stacks/angular" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fab fa-angular text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">Angular</div>
                                  <div className="text-xs text-gray-500">Enterprise framework</div>
                                </div>
                              </Link>
                              <Link to="/tech-stacks/vue" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fab fa-vuejs text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">Vue.js</div>
                                  <div className="text-xs text-gray-500">Progressive framework</div>
                                </div>
                              </Link>
                              <Link to="/tech-stacks/node" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fab fa-node-js text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">Node.js</div>
                                  <div className="text-xs text-gray-500">Server-side JavaScript</div>
                                </div>
                              </Link>
                              <Link to="/tech-stacks/python" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fab fa-python text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">Python</div>
                                  <div className="text-xs text-gray-500">Versatile programming language</div>
                                </div>
                              </Link>
                              <Link to="/tech-stacks/java" className="flex items-center p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow">
                                <i className="fab fa-java text-blue-600 text-2xl mr-3"></i>
                                <div>
                                  <div className="font-semibold">Java</div>
                                  <div className="text-xs text-gray-500">Enterprise development</div>
                                </div>
                              </Link>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Portfolio Dropdown */}
              <div 
                className="relative group"
                onMouseEnter={() => toggleDropdown('portfolio')}
                onMouseLeave={() => {
                  setActiveDropdown(null);
                  setActiveMegaMenu(null);
                }}
              >
                <button className="text-gray-800 hover:text-blue-600 font-medium flex items-center transition-colors">
                  Portfolio <i className="fas fa-chevron-down ml-1 text-xs"></i>
                </button>
                {activeDropdown === 'portfolio' && (
                  <div className="absolute left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-10 animate-fadeIn">
                    <Link to="/portfolio/case-studies" className="flex items-start p-4 hover:bg-gray-50 transition-colors border-l-3 border-transparent hover:border-blue-600">
                      <i className="fas fa-chart-line text-blue-600 mt-1 mr-3"></i>
                      <div>
                        <div className="font-semibold">Case Studies</div>
                        <div className="text-xs text-gray-500">Detailed project analyses</div>
                      </div>
                    </Link>
                    <Link to="/portfolio/client-projects" className="flex items-start p-4 hover:bg-gray-50 transition-colors border-l-3 border-transparent hover:border-blue-600">
                      <i className="fas fa-briefcase text-blue-600 mt-1 mr-3"></i>
                      <div>
                        <div className="font-semibold">Client Projects</div>
                        <div className="text-xs text-gray-500">Our work for clients</div>
                      </div>
                    </Link>
                    <Link to="/portfolio/testimonials" className="flex items-start p-4 hover:bg-gray-50 transition-colors border-l-3 border-transparent hover:border-blue-600">
                      <i className="fas fa-star text-blue-600 mt-1 mr-3"></i>
                      <div>
                        <div className="font-semibold">Testimonials</div>
                        <div className="text-xs text-gray-500">What our clients say</div>
                      </div>
                    </Link>
                    <Link to="/portfolio/achievements" className="flex items-start p-4 hover:bg-gray-50 transition-colors border-l-3 border-transparent hover:border-blue-600">
                      <i className="fas fa-trophy text-blue-600 mt-1 mr-3"></i>
                      <div>
                        <div className="font-semibold">Achievements</div>
                        <div className="text-xs text-gray-500">Our awards & recognition</div>
                      </div>
                    </Link>
                  </div>
                )}
              </div>

              <Link to="/contact" className="text-gray-800 hover:text-blue-600 font-medium transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full">
                Contact
              </Link>
            </div>

            <Link to="/get-started" className="hidden lg:block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-full font-semibold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 hover:-translate-y-0.5 relative overflow-hidden">
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-700 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
            </Link>

            {/* Mobile menu button */}
            <button 
              className="lg:hidden text-blue-600 text-2xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <i className={mobileMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-white border-t border-gray-200 py-4 animate-fadeIn">
              <div className="flex flex-col space-y-4">
                <Link to="/" className="text-gray-800 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-gray-50" onClick={closeMobileMenu}>
                  Home
                </Link>
                
                <div>
                  <button 
                    className="flex items-center justify-between w-full text-gray-800 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-gray-50"
                    onClick={() => toggleDropdown(activeDropdown === 'about-mobile' ? null : 'about-mobile')}
                  >
                    <span>About</span>
                    <i className={`fas fa-chevron-${activeDropdown === 'about-mobile' ? 'up' : 'down'} text-xs`}></i>
                  </button>
                  {activeDropdown === 'about-mobile' && (
                    <div className="pl-6 mt-2 space-y-2 animate-fadeIn">
                      <Link to="/about/company-overview" className="block text-gray-600 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50" onClick={closeMobileMenu}>
                        Company Overview
                      </Link>
                      <Link to="/about/mission-vision" className="block text-gray-600 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50" onClick={closeMobileMenu}>
                        Mission & Vision
                      </Link>
                      <Link to="/about/team" className="block text-gray-600 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50" onClick={closeMobileMenu}>
                        Team / Leadership
                      </Link>
                      <Link to="/careers" className="block text-gray-600 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50" onClick={closeMobileMenu}>
                        Careers
                      </Link>
                    </div>
                  )}
                </div>
                
                <div>
                  <button 
                    className="flex items-center justify-between w-full text-gray-800 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-gray-50"
                    onClick={() => toggleDropdown(activeDropdown === 'services-mobile' ? null : 'services-mobile')}
                  >
                    <span>Services</span>
                    <i className={`fas fa-chevron-${activeDropdown === 'services-mobile' ? 'up' : 'down'} text-xs`}></i>
                  </button>
                  {activeDropdown === 'services-mobile' && (
                    <div className="pl-6 mt-2 space-y-2 animate-fadeIn">
                      <div>
                        <button 
                          className="flex items-center justify-between w-full text-gray-600 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50"
                          onClick={() => toggleMegaMenu(activeMegaMenu === 'development-mobile' ? null : 'development-mobile')}
                        >
                          <span>Development</span>
                          <i className={`fas fa-chevron-${activeMegaMenu === 'development-mobile' ? 'up' : 'down'} text-xs`}></i>
                        </button>
                        {activeMegaMenu === 'development-mobile' && (
                          <div className="pl-4 mt-2 space-y-2 animate-fadeIn">
                            <Link to="/services/web-development" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              Web Development
                            </Link>
                            <Link to="/services/mobile-development" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              Mobile App Development
                            </Link>
                            <Link to="/services/cloud-solutions" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              Cloud Solutions
                            </Link>
                            <Link to="/services/ai-ml" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              AI & Machine Learning
                            </Link>
                            <Link to="/services/cybersecurity" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              Cybersecurity
                            </Link>
                            <Link to="/services/it-consulting" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              IT Consulting
                            </Link>
                          </div>
                        )}
                      </div>
                      <div>
                        <button 
                          className="flex items-center justify-between w-full text-gray-600 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50"
                          onClick={() => toggleMegaMenu(activeMegaMenu === 'engagement-mobile' ? null : 'engagement-mobile')}
                        >
                          <span>Engagement Models</span>
                          <i className={`fas fa-chevron-${activeMegaMenu === 'engagement-mobile' ? 'up' : 'down'} text-xs`}></i>
                        </button>
                        {activeMegaMenu === 'engagement-mobile' && (
                          <div className="pl-4 mt-2 space-y-2 animate-fadeIn">
                            <Link to="/engagement/dedicated-team" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              Dedicated Team
                            </Link>
                            <Link to="/engagement/time-material" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              Time & Material
                            </Link>
                            <Link to="/engagement/fixed-price" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              Fixed Price
                            </Link>
                            <Link to="/engagement/internship" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              Internship Program
                            </Link>
                          </div>
                        )}
                      </div>
                      <div>
                        <button 
                          className="flex items-center justify-between w-full text-gray-600 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50"
                          onClick={() => toggleMegaMenu(activeMegaMenu === 'tech-mobile' ? null : 'tech-mobile')}
                        >
                          <span>Technical Stacks</span>
                          <i className={`fas fa-chevron-${activeMegaMenu === 'tech-mobile' ? 'up' : 'down'} text-xs`}></i>
                        </button>
                        {activeMegaMenu === 'tech-mobile' && (
                          <div className="pl-4 mt-2 space-y-2 animate-fadeIn">
                            <Link to="/tech-stacks/react" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              React
                            </Link>
                            <Link to="/tech-stacks/angular" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              Angular
                            </Link>
                            <Link to="/tech-stacks/vue" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              Vue.js
                            </Link>
                            <Link to="/tech-stacks/node" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              Node.js
                            </Link>
                            <Link to="/tech-stacks/python" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              Python
                            </Link>
                            <Link to="/tech-stacks/java" className="block text-gray-500 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={closeMobileMenu}>
                              Java
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                
                <div>
                  <button 
                    className="flex items-center justify-between w-full text-gray-800 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-gray-50"
                    onClick={() => toggleDropdown(activeDropdown === 'portfolio-mobile' ? null : 'portfolio-mobile')}
                  >
                    <span>Portfolio</span>
                    <i className={`fas fa-chevron-${activeDropdown === 'portfolio-mobile' ? 'up' : 'down'} text-xs`}></i>
                  </button>
                  {activeDropdown === 'portfolio-mobile' && (
                    <div className="pl-6 mt-2 space-y-2 animate-fadeIn">
                      <Link to="/portfolio/case-studies" className="block text-gray-600 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50" onClick={closeMobileMenu}>
                        Case Studies
                      </Link>
                      <Link to="/portfolio/client-projects" className="block text-gray-600 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50" onClick={closeMobileMenu}>
                        Client Projects
                      </Link>
                      <Link to="/portfolio/testimonials" className="block text-gray-600 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50" onClick={closeMobileMenu}>
                        Testimonials
                      </Link>
                      <Link to="/portfolio/achievements" className="block text-gray-600 hover:text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-50" onClick={closeMobileMenu}>
                        Achievements
                      </Link>
                    </div>
                  )}
                </div>
                
                <Link to="/contact" className="text-gray-800 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-gray-50" onClick={closeMobileMenu}>
                  Contact
                </Link>
                
                <Link to="/contact" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-blue-500/30 mt-4 text-center" onClick={closeMobileMenu}>
                  Get Started
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Secondary Navbar */}
      <div className="bg-white border-t border-gray-200 py-3">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <Link to="/blog" className="text-gray-800 hover:text-blue-600 text-sm flex items-center gap-2 transition-colors">
              <i className="fas fa-blog text-blue-600"></i>
              Blog / Insights
            </Link>
            <Link to="/resources" className="text-gray-800 hover:text-blue-600 text-sm flex items-center gap-2 transition-colors">
              <i className="fas fa-file-alt text-blue-600"></i>
              Resources
            </Link>
            <Link to="/events" className="text-gray-800 hover:text-blue-600 text-sm flex items-center gap-2 transition-colors">
              <i className="fas fa-calendar-alt text-blue-600"></i>
              Events / Webinars
            </Link>
            <Link to="/faq" className="text-gray-800 hover:text-blue-600 text-sm flex items-center gap-2 transition-colors">
              <i className="fas fa-question-circle text-blue-600"></i>
              FAQ / Help Center
            </Link>
            <Link to="/student-inquiry" className="text-gray-800 hover:text-blue-600 text-sm flex items-center gap-2 transition-colors">
              <i className="fas fa-user-graduate text-blue-600"></i>
              Student Inquiry Form
            </Link>
            <Link to="/client-inquiry" className="text-gray-800 hover:text-blue-600 text-sm flex items-center gap-2 transition-colors">
              <i className="fas fa-briefcase text-blue-600"></i>
              Client Inquiry Form
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;