import React, { useState, useEffect } from "react";
import { 
  FaTrophy, 
  FaAward, 
  FaCalendarAlt, 
  FaGlobe, 
  FaUsers, 
  FaRocket,
  FaArrowRight,
  FaQuoteLeft,
  FaNewspaper,
  FaChartLine,
  FaRegStar,
  FaStar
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

const Achievements = () => {
  const [activeTimelineTab, setActiveTimelineTab] = useState("milestones");

  // Key achievements data
  const keyAchievements = [
    { value: 10, label: "Years of Innovation", suffix: "+", icon: <FaCalendarAlt className="text-blue-600 text-3xl" /> },
    { value: 50, label: "Successful Projects", suffix: "+", icon: <FaRocket className="text-blue-600 text-3xl" /> },
    { value: 15, label: "Countries Served", suffix: "+", icon: <FaGlobe className="text-blue-600 text-3xl" /> },
    { value: 100, label: "Clients Worldwide", suffix: "+", icon: <FaUsers className="text-blue-600 text-3xl" /> }
  ];

  // Awards data
  const awards = [
    {
      title: "Best IT Startup",
      organization: "Tech Innovation Awards",
      year: "2024",
      description: "Recognized for innovation and growth in the technology sector",
      icon: <FaTrophy className="text-yellow-500 text-3xl" />
    },
    {
      title: "Excellence in AI Solutions",
      organization: "Global Tech Summit",
      year: "2023",
      description: "Awarded for outstanding AI implementation in business solutions",
      icon: <FaAward className="text-blue-500 text-3xl" />
    },
    {
      title: "Top Developer Award",
      organization: "Code Excellence Forum",
      year: "2023",
      description: "Recognized for technical excellence and innovative development practices",
      icon: <FaStar className="text-purple-500 text-3xl" />
    },
    {
      title: "Client Satisfaction Award",
      organization: "Business Excellence Awards",
      year: "2022",
      description: "Awarded for consistently exceeding client expectations",
      icon: <FaRegStar className="text-green-500 text-3xl" />
    }
  ];

  // Media mentions
  const mediaMentions = [
    {
      outlet: "TechCrunch",
      logo: "/images/techcrunch-logo.png",
      title: "Bheema Infotech: Revolutionizing Business with AI",
      date: "March 15, 2024",
      excerpt: "This innovative startup is helping businesses transform their operations with cutting-edge AI solutions...",
      link: "#"
    },
    {
      outlet: "Forbes",
      logo: "/images/forbes-logo.png",
      title: "5 Tech Startups to Watch in 2024",
      date: "January 8, 2024",
      excerpt: "Bheema Infotech makes our list of promising tech startups with their unique approach to digital transformation...",
      link: "#"
    },
    {
      outlet: "Tech Magazine",
      logo: "/images/techmagazine-logo.png",
      title: "How Bheema Infotech Achieved 300% Growth in 2 Years",
      date: "November 22, 2023",
      excerpt: "Exclusive interview with the founders on their rapid growth and future plans...",
      link: "#"
    }
  ];

  // Project highlights
  const projectHighlights = [
    {
      title: "E-commerce Platform Transformation",
      client: "Fashion Retailer Co.",
      problem: "Outdated platform with poor mobile experience and slow performance",
      solution: "Modern PWA with cloud infrastructure and advanced analytics",
      results: ["40% increase in conversion", "60% faster loading", "3x traffic capacity"],
      image: "/images/project-retail.jpg"
    },
    {
      title: "Healthcare Management System",
      client: "MediCare Network",
      problem: "Disjointed systems for patient records and appointments",
      solution: "Integrated mobile platform with telehealth capabilities",
      results: ["50% reduced admin work", "99.9% uptime", "Full compliance"],
      image: "/images/project-healthcare.jpg"
    },
    {
      title: "Supply Chain Optimization",
      client: "Global Logistics Inc.",
      problem: "Inefficient routes and inventory management challenges",
      solution: "AI-powered system with IoT integration and predictive analytics",
      results: ["18% fuel cost reduction", "22% delivery accuracy improvement", "$2.3M savings"],
      image: "/images/project-logistics.jpg"
    }
  ];

  // Timeline data
  const milestones = [
    { year: "2014", event: "Company Founded", description: "Started with a vision to transform businesses through technology" },
    { year: "2016", event: "First Major Client", description: "Secured our first enterprise client, marking significant growth" },
    { year: "2018", event: "International Expansion", description: "Began serving clients across North America and Europe" },
    { year: "2020", event: "AI Division Launched", description: "Established specialized AI and machine learning capabilities" },
    { year: "2022", event: "50+ Projects Delivered", description: "Reached significant milestone in completed projects" },
    { year: "2024", event: "Industry Recognition", description: "Received multiple awards for innovation and excellence" }
  ];

  const growthMetrics = [
    { year: "2014", clients: 3, projects: 5, team: 5 },
    { year: "2016", clients: 12, projects: 18, team: 12 },
    { year: "2018", clients: 28, projects: 42, team: 25 },
    { year: "2020", clients: 45, projects: 65, team: 38 },
    { year: "2022", clients: 72, projects: 95, team: 52 },
    { year: "2024", clients: 100, projects: 120, team: 75 }
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Journey of Success</h1>
              <p className="text-xl mb-8">
                Celebrating milestones, awards, and achievements that reflect our dedication and innovation.
              </p>
              <a 
                href="#achievements" 
                className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center"
              >
                Explore Achievements <FaArrowRight className="ml-2" />
              </a>
            </div>
            <div className="md:w-1/2">
              <img src="/images/achievements-hero.svg" alt="Our Achievements" className="w-full max-w-md mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Key Achievements Section */}
      <section id="achievements" className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Key Achievements</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Measuring our success through milestones and metrics</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {keyAchievements.map((achievement, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl text-center">
                <div className="flex justify-center mb-4">{achievement.icon}</div>
                <AnimatedCounter value={achievement.value} suffix={achievement.suffix} />
                <p className="text-gray-600 font-medium mt-2">{achievement.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognitions Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Awards & Recognitions</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Industry recognition for our innovation and excellence</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {awards.map((award, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-start mb-4">
                  <div className="flex-shrink-0 mr-4">
                    {award.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{award.title}</h3>
                    <p className="text-blue-600 font-medium">{award.organization} • {award.year}</p>
                  </div>
                </div>
                <p className="text-gray-600">{award.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Mentions Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Media Mentions</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Featured in leading publications and media outlets</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mediaMentions.map((mention, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <img 
                    src={mention.logo} 
                    alt={mention.outlet} 
                    className="h-8 object-contain mr-3"
                  />
                  <span className="font-semibold">{mention.outlet}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{mention.title}</h3>
                <p className="text-gray-500 text-sm mb-4">{mention.date}</p>
                <p className="text-gray-600 mb-4">{mention.excerpt}</p>
                <a 
                  href={mention.link} 
                  className="text-blue-600 hover:underline inline-flex items-center"
                >
                  Read article <FaArrowRight className="ml-1 text-xs" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Highlights Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Project Highlights</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Notable projects that demonstrate our expertise and impact</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectHighlights.map((project, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.client}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-1">Challenge:</h4>
                    <p className="text-gray-600 text-sm">{project.problem}</p>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-1">Solution:</h4>
                    <p className="text-gray-600 text-sm">{project.solution}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-1">Results:</h4>
                    <ul className="list-disc list-inside text-gray-600 text-sm">
                      {project.results.map((result, i) => (
                        <li key={i}>{result}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Growth Journey</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">From our founding to becoming an industry leader</p>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-6">
            <div className="flex justify-center mb-8">
              <div className="flex border-b border-gray-200">
                <button
                  className={`px-6 py-3 font-medium ${activeTimelineTab === "milestones" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
                  onClick={() => setActiveTimelineTab("milestones")}
                >
                  Milestones
                </button>
                <button
                  className={`px-6 py-3 font-medium ${activeTimelineTab === "growth" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
                  onClick={() => setActiveTimelineTab("growth")}
                >
                  Growth Metrics
                </button>
              </div>
            </div>
            
            {activeTimelineTab === "milestones" ? (
              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200"></div>
                
                {/* Timeline items */}
                <div className="space-y-12">
                  {milestones.map((milestone, index) => (
                    <div key={index} className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                      <div className={`w-1/2 ${index % 2 === 0 ? "pr-12 text-right" : "pl-12"}`}>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                          <h3 className="text-xl font-semibold text-blue-600 mb-1">{milestone.year}</h3>
                          <h4 className="font-semibold mb-2">{milestone.event}</h4>
                          <p className="text-gray-600">{milestone.description}</p>
                        </div>
                      </div>
                      <div className="relative w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center z-10">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                      </div>
                      <div className="w-1/2"></div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white rounded-lg overflow-hidden">
                  <thead className="bg-blue-600 text-white">
                    <tr>
                      <th className="py-3 px-4 text-left">Year</th>
                      <th className="py-3 px-4 text-center">Clients</th>
                      <th className="py-3 px-4 text-center">Projects</th>
                      <th className="py-3 px-4 text-center">Team Size</th>
                    </tr>
                  </thead>
                  <tbody>
                    {growthMetrics.map((metric, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                        <td className="py-3 px-4 font-semibold">{metric.year}</td>
                        <td className="py-3 px-4 text-center">{metric.clients}</td>
                        <td className="py-3 px-4 text-center">{metric.projects}</td>
                        <td className="py-3 px-4 text-center">{metric.team}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-indigo-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Be Part of Our Next Achievement</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join our growing list of successful clients and let us help you achieve your business goals.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="/contact" 
              className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center justify-center"
            >
              Work With Us <FaArrowRight className="ml-2" />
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

export default Achievements;