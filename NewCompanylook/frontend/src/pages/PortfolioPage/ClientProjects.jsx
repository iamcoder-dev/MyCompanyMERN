import React, { useState } from "react";
import { 
  FaFilter, 
  FaArrowRight, 
  FaExternalLinkAlt, 
  FaGlobe, 
  FaMobile, 
  FaCloud, 
  FaBrain,
  FaQuoteLeft,
  FaChartLine,
  FaUsers,
  FaStar,
  FaRegClock
} from "react-icons/fa";

const ClientProjects = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeIndustry, setActiveIndustry] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  // Projects data
  const projects = [
    {
      id: 1,
      title: "E-commerce Platform Redesign",
      client: "Fashion Retailer Co.",
      industry: "Retail",
      category: "Web Development",
      technologies: ["React", "Node.js", "MongoDB", "AWS"],
      year: "2024",
      image: "/images/project-retail.jpg",
      description: "Complete redesign of an e-commerce platform with improved UX, performance optimization, and mobile responsiveness.",
      results: [
        "40% increase in conversion rate",
        "60% improvement in page load speed",
        "30% growth in mobile revenue"
      ],
      link: "#",
      featured: true
    },
    {
      id: 2,
      title: "Healthcare Patient Portal",
      client: "MediCare Network",
      industry: "Healthcare",
      category: "Web Development",
      technologies: ["Vue.js", "Python", "PostgreSQL", "HIPAA Compliance"],
      year: "2023",
      image: "/images/project-healthcare.jpg",
      description: "Secure patient portal for managing medical records, appointments, and telehealth services.",
      results: [
        "50% reduction in administrative workload",
        "99.9% uptime for critical services",
        "Full regulatory compliance achieved"
      ],
      link: "#",
      featured: true
    },
    {
      id: 3,
      title: "Financial Analytics Dashboard",
      client: "Wealth Management Partners",
      industry: "Finance",
      category: "Web Development",
      technologies: ["React", "D3.js", "Python", "Azure"],
      year: "2023",
      image: "/images/project-finance.jpg",
      description: "Interactive dashboard for financial advisors to visualize portfolio performance and market trends.",
      results: [
        "70% faster data analysis",
        "40% improvement in client engagement",
        "Seamless integration with existing systems"
      ],
      link: "#"
    },
    {
      id: 4,
      title: "Fitness Tracking Mobile App",
      client: "ActiveLife Fitness",
      industry: "Health & Fitness",
      category: "Mobile Development",
      technologies: ["React Native", "Firebase", "HealthKit", "Google Fit"],
      year: "2023",
      image: "/images/project-fitness.jpg",
      description: "Cross-platform fitness app with workout tracking, nutrition planning, and social features.",
      results: [
        "4.8-star rating on app stores",
        "100,000+ downloads in first 3 months",
        "30% monthly active user growth"
      ],
      link: "#"
    },
    {
      id: 5,
      title: "Supply Chain Optimization",
      client: "Global Logistics Inc.",
      industry: "Logistics",
      category: "AI Solutions",
      technologies: ["Python", "TensorFlow", "AWS", "IoT Integration"],
      year: "2022",
      image: "/images/project-logistics.jpg",
      description: "AI-powered system for route optimization, inventory management, and delivery predictions.",
      results: [
        "18% reduction in fuel costs",
        "22% improvement in delivery accuracy",
        "$2.3M annual operational savings"
      ],
      link: "#"
    },
    {
      id: 6,
      title: "Educational Learning Platform",
      client: "EduTech Solutions",
      industry: "Education",
      category: "Web Development",
      technologies: ["Angular", "Laravel", "MySQL", "AWS"],
      year: "2022",
      image: "/images/project-education.jpg",
      description: "Comprehensive learning management system with course creation, video hosting, and assessment tools.",
      results: [
        "45% increase in student engagement",
        "60% reduction in support requests",
        "Unified platform replacing 5 separate systems"
      ],
      link: "#"
    },
    {
      id: 7,
      title: "Real Estate Property Management",
      client: "Commercial Properties Group",
      industry: "Real Estate",
      category: "Cloud Services",
      technologies: ["React", "Spring Boot", "AWS", "IoT Sensors"],
      year: "2022",
      image: "/images/project-realestate.jpg",
      description: "Cloud-based system for managing property operations, maintenance, and tenant services.",
      results: [
        "25% reduction in energy consumption",
        "30% improvement in space utilization",
        "Centralized management of 15+ properties"
      ],
      link: "#"
    },
    {
      id: 8,
      title: "Restaurant Booking System",
      client: "Gourmet Dining Group",
      industry: "Hospitality",
      category: "Mobile Development",
      technologies: ["Flutter", "Firebase", "Stripe API", "Google Maps"],
      year: "2021",
      image: "/images/project-hospitality.jpg",
      description: "Mobile app for restaurant reservations, menu browsing, and loyalty rewards.",
      results: [
        "35% increase in reservation volume",
        "4.7-star app store rating",
        "20% higher customer retention"
      ],
      link: "#"
    }
  ];

  // Metrics data
  const metrics = [
    { value: "50+", label: "Projects Completed", icon: <FaChartLine className="text-blue-600 text-2xl" /> },
    { value: "25+", label: "Industries Served", icon: <FaGlobe className="text-blue-600 text-2xl" /> },
    { value: "95%", label: "Client Satisfaction", icon: <FaStar className="text-blue-600 text-2xl" /> },
    { value: "40%", label: "Average Efficiency Gain", icon: <FaRegClock className="text-blue-600 text-2xl" /> }
  ];

  // Testimonials
  const testimonials = [
    {
      text: "Bheema Infotech delivered beyond our expectations. Their technical expertise and project management skills ensured our platform launched on time and within budget.",
      author: "Sarah Johnson",
      position: "CTO, Fashion Retailer Co.",
      image: "/images/testimonial1.jpg"
    },
    {
      text: "The healthcare portal developed by Bheema Infotech has transformed how we serve our patients. It's secure, intuitive, and incredibly reliable.",
      author: "Dr. Michael Chen",
      position: "Medical Director, MediCare Network",
      image: "/images/testimonial2.jpg"
    },
    {
      text: "Working with Bheema Infotech was a game-changer for our logistics operations. The AI system continues to deliver impressive ROI.",
      author: "Robert Williams",
      position: "COO, Global Logistics Inc.",
      image: "/images/testimonial3.jpg"
    }
  ];

  // Categories for filtering
  const categories = [
    { id: "all", name: "All Projects", icon: <FaFilter /> },
    { id: "Web Development", name: "Web Development", icon: <FaGlobe /> },
    { id: "Mobile Development", name: "Mobile Apps", icon: <FaMobile /> },
    { id: "AI Solutions", name: "AI Solutions", icon: <FaBrain /> },
    { id: "Cloud Services", name: "Cloud Services", icon: <FaCloud /> }
  ];

  // Industries for filtering
  const industries = [
    { id: "all", name: "All Industries" },
    { id: "Retail", name: "Retail" },
    { id: "Healthcare", name: "Healthcare" },
    { id: "Finance", name: "Finance" },
    { id: "Education", name: "Education" },
    { id: "Logistics", name: "Logistics" },
    { id: "Real Estate", name: "Real Estate" }
  ];

  // Filter projects by category and industry
  const filteredProjects = projects.filter(project => {
    const categoryMatch = activeFilter === "all" || project.category === activeFilter;
    const industryMatch = activeIndustry === "all" || project.industry === activeIndustry;
    return categoryMatch && industryMatch;
  });

  // Get featured projects
  const featuredProjects = projects.filter(project => project.featured);

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Clients, Our Work</h1>
              <p className="text-xl mb-8">
                Delivering innovative technology solutions across industries and geographies.
              </p>
              <a 
                href="#projects" 
                className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center"
              >
                Explore Projects <FaArrowRight className="ml-2" />
              </a>
            </div>
            <div className="md:w-1/2">
              <img src="/images/projects-hero.svg" alt="Client Projects" className="w-full max-w-md mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">{metric.icon}</div>
                <div className="text-4xl font-bold text-blue-600 mb-2">{metric.value}</div>
                <p className="text-gray-600 font-medium">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Highlighting some of our most impactful client engagements</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map(project => (
              <div key={project.id} className="bg-white rounded-xl overflow-hidden shadow-lg">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">
                      {project.industry}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.client}</p>
                  <p className="text-gray-700 mb-4">{project.description}</p>
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Key Results:</h4>
                    <ul className="list-disc list-inside text-gray-600">
                      {project.results.map((result, index) => (
                        <li key={index}>{result}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a 
                    href={project.link} 
                    className="text-blue-600 font-medium hover:underline inline-flex items-center"
                  >
                    View Case Study <FaExternalLinkAlt className="ml-2" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects Section */}
      <section id="projects" className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Project Portfolio</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore our diverse range of client projects across various industries</p>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
            <div>
              <h3 className="font-semibold mb-2">Filter by Category:</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    className={`flex items-center px-4 py-2 rounded-full ${activeFilter === category.id ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700"}`}
                    onClick={() => setActiveFilter(category.id)}
                  >
                    <span className="mr-2">{category.icon}</span>
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Filter by Industry:</h3>
              <div className="flex flex-wrap gap-2">
                {industries.map(industry => (
                  <button
                    key={industry.id}
                    className={`px-4 py-2 rounded-full ${activeIndustry === industry.id ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700"}`}
                    onClick={() => setActiveIndustry(industry.id)}
                  >
                    {industry.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map(project => (
                <div 
                  key={project.id} 
                  className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                        {project.category}
                      </span>
                      <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">
                        {project.industry}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-gray-600 mb-2">{project.client}</p>
                    <p className="text-gray-700 mb-4">{project.description}</p>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>{project.year}</span>
                      <a 
                        href={project.link} 
                        className="text-blue-600 hover:underline inline-flex items-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Details <FaExternalLinkAlt className="ml-1" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-100 p-8 rounded-xl text-center">
              <h3 className="text-xl font-semibold mb-4">No projects found</h3>
              <p className="text-gray-600">Try adjusting your filters to see more projects.</p>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Client Testimonials</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Hear what our clients have to say about working with us</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                <FaQuoteLeft className="text-blue-600 text-2xl mb-4" />
                <p className="text-gray-600 italic mb-6">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.author} 
                    className="w-12 h-12 rounded-full object-cover mr-4" 
                  />
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-gray-600 text-sm">{testimonial.position}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-screen overflow-y-auto">
            <div className="relative">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-64 object-cover"
              />
              <button 
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md"
                onClick={() => setSelectedProject(null)}
              >
                &times;
              </button>
            </div>
            
            <div className="p-8">
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                  {selectedProject.category}
                </span>
                <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">
                  {selectedProject.industry}
                </span>
                {selectedProject.technologies.map((tech, index) => (
                  <span key={index} className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
              
              <h2 className="text-2xl font-bold mb-2">{selectedProject.title}</h2>
              <p className="text-gray-600 mb-4"><strong>Client:</strong> {selectedProject.client}</p>
              <p className="text-gray-700 mb-6">{selectedProject.description}</p>
              
              <div className="mb-6">
                <h3 className="font-semibold mb-2">Key Results:</h3>
                <ul className="list-disc list-inside text-gray-700">
                  {selectedProject.results.map((result, index) => (
                    <li key={index}>{result}</li>
                  ))}
                </ul>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href={selectedProject.link} 
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 inline-flex items-center"
                >
                  View Case Study <FaExternalLinkAlt className="ml-2" />
                </a>
                <a 
                  href="/contact" 
                  className="bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-2 px-6 rounded-lg transition duration-300 inline-flex items-center"
                >
                  Start Your Project
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-indigo-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help transform your business with innovative technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="/contact" 
              className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center justify-center"
            >
              Contact Us <FaArrowRight className="ml-2" />
            </a>
            <a 
              href="/services" 
              className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center justify-center"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClientProjects;