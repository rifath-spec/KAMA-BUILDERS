import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import QuoteForm from './components/QuoteForm';
import ContactForm from './components/ContactForm';
import CareerApplicationForm from './components/CareerApplicationForm';
import ProjectLightbox from './components/ProjectLightbox';
import AdminDashboard from './components/AdminDashboard';
import KamaLogo from './components/KamaLogo';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, ArrowRight, Shield, Award, HelpCircle, HardHat, 
  MapPin, Phone, Mail, Clock, Check, Send, AlertCircle, ChevronDown, ChevronRight, 
  Search, Eye, FileText, Download, Star, ExternalLink, Calendar, Briefcase, 
  ArrowUpRight, Info, ShieldAlert, CheckCircle2, Lock, Sparkles, MessageCircle, ArrowUp
} from 'lucide-react';
import { Project, Service, Blog, Career } from './types';

function MainAppContent() {
  const { data, loading, error, adminUser, loginAdmin } = useApp();
  
  // Page Routing State: 'home', 'about', 'services', 'projects', 'careers', 'blog', 'faq', 'contact', 'quote', 'admin'
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  
  // Admin Login Credentials State
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Before/After Slider state
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);

  // Global search query
  const [searchQuery, setSearchQuery] = useState('');
  
  // Career application modal state
  const [applyingForJob, setApplyingForJob] = useState<Career | null>(null);
  const [jobAppliedSuccess, setJobAppliedSuccess] = useState(false);

  // Selected article view state
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);

  // FAQ Expanded State
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  // Back to top button state
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Newsletter email state
  const [newsEmail, setNewsEmail] = useState('');
  const [newsSuccess, setNewsSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (loading) {
    return (
      <div id="kama-loading-screen" className="fixed inset-0 bg-navy flex flex-col items-center justify-center space-y-6">
        <KamaLogo variant="icon" iconSize={96} className="animate-pulse" />
        <div className="w-48 bg-white/5 h-1 rounded-sm overflow-hidden border border-white/10">
          <div className="bg-gold h-full w-2/3 animate-[shimmer_1.5s_infinite_linear]" />
        </div>
        <span className="text-[10px] font-poppins text-gray-400 uppercase tracking-[0.2em] font-bold">
          KAMA BUILDERS Systems Synchronizing...
        </span>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <AlertCircle className="h-12 w-12 text-red-500" />
        <h3 className="text-xl font-bold text-white">Database Core Unreachable</h3>
        <p className="text-slate-400 max-w-md text-sm">
          {error || "An unexpected error occurred while mounting the enterprise dataset configuration."}
        </p>
        <button 
          onClick={() => window.location.reload()} 
          className="bg-amber-500 text-slate-950 font-bold px-5 py-2.5 rounded hover:bg-amber-400 cursor-pointer"
        >
          Re-establish Connection
        </button>
      </div>
    );
  }

  // --- Admin Login Helper ---
  const handleAdminLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const success = await loginAdmin(adminEmail, adminPassword);
    if (success) {
      setAdminEmail('');
      setAdminPassword('');
    } else {
      setLoginError('Invalid credentials. Double check the principal administrator parameters.');
    }
  };

  // --- Filter and Search helpers ---
  const filteredProjects = data.projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const filteredBlogs = data.blogs.filter(b => {
    return b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
           b.category.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-navy-dark text-slate-100 flex flex-col selection:bg-gold selection:text-navy font-sans">
      
      {/* Sticky Top-level Navigation */}
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        setSelectedServiceId={setSelectedServiceId}
        setSelectedProjectId={setSelectedProjectId}
      />

      {/* Floating Action Elements */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            id="back-to-top"
            title="Scroll back to top of page"
            className="p-3.5 bg-navy text-gold rounded-full shadow-2xl hover:bg-white hover:text-navy transition-all border border-white/10 cursor-pointer"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}
        <a
          href="https://wa.me/18005552739"
          target="_blank"
          referrerPolicy="no-referrer"
          rel="noopener noreferrer"
          id="floating-whatsapp"
          title="Start real-time support on WhatsApp"
          className="p-3.5 bg-emerald-600 text-white rounded-full shadow-2xl hover:bg-emerald-500 hover:scale-105 transition-all flex items-center justify-center cursor-pointer"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>

      {/* Main Dynamic View Switcher */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* ==================== SCREEN 1: HOMEPAGE ==================== */}
          {currentPage === 'home' && (
            <motion.div
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-24"
            >
              {/* Impressive Hero Slider */}
              <HeroSection onNavigate={setCurrentPage} />

              {/* Company Overview Card */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6 text-left">
                    <span className="text-xs uppercase font-bold tracking-widest text-gold font-poppins bg-gold/10 px-3.5 py-1.5 rounded-sm">
                      Corporate Identity
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-poppins uppercase">
                      Engineering Masterpieces. Delivering Trust.
                    </h2>
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-inter">
                      KAMA BUILDERS (PVT) LTD represents a premier multi-disciplinary general contracting force, leading structural engineering and master planning globally. We execute capital-intensive projects with modern BIM digital twins, leading carbon neutrality profiles, and unmatched execution safety.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-3 bg-navy p-3.5 rounded-sm border border-white/5 shadow-sm">
                        <Shield className="h-5 w-5 text-gold shrink-0" />
                        <span className="text-xs font-bold text-white font-poppins uppercase tracking-wider">5 Million Safe Hours</span>
                      </div>
                      <div className="flex items-center space-x-3 bg-navy p-3.5 rounded-sm border border-white/5 shadow-sm">
                        <Award className="h-5 w-5 text-gold shrink-0" />
                        <span className="text-xs font-bold text-white font-poppins uppercase tracking-wider">LEED Platinum Certified</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setCurrentPage('about')}
                      className="inline-flex items-center gap-1.5 text-gold hover:text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer font-poppins"
                    >
                      Learn more about our history & standards →
                    </button>
                  </div>

                  {/* Before / After Slider Box */}
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase font-poppins font-bold text-gray-400 tracking-wider block text-left">
                      Interactive Project comparison (Drag to view transformation)
                    </span>
                    <div 
                      className="relative h-[300px] md:h-[350px] rounded-sm overflow-hidden shadow-2xl border border-white/10 select-none cursor-ew-resize"
                      onMouseMove={(e) => {
                        if (isDraggingSlider) {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const x = ((e.clientX - rect.left) / rect.width) * 100;
                          setSliderPosition(Math.max(0, Math.min(100, x)));
                        }
                      }}
                      onMouseDown={() => setIsDraggingSlider(true)}
                      onMouseUp={() => setIsDraggingSlider(false)}
                      onMouseLeave={() => setIsDraggingSlider(false)}
                    >
                      {/* Before State */}
                      <div className="absolute inset-0">
                        <img 
                          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80" 
                          alt="Before Phase" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-4 left-4 bg-navy-dark/90 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1.5 rounded-sm border border-white/10">
                          Initial site grading
                        </span>
                      </div>

                      {/* After State with clipping */}
                      <div 
                        className="absolute inset-0 transition-all pointer-events-none" 
                        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                      >
                        <img 
                          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80" 
                          alt="After Commissioning" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-4 right-4 bg-gold text-navy text-[10px] font-bold uppercase tracking-widest px-2.5 py-1.5 rounded-sm font-poppins">
                          LOD 500 Completed tower
                        </span>
                      </div>

                      {/* Slider divider line */}
                      <div 
                        className="absolute top-0 bottom-0 w-1 bg-gold cursor-ew-resize"
                        style={{ left: `${sliderPosition}%` }}
                      >
                        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-gold hover:bg-white text-navy rounded-sm flex items-center justify-center shadow-lg border border-navy font-bold text-xs select-none">
                          ↔
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Core Services Preview Section */}
              <section className="bg-navy text-white py-24 border-y border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
                  <div className="max-w-3xl space-y-3">
                    <span className="text-xs uppercase font-bold text-gold tracking-widest font-poppins">
                      Operational divisions
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-poppins uppercase">
                      Core Construction Programs & Engineering Divisions
                    </h2>
                    <p className="text-gray-300 text-sm sm:text-base font-inter">
                      Kama Builders delivers custom programs optimized for tight operational schedules and multi-stage civil frameworks.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {data.services.map((service) => (
                      <div 
                        key={service.id} 
                        className="bg-navy-dark border border-white/5 p-6 rounded-sm hover:border-gold hover:bg-navy-dark/90 transition-all duration-300 flex flex-col justify-between space-y-5"
                      >
                        <div className="space-y-4">
                          <div className="p-3 bg-gold/10 text-gold rounded-sm w-fit">
                            <Building2 className="h-6 w-6" />
                          </div>
                          <h3 className="text-lg font-bold text-white tracking-tight font-poppins">{service.title}</h3>
                          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-inter">{service.description}</p>
                        </div>
                        <button
                          onClick={() => { setSelectedServiceId(service.id); setCurrentPage('services'); }}
                          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-gold hover:text-white cursor-pointer font-poppins"
                        >
                          View Program Scope →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Featured Landmark Projects Grid */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
                  <div className="space-y-2">
                    <span className="text-xs uppercase font-bold text-gold tracking-widest font-poppins">
                      Landmark portfolio
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-poppins uppercase">
                      Featured Heavy Capital Projects
                    </h2>
                  </div>
                  <button
                    onClick={() => setCurrentPage('projects')}
                    className="bg-gold hover:bg-white text-navy font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-sm transition-colors cursor-pointer font-poppins"
                  >
                    Explore complete portfolio ({data.projects.length})
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {data.projects.slice(0, 3).map((proj) => (
                    <div 
                      key={proj.id} 
                      className="bg-navy rounded-sm overflow-hidden border border-white/5 shadow-lg hover:shadow-xl hover:border-gold/35 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-56 overflow-hidden">
                          <img 
                            src={proj.thumbnail} 
                            alt={proj.title} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                          />
                          <span className="absolute top-3 left-3 bg-navy-dark/95 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.5 rounded-sm border border-white/10 font-poppins">
                            {proj.category}
                          </span>
                        </div>
                        <div className="p-6 text-left space-y-3">
                          <h3 className="text-lg font-bold text-white tracking-tight font-poppins">{proj.title}</h3>
                          <p className="text-gray-300 text-xs sm:text-sm line-clamp-3 leading-relaxed font-inter">{proj.description}</p>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-3 border-t border-white/5 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-gray-400 uppercase block font-bold font-poppins">Capital Allocation</span>
                          <span className="text-sm font-extrabold text-gold font-poppins">{proj.budget}</span>
                        </div>
                        <button
                          onClick={() => setSelectedProjectId(proj.id)}
                          className="bg-white/5 hover:bg-gold hover:text-navy p-2.5 rounded-sm text-gray-300 transition-colors cursor-pointer"
                        >
                          <Eye className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Construction Process Timeline */}
              <section className="bg-navy border-y border-white/10 py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-16">
                  <div className="max-w-3xl space-y-3">
                    <span className="text-xs uppercase font-bold text-gold tracking-widest font-poppins">
                      Process & Execution
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-poppins uppercase">
                      Vanguard Stage-Gate Process
                    </h2>
                    <p className="text-gray-300 text-sm font-inter">
                      We execute every high-risk civil and industrial building following a strict modular Stage-Gate methodology.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    {[
                      { step: "01", label: "Feasibility Analysis", desc: "Detailed soil test checks, logistical planning, and conceptual cost modeling." },
                      { step: "02", label: "BIM Collision Checks", desc: "Modeling architectural, mechanical, electrical, and structural systems at LOD 400." },
                      { step: "03", label: "Substructure Works", desc: "Erecting robust structural pile walls and structural foundations." },
                      { step: "04", label: "Superstructure Assembly", desc: "Slab pouring, composite concrete shear walls, and structural steel trusses." },
                      { step: "05", label: "LOD 500 Handover", desc: "Complete commissioning, interior fit-outs, and digital twin database syncing." }
                    ].map((gate) => (
                      <div key={gate.step} className="bg-navy-dark border border-white/5 p-5 rounded-sm relative space-y-3 hover:border-gold/30 transition-all duration-300">
                        <span className="text-3xl font-extrabold font-poppins text-gold block">{gate.step}</span>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider font-poppins">{gate.label}</h4>
                        <p className="text-gray-400 text-xs leading-relaxed font-inter">{gate.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Testimonials Slider */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="text-center space-y-2">
                  <span className="text-xs uppercase font-bold text-gold tracking-widest font-poppins">
                    Institutional trust
                  </span>
                  <h2 className="text-3xl font-extrabold text-white tracking-tight font-poppins uppercase">
                    Client Testimonials & Executive Endorsements
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {data.testimonials.map((t) => (
                    <div key={t.id} className="bg-navy border border-white/5 p-6 sm:p-8 rounded-sm shadow-md text-left flex flex-col justify-between space-y-5 hover:border-gold/30 transition-all duration-300">
                      <p className="text-gray-300 italic text-sm sm:text-base leading-relaxed font-inter">
                        "{t.review}"
                      </p>
                      <div className="flex items-center space-x-4">
                        <img 
                          src={t.photo} 
                          alt={t.name} 
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-full object-cover border border-white/10 shadow-sm"
                        />
                        <div>
                          <span className="block font-bold text-white text-sm font-poppins">{t.name}</span>
                          <span className="block text-xs text-gray-400 font-inter">{t.designation} • {t.company}</span>
                          <div className="flex space-x-0.5 mt-1 text-gold">
                            {[...Array(t.rating)].map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-current" />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Partner Logotypes */}
              <section className="border-t border-white/10 py-12 bg-navy">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block text-center mb-6 font-poppins">
                    Our Allied Technology & Equipment Partners
                  </span>
                  <div className="flex flex-wrap items-center justify-center gap-10">
                    {data.company_info.partners.map((partner) => (
                      <div key={partner.name} className="grayscale brightness-120 hover:grayscale-0 transition-all duration-300 h-10 w-28 shrink-0">
                        <img 
                          src={partner.logo} 
                          alt={partner.name} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain" 
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Direct Request Quote CTA */}
              <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <QuoteForm />
              </section>

            </motion.div>
          )}

          {/* ==================== SCREEN 2: ABOUT US ==================== */}
          {currentPage === 'about' && (
            <motion.div
              key="about-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-20 text-left animate-[fadeIn_0.5s_ease]"
            >
              <div className="max-w-3xl space-y-3">
                <span className="text-xs uppercase font-bold text-gold tracking-widest font-poppins">
                  Corporate Profile
                </span>
                <h1 className="text-4xl font-extrabold text-white tracking-tight font-poppins uppercase">
                  The KAMA BUILDERS Story, History & Strategic Vision
                </h1>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-inter">
                  Founded over three decades ago, KAMA BUILDERS (PVT) LTD has evolved into an international powerhouse delivering heavy structures, high-precision industrial hubs, and state-of-the-art commercial landmarks.
                </p>
              </div>

              {/* Mission Vision Values Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-navy border border-white/5 p-6 rounded-sm shadow-sm space-y-3">
                  <h3 className="text-md font-bold text-white uppercase tracking-wider font-poppins">Our Mission</h3>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-inter">
                    To construct high-quality, durable commercial, industrial, and civil structures with unmatched precision, utilizing state-of-the-art technologies and sustainable practices, while guaranteeing absolute safety, cost efficiency, and timely delivery for our clients.
                  </p>
                </div>
                <div className="bg-navy border border-white/5 p-6 rounded-sm shadow-sm space-y-3">
                  <h3 className="text-md font-bold text-white uppercase tracking-wider font-poppins">Our Vision</h3>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-inter">
                    To be the premier construction partner recognized for engineering excellence, pioneering sustainable infrastructure, and shaping skylines through innovative, safe, and robust building solutions.
                  </p>
                </div>
                <div className="bg-navy border border-white/5 p-6 rounded-sm shadow-sm space-y-3">
                  <h3 className="text-md font-bold text-white uppercase tracking-wider font-poppins">Our Core Values</h3>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-inter">
                    Zero compromises on structural safety, absolute procedural compliance, strict budget transparency, and engineering craftsmanship.
                  </p>
                </div>
              </div>

              {/* Safety & Quality policies */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-navy p-8 rounded-sm border border-white/10 shadow-xl">
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gold uppercase tracking-wider font-poppins">Occupational Safety Charter</h3>
                  <p className="text-gray-300 text-sm leading-relaxed font-inter">
                    At KAMA BUILDERS, safety is not a line item—it is our primary operating paradigm. Every single operative holds individual Stop-Work Authority, enabling them to halt any task that deviates from our zero-risk protocol.
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gold uppercase tracking-wider font-poppins">Environmental Stewardship</h3>
                  <p className="text-gray-300 text-sm leading-relaxed font-inter">
                    Our civil structures implement certified low-carbon cement replacement formulations, solar microgrid integrations, and localized timber sourcing to guarantee low embodied emissions footprint.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* ==================== SCREEN 3: SERVICES ==================== */}
          {currentPage === 'services' && (
            <motion.div
              key="services-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-16 text-left animate-[fadeIn_0.5s_ease]"
            >
              <div className="max-w-3xl space-y-3">
                <span className="text-xs uppercase font-bold text-gold tracking-widest font-poppins">
                  Industrial Capability
                </span>
                <h1 className="text-4xl font-extrabold text-white tracking-tight font-poppins uppercase">
                  Core Construction Programs & General Contracting Services
                </h1>
                <p className="text-gray-300 text-sm leading-relaxed font-inter">
                  Select a division below to analyze Stage-Gate process timelines, engineering benefits, and technical specifications.
                </p>
              </div>

              {/* Services Navigation Sidebar and Details */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* List services */}
                <div className="lg:col-span-4 space-y-2 bg-navy border border-white/5 p-4 rounded-sm shrink-0 h-fit">
                  {data.services.map((serv) => (
                    <button
                      key={serv.id}
                      onClick={() => setSelectedServiceId(serv.id)}
                      className={`w-full text-left px-4 py-3 text-xs sm:text-sm font-semibold rounded-sm cursor-pointer transition-all flex items-center justify-between font-poppins uppercase tracking-wider ${
                        selectedServiceId === serv.id || (!selectedServiceId && data.services[0].id === serv.id)
                          ? 'bg-gold text-navy font-bold'
                          : 'text-gray-300 hover:bg-white/5'
                      }`}
                    >
                      <span>{serv.title}</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ))}
                </div>

                {/* Display active service */}
                <div className="lg:col-span-8 bg-navy border border-white/5 p-6 sm:p-8 rounded-sm shadow-sm space-y-6">
                  {(() => {
                    const activeServ = data.services.find(s => s.id === selectedServiceId) || data.services[0];
                    if (!activeServ) return null;
                    return (
                      <div className="space-y-6">
                        <div className="h-64 sm:h-80 overflow-hidden rounded-sm border border-white/10">
                          <img 
                            src={activeServ.cover_image} 
                            alt={activeServ.title} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover" 
                          />
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-white font-poppins uppercase tracking-tight">{activeServ.title}</h2>
                        <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-inter">{activeServ.description}</p>

                        {/* Benefits cards */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-poppins">Core Engineering Benefits</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {activeServ.benefits.map((benefit, i) => (
                              <div key={i} className="bg-navy-dark p-3.5 rounded-sm border border-white/5 flex items-start space-x-2.5">
                                <Check className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                                <span className="text-xs text-gray-300 font-semibold font-inter">{benefit}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Process steps */}
                        {activeServ.process && activeServ.process.length > 0 && (
                          <div className="space-y-3 pt-4 border-t border-white/10">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-poppins">Execution Timelines</h4>
                            <div className="space-y-4">
                              {activeServ.process.map((step) => (
                                <div key={step.step} className="flex space-x-4">
                                  <span className="text-sm font-extrabold text-gold font-poppins bg-gold/10 px-2.5 py-1 rounded-sm h-fit">
                                    Step {step.step}
                                  </span>
                                  <div>
                                    <h5 className="text-sm font-bold text-white font-poppins">{step.title}</h5>
                                    <p className="text-xs text-gray-400 mt-0.5 leading-relaxed font-inter">{step.desc}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              </div>
            </motion.div>
          )}

          {/* ==================== SCREEN 4: PROJECTS ==================== */}
          {currentPage === 'projects' && (
            <motion.div
              key="projects-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-12 text-left animate-[fadeIn_0.5s_ease]"
            >
              <div className="max-w-3xl space-y-3">
                <span className="text-xs uppercase font-bold text-gold tracking-widest font-poppins">
                  Landmark Works
                </span>
                <h1 className="text-4xl font-extrabold text-white tracking-tight font-poppins uppercase">
                   Landmark Projects Portfolio
                </h1>
                <p className="text-gray-300 text-sm leading-relaxed font-inter">
                  Analyze complete capital-intensive projects completed under strict Stage-Gate specifications.
                </p>
              </div>

              {/* Search bar */}
              <div className="flex max-w-md bg-navy border border-white/10 rounded-sm p-1">
                <input
                  type="text"
                  placeholder="Search projects by name, location, or class..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none"
                />
                <button className="bg-gold text-navy p-2 rounded-sm cursor-pointer hover:bg-white transition-colors duration-200">
                  <Search className="h-4.5 w-4.5 font-bold" />
                </button>
              </div>

              {/* Portfolio Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((proj) => (
                  <div 
                    key={proj.id} 
                    className="bg-navy rounded-sm overflow-hidden border border-white/5 shadow-lg hover:border-gold/30 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-56 overflow-hidden">
                        <img src={proj.thumbnail} alt={proj.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        <span className="absolute top-3 left-3 bg-navy-dark/95 text-white text-[9px] font-bold uppercase px-2.5 py-1.5 rounded-sm border border-white/10 font-poppins">
                          {proj.category}
                        </span>
                      </div>
                      <div className="p-6 text-left space-y-2">
                        <h3 className="text-lg font-bold text-white tracking-tight font-poppins uppercase">{proj.title}</h3>
                        <p className="text-gray-300 text-xs sm:text-sm line-clamp-3 font-inter leading-relaxed">{proj.description}</p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-white/5 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-gray-400 uppercase block font-bold font-poppins">Capital Allocation</span>
                        <span className="text-sm font-extrabold text-gold font-poppins">{proj.budget}</span>
                      </div>
                      <button
                        onClick={() => setSelectedProjectId(proj.id)}
                        className="bg-white/5 hover:bg-gold hover:text-navy px-4 py-2 rounded-sm text-xs font-bold font-poppins uppercase tracking-wider transition-all cursor-pointer"
                      >
                        Technical Specs
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ==================== SCREEN 5: CAREERS ==================== */}
          {currentPage === 'careers' && (
            <motion.div
              key="careers-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-12 text-left animate-[fadeIn_0.5s_ease]"
            >
              <div className="max-w-3xl space-y-3">
                <span className="text-xs uppercase font-bold text-gold tracking-widest font-poppins">
                  Global Talent
                </span>
                <h1 className="text-4xl font-extrabold text-white tracking-tight font-poppins uppercase">
                  Join the KAMA BUILDERS Professional General Contracting Team
                </h1>
                <p className="text-gray-300 text-sm leading-relaxed font-inter">
                  We are continuously seeking chartered engineers, structural project managers, BIM coordinators, and HSE inspectors. Explore active listings below.
                </p>
              </div>

              {jobAppliedSuccess && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-sm p-5 flex items-start space-x-3 text-emerald-400 font-inter">
                  <CheckCircle2 className="h-6 w-6 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white text-sm font-poppins">Application Received Successfully</h4>
                    <p className="text-gray-300 text-xs mt-1">
                      Our operational talent acquisition coordinators will review your CV parameters and correspond shortly. Thank you.
                    </p>
                  </div>
                </div>
              )}

              {/* Active Jobs Catalog */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {data.careers.map((job) => (
                  <div key={job.id} className="bg-navy border border-white/5 rounded-sm p-6 sm:p-8 shadow-md space-y-4 flex flex-col justify-between hover:border-gold/30 transition-all duration-300">
                    <div className="space-y-3">
                      <div>
                        <span className="text-[10px] uppercase font-poppins font-bold text-gold bg-gold/10 px-2.5 py-1 rounded-sm tracking-widest">
                          {job.department}
                        </span>
                        <h3 className="text-xl font-bold text-white mt-2 font-poppins uppercase tracking-tight">{job.title}</h3>
                        <span className="text-xs text-gray-400 block mt-1 font-inter">{job.location} • {job.salary}</span>
                      </div>
                      <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-inter">{job.description}</p>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                      <button
                        onClick={() => setApplyingForJob(job)}
                        className="bg-gold hover:bg-white text-navy font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-sm cursor-pointer font-poppins"
                      >
                        Apply for role
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Modal application */}
              {applyingForJob && (
                <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
                  <CareerApplicationForm
                    careerId={applyingForJob.id}
                    careerTitle={applyingForJob.title}
                    onCancel={() => setApplyingForJob(null)}
                    onSuccess={() => {
                      setApplyingForJob(null);
                      setJobAppliedSuccess(true);
                      setTimeout(() => setJobAppliedSuccess(false), 8000);
                    }}
                  />
                </div>
              )}
            </motion.div>
          )}

          {/* ==================== SCREEN 6: INSIGHTS & BLOG ==================== */}
          {currentPage === 'blog' && (
            <motion.div
              key="blog-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-12 text-left animate-[fadeIn_0.5s_ease]"
            >
              <div className="max-w-3xl space-y-3">
                <span className="text-xs uppercase font-bold text-gold tracking-widest font-poppins">
                  Technical Insights
                </span>
                <h1 className="text-4xl font-extrabold text-white tracking-tight font-poppins uppercase">
                  KAMA BUILDERS Technical Insights, Research & Structural Whitepapers
                </h1>
                <p className="text-gray-300 text-sm leading-relaxed font-inter">
                  Analyze technical findings from our civil engineering labs, structural stress benchmarks, and carbon reduction programs.
                </p>
              </div>

              {activeArticleId ? (
                // Detailed article reader
                (() => {
                  const blog = data.blogs.find(b => b.id === activeArticleId);
                  if (!blog) return null;
                  return (
                    <div className="bg-navy border border-white/5 rounded-sm p-6 sm:p-10 shadow-xl space-y-6 max-w-4xl mx-auto hover:border-gold/25 transition-all">
                      <button 
                        onClick={() => setActiveArticleId(null)}
                        className="text-gold hover:text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1 cursor-pointer font-poppins"
                      >
                        ← Back to all reports
                      </button>
                      <div className="space-y-4">
                        <span className="text-[10px] uppercase font-poppins font-bold text-gold bg-gold/10 px-2.5 py-1 rounded-sm">
                          {blog.category}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight font-poppins uppercase">{blog.title}</h2>
                        <span className="text-xs text-gray-400 block font-inter">Report Author: {blog.author} • Released: {blog.created_at.slice(0, 10)}</span>
                      </div>
                      <div className="h-64 sm:h-96 overflow-hidden rounded-sm border border-white/10">
                        <img src={blog.cover_image} alt={blog.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </div>
                      <p className="text-gray-300 text-sm sm:text-base leading-relaxed whitespace-pre-line font-inter">
                        {blog.content}
                      </p>
                    </div>
                  );
                })()
              ) : (
                // List of blogs
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredBlogs.map((blog) => (
                    <div 
                      key={blog.id} 
                      className="bg-navy border border-white/5 rounded-sm overflow-hidden shadow-lg flex flex-col justify-between hover:border-gold/30 transition-all duration-300"
                    >
                      <div>
                        <div className="h-48 overflow-hidden">
                          <img src={blog.cover_image} alt={blog.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        </div>
                        <div className="p-6 text-left space-y-3">
                          <span className="text-[10px] uppercase font-poppins font-bold text-gold tracking-widest">{blog.category}</span>
                          <h3 className="text-lg font-bold text-white tracking-tight line-clamp-2 font-poppins uppercase">{blog.title}</h3>
                          <p className="text-gray-300 text-xs line-clamp-3 leading-relaxed font-inter">{blog.content}</p>
                        </div>
                      </div>
                      <div className="p-6 pt-3 border-t border-white/5 flex items-center justify-between">
                        <span className="text-[10px] text-gray-400 font-inter">{blog.created_at.slice(0, 10)}</span>
                        <button
                          onClick={() => setActiveArticleId(blog.id)}
                          className="text-xs font-bold text-gold hover:text-white cursor-pointer font-poppins uppercase tracking-wider"
                        >
                          Read Whitepaper →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ==================== SCREEN 7: FAQ ACCORDION ==================== */}
          {currentPage === 'faq' && (
            <motion.div
              key="faq-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-12 text-left animate-[fadeIn_0.5s_ease]"
            >
              <div className="text-center space-y-3">
                <span className="text-xs uppercase font-bold text-gold tracking-widest font-poppins">
                  Technical FAQ
                </span>
                <h1 className="text-4xl font-extrabold text-white tracking-tight font-poppins uppercase">
                  Frequently Asked Engineering Questions
                </h1>
                <p className="text-gray-300 text-sm max-w-2xl mx-auto font-inter">
                  Find technical parameters regarding BIM digital twins, LEED evaluations, material supplies, and Stage-Gate project constraints.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { q: "How does KAMA BUILDERS execute LOD 500 BIM digital twins?", a: "We compile all concrete stress test ratings, pipeline pathways, MEP sensor coordinates, and CAD schematics inside a unified model that syncs with standard Facility Management software on project handover." },
                  { q: "What is your typical project timeline from breaking ground to completion?", a: "Residential towers require 18-24 months. Commercial skyscrapers range from 24-32 months. Industrial factories depend on cleanroom specs but average 14-20 months." },
                  { q: "Are geopolymer concrete mixes used on high-load structural columns?", a: "Yes, geopolymer concrete achieves compression specs equivalent to traditional Portland cement concrete while lowering embodying emissions by over 75%." },
                  { q: "How do you guarantee absolute workplace occupational safety?", a: "We maintain mandatory Stop-Work authority, employ automated safety camera networks, host daily toolbox talks, and maintain continuous on-site HSE inspectors." }
                ].map((faq, i) => (
                  <div key={i} className="bg-navy border border-white/5 rounded-sm overflow-hidden shadow-sm hover:border-gold/25 transition-all">
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === faq.q ? null : faq.q)}
                      className="w-full text-left px-6 py-4 font-bold text-white text-sm sm:text-base flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors font-poppins"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`h-5 w-5 text-gold transition-transform ${expandedFaq === faq.q ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedFaq === faq.q && (
                      <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/5 font-inter">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ==================== SCREEN 8: CONTACT ==================== */}
          {currentPage === 'contact' && (
            <motion.div
              key="contact-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-16 animate-[fadeIn_0.5s_ease]"
            >
              <ContactForm />
            </motion.div>
          )}

          {/* ==================== SCREEN 9: REQUEST QUOTE ==================== */}
          {currentPage === 'quote' && (
            <motion.div
              key="quote-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 animate-[fadeIn_0.5s_ease]"
            >
              <QuoteForm />
            </motion.div>
          )}

          {/* ==================== SCREEN 10: ADMIN PORTAL LOGIN / DASHBOARD ==================== */}
          {currentPage === 'admin' && (
            <motion.div
              key="admin-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 animate-[fadeIn_0.5s_ease]"
            >
              {adminUser ? (
                // Dashboard
                <AdminDashboard />
              ) : (
                // Login Form
                <div className="max-w-md mx-auto bg-navy-dark border border-white/10 rounded-sm p-6 sm:p-8 shadow-2xl space-y-6 text-left hover:border-gold/25 transition-all">
                  <div className="text-center space-y-1">
                    <div className="bg-gold/10 text-gold p-3 rounded-full w-fit mx-auto border border-gold/15">
                      <Lock className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-tight mt-3 font-poppins uppercase">Administrative Access</h3>
                    <p className="text-xs text-gray-400 font-inter">
                      Access is restricted to licensed estimators and corporate coordinators.
                    </p>
                  </div>

                  {loginError && (
                    <div className="bg-red-500/10 border border-red-500/30 rounded-sm p-3 text-xs text-red-400 flex items-center gap-1.5 font-inter">
                      <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                      <span>{loginError}</span>
                    </div>
                  )}

                  <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Admin Email</label>
                      <input
                        type="email"
                        required
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        placeholder="e.g. admin@apex.com"
                        className="w-full bg-navy border border-white/10 focus:border-gold rounded-sm px-4 py-2.5 text-sm text-white focus:outline-none font-inter"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Password</label>
                      <input
                        type="password"
                        required
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-navy border border-white/10 focus:border-gold rounded-sm px-4 py-2.5 text-sm text-white focus:outline-none font-inter"
                      />
                    </div>

                    <div className="bg-navy/60 p-3 rounded-sm border border-white/5">
                      <span className="block text-[10px] font-bold text-gold uppercase tracking-widest font-poppins">Sandbox Demo Override</span>
                      <p className="text-[10px] text-gray-400 mt-1 leading-relaxed font-inter">
                        Username: <span className="text-white font-semibold">admin@apex.com</span> <br />
                        Password: <span className="text-white font-semibold">admin123</span>
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gold hover:bg-white text-navy font-bold uppercase tracking-widest py-3 rounded-sm text-xs cursor-pointer transition-colors font-poppins"
                    >
                      Establish Connection
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Global Project Specification Lightbox details */}
      {selectedProjectId && (
        (() => {
          const project = data.projects.find(p => p.id === selectedProjectId);
          if (!project) return null;
          return (
            <ProjectLightbox 
              project={project} 
              onClose={() => setSelectedProjectId(null)} 
            />
          );
        })()
      )}

      {/* Global Footer */}
      <Footer 
        setCurrentPage={setCurrentPage} 
        setSelectedServiceId={setSelectedServiceId}
        setSelectedProjectId={setSelectedProjectId}
      />

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
