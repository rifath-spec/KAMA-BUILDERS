import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Building2, Menu, X, ShieldAlert, PhoneCall, HelpCircle, FileText, Briefcase, FolderGit2, Info, ArrowUpRight, LogOut, Lock } from 'lucide-react';
import KamaLogo from './KamaLogo';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  setSelectedServiceId: (id: string | null) => void;
  setSelectedProjectId: (id: string | null) => void;
}

export default function Navbar({ currentPage, setCurrentPage, setSelectedServiceId, setSelectedProjectId }: NavbarProps) {
  const { data, adminUser, logoutAdmin } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Building2 },
    { id: 'about', label: 'About Us', icon: Info },
    { id: 'services', label: 'Services', icon: FileText },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'careers', label: 'Careers', icon: Briefcase },
    { id: 'blog', label: 'Insights', icon: FileText },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'contact', label: 'Contact', icon: PhoneCall },
  ];

  const handleNavigate = (pageId: string) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    setSelectedServiceId(null);
    setSelectedProjectId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const name = data?.company_info?.name || "KAMA BUILDERS (PVT) LTD";

  return (
    <>
      <header
        id="app-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-navy/95 backdrop-blur-md border-b border-white/10 shadow-lg py-3' 
            : 'bg-gradient-to-b from-navy-dark/90 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button 
              id="nav-logo-btn"
              onClick={() => handleNavigate('home')} 
              className="cursor-pointer group"
            >
              <KamaLogo variant="full" iconSize={40} />
            </button>

            {/* Desktop Navigation Links */}
            <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1 font-poppins">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    onClick={() => handleNavigate(item.id)}
                    className={`flex items-center px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'text-gold bg-white/5'
                        : 'text-gray-300 hover:text-gold hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Right CTAs / Status Indicators */}
            <div className="hidden lg:flex items-center space-x-3">
              <button
                id="quote-cta-btn"
                onClick={() => handleNavigate('quote')}
                className="bg-gold text-navy font-poppins px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-navy hover:shadow-lg transition-all duration-300 cursor-pointer flex items-center gap-1.5"
              >
                Request Quote
                <ArrowUpRight className="h-4 w-4" />
              </button>

              {adminUser ? (
                <div className="flex items-center space-x-1">
                  <button
                    id="admin-active-btn"
                    onClick={() => handleNavigate('admin')}
                    className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-sm border border-gold/30 cursor-pointer transition-colors ${
                      currentPage === 'admin' ? 'bg-gold/20 text-gold' : 'text-gold hover:bg-gold/10'
                    }`}
                  >
                    <ShieldAlert className="h-4 w-4" />
                    Admin Portal
                  </button>
                  <button
                    id="admin-logout-btn"
                    onClick={() => {
                      logoutAdmin();
                      handleNavigate('home');
                    }}
                    title="Log out admin session"
                    className="p-2 text-gray-400 hover:text-red-400 hover:bg-white/5 rounded-sm cursor-pointer transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  id="admin-login-nav-btn"
                  onClick={() => handleNavigate('admin')}
                  title="Secure Admin Portal"
                  className="p-2.5 text-gray-400 hover:text-gold hover:bg-white/5 rounded-sm cursor-pointer transition-all"
                >
                  <Lock className="h-4.5 w-4.5" />
                </button>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex lg:hidden items-center space-x-2">
              <button
                id="quote-mobile-btn"
                onClick={() => handleNavigate('quote')}
                className="bg-gold text-navy px-3.5 py-1.5 rounded-sm text-xs font-bold font-poppins uppercase tracking-wider hover:bg-white hover:text-navy transition-all cursor-pointer"
              >
                Quote
              </button>
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-300 hover:text-gold p-2 focus:outline-none cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="fixed inset-0 z-40 bg-navy-dark/98 backdrop-blur-lg flex flex-col pt-24 px-6 lg:hidden">
          <nav className="flex flex-col space-y-4 font-poppins">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-mobile-${item.id}`}
                  onClick={() => handleNavigate(item.id)}
                  className={`text-left text-sm uppercase tracking-wider font-semibold py-2.5 px-3 rounded-sm transition-all ${
                    isActive ? 'text-gold bg-white/5 border-l-2 border-gold' : 'text-gray-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="border-t border-white/10 my-4 pt-4 flex flex-col space-y-3">
              <button
                id="nav-link-mobile-quote"
                onClick={() => handleNavigate('quote')}
                className="w-full bg-gold text-navy py-3 rounded-sm font-bold text-center uppercase tracking-wider hover:bg-white hover:text-navy"
              >
                Request A Quote
              </button>

              {adminUser ? (
                <>
                  <button
                    id="nav-link-mobile-admin"
                    onClick={() => handleNavigate('admin')}
                    className="w-full bg-navy text-gold py-3 rounded-sm font-semibold text-center border border-gold/20"
                  >
                    Admin Portal
                  </button>
                  <button
                    id="nav-link-mobile-logout"
                    onClick={() => {
                      logoutAdmin();
                      handleNavigate('home');
                    }}
                    className="w-full text-red-400 py-2 text-center"
                  >
                    Log Out Admin
                  </button>
                </>
              ) : (
                <button
                  id="nav-link-mobile-login"
                  onClick={() => handleNavigate('admin')}
                  className="w-full text-gray-400 text-center py-2 text-xs flex items-center justify-center gap-1.5"
                >
                  <Lock className="h-3.5 w-3.5" /> Secure Admin Access
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
