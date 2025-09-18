import React, { useEffect, useState } from "react";
import { 
  FaRocket, FaGlobe, FaLightbulb, FaShieldAlt, FaUsers, FaTrophy,
  FaQuoteLeft, FaArrowRight, FaCode, FaCloud, FaMobile, FaBrain,
  FaHandshake, FaLayerGroup, FaCheckCircle, FaAward, FaEnvelope,
  FaCalendarAlt, FaFileAlt, FaGraduationCap, FaCog, FaPencilRuler,
  FaServer, FaEye, FaTools, FaShippingFast, FaHeadset, FaChartLine
} from "react-icons/fa";

// Animated Counter Component
const AnimatedCounter = ({ value, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 1500;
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
  }, [value]);

  return <span className="text-4xl font-bold text-blue-600">{count}{suffix}</span>;
};

// Main Home Component
const About = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentClient, setCurrentClient] = useState(0);

  useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    
    const clientInterval = setInterval(() => {
      setCurrentClient((prev) => (prev + 1) % clients.length);
    }, 3000);
    
    return () => {
      clearInterval(testimonialInterval);
      clearInterval(clientInterval);
    };
  }, []);

  // Data for all sections
  const stats = [
    { label: "Years of Experience", value: 10, icon: <FaChartLine className="text-blue-600 text-3xl" /> },
    { label: "Projects Delivered", value: 50, icon: <FaCode className="text-blue-600 text-3xl" /> },
    { label: "Global Clients", value: 100, icon: <FaGlobe className="text-blue-600 text-3xl" /> },
    { label: "Industries Served", value: 30, icon: <FaUsers className="text-blue-600 text-3xl" /> },
  ];

  const services = [
    { 
      title: "Web Development", 
      icon: <FaCode className="text-blue-600 text-4xl" />,
      description: "React, Angular, Vue, MERN, PHP, Java",
      features: ["Responsive Design", "SEO Optimization", "Progressive Web Apps"]
    },
    { 
      title: "Mobile App Development", 
      icon: <FaMobile className="text-blue-600 text-4xl" />,
      description: "iOS, Android, React Native, Flutter",
      features: ["Native Performance", "Cross-Platform", "App Store Deployment"]
    },
    { 
      title: "Cloud Solutions", 
      icon: <FaCloud className="text-blue-600 text-4xl" />,
      description: "AWS, Azure, Google Cloud, DevOps",
      features: ["Scalable Infrastructure", "Cost Optimization", "24/7 Monitoring"]
    },
    { 
      title: "AI & Machine Learning", 
      icon: <FaBrain className="text-blue-600 text-4xl" />,
      description: "Predictive Analytics, Computer Vision, NLP",
      features: ["Custom AI Models", "Data Engineering", "MLOps Implementation"]
    },
    { 
      title: "Cybersecurity", 
      icon: <FaShieldAlt className="text-blue-600 text-4xl" />,
      description: "Security Audits, Penetration Testing, Compliance",
      features: ["Threat Detection", "Vulnerability Assessment", "Security Training"]
    },
    { 
      title: "IT Consulting", 
      icon: <FaHeadset className="text-blue-600 text-4xl" />,
      description: "Dedicated Team, Time & Material, Fixed Price",
      features: ["Tech Strategy", "Digital Transformation", "Process Optimization"]
    },
  ];

  const processSteps = [
    { 
      title: "Requirement Analysis", 
      icon: <FaPencilRuler className="text-blue-600 text-3xl" />,
      description: "We begin by thoroughly understanding your business needs, goals, and challenges."
    },
    { 
      title: "UI/UX Design & Prototyping", 
      icon: <FaEye className="text-blue-600 text-3xl" />,
      description: "Our designers create intuitive, user-friendly interfaces with interactive prototypes."
    },
    { 
      title: "Development & Integration", 
      icon: <FaCog className="text-blue-600 text-3xl" />,
      description: "Our developers build robust solutions using the latest technologies and best practices."
    },
    { 
      title: "Testing & QA", 
      icon: <FaCheckCircle className="text-blue-600 text-3xl" />,
      description: "We conduct rigorous testing to ensure quality, performance, and security."
    },
    { 
      title: "Deployment & Maintenance", 
      icon: <FaServer className="text-blue-600 text-3xl" />,
      description: "We deploy your solution and provide ongoing support and maintenance."
    },
  ];

  const portfolio = [
    { 
      title: "E-commerce Platform", 
      category: "Web Development",
      image: "/images/portfolio1.jpg",
      description: "A fully customized e-commerce solution with advanced features."
    },
    { 
      title: "Healthcare App", 
      category: "Mobile Development",
      image: "/images/portfolio2.jpg",
      description: "A patient management system for healthcare providers."
    },
    { 
      title: "FinTech Dashboard", 
      category: "Web Development",
      image: "/images/portfolio3.jpg",
      description: "Real-time financial data visualization and analytics."
    },
    { 
      title: "IoT Solution", 
      category: "Cloud & IoT",
      image: "/images/portfolio4.jpg",
      description: "An IoT platform for smart home automation."
    },
  ];

  const testimonials = [
    { 
      text: "Bheema Infotech helped us transform our digital presence. Their expertise and dedication made the process seamless.", 
      name: "Sarah Johnson", 
      position: "CEO, TechInnovate",
      avatar: "/images/avatar1.jpg"
    },
    { 
      text: "From concept to execution, they delivered exactly what we needed—on time and with excellence.", 
      name: "Michael Chen", 
      position: "CTO, GlobalSolutions",
      avatar: "/images/avatar2.jpg"
    },
    { 
      text: "Highly professional and innovative team. Great results that exceeded our expectations!", 
      name: "Emma Rodriguez", 
      position: "Marketing Director, NextGen",
      avatar: "/images/avatar3.jpg"
    },
  ];

  const achievements = [
    { title: "Best IT Startup 2024", icon: <FaTrophy className="text-yellow-500 text-2xl" /> },
    { title: "AWS Partner Network", icon: <FaAward className="text-blue-500 text-2xl" /> },
    { title: "Google Cloud Certified", icon: <FaAward className="text-green-500 text-2xl" /> },
    { title: "Microsoft Gold Partner", icon: <FaAward className="text-purple-500 text-2xl" /> },
  ];

  const blogPosts = [
    { 
      title: "The Future of Web Development in 2024", 
      excerpt: "Explore the latest trends and technologies shaping the future of web development.",
      image: "/images/blog1.jpg",
      date: "May 15, 2024",
      category: "Web Development"
    },
    { 
      title: "How AI is Transforming Business Operations", 
      excerpt: "Discover how artificial intelligence is revolutionizing various industries.",
      image: "/images/blog2.jpg",
      date: "April 28, 2024",
      category: "AI & Machine Learning"
    },
    { 
      title: "Cybersecurity Best Practices for Remote Teams", 
      excerpt: "Essential security measures for businesses with remote workforce.",
      image: "/images/blog3.jpg",
      date: "March 12, 2024",
      category: "Cybersecurity"
    },
  ];

  const clients = [
    { name: "TechInnovate", logo: "/images/client1.png" },
    { name: "GlobalSolutions", logo: "/images/client2.png" },
    { name: "NextGen", logo: "/images/client3.png" },
    { name: "DataDrive", logo: "/images/client4.png" },
    { name: "CloudMasters", logo: "/images/client5.png" },
  ];

  const technologies = [
    { name: "React", icon: "fab fa-react" },
    { name: "Node.js", icon: "fab fa-node-js" },
    { name: "Python", icon: "fab fa-python" },
    { name: "AWS", icon: "fab fa-aws" },
    { name: "Google Cloud", icon: "fab fa-google" },
    { name: "Docker", icon: "fab fa-docker" },
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Transform Your Business with <span className="text-yellow-400">Digital Innovation</span></h1>
              <p className="text-xl mb-8">We build cutting-edge software solutions that drive growth, efficiency, and competitive advantage.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 text-center">
                  Get Started
                </a>
                <a href="#services" className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 text-center">
                  Our Services
                </a>
              </div>
            </div>
            <div className="md:w-1/2">
              <img src="/images/hero-image.svg" alt="Digital Innovation" className="w-full max-w-md mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why Businesses Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md text-center">
                <div className="flex justify-center mb-4">{stat.icon}</div>
                <AnimatedCounter value={stat.value} suffix={index === 0 ? "+" : ""} />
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
            <h2 className="text-3xl font-bold mb-4">Our Services</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">We offer end-to-end software development services to help businesses thrive in the digital age.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 group">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <FaCheckCircle className="text-green-500 mr-2" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href="#" className="inline-flex items-center text-blue-600 font-medium mt-4 group-hover:underline">
                  Learn more <FaArrowRight className="ml-2" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Development Process</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">A structured approach to delivering high-quality software solutions</p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-1 bg-blue-200 top-12 w-4/5 hidden md:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
              {processSteps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                    {step.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                  <div className="mt-2 text-blue-600 font-bold">{index + 1}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Work</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore some of our recent projects and case studies</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolio.map((project, index) => (
              <div key={index} className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                <div className="h-48 bg-gray-300 overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-blue-600 text-sm font-medium">{project.category}</span>
                  <h3 className="text-xl font-semibold mt-2 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <a href="#" className="text-blue-600 font-medium hover:underline">View Case Study →</a>
                </div>
              </div>
            ))}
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

      {/* Achievements Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Awards & Recognition</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Our commitment to excellence has been recognized by industry leaders</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl shadow-md text-center">
                <div className="flex justify-center mb-4">{achievement.icon}</div>
                <h3 className="font-semibold">{achievement.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Latest Insights</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Stay updated with the latest trends and insights in technology</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                <div className="h-48 bg-gray-300 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-blue-600 text-sm font-medium">{post.category}</span>
                  <h3 className="text-xl font-semibold mt-2 mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">{post.date}</span>
                    <a href="#" className="text-blue-600 font-medium hover:underline">Read More →</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a href="/blog" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center">
              View All Articles <FaArrowRight className="ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Clients & Partners</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">We're proud to work with industry leaders and innovative startups</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8">
            {clients.map((client, index) => (
              <div key={index} className="w-40 h-20 bg-gray-100 rounded-lg flex items-center justify-center p-4">
                <img src={client.logo} alt={client.name} className="max-h-12 max-w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-indigo-900 text-white">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Team</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">We're always looking for talented individuals to join our growing team of experts</p>
          <a 
            href="/careers" 
            className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center mx-auto"
          >
            View Open Positions <FaArrowRight className="ml-2" />
          </a>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Technology Stack</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">We work with the latest technologies to deliver cutting-edge solutions</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            {technologies.map((tech, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center w-32">
                <i className={`${tech.icon} text-4xl text-blue-600 mb-3`}></i>
                <h3 className="font-semibold">{tech.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Ready to start your project? Contact us today for a free consultation</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-gray-700 mb-2">Your Message</label>
                  <textarea 
                    id="message" 
                    rows="5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
            
            <div>
              <div className="bg-gray-50 p-8 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <FaEnvelope className="text-blue-600 mt-1 mr-4" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-gray-600">info@technova.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <FaMobile className="text-blue-600 mr-4" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-gray-600">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <FaGlobe className="text-blue-600 mt-1 mr-4" />
                    <div>
                      <p className="font-medium">Address</p>
                      <p className="text-gray-600">123 Tech Street, San Francisco, CA 94103, USA</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <FaCalendarAlt className="text-blue-600 mr-4" />
                    <div>
                      <p className="font-medium">Business Hours</p>
                      <p className="text-gray-600">Mon - Fri: 9AM - 6PM</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h4 className="font-semibold mb-4">Follow Us</h4>
                  <div className="flex space-x-4">
                    <a href="#" className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-blue-400 flex items-center justify-center text-white">
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center text-white">
                      <i className="fab fa-facebook-f"></i>
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-pink-600 flex items-center justify-center text-white">
                      <i className="fab fa-instagram"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">Subscribe to our newsletter for the latest insights, trends, and company news</p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="px-4 py-3 rounded-lg bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3 sm:mb-0 sm:mr-3 w-full sm:w-auto"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 whitespace-nowrap w-full sm:w-auto">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;