import { useState, useEffect } from "react";
import FadeIn from "./components/FadeIn";
import StatCounter from "./components/StatCounter";
import myUstaImg from "./assets/my-usta.png";
import rideShareImg from "./assets/rideShare.png";
import behafizImg from "./assets/behafiz.png";
import sbvImg from "./assets/sbv.png";
import ecomImg from "./assets/ecommerce.png";
import asServicesImg from "./assets/asService.png";

// Initial Testimonials Seed Data
const DEFAULT_TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Choudhary Solutions rebuilt our plumbing website from scratch. Our monthly leads doubled within weeks of launch. The speed and clarity of their process was incredible.",
    name: "David Miller",
    business: "Miller & Sons Plumbing",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "The booking panel they built for our dental clinic streamlined our operations. Our staff saves hours every day, and our patients love the simple scheduling interface.",
    name: "Dr. Sarah Ahmed",
    business: "Apex Dental Clinic",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "We needed a high-performance landing page for our new menu and reservations. Choudhary Solutions delivered a conversion machine in under a week. No corporate jargon, just results.",
    name: "Marcus Kane",
    business: "The Iron Vault Grill",
    rating: 5,
  },
];

// Portfolio Data
const PROJECTS = [
  {
    id: 1,
    title: "My USTA",
    description:
      "Service booking platform for sports courts and athletic coaches, integrated with schedule managers and real-time mapping.",
    category: "Web Apps",
    tags: ["React", "Tailwind CSS", "Google Maps API"],
    longDescription:
      "My USTA is a comprehensive web application designed for sports court rentals and coach scheduling. It provides a real-time calendar interface, automated booking confirmations, and a mapping integration to help athletic coaches and players coordinate training sessions locally.",
    clientName: "USTA Coaching",
    deliverables: [
      "Custom Scheduling Algorithm",
      "Responsive Client Portal",
      "Interactive Map View",
    ],
    image: myUstaImg,
    url: "app.myusta.al/dashboard/customer",
  },
  {
    id: 2,
    title: "RideShare",
    description:
      "A dynamic ride-matching and sharing application with route optimization and passenger-driver matching algorithms.",
    category: "Web Apps",
    tags: ["React", "Google Maps", "REST APIs"],
    longDescription:
      "RideShare coordinates drivers and passengers matching similar routes. The platform leverages location services and custom route calculators to suggest optimal pick-up and drop-off points, decreasing transit times and reducing fuel costs.",
    clientName: "RideShare LLC",
    deliverables: [
      "Location Matching System",
      "RESTful API Integration",
      "Driver-Passenger Chat Interface",
    ],
    image: rideShareImg,
    url: "rideshare.com",
  },
  {
    id: 3,
    title: "Behafiz",
    description:
      "Digital learning and assessment portal with course modules, exams, and teacher dashboards.",
    category: "Web Apps",
    tags: ["React", "TanStack Query", "Node.js"],
    longDescription:
      "Behafiz is an online education portal supporting learning plans, module assessments, and visual progress analytics. Designed to run smoothly even on lower bandwidths, it enables students in remote areas to access course materials without disruption.",
    clientName: "Behafiz Academy",
    deliverables: [
      "Offline Assessment Storing",
      "Dynamic Progress Dashboards",
      "Course Authoring Panel",
    ],
    image: behafizImg,
    url: "Admin.behafiz.com",
  },
  {
    id: 4,
    title: "SBV Engineering",
    description:
      "Enterprise administration portal to track site operations, telemetry logs, client requests, and invoicing details.",
    category: "Admin Panels",
    tags: ["React", "TanStack Query", "Recharts"],
    longDescription:
      "SBV Engineering's admin dashboard acts as the command center for site operations. It monitors log statistics, parses engineer dispatch forms, and aggregates invoicing reports for regional billing managers.",
    clientName: "SBV Engineering Group",
    deliverables: [
      "Invoicing Generation System",
      "Engineer Tracking Panel",
      "Real-Time Telemetry Parser",
    ],
    image: sbvImg,
    url: "sbv.com",
  },
  {
    id: 5,
    title: "E-Commerce Landing Page",
    description:
      "Highly interactive landing page designed for product marketing campaigns with fluid animations and responsive layouts.",
    category: "Landing Pages",
    tags: ["HTML", "CSS", "Vanilla JS"],
    longDescription:
      "This high-converting single-page marketing landing page was crafted to launch a physical tech product. It focuses on clean visual hierarchy, scrolling triggers, and layout responsiveness to drive immediate newsletter sign-ups and pre-orders.",
    clientName: "Kinetics Device Co.",
    deliverables: [
      "Interactive Product Showcases",
      "Conversion Funnel Optimization",
      "Fluid Scroll Triggers",
    ],
    image: ecomImg,
    url: "ecommerce.com",
  },
  {
    id: 6,
    title: "AS Services",
    description:
      "Local business directory and service listings dashboard designed for home renovation service providers.",
    category: "Web Apps",
    tags: ["React", "Tailwind CSS", "Vite"],
    longDescription:
      "AS Services serves as a listing directory matching homeowners with vetted local renovation services. The solution focuses on mobile-first discovery speeds, letting users filter service providers and request callbacks within three clicks.",
    clientName: "AS Home Services",
    deliverables: [
      "Localized Matching Index",
      "Lead Generation Engine",
      "Mobile-Optimized Fast Search",
    ],
    image: asServicesImg,
    url: "asservicespk.com",
  },
];

export default function App() {
  // Navigation Scroll State
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Portfolio Filters
  const [activeTab, setActiveTab] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  // Testimonials State
  const [testimonials, setTestimonials] = useState([]);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    name: "",
    business: "",
    quote: "",
    rating: 5,
  });
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    service: "Business Websites",
    message: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Initialize Scroll Event Listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Initialize and Seed Testimonials
  useEffect(() => {
    const storedTestimonials = localStorage.getItem("cs_testimonials");
    if (storedTestimonials) {
      try {
        setTestimonials(JSON.parse(storedTestimonials));
      } catch (err) {
        localStorage.setItem(
          "cs_testimonials",
          JSON.stringify(DEFAULT_TESTIMONIALS),
        );
        setTestimonials(DEFAULT_TESTIMONIALS);
      }
    } else {
      localStorage.setItem(
        "cs_testimonials",
        JSON.stringify(DEFAULT_TESTIMONIALS),
      );
      setTestimonials(DEFAULT_TESTIMONIALS);
    }
  }, []);

  // Handle Project Filter
  const filteredProjects = PROJECTS.filter((project) => {
    if (activeTab === "All") return true;
    return project.category === activeTab;
  });

  // Handle Contact Form Input Change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (formErrors[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Handle Contact Form Submission
  const handleContactSubmit = (e) => {
    e.preventDefault();

    // Form Validation
    const errors = {};
    if (!formData.name.trim()) errors.name = "Please enter your name.";
    if (!formData.email.trim()) {
      errors.email = "Please enter your email.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Please enter a valid email so we can reach you.";
    }
    if (!formData.phone.trim())
      errors.phone = "Please enter your phone number.";
    if (!formData.message.trim())
      errors.message = "Please let us know how we can help.";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    // Simulate Network Request / Database Write
    setTimeout(() => {
      const newLead = {
        id: Date.now(),
        ...formData,
        timestamp: new Date().toISOString(),
      };

      /* 
              ---------------------------------------------------------
              // TODO: Replace localStorage with POST /api/leads
              
              Example using fetch:
              try {
                const response = await fetch('https://api.choudharysolutions.com/leads', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(newLead)
                });
                const result = await response.json();
                if (response.ok) { ... }
              } catch (error) {
                console.error("Failed to send lead data", error);
              }
              ---------------------------------------------------------
            */

      const storedLeads = localStorage.getItem("cs_leads");
      let leads = [];
      if (storedLeads) {
        try {
          leads = JSON.parse(storedLeads);
        } catch (e) {
          leads = [];
        }
      }
      leads.push(newLead);
      localStorage.setItem("cs_leads", JSON.stringify(leads));

      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: "",
        businessName: "",
        email: "",
        phone: "",
        service: "Business Websites",
        message: "",
      });

      // Hide success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 800);
  };

  // Handle Review Form Submission
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (
      !newReview.name.trim() ||
      !newReview.business.trim() ||
      !newReview.quote.trim()
    ) {
      return;
    }

    const reviewToAdd = {
      id: Date.now(),
      quote: newReview.quote,
      name: newReview.name,
      business: newReview.business,
      rating: parseInt(newReview.rating),
    };

    /* 
          ---------------------------------------------------------
          // TODO: Replace localStorage with POST /api/testimonials
          ---------------------------------------------------------
        */

    const updatedTestimonials = [reviewToAdd, ...testimonials];
    localStorage.setItem(
      "cs_testimonials",
      JSON.stringify(updatedTestimonials),
    );
    setTestimonials(updatedTestimonials);

    setReviewSuccess(true);
    setNewReview({ name: "", business: "", quote: "", rating: 5 });

    setTimeout(() => {
      setIsReviewModalOpen(false);
      setReviewSuccess(false);
    }, 2000);
  };

  return (
    <div className="bg-bg-primary text-text-primary min-h-screen relative font-sans selection:bg-accent-violet/30 selection:text-text-primary">
      {/* BACKGROUND GLOWING ORBS (ANTI-GRAVITY SIGNATURE) */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        {/* Orb 1: Violet Top-Left */}
        <div className="absolute top-[-100px] left-[-100px] md:top-[-200px] md:left-[-200px] w-[350px] h-[350px] md:w-[600px] md:h-[600px] rounded-full bg-accent-violet opacity-25 blur-[100px] md:blur-[140px] animate-float-violet"></div>
        {/* Orb 2: Cyan Bottom-Right */}
        <div className="absolute bottom-[200px] right-[-100px] md:bottom-[100px] md:right-[-200px] w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full bg-accent-cyan opacity-25 blur-[90px] md:blur-[130px] animate-float-cyan"></div>
        {/* Orb 3: Muted Purple Center-Right */}
        <div className="absolute top-[35%] right-[5%] w-[250px] h-[250px] md:w-[450px] md:h-[450px] rounded-full bg-accent-glow opacity-15 blur-[100px] md:blur-[120px] animate-float-purple"></div>
      </div>

      {/* HEADER / NAV */}
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${isScrolled ? "bg-bg-primary/80 backdrop-blur-md border-b border-border-card py-4 shadow-lg" : "bg-transparent py-6"}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center space-x-2 font-display text-xl font-bold tracking-tight"
          >
            <span className="bg-gradient-to-r from-accent-cyan to-accent-violet bg-clip-text text-transparent">
              &lt;CS/&gt;
            </span>
            <span className="text-text-primary hidden sm:inline">
              Choudhary Solutions
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-text-secondary">
            <a
              href="#services"
              className="hover:text-accent-cyan transition-colors"
            >
              Services
            </a>
            <a
              href="#work"
              className="hover:text-accent-cyan transition-colors"
            >
              Work
            </a>
            <a
              href="#process"
              className="hover:text-accent-cyan transition-colors"
            >
              Process
            </a>
            <a
              href="#testimonials"
              className="hover:text-accent-cyan transition-colors"
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="hover:text-accent-cyan transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Nav CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-accent-violet text-white hover:bg-accent-violet/90 transition-all border border-transparent hover:border-accent-cyan shadow-lg shadow-accent-violet/20 hover:scale-102 transform duration-200"
            >
              Get a Free Quote
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-text-primary hover:text-accent-cyan transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-bg-secondary border-b border-border-card shadow-2xl py-6 px-6 z-50">
            <nav className="flex flex-col space-y-4">
              <a
                href="#services"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-text-secondary hover:text-accent-cyan text-base font-medium transition-colors"
              >
                Services
              </a>
              <a
                href="#work"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-text-secondary hover:text-accent-cyan text-base font-medium transition-colors"
              >
                Work
              </a>
              <a
                href="#process"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-text-secondary hover:text-accent-cyan text-base font-medium transition-colors"
              >
                Process
              </a>
              <a
                href="#testimonials"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-text-secondary hover:text-accent-cyan text-base font-medium transition-colors"
              >
                Testimonials
              </a>
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-text-secondary hover:text-accent-cyan text-base font-medium transition-colors"
              >
                Contact
              </a>
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center py-3 bg-accent-violet text-white font-semibold rounded-lg hover:bg-accent-violet/90 transition-colors border border-transparent hover:border-accent-cyan"
              >
                Get a Free Quote
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col justify-center items-center pt-24 pb-12 px-6 z-10 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Eyebrow Label */}
          <span className="font-mono text-xs md:text-sm font-bold tracking-widest text-accent-cyan uppercase mb-6 border border-accent-cyan/20 px-3 py-1 rounded-full bg-accent-cyan/5">
            Web Development Solution
          </span>

          {/* Heading */}
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-tight mb-8">
            We Build Websites <br />
            <span className="bg-gradient-to-r from-accent-violet via-accent-glow to-accent-cyan bg-clip-text text-transparent">
              That Get You Clients
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-text-secondary text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mb-12">
            Choudhary Solutions builds fast, mobile-ready websites for local
            businesses—electricians, plumbers, clinics, and service
            providers—who want more calls, more leads, and more customers. No
            fluff, just layouts that sell.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-md">
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-accent-violet to-accent-glow text-white font-semibold rounded-lg shadow-lg shadow-accent-violet/30 hover:scale-103 hover:shadow-accent-glow/40 transition-all duration-200 text-center flex items-center justify-center gap-2 group"
            >
              Start Your Project
              <span className="group-hover:translate-x-1 transition-transform duration-200">
                &rarr;
              </span>
            </a>
            <a
              href="#work"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-border-card text-text-primary font-semibold rounded-lg hover:bg-white/5 hover:border-text-secondary transition-all text-center"
            >
              See Our Work
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-80 select-none">
          <span className="text-[10px] font-mono tracking-widest uppercase text-text-muted">
            Scroll Down
          </span>
          <svg
            className="w-5 h-5 text-accent-cyan animate-bounce"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="services"
        className="relative py-24 md:py-32 px-6 bg-bg-secondary/40 border-t border-border-card z-10"
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16 md:mb-24">
            <span className="font-mono text-xs md:text-sm font-bold tracking-widest text-accent-cyan uppercase mb-6 border border-accent-cyan/20 px-3 py-1 rounded-full bg-accent-cyan/5">
              What We Build
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white mt-3">
              High-Performance Websites That Perform
            </h2>
          </FadeIn>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Business Websites",
                desc: "Clean, fast, mobile-first websites that represent your brand professionally online and convert searchers into customers.",
                icon: (
                  <svg
                    className="w-8 h-8 text-accent-cyan"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                    />
                  </svg>
                ),
              },
              {
                title: "Landing Pages",
                desc: "High-converting single pages built to capture leads, validate products, and push targeted traffic to take immediate action.",
                icon: (
                  <svg
                    className="w-8 h-8 text-accent-cyan"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
                    />
                  </svg>
                ),
              },
              {
                title: "Admin Dashboards",
                desc: "Secure, custom internal management panels to track operations, client orders, database records, or staff rosters.",
                icon: (
                  <svg
                    className="w-8 h-8 text-accent-cyan"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z"
                    />
                  </svg>
                ),
              },
              {
                title: "E-Commerce Stores",
                desc: "Tailored online store layouts with searchable product feeds, secure shopping carts, and intuitive checkouts.",
                icon: (
                  <svg
                    className="w-8 h-8 text-accent-cyan"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                ),
              },
              {
                title: "SEO Optimization",
                desc: "We build with SEO baked in—structured schemas, optimized content layout, high performance indices, and metatags.",
                icon: (
                  <svg
                    className="w-8 h-8 text-accent-cyan"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1"
                    />
                  </svg>
                ),
              },
              {
                title: "Website Redesign",
                desc: "Modernize an outdated website with fresh visuals, fast load speeds, and improved navigation without losing search rankings.",
                icon: (
                  <svg
                    className="w-8 h-8 text-accent-cyan"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H17"
                    />
                  </svg>
                ),
              },
            ].map((service, index) => (
              <FadeIn key={index} delay={index * 100} className="flex">
                <div className="bg-bg-card rounded-xl border border-border-card p-8 flex flex-col h-full hover:border-accent-violet/40 glow-card-hover group">
                  <div className="w-14 h-14 bg-bg-secondary rounded-lg flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white mb-4 group-hover:text-accent-cyan transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed flex-grow">
                    {service.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US / STATS BAR */}
      <section className="relative py-16 bg-bg-secondary/90 border-y border-border-card z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {[
              { target: "15", suffix: "+", label: "Projects Delivered" },
              { target: "1.5", suffix: "yr", label: "Industry Experience" },
              { target: "100", suffix: "%", label: "Mobile-First Builds" },
              { target: "48", suffix: "hr", label: "Avg Response Time" },
            ].map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <div className="flex items-baseline space-x-1 mb-2">
                  <StatCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <span className="text-xs md:text-sm font-semibold tracking-wider text-text-secondary uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO / OUR WORK */}
      <section id="work" className="relative py-24 md:py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <span className="font-mono text-xs md:text-sm font-bold tracking-widest text-accent-cyan uppercase mb-6 border border-accent-cyan/20 px-3 py-1 rounded-full bg-accent-cyan/5">
              Selected Projects
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white mt-3">
              Websites That Work As Hard As You Do
            </h2>
          </FadeIn>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {["All", "Web Apps", "Landing Pages", "Admin Panels"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 text-sm font-semibold rounded-full border transition-all cursor-pointer ${
                  activeTab === tab
                    ? "bg-accent-violet border-accent-violet text-white shadow-lg shadow-accent-violet/20"
                    : "border-border-card bg-bg-card/40 text-text-secondary hover:border-text-secondary hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProjects.map((project, index) => (
              <FadeIn key={project.id} delay={index * 100} className="flex">
                <div className="bg-bg-card rounded-xl border border-border-card p-6 flex flex-col h-full hover:border-accent-violet/40 glow-card-hover group">
                  {/* Badge */}
                  <span className="font-mono text-[10px] font-bold text-accent-cyan tracking-wider uppercase mb-3 inline-block">
                    {project.category}
                  </span>

                  {/* Title */}
                  <h3 className="font-display text-2xl font-semibold text-white mb-3 group-hover:text-accent-cyan transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-secondary text-sm leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-bg-secondary text-text-secondary border border-border-card"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Link */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-accent-violet group-hover:text-accent-cyan text-sm font-bold flex items-center gap-1.5 transition-colors cursor-pointer self-start"
                  >
                    View Details
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      &rarr;
                    </span>
                  </button>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section
        id="process"
        className="relative py-24 md:py-32 px-6 bg-bg-secondary/40 border-t border-border-card z-10"
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16 md:mb-24">
            <span className="font-mono text-xs md:text-sm font-bold tracking-widest text-accent-cyan uppercase mb-6 border border-accent-cyan/20 px-3 py-1 rounded-full bg-accent-cyan/5">
              How It Works
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white mt-3">
              Four Steps To A Live Website
            </h2>
          </FadeIn>

          {/* Process Steps (Horizontal layout that wraps, or vertical on mobile) */}
          <div className="relative">
            {/* Horizontal Line for Desktop */}
            <div className="hidden lg:block absolute top-[44px] left-[12%] right-[12%] h-[1.5px] border-t border-dashed border-border-card z-0"></div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
              {[
                {
                  step: "01",
                  title: "Discovery",
                  desc: "Tell us about your business goals and what you need. Free 30-minute alignment call, no contracts.",
                  icon: (
                    <svg
                      className="w-5 h-5 text-accent-cyan"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                  ),
                },
                {
                  step: "02",
                  title: "Design",
                  desc: "We build custom blueprints of your website. You review a mock-up and provide feedback before we write a single line of code.",
                  icon: (
                    <svg
                      className="w-5 h-5 text-accent-cyan"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  ),
                },
                {
                  step: "03",
                  title: "Build",
                  desc: "Development kicks off. Your code is optimized for extreme load speeds and mobile formats. You get periodic updates along the way.",
                  icon: (
                    <svg
                      className="w-5 h-5 text-accent-cyan"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                      />
                    </svg>
                  ),
                },
                {
                  step: "04",
                  title: "Launch",
                  desc: "We launch, test on multiple display ports, register with Google Console, and hand you the keys. 30 days of support is standard.",
                  icon: (
                    <svg
                      className="w-5 h-5 text-accent-cyan"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ),
                },
              ].map((step, index) => (
                <FadeIn
                  key={index}
                  delay={index * 150}
                  className="flex flex-col items-center lg:items-start text-center lg:text-left"
                >
                  {/* Step Badge & Indicator */}
                  <div className="flex items-center justify-center mb-6 relative">
                    <div className="w-[88px] h-[88px] rounded-full bg-bg-card border border-border-card flex items-center justify-center shadow-lg relative group-hover:border-accent-cyan/40 transition-colors duration-300">
                      <span className="font-mono text-3xl font-extrabold bg-gradient-to-r from-accent-cyan to-accent-violet bg-clip-text text-transparent">
                        {step.step}
                      </span>
                    </div>
                  </div>

                  {/* Title & Icon */}
                  <div className="flex items-center gap-2.5 mb-3 justify-center lg:justify-start">
                    <span className="p-1 rounded bg-accent-cyan/10">
                      {step.icon}
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">
                      {step.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
                    {step.desc}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="relative py-24 md:py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16">
            <div className="text-center md:text-left mb-6 md:mb-0">
              <span className="font-mono text-xs md:text-sm font-bold tracking-widest text-accent-cyan uppercase mb-6 border border-accent-cyan/20 px-3 py-1 rounded-full bg-accent-cyan/5">
                Client Feedback
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white mt-3">
                What Local Businesses Say
              </h2>
            </div>
            {/* Submission Button */}
            <button
              onClick={() => setIsReviewModalOpen(true)}
              className="px-5 py-2.5 bg-bg-card hover:bg-bg-card/85 text-accent-cyan hover:text-white font-semibold text-sm border border-border-card rounded-lg transition-all duration-200 cursor-pointer hover:border-accent-cyan"
            >
              Write A Review
            </button>
          </FadeIn>

          {/* Testimonials Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((t, index) => (
              <FadeIn key={t.id || index} delay={index * 100} className="flex">
                <div className="bg-bg-card rounded-xl border border-border-card p-8 flex flex-col h-full justify-between relative hover:border-accent-violet/40 glow-card-hover">
                  {/* Quote & Stars */}
                  <div>
                    {/* Stars */}
                    <div className="flex gap-1 mb-6 text-yellow-500">
                      {[...Array(t.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* Quote Text */}
                    <p className="text-text-primary text-base italic leading-relaxed mb-8">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  {/* Business Client Name */}
                  <div className="border-t border-border-card/60 pt-4 flex flex-col">
                    <span className="font-display font-semibold text-white text-base">
                      {t.name}
                    </span>
                    <span className="text-text-secondary text-xs mt-0.5">
                      {t.business}
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / CTA SECTION */}
      <section
        id="contact"
        className="relative py-24 md:py-32 px-6 bg-bg-secondary/40 border-t border-border-card z-10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Info Column */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="font-mono text-xs md:text-sm font-bold tracking-widest text-accent-cyan uppercase block mb-3">
                Let's Work
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
                Ready to get more clients from your website?
              </h2>
              <p className="text-text-secondary text-base sm:text-lg leading-relaxed mb-8">
                Drop us a line and tell us about your project. No commitment,
                just a straight conversation about how we can help your business
                bring in more calls and clients.
              </p>

              {/* Direct Details */}
              <div className="space-y-4">
                <a
                  href="mailto:hello@choudharysolutions.com"
                  className="flex items-center gap-3.5 text-text-secondary hover:text-accent-cyan transition-colors group"
                >
                  <span className="w-10 h-10 rounded-lg bg-bg-card border border-border-card flex items-center justify-center group-hover:border-accent-cyan/35">
                    <svg
                      className="w-5 h-5 text-accent-cyan"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </span>
                  hello@choudharysolutions.com
                </a>
                <a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  className="flex items-center gap-3.5 text-text-secondary hover:text-accent-cyan transition-colors group"
                >
                  <span className="w-10 h-10 rounded-lg bg-bg-card border border-border-card flex items-center justify-center group-hover:border-accent-cyan/35">
                    <svg
                      className="w-5 h-5 text-accent-cyan"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.729-1.45L0 24zm6.59-4.846c1.6.95 2.766 1.488 4.809 1.49 5.485.001 9.948-4.463 9.951-9.95.002-2.657-1.02-5.155-2.875-7.012-1.854-1.858-4.32-2.882-6.974-2.883-5.49 0-9.956 4.465-9.959 9.951 0 1.987.518 3.541 1.503 5.097L1.9 22.148l3.784-1.238c1.398.81 2.378 1.155 3.963 1.155z" />
                    </svg>
                  </span>
                  +1 (234) 567-890 (WhatsApp)
                </a>
              </div>
            </div>

            {/* Right Contact Form Column */}
            <div className="lg:col-span-7">
              <div className="bg-bg-card rounded-xl border border-border-card p-8 shadow-2xl relative">
                {submitSuccess ? (
                  <div className="text-center py-16 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mb-6">
                      <svg
                        className="w-8 h-8 text-green-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-3">
                      Lead Captured!
                    </h3>
                    <p className="text-text-secondary text-sm max-w-sm">
                      We'll be in touch within 24 hours. Let's make this project
                      a success!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="flex flex-col">
                        <label
                          htmlFor="name"
                          className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2"
                        >
                          Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`bg-bg-secondary border rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-cyan transition-colors ${
                            formErrors.name
                              ? "border-red-500"
                              : "border-border-card"
                          }`}
                          placeholder="Your full name"
                        />
                        {formErrors.name && (
                          <span className="text-red-500 text-xs mt-1">
                            {formErrors.name}
                          </span>
                        )}
                      </div>

                      {/* Business Name */}
                      <div className="flex flex-col">
                        <label
                          htmlFor="businessName"
                          className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2"
                        >
                          Business Name (Optional)
                        </label>
                        <input
                          type="text"
                          id="businessName"
                          name="businessName"
                          value={formData.businessName}
                          onChange={handleInputChange}
                          className="bg-bg-secondary border border-border-card rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-cyan transition-colors"
                          placeholder="e.g. Miller Plumbing"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Email */}
                      <div className="flex flex-col">
                        <label
                          htmlFor="email"
                          className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`bg-bg-secondary border rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-cyan transition-colors ${
                            formErrors.email
                              ? "border-red-500"
                              : "border-border-card"
                          }`}
                          placeholder="you@example.com"
                        />
                        {formErrors.email && (
                          <span className="text-red-500 text-xs mt-1">
                            {formErrors.email}
                          </span>
                        )}
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col">
                        <label
                          htmlFor="phone"
                          className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2"
                        >
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`bg-bg-secondary border rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-cyan transition-colors ${
                            formErrors.phone
                              ? "border-red-500"
                              : "border-border-card"
                          }`}
                          placeholder="(123) 456-7890"
                        />
                        {formErrors.phone && (
                          <span className="text-red-500 text-xs mt-1">
                            {formErrors.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Service Dropdown */}
                    <div className="flex flex-col">
                      <label
                        htmlFor="service"
                        className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2"
                      >
                        Service Needed
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="bg-bg-secondary border border-border-card rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-cyan transition-colors cursor-pointer"
                      >
                        <option>Business Websites</option>
                        <option>Landing Pages</option>
                        <option>Admin Dashboards</option>
                        <option>E-Commerce Stores</option>
                        <option>SEO Optimization</option>
                        <option>Website Redesign</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col">
                      <label
                        htmlFor="message"
                        className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className={`bg-bg-secondary border rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-cyan transition-colors ${
                          formErrors.message
                            ? "border-red-500"
                            : "border-border-card"
                        }`}
                        placeholder="Tell us what you want to achieve with your website..."
                      />
                      {formErrors.message && (
                        <span className="text-red-500 text-xs mt-1">
                          {formErrors.message}
                        </span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-lg bg-accent-violet hover:bg-accent-violet/90 text-white font-semibold shadow-lg shadow-accent-violet/20 hover:scale-[1.01] transform duration-150 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <svg
                            className="animate-spin h-5 w-5 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        "Let's Talk"
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-bg-primary py-12 px-6 border-t border-border-card relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
            {/* Logo Column */}
            <div className="md:col-span-2 flex flex-col space-y-4">
              <a
                href="#"
                className="flex items-center space-x-2 font-display text-xl font-bold tracking-tight"
              >
                <span className="bg-gradient-to-r from-accent-cyan to-accent-violet bg-clip-text text-transparent">
                  &lt;CS/&gt;
                </span>
                <span className="text-text-primary">Choudhary Solutions</span>
              </a>
              <p className="text-text-secondary text-sm leading-relaxed max-w-sm">
                Fast, mobile-ready websites designed and coded specifically to
                get local businesses more calls, leads, and orders.
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="flex flex-col space-y-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-text-primary">
                Navigate
              </span>
              <a
                href="#services"
                className="text-text-secondary hover:text-accent-cyan text-sm transition-colors"
              >
                Services
              </a>
              <a
                href="#work"
                className="text-text-secondary hover:text-accent-cyan text-sm transition-colors"
              >
                Work
              </a>
              <a
                href="#process"
                className="text-text-secondary hover:text-accent-cyan text-sm transition-colors"
              >
                Process
              </a>
            </div>

            {/* Support/Footer Contact Column */}
            <div className="flex flex-col space-y-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-text-primary">
                Contact
              </span>
              <a
                href="#contact"
                className="text-text-secondary hover:text-accent-cyan text-sm transition-colors"
              >
                Get A Quote
              </a>
              <a
                href="mailto:hello@choudharysolutions.com"
                className="text-text-secondary hover:text-accent-cyan text-sm transition-colors"
              >
                hello@choudharysolutions.com
              </a>
              <a
                href="#"
                className="text-text-secondary hover:text-accent-cyan text-sm transition-colors"
              >
                Privacy Policy
              </a>
            </div>
          </div>

          {/* Social Row */}
          <div className="border-t border-border-card/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left flex flex-col gap-1">
              <span className="text-xs text-text-muted">
                &copy; {new Date().getFullYear()} Choudhary Solutions. All
                rights reserved.
              </span>
              <span className="text-[10px] text-text-muted">
                Built by Choudhary Solutions
              </span>
            </div>

            {/* Social Icons Placeholders */}
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                className="p-2 bg-bg-card rounded-lg border border-border-card text-text-secondary hover:text-accent-cyan hover:border-accent-cyan transition-colors"
                aria-label="LinkedIn Profile"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                className="p-2 bg-bg-card rounded-lg border border-border-card text-text-secondary hover:text-accent-cyan hover:border-accent-cyan transition-colors"
                aria-label="GitHub Profile"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* PORTFOLIO DETAILS MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-bg-card border border-border-card rounded-2xl p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto relative animate-fade-in">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 text-text-secondary hover:text-accent-cyan transition-colors focus:outline-none cursor-pointer"
              aria-label="Close details modal"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <span className="font-mono text-xs font-bold text-accent-cyan tracking-wider uppercase mb-2 inline-block">
              {selectedProject.category}
            </span>
            <h3 className="font-display text-3xl font-bold text-white mb-4">
              {selectedProject.title}
            </h3>

            <div className="mb-6 flex flex-wrap gap-1.5">
              {selectedProject.tags.map((tag, i) => (
                <span
                  key={i}
                  className="font-mono text-xs px-2.5 py-0.5 rounded bg-bg-secondary text-text-secondary border border-border-card"
                >
                  {tag}
                </span>
              ))}
            </div>

            {selectedProject.image && (
              <div className="mb-6 rounded-xl overflow-hidden border border-border-card bg-bg-secondary shadow-lg shadow-black/40">
                {/* Browser Header */}
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-border-card/60 bg-bg-primary/50">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  <div className="bg-bg-card text-text-secondary text-[10px] font-mono px-6 py-0.5 rounded border border-border-card/40 select-none truncate max-w-[200px] md:max-w-xs">
                    {selectedProject.url || "choudharysolutions.com"}
                  </div>
                  <div className="w-[36px]"></div>
                </div>

                {/* Screenshot Container */}
                <div className="relative overflow-hidden max-h-[300px] md:max-h-[380px] bg-bg-primary">
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.title} screenshot`}
                    className="w-full h-auto object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
              </div>
            )}

            <div className="space-y-6 text-sm text-text-secondary leading-relaxed">
              <div>
                <h4 className="text-white font-semibold uppercase tracking-wider text-xs mb-2">
                  Project Overview
                </h4>
                <p>{selectedProject.longDescription}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-border-card">
                <div>
                  <h4 className="text-white font-semibold uppercase tracking-wider text-xs mb-2">
                    Client
                  </h4>
                  <p className="text-text-primary font-medium">
                    {selectedProject.clientName}
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-semibold uppercase tracking-wider text-xs mb-2">
                    Key Deliverables
                  </h4>
                  <ul className="list-disc pl-4 space-y-1">
                    {selectedProject.deliverables.map((del, i) => (
                      <li key={i}>{del}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedProject(null)}
              className="mt-8 w-full py-3 bg-accent-violet hover:bg-accent-violet/90 text-white font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Back To Portfolio
            </button>
          </div>
        </div>
      )}

      {/* WRITE A REVIEW MODAL */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-bg-card border border-border-card rounded-2xl p-8 max-w-md w-full relative">
            {/* Close Button */}
            <button
              onClick={() => setIsReviewModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-text-secondary hover:text-accent-cyan transition-colors focus:outline-none cursor-pointer"
              aria-label="Close review modal"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <h3 className="font-display text-2xl font-bold text-white mb-6">
              Write A Client Review
            </h3>

            {reviewSuccess ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-green-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h4 className="text-white font-semibold mb-2">
                  Review Submitted!
                </h4>
                <p className="text-text-secondary text-xs">
                  Your feedback has been saved locally.
                </p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="flex flex-col">
                  <label
                    htmlFor="rev-name"
                    className="text-xs font-semibold text-text-secondary uppercase mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="rev-name"
                    value={newReview.name}
                    onChange={(e) =>
                      setNewReview((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    className="bg-bg-secondary border border-border-card rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-cyan transition-colors"
                    placeholder="e.g. John Doe"
                    required
                  />
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="rev-business"
                    className="text-xs font-semibold text-text-secondary uppercase mb-1.5"
                  >
                    Business Name
                  </label>
                  <input
                    type="text"
                    id="rev-business"
                    value={newReview.business}
                    onChange={(e) =>
                      setNewReview((prev) => ({
                        ...prev,
                        business: e.target.value,
                      }))
                    }
                    className="bg-bg-secondary border border-border-card rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-cyan transition-colors"
                    placeholder="e.g. Doe Roofing"
                    required
                  />
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="rev-rating"
                    className="text-xs font-semibold text-text-secondary uppercase mb-1.5"
                  >
                    Rating
                  </label>
                  <select
                    id="rev-rating"
                    value={newReview.rating}
                    onChange={(e) =>
                      setNewReview((prev) => ({
                        ...prev,
                        rating: e.target.value,
                      }))
                    }
                    className="bg-bg-secondary border border-border-card rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-cyan transition-colors cursor-pointer"
                  >
                    <option value={5}>5 Stars (Excellent)</option>
                    <option value={4}>4 Stars (Good)</option>
                    <option value={3}>3 Stars (Average)</option>
                  </select>
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="rev-quote"
                    className="text-xs font-semibold text-text-secondary uppercase mb-1.5"
                  >
                    Feedback Quote
                  </label>
                  <textarea
                    id="rev-quote"
                    value={newReview.quote}
                    onChange={(e) =>
                      setNewReview((prev) => ({
                        ...prev,
                        quote: e.target.value,
                      }))
                    }
                    rows={3}
                    className="bg-bg-secondary border border-border-card rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-cyan transition-colors"
                    placeholder="Describe your experience with us..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-accent-cyan hover:bg-accent-cyan/95 text-bg-primary font-bold rounded-lg transition-colors cursor-pointer mt-4"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
