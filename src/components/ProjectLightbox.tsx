import React, { useState } from 'react';
import { Project } from '../types';
import { X, Calendar, MapPin, Landmark, DollarSign, Hammer, Cpu, CheckCircle2, ChevronRight, Play } from 'lucide-react';

interface ProjectLightboxProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  const [activeImage, setActiveImage] = useState(project.thumbnail);

  const images = [project.thumbnail, ...(project.project_images || [])];

  return (
    <div id="project-lightbox-overlay" className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-10">
      <div className="relative bg-navy border border-white/10 rounded-sm max-w-6xl w-full max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl animate-[scaleIn_0.3s_ease]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          id="close-lightbox-btn"
          className="absolute top-4 right-4 z-10 bg-navy hover:bg-white hover:text-navy text-gray-300 p-2.5 rounded-full transition-colors cursor-pointer border border-white/10"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 flex-grow">
          
          {/* Left Column: Image Gallery Viewer */}
          <div className="lg:col-span-7 bg-navy-dark p-6 flex flex-col justify-between border-r border-white/5">
            <div className="flex-grow flex items-center justify-center min-h-[300px] md:min-h-[400px]">
              <img
                src={activeImage}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="max-h-[50vh] max-w-full object-contain rounded-sm shadow-xl transition-all duration-300"
              />
            </div>
            
            {/* Gallery Thumbnails */}
            {images.length > 1 && (
              <div className="flex items-center space-x-3 overflow-x-auto py-4 px-2 mt-4">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(img)}
                    className={`shrink-0 w-20 h-14 rounded-sm overflow-hidden border-2 cursor-pointer transition-all ${
                      activeImage === img ? 'border-gold scale-105' : 'border-white/10 hover:border-gold/50'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Detailed Specifications */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-[9px] uppercase font-bold tracking-widest text-gold font-poppins bg-gold/10 px-2.5 py-1 rounded-sm">
                  {project.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-3 font-poppins uppercase">{project.title}</h3>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed font-inter">{project.description}</p>

              {/* Specifications Matrix */}
              <div className="border-t border-white/10 pt-4 mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5 font-poppins">
                  <Play className="h-3 w-3 text-gold shrink-0" />
                  Technical Parameters
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-navy-dark p-3 rounded-sm border border-white/5">
                    <span className="block text-[9px] text-gray-500 uppercase font-bold tracking-wider font-poppins">Client Sponsor</span>
                    <span className="text-white text-xs font-semibold truncate block mt-0.5 font-inter">{project.client}</span>
                  </div>
                  <div className="bg-navy-dark p-3 rounded-sm border border-white/5">
                    <span className="block text-[9px] text-gray-500 uppercase font-bold tracking-wider font-poppins">Physical Coordinate</span>
                    <span className="text-white text-xs font-semibold truncate block mt-0.5 font-inter">{project.location}</span>
                  </div>
                  <div className="bg-navy-dark p-3 rounded-sm border border-white/5">
                    <span className="block text-[9px] text-gray-500 uppercase font-bold tracking-wider font-poppins">Capital Allocation</span>
                    <span className="text-white text-xs font-semibold truncate block mt-0.5 font-inter">{project.budget}</span>
                  </div>
                  <div className="bg-navy-dark p-3 rounded-sm border border-white/5">
                    <span className="block text-[9px] text-gray-500 uppercase font-bold tracking-wider font-poppins">Construction Window</span>
                    <span className="text-white text-xs font-semibold truncate block mt-0.5 font-inter">{project.duration}</span>
                  </div>
                </div>
              </div>

              {/* Extra specifications array */}
              {project.specifications && project.specifications.length > 0 && (
                <div className="grid grid-cols-2 gap-4 mt-4">
                  {project.specifications.map((spec) => (
                    <div key={spec.label} className="bg-navy-dark/60 p-3 rounded-sm border border-white/5">
                      <span className="block text-[9px] text-gray-400 uppercase font-bold tracking-wider font-poppins">{spec.label}</span>
                      <span className="text-gold text-xs font-semibold block mt-0.5 font-inter">{spec.value}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Materials & Technologies Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block flex items-center gap-1 font-poppins">
                    <Cpu className="h-3 w-3 text-gold" /> Technical Tools
                  </span>
                  <ul className="space-y-1">
                    {project.technologies.map((t) => (
                      <li key={t} className="text-xs text-gray-300 flex items-center space-x-1.5 font-inter">
                        <CheckCircle2 className="h-3 w-3 text-gold shrink-0" />
                        <span className="truncate">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block flex items-center gap-1 font-poppins">
                    <Hammer className="h-3 w-3 text-gold" /> Materiality Matrix
                  </span>
                  <ul className="space-y-1">
                    {project.materials.map((m) => (
                      <li key={m} className="text-xs text-gray-300 flex items-center space-x-1.5 font-inter">
                        <CheckCircle2 className="h-3 w-3 text-gold shrink-0" />
                        <span className="truncate">{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom Status panel */}
            <div className="bg-navy-dark p-4 rounded-sm border border-white/5 flex items-center justify-between">
              <div>
                <span className="block text-[9px] text-gray-500 uppercase font-bold tracking-wider font-poppins">Commissioning Date</span>
                <span className="text-white text-xs font-semibold mt-0.5 flex items-center gap-1 font-inter">
                  <Calendar className="h-3.5 w-3.5 text-gold" />
                  {project.completion_date}
                </span>
              </div>
              <div className="text-right">
                <span className="block text-[9px] text-gray-500 uppercase font-bold tracking-wider font-poppins">Current Phase</span>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-sm inline-block mt-1 font-poppins border ${
                  project.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                  project.status === 'In Progress' ? 'bg-blue-500/10 text-blue-400 border-blue-500/30' :
                  'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
                }`}>
                  {project.status}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
