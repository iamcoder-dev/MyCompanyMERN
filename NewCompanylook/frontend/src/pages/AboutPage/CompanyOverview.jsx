import React, { useState, useEffect } from "react";
import { 
  FaRocket, 
  FaGlobe, 
  FaLightbulb, 
  FaShieldAlt, 
  FaUsers, 
  FaTrophy,
  FaQuoteLeft,
  FaArrowRight,
  FaCode,
  FaCloud,
  FaMobile,
  FaBrain,
  FaHandshake,
  FaLayerGroup,
  FaAward,
  FaRegSmileBeam,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope
} from "react-icons/fa";

// Animated Counter Component
const AnimatedCounter = ({ value, suffix = "", duration = 1500 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const increment = Math.ceil(end / (duration / 50));

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setCount(start);
    }, 50);

    return () => clearInterval(counter);
  }, [value, duration]);

  return <span className="text-4xl font-bold text-blue-600">{count}{suffix}</span>;
};

const CompanyOverview = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentProject, setCurrentProject] = useState(0);

  useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    
    const projectInterval = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % projects.length);
    }, 3500);
    
    return () => {
      clearInterval(testimonialInterval);
      clearInterval(projectInterval);
    };
  }, []);

  // Data for all sections
  const stats = [
    { label: "Years of Experience", value: 10, icon: <FaCalendarAlt className="text-blue-600 text-3xl" /> },
    { label: "Projects Delivered", value: 50, icon: <FaCode className="text-blue-600 text-3xl" /> },
    { label: "Global Clients", value: 100, icon: <FaGlobe className="text-blue-600 text-3xl" /> },
    { label: "Team Members", value: 25, icon: <FaUsers className="text-blue-600 text-3xl" /> },
  ];

  const services = [
    { 
      title: "Web Development", 
      icon: <FaCode className="text-blue-600 text-4xl" />,
      description: "Responsive, modern web applications using React, Angular, Vue, MERN, PHP, Java",
    },
    { 
      title: "Mobile App Development", 
      icon: <FaMobile className="text-blue-600 text-4xl" />,
      description: "Native and cross-platform apps for iOS and Android using React Native, Flutter",
    },
    { 
      title: "AI & Machine Learning", 
      icon: <FaBrain className="text-blue-600 text-4xl" />,
      description: "Smart systems that learn and adapt to your business needs",
    },
    { 
      title: "Cloud & DevOps", 
      icon: <FaCloud className="text-blue-600 text-4xl" />,
      description: "Scalable, secure infrastructure with AWS, Azure, and Google Cloud",
    },
    { 
      title: "UI/UX Design", 
      icon: <FaLayerGroup className="text-blue-600 text-4xl" />,
      description: "Human-centered design that creates exceptional user experiences",
    },
    { 
      title: "IT Consulting", 
      icon: <FaHandshake className="text-blue-600 text-4xl" />,
      description: "Strategic guidance to optimize your technology investments",
    },
  ];

  const values = [
    { 
      title: "Innovation", 
      icon: <FaLightbulb className="text-blue-600 text-2xl" />,
      description: "We embrace new ideas and cutting-edge technologies to deliver forward-thinking solutions."
    },
    { 
      title: "Excellence", 
      icon: <FaTrophy className="text-blue-600 text-2xl" />,
      description: "We're committed to quality in every project, delivering beyond expectations."
    },
    { 
      title: "Collaboration", 
      icon: <FaUsers className="text-blue-600 text-2xl" />,
      description: "We work closely with our clients as partners to achieve shared success."
    },
    { 
      title: "Integrity", 
      icon: <FaShieldAlt className="text-blue-600 text-2xl" />,
      description: "We're honest, transparent, and ethical in all our business practices."
    },
  ];

  const projects = [
    { 
      title: "E-commerce Platform", 
      category: "Web Development",
      image: "/images/project1.jpg",
      description: "A fully customized e-commerce solution with advanced features that increased sales by 40%."
    },
    { 
      title: "Healthcare Management System", 
      category: "Mobile App",
      image: "/images/project2.jpg",
      description: "A patient management system that streamlined operations for healthcare providers."
    },
    { 
      title: "FinTech Dashboard", 
      category: "Web Application",
      image: "/images/project3.jpg",
      description: "Real-time financial data visualization and analytics for investment firms."
    },
    { 
      title: "IoT Smart Home Solution", 
      category: "Cloud & IoT",
      image: "/images/project4.jpg",
      description: "An IoT platform for smart home automation with remote monitoring capabilities."
    },
  ];

  const testimonials = [
    { 
      text: "Bheema Infotech transformed our digital presence with their innovative solutions. Their team was professional, responsive, and delivered beyond our expectations.", 
      name: "Sarah Johnson", 
      position: "CEO, TechInnovate",
      avatar: "/images/avatar1.jpg"
    },
    { 
      text: "From concept to execution, they delivered exactly what we needed—on time and with excellence. Their technical expertise is truly impressive.", 
      name: "Michael Chen", 
      position: "CTO, GlobalSolutions",
      avatar: "/images/avatar2.jpg"
    },
    { 
      text: "Working with Bheema Infotech was a game-changer for our business. Their solutions have significantly improved our operational efficiency.", 
      name: "Emma Rodriguez", 
      position: "Marketing Director, NextGen",
      avatar: "/images/avatar3.jpg"
    },
  ];

  const partners = [
    { name: "AWS", logo: "/images/aws-logo.png" },
    { name: "Microsoft", logo: "/images/microsoft-logo.png" },
    { name: "Google Cloud", logo: "/images/google-cloud-logo.png" },
    { name: "Fiverr", logo: "/images/fiverr-logo.png" },
    { name: "IBM", logo: "/images/ibm-logo.png" },
    { name: "Oracle", logo: "/images/oracle-logo.png" },
  ];

  const awards = [
    { title: "Best IT Startup 2024", icon: <FaTrophy className="text-yellow-500 text-2xl" /> },
    { title: "Excellence in Innovation", icon: <FaLightbulb className="text-blue-500 text-2xl" /> },
    { title: "Top Developer Award", icon: <FaCode className="text-green-500 text-2xl" /> },
    { title: "Client Satisfaction Award", icon: <FaRegSmileBeam className="text-purple-500 text-2xl" /> },
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Innovating Technology, <span className="text-yellow-400">Empowering Businesses</span></h1>
              <p className="text-xl mb-8">We deliver smart software solutions that connect businesses with their customers and streamline operations.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 text-center">
                  Work With Us
                </a>
                <a href="#services" className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 text-center">
                  Explore Services
                </a>
                <a href="#portfolio" className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 text-center">
                  See Our Projects
                </a>
              </div>
            </div>
            <div className="md:w-1/2">
              <img src="/images/hero-tech.svg" alt="Technology Innovation" className="w-full max-w-md mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md text-center">
                <div className="flex justify-center mb-4">{stat.icon}</div>
                <AnimatedCounter value={stat.value} suffix={index === 0 ? "+" : index === 2 ? "+" : "+"} />
                <p className="text-gray-600 font-medium mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Services & Expertise</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">We offer comprehensive software development services to help businesses thrive in the digital age</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 group">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
                <a href="#" className="inline-flex items-center text-blue-600 font-medium mt-4 group-hover:underline">
                  Learn more <FaArrowRight className="ml-2" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us / Company Story Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="w-16 h-1 bg-blue-600 mb-6"></div>
              <p className="text-gray-600 mb-6">
                Founded in 2014, Bheema Infotech started as a small team of passionate developers with a vision to transform businesses through technology. 
                What began as a startup in a modest office has now grown into a respected technology partner for businesses worldwide.
              </p>
              <p className="text-gray-600 mb-8">
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to client success. 
                Today, we're proud to have delivered over 50 projects across various industries, helping our clients achieve their digital transformation goals.
              </p>
              <a href="#" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center">
                Read Our Full Story <FaArrowRight className="ml-2" />
              </a>
            </div>
            <div className="md:w-1/2 md:pl-12">
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h3 className="text-2xl font-semibold mb-6">Our Mission & Vision</h3>
                
                <div className="mb-8">
                  <div className="flex items-center mb-4">
                    <FaRocket className="text-blue-600 text-xl mr-3" />
                    <h4 className="text-lg font-semibold">Mission</h4>
                  </div>
                  <p className="text-gray-600">
                    To empower businesses with innovative technology solutions that drive growth, efficiency, and competitive advantage.
                  </p>
                </div>
                
                <div className="mb-8">
                  <div className="flex items-center mb-4">
                    <FaGlobe className="text-blue-600 text-xl mr-3" />
                    <h4 className="text-lg font-semibold">Vision</h4>
                  </div>
                  <p className="text-gray-600">
                    To be a globally recognized technology partner known for delivering exceptional value and transformative digital solutions.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold mb-4">Our Values</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {values.map((value, index) => (
                      <div key={index} className="flex items-start">
                        <span className="text-blue-600 mr-2 mt-1">{value.icon}</span>
                        <div>
                          <p className="font-medium">{value.title}</p>
                          <p className="text-gray-600 text-sm">{value.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Featured Work</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore some of our recent projects that demonstrate our expertise and capabilities</p>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-6">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-6 md:mb-0 md:pr-6">
                <img 
                  src={projects[currentProject].image} 
                  alt={projects[currentProject].title} 
                  className="w-full h-72 object-cover rounded-lg shadow-md"
                />
              </div>
              <div className="md:w-1/2">
                <span className="text-blue-600 text-sm font-medium">{projects[currentProject].category}</span>
                <h3 className="text-2xl font-semibold mt-2 mb-4">{projects[currentProject].title}</h3>
                <p className="text-gray-600 mb-6">{projects[currentProject].description}</p>
                <a href="#" className="text-blue-600 font-medium hover:underline">
                  View Case Study <FaArrowRight className="inline ml-2" />
                </a>
              </div>
            </div>
            
            <div className="flex justify-center mt-8">
              {projects.map((_, idx) => (
                <button
                  key={idx}
                  className={`w-3 h-3 rounded-full mx-1 ${currentProject === idx ? 'bg-blue-600' : 'bg-gray-300'}`}
                  onClick={() => setCurrentProject(idx)}
                />
              ))}
            </div>
          </div>
          
          <div className="text-center mt-12">
            <a href="/portfolio" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center">
              View All Projects <FaArrowRight className="ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Hear from businesses that have transformed with our solutions</p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-md relative">
            <FaQuoteLeft className="text-blue-600 text-4xl absolute top-6 left-6 opacity-20" />
            
            <div className="text-center px-8">
              <p className="text-gray-600 text-lg italic mb-6">"{testimonials[currentTestimonial].text}"</p>
              
              <div className="flex items-center justify-center">
                <img 
                  src={testimonials[currentTestimonial].avatar} 
                  alt={testimonials[currentTestimonial].name} 
                  className="w-12 h-12 rounded-full object-cover mr-4" 
                />
                <div>
                  <p className="font-semibold text-gray-800">{testimonials[currentTestimonial].name}</p>
                  <p className="text-gray-500 text-sm">{testimonials[currentTestimonial].position}</p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  className={`w-3 h-3 rounded-full mx-1 ${currentTestimonial === idx ? 'bg-blue-600' : 'bg-gray-300'}`}
                  onClick={() => setCurrentTestimonial(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Partners & Platforms</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">We collaborate with industry leaders and use cutting-edge platforms</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {partners.map((partner, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl shadow-md flex items-center justify-center">
                <img src={partner.logo} alt={partner.name} className="max-h-12 max-w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Awards & Recognition</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Our commitment to excellence has been recognized by industry leaders</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {awards.map((award, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="flex justify-center mb-4">{award.icon}</div>
                <h3 className="font-semibold">{award.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-16 bg-gradient-to-r from-blue-800 to-indigo-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl mb-8">Let's discuss how our technology solutions can help you achieve your business goals</p>
          <a 
            href="/contact" 
            className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center mx-auto"
          >
            Get in Touch <FaArrowRight className="ml-2" />
          </a>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="flex items-center justify-center">
              <FaPhoneAlt className="text-yellow-400 text-2xl mr-4" />
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-blue-200">+1 (555) 123-4567</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center">
              <FaEnvelope className="text-yellow-400 text-2xl mr-4" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-blue-200">info@technova.com</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center">
              <FaMapMarkerAlt className="text-yellow-400 text-2xl mr-4" />
              <div>
                <p className="font-semibold">Location</p>
                <p className="text-blue-200">San Francisco, CA</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompanyOverview;