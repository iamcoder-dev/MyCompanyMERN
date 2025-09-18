import React from "react";
import { 
  FaRocket, 
  FaGlobe, 
  FaLightbulb, 
  FaShieldAlt, 
  FaUsers, 
  FaTrophy,
  FaHandshake,
  FaHeart,
  FaBalanceScale,
  FaStar,
  FaArrowRight,
  FaQuoteLeft,
  FaAward,
  FaRegSmileBeam,
  FaChartLine
} from "react-icons/fa";

const MissionVision = () => {
  // Data for values section
  const values = [
    { 
      title: "Innovation", 
      icon: <FaLightbulb className="text-blue-600 text-3xl" />,
      description: "We continuously explore new technologies and creative approaches to solve complex problems."
    },
    { 
      title: "Customer Focus", 
      icon: <FaHeart className="text-blue-600 text-3xl" />,
      description: "Our clients' success is our success. We listen, understand, and deliver solutions that exceed expectations."
    },
    { 
      title: "Integrity", 
      icon: <FaShieldAlt className="text-blue-600 text-3xl" />,
      description: "We maintain transparency, honesty, and ethical practices in all our business relationships."
    },
    { 
      title: "Collaboration", 
      icon: <FaUsers className="text-blue-600 text-3xl" />,
      description: "We believe in the power of teamwork, both within our organization and with our clients."
    },
    { 
      title: "Excellence", 
      icon: <FaStar className="text-blue-600 text-3xl" />,
      description: "We're committed to delivering quality work and continuous improvement in everything we do."
    },
    { 
      title: "Reliability", 
      icon: <FaBalanceScale className="text-blue-600 text-3xl" />,
      description: "We deliver on our promises with consistent, dependable service and solutions."
    },
  ];

  // Data for milestones
  const milestones = [
    { year: "2014", event: "Company Founded", description: "Started with a vision to transform businesses through technology" },
    { year: "2016", event: "First Major Client", description: "Secured our first enterprise client, marking a significant growth milestone" },
    { year: "2018", event: "International Expansion", description: "Began serving clients across North America and Europe" },
    { year: "2020", event: "AI Division Launched", description: "Established specialized AI and machine learning capabilities" },
    { year: "2022", event: "50+ Projects Delivered", description: "Reached significant milestone in completed projects" },
    { year: "2024", event: "Industry Recognition", description: "Received multiple awards for innovation and excellence" },
  ];

  // Leadership team
  const team = [
    { 
      name: "John Doe", 
      role: "CEO & Founder", 
      img: "/images/ceo.jpg",
      quote: "Our mission is to bridge the gap between technology and business needs."
    },
    { 
      name: "Jane Smith", 
      role: "CTO", 
      img: "/images/cto.jpg",
      quote: "Innovation is not just about new technology, but about solving real problems."
    },
    { 
      name: "Alice Brown", 
      role: "Head of Design", 
      img: "/images/design-head.jpg",
      quote: "Great design is where science and art break even."
    },
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Driving Innovation Through Technology</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            At Bheema Infotech, we create intelligent software solutions that help businesses succeed in the digital world.
          </p>
          <div className="flex justify-center">
            <img src="/images/mission-vision-hero.svg" alt="Mission and Vision" className="w-full max-w-md" />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
              <div className="bg-blue-50 p-8 rounded-xl">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mb-6">
                  <FaRocket className="text-2xl" />
                </div>
                <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                <p className="text-gray-700 text-lg mb-6">
                  To deliver high-quality, user-friendly software solutions that empower businesses and enhance the digital experience for customers worldwide.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-4">
                      <FaChartLine className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Drive Business Growth</h3>
                      <p className="text-gray-600">We create solutions that help our clients scale and succeed</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-4">
                      <FaRegSmileBeam className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Enhance User Experience</h3>
                      <p className="text-gray-600">We prioritize intuitive, user-friendly design in all our products</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-4">
                      <FaHandshake className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Build Lasting Partnerships</h3>
                      <p className="text-gray-600">We work collaboratively with clients to achieve their goals</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:w-1/2">
              <img src="/images/mission-illustration.svg" alt="Our Mission" className="w-full max-w-md mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0 order-2 md:order-1">
              <img src="/images/vision-illustration.svg" alt="Our Vision" className="w-full max-w-md mx-auto" />
            </div>
            <div className="md:w-1/2 md:pl-10 order-1 md:order-2">
              <div className="bg-white p-8 rounded-xl shadow-md">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mb-6">
                  <FaGlobe className="text-2xl" />
                </div>
                <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
                <p className="text-gray-700 text-lg mb-6">
                  To be a global leader in intelligent technology solutions, transforming businesses and communities through innovative software and AI-driven systems.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-4">
                      <FaLightbulb className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Pioneer Innovation</h3>
                      <p className="text-gray-600">Lead the industry in developing cutting-edge solutions</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-4">
                      <FaTrophy className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Set Industry Standards</h3>
                      <p className="text-gray-600">Establish benchmarks for quality and innovation in tech</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-4">
                      <FaUsers className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Impact Communities</h3>
                      <p className="text-gray-600">Use technology to create positive social change</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">The principles that guide our decisions, actions, and relationships</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-center group">
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founding Story Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
              <h2 className="text-3xl font-bold mb-6">Our Founding Story</h2>
              <div className="w-16 h-1 bg-blue-600 mb-6"></div>
              <p className="text-gray-600 mb-6">
                Bheema Infotech was founded in 2014 by a group of passionate technologists who believed that software should be both powerful and accessible. 
                What started as a small team working from a shared office space has grown into a respected technology partner for businesses across the globe.
              </p>
              <p className="text-gray-600 mb-6">
                Our journey began when our founders noticed a gap between cutting-edge technology and practical business applications. 
                They set out to bridge this gap by creating solutions that leverage the latest advancements while remaining intuitive and user-friendly.
              </p>
              <p className="text-gray-600">
                Today, we continue to uphold our founding principles of innovation, quality, and client success in every project we undertake.
              </p>
            </div>
            <div className="md:w-1/2">
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h3 className="text-2xl font-semibold mb-6">Our Journey</h3>
                <div className="space-y-8">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="flex">
                      <div className="flex-shrink-0 mr-6">
                        <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                          {milestone.year}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{milestone.event}</h4>
                        <p className="text-gray-600 text-sm">{milestone.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Spotlight Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Leadership Team</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Meet the visionaries who guide our company's mission and values</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl shadow-md text-center">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-32 h-32 mx-auto rounded-full object-cover mb-6 border-4 border-white shadow-md" 
                />
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-4">{member.role}</p>
                <div className="bg-white p-4 rounded-lg mb-4">
                  <FaQuoteLeft className="text-blue-600 text-xl mb-2 mx-auto" />
                  <p className="text-gray-600 italic">"{member.quote}"</p>
                </div>
                <div className="flex justify-center space-x-4">
                  <a href="#" className="text-blue-600 hover:text-blue-800">
                    <i className="fab fa-linkedin-in text-lg"></i>
                  </a>
                  <a href="#" className="text-blue-600 hover:text-blue-800">
                    <i className="fab fa-twitter text-lg"></i>
                  </a>
                  <a href="#" className="text-blue-600 hover:text-blue-800">
                    <i className="fas fa-envelope text-lg"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-indigo-900 text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Impact</h2>
            <div className="w-16 h-1 bg-yellow-400 mx-auto mb-4"></div>
            <p className="text-blue-100 max-w-2xl mx-auto">Measuring success through client achievements and positive outcomes</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-700 bg-opacity-50 p-8 rounded-xl text-center">
              <div className="text-4xl font-bold mb-2">50+</div>
              <h3 className="text-xl font-semibold mb-2">Projects Delivered</h3>
              <p className="text-blue-100">Successful implementations across various industries</p>
            </div>
            
            <div className="bg-blue-700 bg-opacity-50 p-8 rounded-xl text-center">
              <div className="text-4xl font-bold mb-2">95%</div>
              <h3 className="text-xl font-semibold mb-2">Client Satisfaction</h3>
              <p className="text-blue-100">Consistently high ratings from our clients</p>
            </div>
            
            <div className="bg-blue-700 bg-opacity-50 p-8 rounded-xl text-center">
              <div className="text-4xl font-bold mb-2">10+</div>
              <h3 className="text-xl font-semibold mb-2">Countries Served</h3>
              <p className="text-blue-100">Global reach with local expertise</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Join Us on Our Journey</h2>
          <p className="text-gray-600 text-xl mb-8 max-w-2xl mx-auto">
            Interested in learning more about how our mission and vision can help your business?
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="/contact" 
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center justify-center"
            >
              Get in Touch <FaArrowRight className="ml-2" />
            </a>
            <a 
              href="/services" 
              className="bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center justify-center"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MissionVision;