import React, { useState } from "react";
import { 
  FaFilter, 
  FaArrowRight, 
  FaChartLine, 
  FaClock, 
  FaUsers, 
  FaQuoteLeft,
  FaExternalLinkAlt,
  FaDownload,
  FaMobile,
  FaGlobe,
  FaCloud,
  FaBrain
} from "react-icons/fa";

const CaseStudies = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);

  // Case studies data
  const caseStudies = [
    {
      id: 1,
      title: "E-commerce Platform Transformation",
      client: "Fashion Retailer",
      industry: "Retail",
      category: "Web Development",
      technologies: ["React", "Node.js", "MongoDB", "AWS"],
      duration: "6 months",
      teamSize: "8 people",
      image: "/images/case-study1.jpg",
      problem: "The client's outdated e-commerce platform was struggling with slow performance, poor mobile experience, and limited scalability during peak shopping seasons.",
      solution: "We developed a modern, responsive e-commerce platform with a PWA approach, implemented a cloud-based infrastructure for scalability, and integrated advanced analytics for personalized shopping experiences.",
      results: [
        "40% increase in mobile conversion rate",
        "60% improvement in page load speed",
        "3x increase in peak traffic handling capacity",
        "25% growth in overall revenue"
      ],
      testimonial: {
        text: "Bheema Infotech transformed our online presence. The new platform performs flawlessly even during our biggest sales events.",
        author: "Sarah Johnson",
        position: "CTO, Fashion Retailer"
      }
    },
    {
      id: 2,
      title: "Healthcare Management System",
      client: "MediCare Network",
      industry: "Healthcare",
      category: "Mobile Development",
      technologies: ["React Native", "Python", "Firebase", "HIPAA Compliance"],
      duration: "9 months",
      teamSize: "12 people",
      image: "/images/case-study2.jpg",
      problem: "The healthcare provider needed a secure, compliant mobile solution to manage patient records, appointments, and telehealth services across multiple facilities.",
      solution: "We created a cross-platform mobile application with strict HIPAA compliance, real-time data synchronization, telehealth capabilities, and seamless integration with existing EHR systems.",
      results: [
        "50% reduction in administrative workload",
        "30% increase in patient satisfaction scores",
        "99.9% uptime for critical healthcare services",
        "Full compliance with healthcare regulations"
      ],
      testimonial: {
        text: "The mobile solution has revolutionized how our staff interacts with patient data. It's secure, intuitive, and incredibly reliable.",
        author: "Dr. Michael Chen",
        position: "Medical Director, MediCare Network"
      }
    },
    {
      id: 3,
      title: "AI-Powered Supply Chain Optimization",
      client: "Global Logistics Inc.",
      industry: "Logistics",
      category: "AI Solutions",
      technologies: ["Python", "TensorFlow", "AWS", "IoT Integration"],
      duration: "12 months",
      teamSize: "10 people",
      image: "/images/case-study3.jpg",
      problem: "The logistics company faced challenges with route inefficiencies, inventory management, and predicting delivery times accurately across their global operations.",
      solution: "We developed a custom AI solution that analyzes historical data, weather patterns, traffic conditions, and real-time IoT sensor data to optimize routes, predict delays, and automate inventory management.",
      results: [
        "18% reduction in fuel costs",
        "22% improvement in delivery time accuracy",
        "15% increase in overall operational efficiency",
        "$2.3M annual savings in operational costs"
      ],
      testimonial: {
        text: "The AI system has transformed our logistics operations. We're now able to predict issues before they happen and optimize routes in real-time.",
        author: "Robert Williams",
        position: "COO, Global Logistics Inc."
      }
    },
    {
      id: 4,
      title: "Financial Analytics Dashboard",
      client: "Wealth Management Partners",
      industry: "Finance",
      category: "Web Development",
      technologies: ["Vue.js", "Django", "D3.js", "Azure"],
      duration: "5 months",
      teamSize: "6 people",
      image: "/images/case-study4.jpg",
      problem: "The financial firm needed a comprehensive dashboard to visualize complex investment data, market trends, and portfolio performance for their advisors and clients.",
      solution: "We designed and built an interactive financial dashboard with real-time data visualization, customizable reports, predictive analytics, and secure role-based access controls.",
      results: [
        "70% faster data analysis for financial advisors",
        "40% improvement in client engagement with visual reports",
        "Enhanced data security with granular access controls",
        "Seamless integration with existing financial systems"
      ],
      testimonial: {
        text: "The dashboard has become an indispensable tool for our advisors. The visualizations make complex data accessible and actionable.",
        author: "Emily Rodriguez",
        position: "VP of Technology, Wealth Management Partners"
      }
    },
    {
      id: 5,
      title: "IoT Smart Building Solution",
      client: "Commercial Real Estate Group",
      industry: "Real Estate",
      category: "Cloud Services",
      technologies: ["AWS IoT", "React", "Python", "Sensor Networks"],
      duration: "8 months",
      teamSize: "9 people",
      image: "/images/case-study5.jpg",
      problem: "The real estate company needed to modernize their property management with IoT solutions for energy efficiency, space utilization, and predictive maintenance across their portfolio.",
      solution: "We implemented a comprehensive IoT ecosystem with smart sensors, cloud-based data processing, and a centralized dashboard for monitoring and managing building operations across multiple properties.",
      results: [
        "25% reduction in energy consumption",
        "30% improvement in space utilization",
        "Predictive maintenance reducing repair costs by 40%",
        "Centralized management of 15+ properties"
      ],
      testimonial: {
        text: "The IoT solution has transformed how we manage our properties. We're saving significantly on energy costs and improving tenant satisfaction.",
        author: "James Wilson",
        position: "Property Manager, Commercial Real Estate Group"
      }
    },
    {
      id: 6,
      title: "Unified Education Platform",
      client: "Online Learning Institute",
      industry: "Education",
      category: "Web Development",
      technologies: ["React", "Laravel", "WebRTC", "AWS"],
      duration: "7 months",
      teamSize: "11 people",
      image: "/images/case-study6.jpg",
      problem: "The education provider had multiple disjointed systems for course management, video conferencing, and student assessments, leading to a poor learning experience.",
      solution: "We created a unified education platform that integrated all learning tools into a single interface, with live classes, interactive assessments, progress tracking, and mobile accessibility.",
      results: [
        "45% increase in student engagement",
        "60% reduction in technical support requests",
        "Unified platform replacing 5 separate systems",
        "30% growth in student enrollment"
      ],
      testimonial: {
        text: "The unified platform has revolutionized our online learning experience. Both students and instructors find it intuitive and powerful.",
        author: "Dr. Amanda Lee",
        position: "Director, Online Learning Institute"
      }
    }
  ];

  // Metrics data
  const metrics = [
    { value: "50+", label: "Projects Completed" },
    { value: "95%", label: "Client Satisfaction" },
    { value: "40%", label: "Average Efficiency Gain" },
    { value: "25+", label: "Industries Served" }
  ];

  // Categories for filtering
  const categories = [
    { id: "all", name: "All Projects", icon: <FaFilter /> },
    { id: "Web Development", name: "Web Development", icon: <FaGlobe /> },
    { id: "Mobile Development", name: "Mobile Apps", icon: <FaMobile /> },
    { id: "AI Solutions", name: "AI Solutions", icon: <FaBrain /> },
    { id: "Cloud Services", name: "Cloud Services", icon: <FaCloud /> }
  ];

  // Filter case studies by category
  const filteredCaseStudies = activeFilter === "all" 
    ? caseStudies 
    : caseStudies.filter(study => study.category === activeFilter);

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Real Results, Real Impact</h1>
              <p className="text-xl mb-8">
                See how Bheema Infotech transforms businesses through innovative software solutions.
              </p>
              <a 
                href="#case-studies" 
                className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center"
              >
                Explore Case Studies <FaArrowRight className="ml-2" />
              </a>
            </div>
            <div className="md:w-1/2">
              <img src="/images/case-studies-hero.svg" alt="Case Studies" className="w-full max-w-md mx-auto" />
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
                <div className="text-4xl font-bold text-blue-600 mb-2">{metric.value}</div>
                <p className="text-gray-600 font-medium">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Case Studies</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore our successful projects and the measurable results we've delivered for our clients</p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category.id}
                className={`flex items-center px-4 py-2 rounded-full ${activeFilter === category.id ? "bg-blue-600 text-white" : "bg-white text-gray-700 shadow-sm"}`}
                onClick={() => setActiveFilter(category.id)}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          {/* Case Studies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCaseStudies.map(study => (
              <div 
                key={study.id} 
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedCaseStudy(study)}
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={study.image} 
                    alt={study.title} 
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                      {study.category}
                    </span>
                    <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">
                      {study.industry}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{study.title}</h3>
                  <p className="text-gray-600 mb-4">{study.client}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <div className="flex items-center">
                      <FaClock className="mr-1" /> {study.duration}
                    </div>
                    <div className="flex items-center">
                      <FaUsers className="mr-1" /> {study.teamSize}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      {selectedCaseStudy && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-screen overflow-y-auto">
            <div className="relative">
              <img 
                src={selectedCaseStudy.image} 
                alt={selectedCaseStudy.title} 
                className="w-full h-64 object-cover"
              />
              <button 
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md"
                onClick={() => setSelectedCaseStudy(null)}
              >
                &times;
              </button>
            </div>
            
            <div className="p-8">
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                  {selectedCaseStudy.category}
                </span>
                <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">
                  {selectedCaseStudy.industry}
                </span>
                {selectedCaseStudy.technologies.map((tech, index) => (
                  <span key={index} className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
              
              <h2 className="text-2xl font-bold mb-4">{selectedCaseStudy.title}</h2>
              <p className="text-gray-600 mb-2"><strong>Client:</strong> {selectedCaseStudy.client}</p>
              
              <div className="flex text-sm text-gray-500 mb-6">
                <div className="flex items-center mr-4">
                  <FaClock className="mr-1" /> {selectedCaseStudy.duration}
                </div>
                <div className="flex items-center">
                  <FaUsers className="mr-1" /> {selectedCaseStudy.teamSize}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2 text-blue-800">The Challenge</h3>
                  <p className="text-gray-700">{selectedCaseStudy.problem}</p>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2 text-green-800">Our Solution</h3>
                  <p className="text-gray-700">{selectedCaseStudy.solution}</p>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2 text-purple-800">The Results</h3>
                  <ul className="list-disc list-inside text-gray-700">
                    {selectedCaseStudy.results.map((result, index) => (
                      <li key={index}>{result}</li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {selectedCaseStudy.testimonial && (
                <div className="bg-gray-100 p-6 rounded-lg mb-6">
                  <FaQuoteLeft className="text-blue-600 text-xl mb-4" />
                  <p className="italic text-gray-700 mb-4">"{selectedCaseStudy.testimonial.text}"</p>
                  <div>
                    <p className="font-semibold">{selectedCaseStudy.testimonial.author}</p>
                    <p className="text-gray-600">{selectedCaseStudy.testimonial.position}</p>
                  </div>
                </div>
              )}
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href={`/case-studies/${selectedCaseStudy.id}.pdf`} 
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 inline-flex items-center"
                  download
                >
                  Download PDF <FaDownload className="ml-2" />
                </a>
                <a 
                  href="/contact" 
                  className="bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-2 px-6 rounded-lg transition duration-300 inline-flex items-center"
                >
                  Start Your Project <FaArrowRight className="ml-2" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-indigo-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Want to Achieve Similar Results?</h2>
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

export default CaseStudies;