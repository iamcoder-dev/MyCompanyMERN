import React, { useState, useEffect } from "react";
import { 
  FaQuoteLeft, 
  FaStar, 
  FaArrowRight, 
  FaPlayCircle,
  FaChartLine,
  FaUsers,
  FaGlobe,
  FaRegSmileBeam
} from "react-icons/fa";

const Testimonials = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CTO, Fashion Retailer Co.",
      company: "Retail",
      image: "/images/testimonial1.jpg",
      quote: "Bheema Infotech transformed our digital presence with a custom e-commerce platform. Their team is professional, innovative, and delivered beyond our expectations.",
      rating: 5,
      project: "E-commerce Platform Redesign",
      projectLink: "#",
      featured: true
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      position: "Medical Director, MediCare Network",
      company: "Healthcare",
      image: "/images/testimonial2.jpg",
      quote: "The healthcare portal developed by Bheema Infotech has revolutionized how we serve our patients. It's secure, intuitive, and incredibly reliable.",
      rating: 5,
      project: "Healthcare Patient Portal",
      projectLink: "#",
      featured: true
    },
    {
      id: 3,
      name: "Robert Williams",
      position: "COO, Global Logistics Inc.",
      company: "Logistics",
      image: "/images/testimonial3.jpg",
      quote: "Working with Bheema Infotech was a game-changer for our logistics operations. The AI system continues to deliver impressive ROI and operational efficiencies.",
      rating: 5,
      project: "Supply Chain Optimization",
      projectLink: "#"
    },
    {
      id: 4,
      name: "Emily Rodriguez",
      position: "VP of Technology, Wealth Management Partners",
      company: "Finance",
      image: "/images/testimonial4.jpg",
      quote: "The financial dashboard has become an indispensable tool for our advisors. The visualizations make complex data accessible and actionable.",
      rating: 5,
      project: "Financial Analytics Dashboard",
      projectLink: "#"
    },
    {
      id: 5,
      name: "James Wilson",
      position: "Property Manager, Commercial Real Estate Group",
      company: "Real Estate",
      image: "/images/testimonial5.jpg",
      quote: "The IoT solution has transformed how we manage our properties. We're saving significantly on energy costs and improving tenant satisfaction.",
      rating: 4,
      project: "IoT Smart Building Solution",
      projectLink: "#"
    },
    {
      id: 6,
      name: "Dr. Amanda Lee",
      position: "Director, Online Learning Institute",
      company: "Education",
      image: "/images/testimonial6.jpg",
      quote: "The unified platform has revolutionized our online learning experience. Both students and instructors find it intuitive and powerful.",
      rating: 5,
      project: "Unified Education Platform",
      projectLink: "#"
    },
    {
      id: 7,
      name: "Lisa Thompson",
      position: "CEO, ActiveLife Fitness",
      company: "Health & Fitness",
      image: "/images/testimonial7.jpg",
      quote: "Our fitness app developed by Bheema Infotech has exceeded all expectations. The user engagement metrics are outstanding.",
      rating: 5,
      project: "Fitness Tracking Mobile App",
      projectLink: "#"
    },
    {
      id: 8,
      name: "David Kim",
      position: "Operations Director, Gourmet Dining Group",
      company: "Hospitality",
      image: "/images/testimonial8.jpg",
      quote: "The restaurant booking system has streamlined our operations and significantly improved customer experience. The ROI was evident within months.",
      rating: 4,
      project: "Restaurant Booking System",
      projectLink: "#"
    }
  ];

  // Video testimonials
  const videoTestimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CTO, Fashion Retailer Co.",
      thumbnail: "/images/video-thumbnail1.jpg",
      duration: "2:15"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      position: "Medical Director, MediCare Network",
      thumbnail: "/images/video-thumbnail2.jpg",
      duration: "1:48"
    },
    {
      id: 3,
      name: "Robert Williams",
      position: "COO, Global Logistics Inc.",
      thumbnail: "/images/video-thumbnail3.jpg",
      duration: "2:30"
    }
  ];

  // Metrics data
  const metrics = [
    { value: "50+", label: "Clients Served", icon: <FaUsers className="text-blue-600 text-2xl" /> },
    { value: "95%", label: "Client Satisfaction", icon: <FaRegSmileBeam className="text-blue-600 text-2xl" /> },
    { value: "40%", label: "Average Efficiency Gain", icon: <FaChartLine className="text-blue-600 text-2xl" /> },
    { value: "15+", label: "Countries Served", icon: <FaGlobe className="text-blue-600 text-2xl" /> }
  ];

  // Categories for filtering
  const categories = [
    { id: "all", name: "All Testimonials" },
    { id: "Retail", name: "Retail" },
    { id: "Healthcare", name: "Healthcare" },
    { id: "Finance", name: "Finance" },
    { id: "Education", name: "Education" },
    { id: "Logistics", name: "Logistics" }
  ];

  // Filter testimonials by category
  const filteredTestimonials = activeFilter === "all" 
    ? testimonials 
    : testimonials.filter(testimonial => testimonial.company === activeFilter);

  // Get featured testimonials
  const featuredTestimonials = testimonials.filter(testimonial => testimonial.featured);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPlaying) {
        setCurrentTestimonial((prev) => (prev + 1) % featuredTestimonials.length);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [featuredTestimonials.length, isPlaying]);

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">What Our Clients Say</h1>
              <p className="text-xl mb-8">
                Delivering innovative solutions with measurable results, trusted by clients worldwide.
              </p>
              <a 
                href="#testimonials" 
                className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center"
              >
                Read Testimonials <FaArrowRight className="ml-2" />
              </a>
            </div>
            <div className="md:w-1/2">
              <img src="/images/testimonials-hero.svg" alt="Client Testimonials" className="w-full max-w-md mx-auto" />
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

      {/* Featured Testimonials Carousel */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Client Stories</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Hear from our clients about their experiences working with us</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              {featuredTestimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.id} 
                  className={index === currentTestimonial ? "block" : "hidden"}
                >
                  <div className="flex justify-center mb-6">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-blue-100">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={i < testimonial.rating ? "text-yellow-400 text-xl" : "text-gray-300 text-xl"} 
                      />
                    ))}
                  </div>
                  <FaQuoteLeft className="text-blue-600 text-2xl mx-auto mb-4" />
                  <p className="text-xl text-gray-700 italic mb-6">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold text-lg">{testimonial.name}</p>
                    <p className="text-gray-600">{testimonial.position}</p>
                    <a 
                      href={testimonial.projectLink} 
                      className="text-blue-600 hover:underline inline-flex items-center mt-2"
                    >
                      View {testimonial.project} <FaArrowRight className="ml-1 text-sm" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex justify-center">
              {featuredTestimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full mx-1 ${currentTestimonial === index ? 'bg-blue-600' : 'bg-gray-300'}`}
                  onClick={() => {
                    setCurrentTestimonial(index);
                    setIsPlaying(true);
                    setTimeout(() => setIsPlaying(false), 5000);
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Video Testimonials</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Hear directly from our clients about their experiences</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {videoTestimonials.map(video => (
              <div key={video.id} className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img 
                    src={video.thumbnail} 
                    alt={video.name} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                    <button className="bg-white bg-opacity-90 rounded-full p-3 hover:bg-opacity-100 transition-all">
                      <FaPlayCircle className="text-blue-600 text-3xl" />
                    </button>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-semibold">{video.name}</p>
                  <p className="text-gray-600 text-sm">{video.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Testimonials Section */}
      <section id="testimonials" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Client Testimonials</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Read what our clients have to say about working with us</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map(category => (
              <button
                key={category.id}
                className={`px-4 py-2 rounded-full ${activeFilter === category.id ? "bg-blue-600 text-white" : "bg-white text-gray-700 shadow-sm"}`}
                onClick={() => setActiveFilter(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredTestimonials.map(testimonial => (
              <div key={testimonial.id} className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-start mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-semibold">{testimonial.name}</h3>
                    <p className="text-gray-600 text-sm">{testimonial.position}</p>
                    <div className="flex mt-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          className={i < testimonial.rating ? "text-yellow-400" : "text-gray-300"} 
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <FaQuoteLeft className="text-blue-600 text-xl mb-4" />
                <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                <a 
                  href={testimonial.projectLink} 
                  className="text-blue-600 hover:underline text-sm inline-flex items-center"
                >
                  View project details <FaArrowRight className="ml-1 text-xs" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-indigo-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Want to Experience the Same Results?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join our growing list of satisfied clients and let us help you achieve your business goals.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="/contact" 
              className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center justify-center"
            >
              Contact Us <FaArrowRight className="ml-2" />
            </a>
            <a 
              href="/projects" 
              className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center justify-center"
            >
              View Our Projects
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;