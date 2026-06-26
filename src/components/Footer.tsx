import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Building2, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight, CheckCircle2 } from 'lucide-react';
import KamaLogo from './KamaLogo';

interface FooterProps {
  setCurrentPage: (page: string) => void;
  setSelectedServiceId: (id: string | null) => void;
  setSelectedProjectId: (id: string | null) => void;
}

export default function Footer({ setCurrentPage, setSelectedServiceId, setSelectedProjectId }: FooterProps) {
  const { data } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const company = data?.company_info || {
    name: "KAMA BUILDERS (PVT) LTD",
    address: "KAMA Corporate HQ, 45 Galle Road, Colombo 03, Sri Lanka",
    email: "corporate@kamabuilders.com",
    phone: "+94 (11) 555-KAMA"
  };

  const handleNavigate = (pageId: string) => {
    setCurrentPage(pageId);
    setSelectedServiceId(null);
    setSelectedProjectId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer id="app-footer" className="bg-navy-dark text-slate-300 pt-16 border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Info */}
          <div className="space-y-4 text-left">
            <KamaLogo variant="footer" iconSize={40} />
            <p className="text-xs sm:text-sm leading-relaxed text-gray-400">
              Leading the global frontier of heavy industrial infrastructure, commercial landmarks, and highly sustainable civil transport facilities. Engineered for longevity.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="p-2 bg-navy rounded-sm hover:text-gold hover:bg-white/5 transition-all text-gray-400">
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 bg-navy rounded-sm hover:text-gold hover:bg-white/5 transition-all text-gray-400">
                <Twitter className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 bg-navy rounded-sm hover:text-gold hover:bg-white/5 transition-all text-gray-400">
                <Linkedin className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 bg-navy rounded-sm hover:text-gold hover:bg-white/5 transition-all text-gray-400">
                <Instagram className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="space-y-4 text-left">
            <h3 className="text-xs font-bold tracking-widest text-white uppercase border-l-2 border-gold pl-3 font-poppins">
              Corporate Links
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => handleNavigate('home')} className="hover:text-gold transition-colors cursor-pointer text-left text-gray-400 hover:translate-x-1 duration-200">
                  Homepage
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('about')} className="hover:text-gold transition-colors cursor-pointer text-left text-gray-400 hover:translate-x-1 duration-200">
                  Corporate Story & Values
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('services')} className="hover:text-gold transition-colors cursor-pointer text-left text-gray-400 hover:translate-x-1 duration-200">
                  Core Services Program
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('projects')} className="hover:text-gold transition-colors cursor-pointer text-left text-gray-400 hover:translate-x-1 duration-200">
                  Landmark Projects
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('careers')} className="hover:text-gold transition-colors cursor-pointer text-left text-gray-400 hover:translate-x-1 duration-200">
                  Careers & Employment
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('blog')} className="hover:text-gold transition-colors cursor-pointer text-left text-gray-400 hover:translate-x-1 duration-200">
                  Technical Insights & News
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact details */}
          <div className="space-y-4 text-left">
            <h3 className="text-xs font-bold tracking-widest text-white uppercase border-l-2 border-gold pl-3 font-poppins">
              Contact Center
            </h3>
            <ul className="space-y-3.5 text-xs sm:text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin className="h-4.5 w-4.5 text-gold shrink-0 mt-0.5" />
                <span>{company.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4.5 w-4.5 text-gold shrink-0" />
                <span>{company.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4.5 w-4.5 text-gold shrink-0" />
                <span>{company.email}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4 text-left">
            <h3 className="text-xs font-bold tracking-widest text-white uppercase border-l-2 border-gold pl-3 font-poppins">
              Subscribe to Digest
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-gray-400">
              Receive quarterly technical whitepapers, mega project updates, and heavy structural engineering market reports.
            </p>
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                placeholder="Business Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-navy border border-white/10 text-white rounded-sm px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-gold placeholder-gray-500"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 bg-gold hover:bg-white text-navy px-3 rounded-sm text-xs font-bold cursor-pointer transition-colors"
              >
                {subscribed ? <CheckCircle2 className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-emerald-400 mt-1">
                Successfully subscribed to technical reports!
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} KAMA BUILDERS (PVT) LTD. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0 font-poppins uppercase tracking-wider text-[10px]">
            <a href="#" className="hover:text-gold transition-colors">Privacy Charter</a>
            <a href="#" className="hover:text-gold transition-colors">Operational Terms</a>
            <button onClick={() => setCurrentPage('admin')} className="hover:text-gold transition-colors font-bold cursor-pointer">
              Admin Area Access
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
