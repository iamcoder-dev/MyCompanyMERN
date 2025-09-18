import React, { useState } from "react";
import { 
  FaUsers, 
  FaLightbulb, 
  FaGraduationCap, 
  FaCalendarAlt,
  FaHeart,
  FaTrophy,
  FaQuoteLeft,
  FaArrowRight,
  FaMapMarkerAlt,
  FaBriefcase,
  FaClock
} from "react-icons/fa";

const Careers = () => {
  const [activeDepartment, setActiveDepartment] = useState("all");

  // Job positions data
  const jobPositions = [
    {
      id: 1,
      title: "Senior Frontend Developer",
      department: "Engineering",
      type: "Full-time",
      location: "Remote",
      description: "We're looking for an experienced frontend developer with React expertise to join our growing team.",
      requirements: ["5+ years experience", "React, Vue, or Angular", "TypeScript", "REST APIs"]
    },
    {
      id: 2,
      title: "UX/UI Designer",
      department: "Design",
      type: "Full-time",
      location: "San Francisco, CA",
      description: "Create beautiful, intuitive user experiences for our web and mobile applications.",
      requirements: ["3+ years experience", "Figma, Sketch", "Design systems", "User research"]
    },
    {
      id: 3,
      title: "DevOps Engineer",
      department: "Engineering",
      type: "Full-time",
      location: "Remote",
      description: "Help us build and maintain our cloud infrastructure and CI/CD pipelines.",
      requirements: ["4+ years experience", "AWS/Azure", "Docker, Kubernetes", "CI/CD tools"]
    },
    {
      id: 4,
      title: "Product Manager",
      department: "Product",
      type: "Full-time",
      location: "San Francisco, CA",
      description: "Lead product development from conception to launch for our enterprise clients.",
      requirements: ["5+ years experience", "Agile methodology", "Product strategy", "Stakeholder management"]
    },
    {
      id: 5,
      title: "QA Automation Engineer",
      department: "Engineering",
      type: "Contract",
      location: "Remote",
      description: "Develop and implement automated testing strategies for our software products.",
      requirements: ["3+ years experience", "Selenium/Cypress", "Testing frameworks", "Scripting skills"]
    },
    {
      id: 6,
      title: "Technical Recruiter",
      department: "HR",
      type: "Full-time",
      location: "Remote",
      description: "Help us find and attract top tech talent to join our growing team.",
      requirements: ["3+ years experience", "Tech recruiting", "Sourcing strategies", "ATS proficiency"]
    }
  ];

  // Culture values
  const cultureValues = [
    {
      title: "Collaborative Environment",
      icon: <FaUsers className="text-blue-600 text-3xl" />,
      description: "We believe in the power of teamwork and cross-functional collaboration."
    },
    {
      title: "Innovation Culture",
      icon: <FaLightbulb className="text-blue-600 text-3xl" />,
      description: "We encourage creative thinking and experimentation to develop cutting-edge solutions."
    },
    {
      title: "Continuous Learning",
      icon: <FaGraduationCap className="text-blue-600 text-3xl" />,
      description: "We invest in our team's growth through training, conferences, and skill development."
    },
    {
      title: "Work-Life Balance",
      icon: <FaCalendarAlt className="text-blue-600 text-3xl" />,
      description: "We promote a healthy balance between professional commitments and personal well-being."
    }
  ];

  // Benefits
  const benefits = [
    {
      title: "Health & Wellness",
      icon: <FaHeart className="text-blue-600 text-2xl" />,
      items: ["Comprehensive health insurance", "Dental and vision coverage", "Mental health support", "Wellness stipend"]
    },
    {
      title: "Professional Growth",
      icon: <FaGraduationCap className="text-blue-600 text-2xl" />,
      items: ["Learning budget", "Conference attendance", "Certification programs", "Mentorship opportunities"]
    },
    {
      title: "Work Flexibility",
      icon: <FaClock className="text-blue-600 text-2xl" />,
      items: ["Remote work options", "Flexible hours", "Unlimited PTO", "Parental leave"]
    },
    {
      title: "Recognition & Rewards",
      icon: <FaTrophy className="text-blue-600 text-2xl" />,
      items: ["Competitive salary", "Performance bonuses", "Stock options", "Employee recognition programs"]
    }
  ];

  // Employee testimonials
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Senior Developer",
      quote: "What I love most about working here is the trust and autonomy we're given. I've grown more in two years than I did in five at my previous company.",
      avatar: "/images/employee1.jpg"
    },
    {
      name: "Michael Chen",
      role: "Product Designer",
      quote: "The collaborative culture here is amazing. Everyone is genuinely supportive and willing to help each other succeed.",
      avatar: "/images/employee2.jpg"
    },
    {
      name: "Jessica Williams",
      role: "Project Manager",
      quote: "The work-life balance is real here. I can excel in my career while still having time for my family and personal interests.",
      avatar: "/images/employee3.jpg"
    }
  ];

  // Filter jobs by department
  const filteredJobs = activeDepartment === "all" 
    ? jobPositions 
    : jobPositions.filter(job => job.department === activeDepartment);

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Join Our Team and Shape the Future of Technology</h1>
              <p className="text-xl mb-8">
                At Bheema Infotech, we value innovation, collaboration, and continuous learning. Be part of a team that builds impactful software solutions.
              </p>
              <a 
                href="#positions" 
                className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center"
              >
                View Open Positions <FaArrowRight className="ml-2" />
              </a>
            </div>
            <div className="md:w-1/2">
              <img src="/images/careers-hero.svg" alt="Team Collaboration" className="w-full max-w-md mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Work With Us</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">We're building more than software - we're building a culture where talented people can do their best work</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {cultureValues.map((value, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl text-center">
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>

          {/* Benefits Section */}
          <div className="bg-gray-100 p-8 rounded-xl">
            <h3 className="text-2xl font-semibold mb-8 text-center">Our Benefits & Perks</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="flex justify-center mb-4">{benefit.icon}</div>
                  <h4 className="font-semibold mb-4 text-center">{benefit.title}</h4>
                  <ul className="space-y-2">
                    {benefit.items.map((item, i) => (
                      <li key={i} className="flex items-start">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-sm text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section id="positions" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Open Positions</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Join our team of talented professionals working on cutting-edge technology projects</p>
          </div>

          {/* Department Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <button 
              className={`px-4 py-2 rounded-full ${activeDepartment === "all" ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}
              onClick={() => setActiveDepartment("all")}
            >
              All Departments
            </button>
            <button 
              className={`px-4 py-2 rounded-full ${activeDepartment === "Engineering" ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}
              onClick={() => setActiveDepartment("Engineering")}
            >
              Engineering
            </button>
            <button 
              className={`px-4 py-2 rounded-full ${activeDepartment === "Design" ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}
              onClick={() => setActiveDepartment("Design")}
            >
              Design
            </button>
            <button 
              className={`px-4 py-2 rounded-full ${activeDepartment === "Product" ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}
              onClick={() => setActiveDepartment("Product")}
            >
              Product
            </button>
            <button 
              className={`px-4 py-2 rounded-full ${activeDepartment === "HR" ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}
              onClick={() => setActiveDepartment("HR")}
            >
              HR & Recruiting
            </button>
          </div>

          {/* Job Listings */}
          <div className="space-y-6">
            {filteredJobs.length > 0 ? (
              filteredJobs.map(job => (
                <div key={job.id} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
                      <div className="flex flex-wrap gap-3">
                        <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">{job.department}</span>
                        <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">{job.type}</span>
                        <span className="bg-purple-100 text-purple-800 text-sm px-3 py-1 rounded-full flex items-center">
                          <FaMapMarkerAlt className="mr-1" /> {job.location}
                        </span>
                      </div>
                    </div>
                    <a 
                      href={`https://careers.technova.com/apply/${job.id}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 inline-flex items-center"
                    >
                      Apply Now <FaArrowRight className="ml-2" />
                    </a>
                  </div>
                  <p className="text-gray-600 mt-4 mb-4">{job.description}</p>
                  <div className="mt-4">
                    <h4 className="font-semibold mb-2">Requirements:</h4>
                    <div className="flex flex-wrap gap-2">
                      {job.requirements.map((req, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full">
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white p-8 rounded-xl text-center">
                <h3 className="text-xl font-semibold mb-4">No positions available in this department</h3>
                <p className="text-gray-600">Check back later or browse all departments for open positions.</p>
              </div>
            )}
          </div>

          <div className="text-center mt-12">
            <a 
              href="https://careers.technova.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center mx-auto"
            >
              Visit Our Careers Portal <FaArrowRight className="ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* Employee Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Hear From Our Team</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">See what it's really like to work at Bheema Infotech</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl">
                <FaQuoteLeft className="text-blue-600 text-2xl mb-4" />
                <p className="text-gray-600 italic mb-6">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover mr-4" 
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-blue-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Team Photos */}
          <div className="mt-16">
            <h3 className="text-2xl font-semibold mb-6 text-center">Life at Bheema Infotech</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <img src="/images/team-event1.jpg" alt="Team Event" className="rounded-lg h-40 object-cover" />
              <img src="/images/team-event2.jpg" alt="Team Event" className="rounded-lg h-40 object-cover" />
              <img src="/images/team-event3.jpg" alt="Team Event" className="rounded-lg h-40 object-cover" />
              <img src="/images/team-event4.jpg" alt="Team Event" className="rounded-lg h-40 object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Growth Opportunities Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Growth Opportunities</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">We invest in our employees' professional development and career growth</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <FaGraduationCap className="text-blue-600 mr-3" /> Learning & Development
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>$2,000 annual learning budget for courses and certifications</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>Regular internal workshops and tech talks</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>Conference attendance and speaking opportunities</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>Access to premium online learning platforms</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <FaBriefcase className="text-blue-600 mr-3" /> Career Pathing
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>Clear progression frameworks for each role</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>Bi-annual performance and growth reviews</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>Opportunities for lateral moves and skill expansion</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>Leadership training for senior roles</span>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <div className="bg-blue-600 text-white p-8 rounded-xl h-full">
                <h3 className="text-2xl font-semibold mb-6">Ready to Join Our Team?</h3>
                <p className="mb-6">We're always looking for talented individuals who are passionate about technology and innovation.</p>
                <p className="mb-8">Even if you don't see a perfect role match, we encourage you to send us your resume. We keep a talent database for future opportunities.</p>
                <a 
                  href="https://careers.technova.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center"
                >
                  Explore All Opportunities <FaArrowRight className="ml-2" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-indigo-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Start Your Journey With Us</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Ready to build innovative solutions and advance your career with a team that values your growth?
          </p>
          <a 
            href="https://careers.technova.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center mx-auto"
          >
            View All Open Positions <FaArrowRight className="ml-2" />
          </a>
          <p className="mt-6 text-blue-200">Have questions? Email us at <a href="mailto:careers@technova.com" className="underline">careers@technova.com</a></p>
        </div>
      </section>
    </div>
  );
};

export default Careers;