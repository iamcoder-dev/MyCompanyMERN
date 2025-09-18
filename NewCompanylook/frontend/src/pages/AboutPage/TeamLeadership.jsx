import React, { useState } from "react";
import { 
  FaLinkedin, 
  FaTwitter, 
  FaEnvelope, 
  FaUsers, 
  FaLightbulb, 
  FaHandshake,
  FaGraduationCap,
  FaTrophy,
  FaAward,
  FaQuoteLeft,
  FaArrowRight
} from "react-icons/fa";

const TeamLeadership = () => {
  const [hoveredMember, setHoveredMember] = useState(null);

  // Leadership team data
  const leadership = [
    { 
      name: "John Doe", 
      role: "CEO & Founder", 
      image: "/images/ceo.jpg",
      bio: "With 15+ years in IT leadership, John drives innovation and strategic growth across our projects. He founded Bheema Infotech with a vision to bridge technology and business needs.",
      linkedin: "#",
      twitter: "#",
      email: "john@technova.com",
      specialties: ["Strategic Planning", "Business Development", "Technology Innovation"]
    },
    { 
      name: "Jane Smith", 
      role: "Chief Technology Officer", 
      image: "/images/cto.jpg",
      bio: "Jane leads our technical team, specializing in AI solutions, cloud architecture, and scalable systems. She holds multiple patents in machine learning applications.",
      linkedin: "#",
      twitter: "#",
      email: "jane@technova.com",
      specialties: ["AI & ML", "Cloud Architecture", "System Design"]
    },
    { 
      name: "Robert Johnson", 
      role: "Chief Operations Officer", 
      image: "/images/coo.jpg",
      bio: "Robert optimizes our operational processes and ensures project delivery excellence. He brings 12 years of experience in tech operations management.",
      linkedin: "#",
      twitter: "#",
      email: "robert@technova.com",
      specialties: ["Operations Management", "Process Optimization", "Project Delivery"]
    },
    { 
      name: "Sarah Williams", 
      role: "Chief Marketing Officer", 
      image: "/images/cmo.jpg",
      bio: "Sarah leads our marketing strategies and client engagement initiatives. She has a proven track record of building brands in the tech industry.",
      linkedin: "#",
      twitter: "#",
      email: "sarah@technova.com",
      specialties: ["Digital Marketing", "Brand Strategy", "Client Relations"]
    }
  ];

  // Core team data
  const coreTeam = [
    { 
      name: "Michael Chen", 
      role: "Lead Software Engineer", 
      image: "/images/engineer1.jpg",
      specialty: "Full-Stack Development",
      quote: "I love turning complex problems into elegant solutions."
    },
    { 
      name: "Emily Rodriguez", 
      role: "Senior UX Designer", 
      image: "/images/designer1.jpg",
      specialty: "User Experience Design",
      quote: "Good design is obvious. Great design is transparent."
    },
    { 
      name: "David Kim", 
      role: "DevOps Engineer", 
      image: "/images/devops1.jpg",
      specialty: "Cloud Infrastructure",
      quote: "Automation is the key to reliability and scalability."
    },
    { 
      name: "Lisa Thompson", 
      role: "Project Manager", 
      image: "/images/pm1.jpg",
      specialty: "Agile Methodology",
      quote: "I ensure projects are delivered on time and exceed expectations."
    },
    { 
      name: "James Wilson", 
      role: "Data Scientist", 
      image: "/images/datascientist1.jpg",
      specialty: "Machine Learning",
      quote: "Data is the new oil, and I help refine it into insights."
    },
    { 
      name: "Amanda Lee", 
      role: "QA Engineer", 
      image: "/images/qa1.jpg",
      specialty: "Quality Assurance",
      quote: "I'm the last line of defense before products reach our clients."
    },
    { 
      name: "Daniel Brown", 
      role: "Frontend Developer", 
      image: "/images/frontend1.jpg",
      specialty: "React & Vue.js",
      quote: "I create interfaces that users love to interact with."
    },
    { 
      name: "Sophia Garcia", 
      role: "Backend Developer", 
      image: "/images/backend1.jpg",
      specialty: "Node.js & Python",
      quote: "I build the robust foundations that power our applications."
    }
  ];

  // Culture values
  const cultureValues = [
    {
      title: "Collaboration",
      icon: <FaUsers className="text-blue-600 text-3xl" />,
      description: "We believe in the power of teamwork and cross-functional collaboration to solve complex challenges."
    },
    {
      title: "Innovation",
      icon: <FaLightbulb className="text-blue-600 text-3xl" />,
      description: "We encourage creative thinking and experimentation to develop cutting-edge solutions."
    },
    {
      title: "Continuous Learning",
      icon: <FaGraduationCap className="text-blue-600 text-3xl" />,
      description: "We invest in our team's growth through training, conferences, and skill development programs."
    },
    {
      title: "Work-Life Balance",
      icon: <FaHandshake className="text-blue-600 text-3xl" />,
      description: "We promote a healthy balance between professional commitments and personal well-being."
    }
  ];

  // Team achievements
  const achievements = [
    { value: "150+", label: "Combined Years of Experience" },
    { value: "25+", label: "Technical Certifications" },
    { value: "50+", label: "Projects Delivered" },
    { value: "15+", label: "Industries Served" }
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Meet the Minds Behind Our Technology</h1>
              <p className="text-xl mb-8">
                Our team of innovators, engineers, and strategists work together to deliver smart, human-centered technology solutions.
              </p>
              <a 
                href="#team" 
                className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center"
              >
                Meet Our Team <FaArrowRight className="ml-2" />
              </a>
            </div>
            <div className="md:w-1/2">
              <img src="/images/team-hero.svg" alt="Team Collaboration" className="w-full max-w-md mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Leadership Team</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Our visionary leaders who guide our company's strategy and growth</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {leadership.map((leader, index) => (
              <div key={index} className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/3">
                    <img 
                      src={leader.image} 
                      alt={leader.name} 
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-6">
                    <h3 className="text-xl font-bold mb-1">{leader.name}</h3>
                    <p className="text-blue-600 font-semibold mb-4">{leader.role}</p>
                    <p className="text-gray-600 mb-4">{leader.bio}</p>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold mb-2">Specialties:</h4>
                      <div className="flex flex-wrap gap-2">
                        {leader.specialties.map((specialty, i) => (
                          <span key={i} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex space-x-4">
                      <a href={leader.linkedin} className="text-blue-600 hover:text-blue-800">
                        <FaLinkedin className="text-xl" />
                      </a>
                      <a href={leader.twitter} className="text-blue-400 hover:text-blue-600">
                        <FaTwitter className="text-xl" />
                      </a>
                      <a href={`mailto:${leader.email}`} className="text-gray-600 hover:text-gray-800">
                        <FaEnvelope className="text-xl" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Team Section */}
      <section id="team" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Core Team</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">The talented professionals who bring our projects to life</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {coreTeam.map((member, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 text-center"
                onMouseEnter={() => setHoveredMember(index)}
                onMouseLeave={() => setHoveredMember(null)}
              >
                <div className="relative">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-60 object-cover"
                  />
                  {hoveredMember === index && (
                    <div className="absolute inset-0 bg-blue-800 bg-opacity-90 flex items-center justify-center p-4 transition-opacity">
                      <p className="text-white italic text-sm">"{member.quote}"</p>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-1">{member.name}</h3>
                  <p className="text-blue-600 text-sm mb-2">{member.role}</p>
                  <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                    {member.specialty}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture & Collaboration Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Culture & Values</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">The principles that guide how we work together and with our clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {cultureValues.map((value, index) => (
                  <div key={index} className="bg-gray-50 p-6 rounded-xl">
                    <div className="flex justify-center mb-4">{value.icon}</div>
                    <h3 className="text-lg font-semibold text-center mb-2">{value.title}</h3>
                    <p className="text-gray-600 text-sm text-center">{value.description}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 bg-blue-50 p-8 rounded-xl">
                <h3 className="text-xl font-semibold mb-4">Employee Benefits</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <li className="flex items-center">
                    <div className="bg-blue-100 p-2 rounded-full mr-3">
                      <FaGraduationCap className="text-blue-600" />
                    </div>
                    <span>Professional Development</span>
                  </li>
                  <li className="flex items-center">
                    <div className="bg-blue-100 p-2 rounded-full mr-3">
                      <FaLightbulb className="text-blue-600" />
                    </div>
                    <span>Innovation Time</span>
                  </li>
                  <li className="flex items-center">
                    <div className="bg-blue-100 p-2 rounded-full mr-3">
                      <FaHandshake className="text-blue-600" />
                    </div>
                    <span>Flexible Work Options</span>
                  </li>
                  <li className="flex items-center">
                    <div className="bg-blue-100 p-2 rounded-full mr-3">
                      <FaTrophy className="text-blue-600" />
                    </div>
                    <span>Performance Bonuses</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div>
              <div className="bg-gray-800 text-white p-8 rounded-xl h-full">
                <h3 className="text-xl font-semibold mb-6">Work Environment</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-2">Collaborative Spaces</h4>
                    <p className="text-gray-300">Our offices are designed to encourage collaboration and creativity with open workspaces and meeting areas.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Remote-Friendly</h4>
                    <p className="text-gray-300">We support flexible work arrangements with the tools and processes to stay connected from anywhere.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Team Building</h4>
                    <p className="text-gray-300">Regular team events, hackathons, and knowledge-sharing sessions keep our team engaged and connected.</p>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-gray-700">
                  <h4 className="font-semibold mb-4">Our Team Activities</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <img src="/images/team-activity1.jpg" alt="Team Activity" className="rounded-lg h-24 object-cover" />
                    <img src="/images/team-activity2.jpg" alt="Team Activity" className="rounded-lg h-24 object-cover" />
                    <img src="/images/team-activity3.jpg" alt="Team Activity" className="rounded-lg h-24 object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Team Achievements</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Our collective expertise and accomplishments</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">{achievement.value}</div>
                <p className="text-gray-600 font-medium">{achievement.label}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 bg-white p-8 rounded-xl shadow-md">
            <h3 className="text-2xl font-semibold mb-6 text-center">Certifications & Awards</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex flex-col items-center">
                <FaAward className="text-yellow-500 text-4xl mb-3" />
                <p className="text-center font-medium">AWS Certified</p>
              </div>
              <div className="flex flex-col items-center">
                <FaAward className="text-blue-500 text-4xl mb-3" />
                <p className="text-center font-medium">Google Cloud Partner</p>
              </div>
              <div className="flex flex-col items-center">
                <FaTrophy className="text-purple-500 text-4xl mb-3" />
                <p className="text-center font-medium">Best IT Startup 2024</p>
              </div>
              <div className="flex flex-col items-center">
                <FaAward className="text-green-500 text-4xl mb-3" />
                <p className="text-center font-medium">Microsoft Gold Partner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-indigo-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Team</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Interested in working with talented professionals on cutting-edge technology projects?
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="/careers" 
              className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center justify-center"
            >
              View Open Positions <FaArrowRight className="ml-2" />
            </a>
            <a 
              href="/contact" 
              className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center justify-center"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeamLeadership;