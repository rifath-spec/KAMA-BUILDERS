import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { ArrowUpRight, Award, ShieldCheck, Users, Zap } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (pageId: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const { data } = useApp();

  const hero = data?.company_info?.hero || {
    title: "ENGINEERING FUTURES WITH PRECISION & VISION",
    subtitle: "KAMA BUILDERS (PVT) LTD builds landmark commercial, heavy industrial, and critical civil infrastructure. Backed by state-of-the-art BIM modeling, world-class environmental compliance, and an unyielding commitment to occupational safety.",
    bgImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80",
    ctaPrimary: "Request Technical Proposal",
    ctaSecondary: "Explore Landmark Portfolio"
  };

  const stats = data?.company_info?.stats || [
    { label: "Active Mega Projects", value: 14, suffix: "+" },
    { label: "Completed Projects", value: 382, suffix: "" },
    { label: "Expert Civil Engineers", value: 85, suffix: "+" },
    { label: "Safe Million Hours", value: 5, suffix: "M+" }
  ];

  // Map icon index to standard company icons for aesthetic visual variance
  const getStatIcon = (index: number) => {
    switch (index) {
      case 0: return <Zap className="h-5 w-5 text-gold" />;
      case 1: return <Award className="h-5 w-5 text-gold" />;
      case 2: return <Users className="h-5 w-5 text-gold" />;
      default: return <ShieldCheck className="h-5 w-5 text-gold" />;
    }
  };

  // Ensure absolute path resolution for assets
  const finalBgImage = hero.bgImage.startsWith('/src') ? hero.bgImage.replace('/src', '') : hero.bgImage;

  return (
    <section id="homepage-hero" className="relative min-h-screen flex flex-col justify-center bg-navy overflow-hidden pt-20">
      {/* Background Image with Deep Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={finalBgImage}
          alt="Heavy Industrial Structural Engineering Site"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-20 object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy-dark/65" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-dark to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex-grow flex flex-col justify-center text-left">
        <div className="max-w-4xl space-y-6">
          {/* Animated Enterprise Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2.5 bg-gold/10 border border-gold/30 px-3.5 py-1.5 rounded-full"
          >
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-xs font-bold font-mono text-gold uppercase tracking-widest">
              LOD 500 BIM Certified General Contractor
            </span>
          </motion.div>

          {/* Premium Tagline */}
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-poppins tracking-tight text-white leading-[1.1] uppercase"
          >
            {hero.title}
          </motion.h1>

          {/* Core Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl font-inter"
          >
            {hero.subtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <button
              onClick={() => onNavigate('quote')}
              className="bg-gold hover:bg-white text-navy px-8 py-4 rounded-sm font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl shadow-gold/10 flex items-center gap-2 cursor-pointer font-poppins"
            >
              {hero.ctaPrimary}
              <ArrowUpRight className="h-5 w-5" />
            </button>
            <button
              onClick={() => onNavigate('projects')}
              className="bg-transparent hover:border-gold border border-white/30 text-white px-8 py-4 rounded-sm font-bold text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer font-poppins"
            >
              {hero.ctaSecondary}
            </button>
          </motion.div>
        </div>

        {/* Floating Metrics Section */}
        <div className="mt-16 md:mt-24 border-t border-white/10 pt-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 + index * 0.1 }}
                className="bg-navy-dark/40 backdrop-blur-sm border border-white/5 p-5 rounded-sm hover:bg-navy-dark/70 hover:border-gold/30 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400 group-hover:text-gold transition-colors font-poppins">
                    {stat.label}
                  </span>
                  <div className="p-1.5 bg-white/5 rounded-sm">
                    {getStatIcon(index)}
                  </div>
                </div>
                <div className="flex items-baseline space-x-1">
                  <span className="text-3xl md:text-4xl font-bold text-white tracking-tight font-poppins">
                    {stat.value}
                  </span>
                  <span className="text-xl font-bold text-gold font-poppins">
                    {stat.suffix}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
