import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";

// About Pages
import Career from "./pages/AboutPage/Careers";
import Overview from "./pages/AboutPage/CompanyOverview";
import Vision from "./pages/AboutPage/MissionVision";
import Leadership from "./pages/AboutPage/TeamLeadership";

// Portfolio Pages
import Achievements from "./pages/PortfolioPage/Achievements";
import CaseStudies from "./pages/PortfolioPage/CaseStudies";
import ClientProjects from "./pages/PortfolioPage/ClientProjects";
import Testimonials from "./pages/PortfolioPage/Testimonials";

// Services Pages
// import WebDevelopment from "./pages/ServicesPage/WebDevelopment";
// import MobileDevelopment from "./pages/ServicesPage/MobileDevelopment";
// import CloudSolutions from "./pages/ServicesPage/CloudSolutions";
// import AIML from "./pages/ServicesPage/AIML";
// import Cybersecurity from "./pages/ServicesPage/Cybersecurity";
// import ITConsulting from "./pages/ServicesPage/ITConsulting";

// Engagement Models
// import DedicatedTeam from "./pages/EngagementPage/DedicatedTeam";
// import TimeMaterial from "./pages/EngagementPage/TimeMaterial";
// import FixedPrice from "./pages/EngagementPage/FixedPrice";
// import Internship from "./pages/EngagementPage/Internship";

// Tech Stacks
// import ReactStack from "./pages/TechStacksPage/ReactStack";
// import AngularStack from "./pages/TechStacksPage/AngularStack";
// import VueStack from "./pages/TechStacksPage/VueStack";
// import NodeStack from "./pages/TechStacksPage/NodeStack";
// import PythonStack from "./pages/TechStacksPage/PythonStack";
// import JavaStack from "./pages/TechStacksPage/JavaStack";

// Other Pages
import Contact from "./pages/Contact";
import NotFound from "./components/NotFound";
// import Blog from "./pages/Blog";
// import Resources from "./pages/Resources";
// import Events from "./pages/Events";
// import FAQ from "./pages/FAQ";
// import StudentInquiry from "./pages/StudentInquiry";
// import ClientInquiry from "./pages/ClientInquiry";
// import GetStarted from "./pages/GetStarted";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* About Pages */}
          <Route path="/careers" element={<Career />} />
          <Route path="/about/company-overview" element={<Overview />} />
          <Route path="/about/mission-vision" element={<Vision />} />
          <Route path="/about/team" element={<Leadership />} />

          {/* Portfolio Pages */}
          <Route path="/portfolio/achievements" element={<Achievements />} />
          <Route path="/portfolio/case-studies" element={<CaseStudies />} />
          <Route path="/portfolio/client-projects" element={<ClientProjects />} />
          <Route path="/portfolio/testimonials" element={<Testimonials />} />

          {/* Services Pages */}
          {/* <Route path="/services/web-development" element={<WebDevelopment />} />
          <Route path="/services/mobile-development" element={<MobileDevelopment />} />
          <Route path="/services/cloud-solutions" element={<CloudSolutions />} />
          <Route path="/services/ai-ml" element={<AIML />} />
          <Route path="/services/cybersecurity" element={<Cybersecurity />} />
          <Route path="/services/it-consulting" element={<ITConsulting />} /> */}

          {/* Engagement Models */}
          {/* <Route path="/engagement/dedicated-team" element={<DedicatedTeam />} />
          <Route path="/engagement/time-material" element={<TimeMaterial />} />
          <Route path="/engagement/fixed-price" element={<FixedPrice />} />
          <Route path="/engagement/internship" element={<Internship />} /> */}

          {/* Tech Stacks */}
          {/* <Route path="/tech-stacks/react" element={<ReactStack />} />
          <Route path="/tech-stacks/angular" element={<AngularStack />} />
          <Route path="/tech-stacks/vue" element={<VueStack />} />
          <Route path="/tech-stacks/node" element={<NodeStack />} />
          <Route path="/tech-stacks/python" element={<PythonStack />} />
          <Route path="/tech-stacks/java" element={<JavaStack />} /> */}

          {/* Other Pages */}
          <Route path="/contact" element={<Contact />} />
          {/* <Route path="/blog" element={<Blog />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/events" element={<Events />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/student-inquiry" element={<StudentInquiry />} />
          <Route path="/client-inquiry" element={<ClientInquiry />} />
          <Route path="/get-started" element={<GetStarted />} /> */}

          {/* 404 Page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}



export default App;