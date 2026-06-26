import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, Users, FileText, PhoneCall, Briefcase, Plus, Edit2, Trash2, 
  Settings, LogOut, CheckCircle2, ChevronRight, Download, Eye, FileSpreadsheet, 
  FolderOpen, Landmark, MessageSquare, ShieldAlert, Star, TrendingUp, AlertTriangle, HelpCircle
} from 'lucide-react';
import { Project, Service, Blog, Career, Testimonial, CompanyInfo } from '../types';

export default function AdminDashboard() {
  const { 
    data, loading, logoutAdmin, adminUser,
    createProject, updateProject, deleteProject,
    createService, updateService, deleteService,
    createBlog, updateBlog, deleteBlog,
    createCareer, updateCareer, deleteCareer,
    updateApplicationStatus, deleteApplication,
    deleteContactMessage, updateQuoteStatus, deleteQuoteRequest,
    createTestimonial, updateTestimonial, deleteTestimonial,
    updateCompanyInfo
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'services' | 'blogs' | 'careers' | 'quotes' | 'applications' | 'messages' | 'testimonials' | 'company'>('overview');
  const [editingId, setEditingId] = useState<string | null>(null);

  // States for general forms
  const [projectForm, setProjectForm] = useState<Partial<Project>>({});
  const [serviceForm, setServiceForm] = useState<Partial<Service>>({});
  const [blogForm, setBlogForm] = useState<Partial<Blog>>({});
  const [careerForm, setCareerForm] = useState<Partial<Career>>({});
  const [testimonialForm, setTestimonialForm] = useState<Partial<Testimonial>>({});
  const [companyForm, setCompanyForm] = useState<Partial<CompanyInfo>>({});

  const [showAddForm, setShowAddForm] = useState(false);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 text-center text-red-400">
        Enterprise dataset state is not synchronized.
      </div>
    );
  }

  // --- Export CSV helper ---
  const exportQuotesToCSV = () => {
    const quotes = data.quote_requests || [];
    if (quotes.length === 0) return;
    const headers = ['ID', 'Name', 'Company', 'Email', 'Phone', 'Project Type', 'Location', 'Budget', 'Timeline', 'Status', 'Date'];
    const rows = quotes.map(q => [
      q.id,
      `"${q.name}"`,
      `"${q.company}"`,
      q.email,
      `"${q.phone}"`,
      `"${q.project_type}"`,
      `"${q.location}"`,
      `"${q.budget}"`,
      `"${q.timeline}"`,
      q.status,
      q.created_at
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `apex_quote_requests_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- Projects Actions ---
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: projectForm.title || 'New Landmark',
      slug: (projectForm.title || '').toLowerCase().replace(/ /g, '-'),
      category: projectForm.category || 'Commercial',
      client: projectForm.client || 'Kama Client',
      location: projectForm.location || 'Metropolis',
      budget: projectForm.budget || '$1,000,000',
      duration: projectForm.duration || '12 Months',
      status: projectForm.status || 'Planning',
      completion_date: projectForm.completion_date || '2026-12-30',
      description: projectForm.description || 'Full description of construction works...',
      thumbnail: projectForm.thumbnail || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      project_images: projectForm.project_images || [],
      technologies: projectForm.technologies || ['BIM Modeling', 'Structural Engineering'],
      materials: projectForm.materials || ['Concrete', 'Steel'],
      specifications: projectForm.specifications || [{ label: 'Height', value: '50 Meters' }]
    };

    if (editingId) {
      await updateProject(editingId, payload);
    } else {
      await createProject(payload);
    }
    setEditingId(null);
    setShowAddForm(false);
    setProjectForm({});
  };

  // --- Services Actions ---
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: serviceForm.title || 'New Service',
      slug: (serviceForm.title || '').toLowerCase().replace(/ /g, '-'),
      icon: serviceForm.icon || 'Building2',
      description: serviceForm.description || 'Expert engineering program description...',
      cover_image: serviceForm.cover_image || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
      benefits: serviceForm.benefits || ['Guaranteed structural safety', 'Cost-effective scheduling'],
      process: serviceForm.process || [{ step: 1, title: 'Evaluation', desc: 'Detailed site inspection and budget forecast.' }],
      gallery: serviceForm.gallery || [],
      faqs: serviceForm.faqs || [{ question: 'What is the duration?', answer: 'Varies on contract parameters.' }]
    };

    if (editingId) {
      await updateService(editingId, payload);
    } else {
      await createService(payload);
    }
    setEditingId(null);
    setShowAddForm(false);
    setServiceForm({});
  };

  // --- Blogs Actions ---
  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: blogForm.title || 'New Insight Article',
      slug: (blogForm.title || '').toLowerCase().replace(/ /g, '-'),
      cover_image: blogForm.cover_image || 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1200&q=80',
      content: blogForm.content || 'Detailed whitepaper content describing modern innovations...',
      author: blogForm.author || 'Senior Partner',
      category: blogForm.category || 'General',
      tags: blogForm.tags || ['Innovation', 'Sustainability']
    };

    if (editingId) {
      await updateBlog(editingId, payload);
    } else {
      await createBlog(payload);
    }
    setEditingId(null);
    setShowAddForm(false);
    setBlogForm({});
  };

  // --- Careers Actions ---
  const handleSaveCareer = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: careerForm.title || 'Structural Associate',
      department: careerForm.department || 'Operations',
      location: careerForm.location || 'Headquarters',
      salary: careerForm.salary || 'Competitive Package',
      description: careerForm.description || 'Full scope of duties...',
      status: careerForm.status || 'Active',
      requirements: careerForm.requirements || ['Degree in Civil Engineering', 'PE certification license'],
      benefits: careerForm.benefits || ['Health cover', 'Matched 401k vesting']
    };

    if (editingId) {
      await updateCareer(editingId, payload);
    } else {
      await createCareer(payload);
    }
    setEditingId(null);
    setShowAddForm(false);
    setCareerForm({});
  };

  // --- Testimonials Actions ---
  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: testimonialForm.name || 'Jane Doe',
      company: testimonialForm.company || 'Enterprise Partner',
      designation: testimonialForm.designation || 'Project Coordinator',
      rating: Number(testimonialForm.rating) || 5,
      review: testimonialForm.review || 'Exceptional craftsmanship and project accountability throughout.',
      photo: testimonialForm.photo || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
      project: testimonialForm.project || 'General Contract'
    };

    if (editingId) {
      await updateTestimonial(editingId, payload);
    } else {
      await createTestimonial(payload);
    }
    setEditingId(null);
    setShowAddForm(false);
    setTestimonialForm({});
  };

  // --- Company Settings Actions ---
  const handleSaveCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...data.company_info,
      address: companyForm.address || data.company_info.address,
      phone: companyForm.phone || data.company_info.phone,
      email: companyForm.email || data.company_info.email,
      whatsapp: companyForm.whatsapp || data.company_info.whatsapp,
      socialLinks: {
        ...data.company_info.socialLinks,
        ...companyForm.socialLinks
      },
      seo: {
        ...data.company_info.seo,
        ...companyForm.seo
      }
    };
    await updateCompanyInfo(payload);
    setEditingId(null);
  };

  return (
    <div id="admin-dashboard-root" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Sidebar Navigation */}
      <div className="lg:col-span-3 space-y-2 bg-navy border border-white/10 p-4 rounded-sm shrink-0 h-fit">
        <div className="pb-4 border-b border-white/10 mb-4 text-left">
          <span className="text-[10px] uppercase font-poppins font-bold text-gold block">Secured Portal</span>
          <h3 className="text-sm font-bold text-white mt-0.5 truncate font-poppins uppercase">{adminUser?.name || 'Administrator'}</h3>
          <span className="text-xs text-gray-400 block font-inter">{adminUser?.email || 'admin@apex.com'}</span>
        </div>

        <div className="space-y-1">
          <button
            onClick={() => { setActiveTab('overview'); setShowAddForm(false); setEditingId(null); }}
            className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-sm cursor-pointer transition-colors font-poppins uppercase tracking-wider ${
              activeTab === 'overview' ? 'bg-gold text-navy font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => { setActiveTab('projects'); setShowAddForm(false); setEditingId(null); }}
            className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-sm cursor-pointer transition-colors font-poppins uppercase tracking-wider ${
              activeTab === 'projects' ? 'bg-gold text-navy font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
             Landmark Projects ({data.projects.length})
          </button>
          <button
            onClick={() => { setActiveTab('services'); setShowAddForm(false); setEditingId(null); }}
            className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-sm cursor-pointer transition-colors font-poppins uppercase tracking-wider ${
              activeTab === 'services' ? 'bg-gold text-navy font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            Core Services ({data.services.length})
          </button>
          <button
            onClick={() => { setActiveTab('blogs'); setShowAddForm(false); setEditingId(null); }}
            className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-sm cursor-pointer transition-colors font-poppins uppercase tracking-wider ${
              activeTab === 'blogs' ? 'bg-gold text-navy font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            Technical Blogs ({data.blogs.length})
          </button>
          <button
            onClick={() => { setActiveTab('careers'); setShowAddForm(false); setEditingId(null); }}
            className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-sm cursor-pointer transition-colors font-poppins uppercase tracking-wider ${
              activeTab === 'careers' ? 'bg-gold text-navy font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            Careers & Jobs ({data.careers.length})
          </button>
          <button
            onClick={() => { setActiveTab('quotes'); setShowAddForm(false); setEditingId(null); }}
            className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-sm cursor-pointer transition-colors font-poppins uppercase tracking-wider ${
              activeTab === 'quotes' ? 'bg-gold text-navy font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            RFQ Quotes ({data.quote_requests.length})
          </button>
          <button
            onClick={() => { setActiveTab('applications'); setShowAddForm(false); setEditingId(null); }}
            className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-sm cursor-pointer transition-colors font-poppins uppercase tracking-wider ${
              activeTab === 'applications' ? 'bg-gold text-navy font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            Applications ({data.applications.length})
          </button>
          <button
            onClick={() => { setActiveTab('messages'); setShowAddForm(false); setEditingId(null); }}
            className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-sm cursor-pointer transition-colors font-poppins uppercase tracking-wider ${
              activeTab === 'messages' ? 'bg-gold text-navy font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            Messages ({data.contact_messages.length})
          </button>
          <button
            onClick={() => { setActiveTab('testimonials'); setShowAddForm(false); setEditingId(null); }}
            className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-sm cursor-pointer transition-colors font-poppins uppercase tracking-wider ${
              activeTab === 'testimonials' ? 'bg-gold text-navy font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            Testimonials ({data.testimonials.length})
          </button>
          <button
            onClick={() => { setActiveTab('company'); setShowAddForm(false); setEditingId(null); setCompanyForm(data.company_info); }}
            className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-sm cursor-pointer transition-colors font-poppins uppercase tracking-wider ${
              activeTab === 'company' ? 'bg-gold text-navy font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            Company Profile & SEO
          </button>
        </div>
      </div>

      {/* Main Panel Content */}
      <div className="lg:col-span-9 bg-navy border border-white/10 p-6 sm:p-8 rounded-sm text-left space-y-6">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div id="admin-tab-overview" className="space-y-8 animate-[fadeIn_0.3s_ease]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">Administrative Snapshot</h3>
              <span className="text-xs font-mono text-slate-500">Live Server Connected</span>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850">
                <span className="block text-[10px] text-slate-500 uppercase font-bold">Unreviewed RFQs</span>
                <span className="text-white text-2xl font-bold block mt-1">
                  {data.quote_requests.filter(q => q.status === 'Pending').length}
                </span>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850">
                <span className="block text-[10px] text-slate-500 uppercase font-bold">Job Applicants</span>
                <span className="text-white text-2xl font-bold block mt-1">
                  {data.applications.length}
                </span>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850">
                <span className="block text-[10px] text-slate-500 uppercase font-bold">Landmark Works</span>
                <span className="text-white text-2xl font-bold block mt-1">
                  {data.projects.length}
                </span>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850">
                <span className="block text-[10px] text-slate-500 uppercase font-bold">Active Inquiries</span>
                <span className="text-white text-2xl font-bold block mt-1">
                  {data.contact_messages.length}
                </span>
              </div>
            </div>

            {/* Recent Quotes */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <TrendingUp className="h-4 w-4 text-amber-500" /> Recent Quotation Requests
                </h4>
                <button onClick={() => setActiveTab('quotes')} className="text-xs font-semibold text-amber-500 hover:underline">
                  Manage all
                </button>
              </div>
              <div className="space-y-2">
                {data.quote_requests.slice(0, 3).map((q) => (
                  <div key={q.id} className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white text-sm">{q.name}</span>
                      <span className="text-slate-400 block">{q.company} • {q.project_type}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-amber-500 font-bold block">{q.budget}</span>
                      <span className="text-[10px] text-slate-500">{q.created_at.slice(0, 10)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Messages */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare className="h-4 w-4 text-amber-500" /> Recent Contact Messages
                </h4>
                <button onClick={() => setActiveTab('messages')} className="text-xs font-semibold text-amber-500 hover:underline">
                  Manage all
                </button>
              </div>
              <div className="space-y-2">
                {data.contact_messages.slice(0, 2).map((m) => (
                  <div key={m.id} className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{m.name} ({m.email})</span>
                      <span className="text-[10px] text-slate-500">{m.created_at.slice(0, 10)}</span>
                    </div>
                    <p className="text-slate-400 italic">"{m.message}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROJECTS CRUD */}
        {activeTab === 'projects' && (
          <div id="admin-tab-projects" className="space-y-6 animate-[fadeIn_0.3s_ease]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">Landmark Projects Administration</h3>
              {!showAddForm && (
                <button
                  onClick={() => { setShowAddForm(true); setEditingId(null); setProjectForm({}); }}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider px-3 py-2 rounded flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add Project
                </button>
              )}
            </div>

            {showAddForm ? (
              <form onSubmit={handleSaveProject} className="space-y-4 bg-slate-950 p-5 rounded-lg border border-slate-800">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                  {editingId ? 'Edit Project parameters' : 'New Project Record'}
                </h4>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Project Title</label>
                    <input
                      type="text"
                      required
                      value={projectForm.title || ''}
                      onChange={e => setProjectForm({ ...projectForm, title: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                      placeholder="The KAMA Tower"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Category</label>
                    <select
                      value={projectForm.category || 'Commercial'}
                      onChange={e => setProjectForm({ ...projectForm, category: e.target.value as any })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    >
                      <option value="Commercial">Commercial</option>
                      <option value="Residential">Residential</option>
                      <option value="Industrial">Industrial</option>
                      <option value="Factories">Factories</option>
                      <option value="Bridges">Bridges</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Client</label>
                    <input
                      type="text"
                      value={projectForm.client || ''}
                      onChange={e => setProjectForm({ ...projectForm, client: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                      placeholder="Entity / Sponsor"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Location</label>
                    <input
                      type="text"
                      value={projectForm.location || ''}
                      onChange={e => setProjectForm({ ...projectForm, location: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                      placeholder="City, Coordinates"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Budget</label>
                    <input
                      type="text"
                      value={projectForm.budget || ''}
                      onChange={e => setProjectForm({ ...projectForm, budget: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                      placeholder="$24,000,000"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Duration</label>
                    <input
                      type="text"
                      value={projectForm.duration || ''}
                      onChange={e => setProjectForm({ ...projectForm, duration: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                      placeholder="18 Months"
                    />
                  </div>
                  <div className="space-y-1 col-span-2">
                    <label className="text-slate-400 block font-bold">Description</label>
                    <textarea
                      rows={3}
                      value={projectForm.description || ''}
                      onChange={e => setProjectForm({ ...projectForm, description: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="bg-slate-800 hover:bg-slate-750 text-slate-300 font-semibold px-4 py-2 rounded text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold uppercase tracking-wider px-4 py-2 rounded text-xs cursor-pointer"
                  >
                    Save Project
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-2">
                {data.projects.map((proj) => (
                  <div key={proj.id} className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white text-sm">{proj.title}</span>
                      <span className="text-slate-500 block">{proj.category} • {proj.location} • {proj.budget}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setEditingId(proj.id);
                          setProjectForm(proj);
                          setShowAddForm(true);
                        }}
                        className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded text-amber-500 cursor-pointer"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm('Delete this project record permanently?')) {
                            await deleteProject(proj.id);
                          }
                        }}
                        className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded text-red-500 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SERVICES CRUD */}
        {activeTab === 'services' && (
          <div id="admin-tab-services" className="space-y-6 animate-[fadeIn_0.3s_ease]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">Core Services Administration</h3>
              {!showAddForm && (
                <button
                  onClick={() => { setShowAddForm(true); setEditingId(null); setServiceForm({}); }}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider px-3 py-2 rounded flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add Service
                </button>
              )}
            </div>

            {showAddForm ? (
              <form onSubmit={handleSaveService} className="space-y-4 bg-slate-950 p-5 rounded-lg border border-slate-800">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                  {editingId ? 'Edit Service parameters' : 'New Service Program'}
                </h4>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Service Title</label>
                    <input
                      type="text"
                      required
                      value={serviceForm.title || ''}
                      onChange={e => setServiceForm({ ...serviceForm, title: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                      placeholder="Heavy Civil Infrastructure"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Lucide Icon Name</label>
                    <input
                      type="text"
                      value={serviceForm.icon || 'Building2'}
                      onChange={e => setServiceForm({ ...serviceForm, icon: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                      placeholder="Building2, Factory, Milestone"
                    />
                  </div>
                  <div className="space-y-1 col-span-2">
                    <label className="text-slate-400 block font-bold">Description</label>
                    <textarea
                      rows={3}
                      value={serviceForm.description || ''}
                      onChange={e => setServiceForm({ ...serviceForm, description: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="bg-slate-800 hover:bg-slate-750 text-slate-300 font-semibold px-4 py-2 rounded text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold uppercase tracking-wider px-4 py-2 rounded text-xs cursor-pointer"
                  >
                    Save Service
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-2">
                {data.services.map((serv) => (
                  <div key={serv.id} className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white text-sm">{serv.title}</span>
                      <span className="text-slate-500 block truncate max-w-md">{serv.description}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setEditingId(serv.id);
                          setServiceForm(serv);
                          setShowAddForm(true);
                        }}
                        className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded text-amber-500 cursor-pointer"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm('Delete this service program permanently?')) {
                            await deleteService(serv.id);
                          }
                        }}
                        className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded text-red-500 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: BLOGS CRUD */}
        {activeTab === 'blogs' && (
          <div id="admin-tab-blogs" className="space-y-6 animate-[fadeIn_0.3s_ease]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">Technical Insight Blogs</h3>
              {!showAddForm && (
                <button
                  onClick={() => { setShowAddForm(true); setEditingId(null); setBlogForm({}); }}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider px-3 py-2 rounded flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add Article
                </button>
              )}
            </div>

            {showAddForm ? (
              <form onSubmit={handleSaveBlog} className="space-y-4 bg-slate-950 p-5 rounded-lg border border-slate-800">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                  {editingId ? 'Edit Article parameters' : 'New Insight Article'}
                </h4>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1 col-span-2">
                    <label className="text-slate-400 block font-bold">Article Title</label>
                    <input
                      type="text"
                      required
                      value={blogForm.title || ''}
                      onChange={e => setBlogForm({ ...blogForm, title: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                      placeholder="Sustainable Materials Innovation"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Author</label>
                    <input
                      type="text"
                      value={blogForm.author || ''}
                      onChange={e => setBlogForm({ ...blogForm, author: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Category</label>
                    <input
                      type="text"
                      value={blogForm.category || ''}
                      onChange={e => setBlogForm({ ...blogForm, category: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div className="space-y-1 col-span-2">
                    <label className="text-slate-400 block font-bold">Content</label>
                    <textarea
                      rows={6}
                      value={blogForm.content || ''}
                      onChange={e => setBlogForm({ ...blogForm, content: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white font-mono"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="bg-slate-800 hover:bg-slate-750 text-slate-300 font-semibold px-4 py-2 rounded text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold uppercase tracking-wider px-4 py-2 rounded text-xs cursor-pointer"
                  >
                    Save Article
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-2">
                {data.blogs.map((b) => (
                  <div key={b.id} className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white text-sm">{b.title}</span>
                      <span className="text-slate-500 block">Author: {b.author} • Category: {b.category} • Date: {b.created_at.slice(0, 10)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setEditingId(b.id);
                          setBlogForm(b);
                          setShowAddForm(true);
                        }}
                        className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded text-amber-500 cursor-pointer"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm('Delete this article record permanently?')) {
                            await deleteBlog(b.id);
                          }
                        }}
                        className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded text-red-500 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: CAREERS CRUD */}
        {activeTab === 'careers' && (
          <div id="admin-tab-careers" className="space-y-6 animate-[fadeIn_0.3s_ease]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">Careers & Job Openings</h3>
              {!showAddForm && (
                <button
                  onClick={() => { setShowAddForm(true); setEditingId(null); setCareerForm({}); }}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider px-3 py-2 rounded flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add Opening
                </button>
              )}
            </div>

            {showAddForm ? (
              <form onSubmit={handleSaveCareer} className="space-y-4 bg-slate-950 p-5 rounded-lg border border-slate-800">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                  {editingId ? 'Edit Career Parameters' : 'New Job Opening'}
                </h4>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Position Title</label>
                    <input
                      type="text"
                      required
                      value={careerForm.title || ''}
                      onChange={e => setCareerForm({ ...careerForm, title: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                      placeholder="Senior MEP Engineer"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Department</label>
                    <input
                      type="text"
                      value={careerForm.department || ''}
                      onChange={e => setCareerForm({ ...careerForm, department: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Physical Location</label>
                    <input
                      type="text"
                      value={careerForm.location || ''}
                      onChange={e => setCareerForm({ ...careerForm, location: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Capital Range (Salary)</label>
                    <input
                      type="text"
                      value={careerForm.salary || ''}
                      onChange={e => setCareerForm({ ...careerForm, salary: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div className="space-y-1 col-span-2">
                    <label className="text-slate-400 block font-bold">Description Summary</label>
                    <textarea
                      rows={3}
                      value={careerForm.description || ''}
                      onChange={e => setCareerForm({ ...careerForm, description: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="bg-slate-800 hover:bg-slate-750 text-slate-300 font-semibold px-4 py-2 rounded text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold uppercase tracking-wider px-4 py-2 rounded text-xs cursor-pointer"
                  >
                    Save Career Opening
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-2">
                {data.careers.map((c) => (
                  <div key={c.id} className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white text-sm">{c.title}</span>
                      <span className="text-slate-500 block">{c.department} • {c.location} • {c.salary}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setEditingId(c.id);
                          setCareerForm(c);
                          setShowAddForm(true);
                        }}
                        className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded text-amber-500 cursor-pointer"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm('Delete this career post permanently?')) {
                            await deleteCareer(c.id);
                          }
                        }}
                        className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded text-red-500 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: RFQ QUOTES VIEW */}
        {activeTab === 'quotes' && (
          <div id="admin-tab-quotes" className="space-y-6 animate-[fadeIn_0.3s_ease]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">Quotation Requests Portfolio</h3>
              <button
                onClick={exportQuotesToCSV}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider px-3.5 py-2 rounded flex items-center gap-1.5 cursor-pointer shadow-lg"
              >
                <FileSpreadsheet className="h-4.5 w-4.5" /> Export as CSV
              </button>
            </div>

            <div className="space-y-3">
              {data.quote_requests.map((q) => (
                <div key={q.id} className="bg-slate-950 p-5 rounded-xl border border-slate-850 space-y-3 text-xs">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">{q.name}</h4>
                      <p className="text-slate-400 mt-0.5">{q.company} • {q.email} • {q.phone}</p>
                    </div>
                    <span className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full ${
                      q.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                      q.status === 'Declined' ? 'bg-red-500/10 text-red-400 border border-red-500/30' :
                      q.status === 'Reviewed' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30' :
                      'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}>
                      {q.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-900 p-3 rounded-lg text-[11px] border border-slate-850">
                    <div>
                      <span className="text-slate-500 block uppercase font-bold">Project Class</span>
                      <span className="text-slate-300 font-semibold">{q.project_type}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block uppercase font-bold">Site Location</span>
                      <span className="text-slate-300 font-semibold">{q.location}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block uppercase font-bold">Capital Allocation</span>
                      <span className="text-amber-400 font-bold">{q.budget}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block uppercase font-bold">Timeframe</span>
                      <span className="text-slate-300 font-semibold">{q.timeline}</span>
                    </div>
                  </div>

                  <div className="bg-slate-900/60 p-3 rounded border border-slate-850/50">
                    <span className="text-slate-500 block uppercase font-bold mb-1">Scope Request:</span>
                    <p className="text-slate-300 leading-relaxed font-mono text-[11px]">"{q.message}"</p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-900 pt-3">
                    <span className="text-[10px] text-slate-500 font-mono">ID: {q.id} • Posted: {q.created_at.slice(0, 10)}</span>
                    <div className="flex items-center space-x-2">
                      <select
                        value={q.status}
                        onChange={async (e) => {
                          await updateQuoteStatus(q.id, e.target.value as any);
                        }}
                        className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded px-2 py-1 focus:outline-none focus:border-amber-500"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Reviewed">Reviewed</option>
                        <option value="Approved">Approved</option>
                        <option value="Declined">Declined</option>
                      </select>
                      <button
                        onClick={async () => {
                          if (confirm('Delete this RFQ quote query permanently?')) {
                            await deleteQuoteRequest(q.id);
                          }
                        }}
                        className="p-1 bg-red-950/20 text-red-500 hover:bg-red-950/40 border border-red-500/20 rounded cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: APPLICATIONS */}
        {activeTab === 'applications' && (
          <div id="admin-tab-applications" className="space-y-6 animate-[fadeIn_0.3s_ease]">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">Employment Applications</h3>
            </div>

            <div className="space-y-3">
              {data.applications.map((app) => {
                const career = data.careers.find(c => c.id === app.career_id);
                return (
                  <div key={app.id} className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-3 text-xs">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">{app.name}</h4>
                        <span className="text-slate-400 block mt-0.5">Applied For: {career?.title || 'General Opening'}</span>
                        <span className="text-slate-500 block">{app.email} • {app.phone}</span>
                      </div>
                      <span className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full ${
                        app.status === 'Reviewed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                        app.status === 'Rejected' ? 'bg-red-500/10 text-red-400 border border-red-500/30' :
                        'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                      }`}>
                        {app.status}
                      </span>
                    </div>

                    <div className="bg-slate-900 p-3 rounded-lg border border-slate-850 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <FolderOpen className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                        <span className="font-semibold text-slate-300 font-mono truncate max-w-[250px]">{app.resume}</span>
                      </div>
                      <a
                        href="#"
                        onClick={(e) => { e.preventDefault(); alert(`Simulated document view for ${app.resume}. Documents stored securely.`); }}
                        className="text-amber-500 hover:underline hover:text-amber-400 font-bold"
                      >
                        Download PDF
                      </a>
                    </div>

                    {app.cover_letter && (
                      <p className="bg-slate-900/40 p-2.5 rounded border border-slate-850 text-slate-400 italic">
                        "{app.cover_letter}"
                      </p>
                    )}

                    <div className="flex items-center justify-between border-t border-slate-900 pt-3">
                      <span className="text-[10px] text-slate-500">Submitted: {app.created_at.slice(0, 10)}</span>
                      <div className="flex items-center space-x-2">
                        <select
                          value={app.status}
                          onChange={async (e) => {
                            await updateApplicationStatus(app.id, e.target.value as any);
                          }}
                          className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded px-2 py-1 focus:outline-none"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Reviewed">Reviewed</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                        <button
                          onClick={async () => {
                            if (confirm('Delete this employment application record?')) {
                              await deleteApplication(app.id);
                            }
                          }}
                          className="p-1 bg-slate-900 hover:bg-slate-800 text-red-500 rounded cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 8: MESSAGES */}
        {activeTab === 'messages' && (
          <div id="admin-tab-messages" className="space-y-6 animate-[fadeIn_0.3s_ease]">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">Direct Message Center</h3>
            </div>

            <div className="space-y-3">
              {data.contact_messages.map((m) => (
                <div key={m.id} className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-3 text-xs">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">{m.name}</h4>
                      <p className="text-slate-400">{m.email} • {m.phone}</p>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">{m.created_at.slice(0, 10)}</span>
                  </div>

                  <p className="bg-slate-900 p-3 rounded border border-slate-850 text-slate-300 italic leading-relaxed">
                    "{m.message}"
                  </p>

                  <div className="flex justify-end pt-1">
                    <button
                      onClick={async () => {
                        if (confirm('Delete this message permanently?')) {
                          await deleteContactMessage(m.id);
                        }
                      }}
                      className="text-red-500 hover:text-red-400 font-semibold cursor-pointer flex items-center gap-1"
                    >
                      <Trash2 className="h-4 w-4" /> Delete record
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 9: TESTIMONIALS */}
        {activeTab === 'testimonials' && (
          <div id="admin-tab-testimonials" className="space-y-6 animate-[fadeIn_0.3s_ease]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">Client Testimonials Administration</h3>
              {!showAddForm && (
                <button
                  onClick={() => { setShowAddForm(true); setEditingId(null); setTestimonialForm({}); }}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider px-3 py-2 rounded flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add Testimonial
                </button>
              )}
            </div>

            {showAddForm ? (
              <form onSubmit={handleSaveTestimonial} className="space-y-4 bg-slate-950 p-5 rounded-lg border border-slate-800">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                  {editingId ? 'Edit Testimonial Parameters' : 'New Client Review'}
                </h4>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Client Name</label>
                    <input
                      type="text"
                      required
                      value={testimonialForm.name || ''}
                      onChange={e => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Company</label>
                    <input
                      type="text"
                      value={testimonialForm.company || ''}
                      onChange={e => setTestimonialForm({ ...testimonialForm, company: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Designation (Title)</label>
                    <input
                      type="text"
                      value={testimonialForm.designation || ''}
                      onChange={e => setTestimonialForm({ ...testimonialForm, designation: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Rating (1-5)</label>
                    <select
                      value={testimonialForm.rating || 5}
                      onChange={e => setTestimonialForm({ ...testimonialForm, rating: Number(e.target.value) })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    >
                      <option value={5}>5 Stars</option>
                      <option value={4}>4 Stars</option>
                      <option value={3}>3 Stars</option>
                    </select>
                  </div>
                  <div className="space-y-1 col-span-2">
                    <label className="text-slate-400 block font-bold">Testimonial Review</label>
                    <textarea
                      rows={3}
                      value={testimonialForm.review || ''}
                      onChange={e => setTestimonialForm({ ...testimonialForm, review: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="bg-slate-800 hover:bg-slate-750 text-slate-300 font-semibold px-4 py-2 rounded text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold uppercase tracking-wider px-4 py-2 rounded text-xs cursor-pointer"
                  >
                    Save Testimonial
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-2">
                {data.testimonials.map((t) => (
                  <div key={t.id} className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white text-sm">{t.name}</span>
                      <span className="text-slate-500 block">{t.company} • {t.designation} • {t.rating} Stars</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setEditingId(t.id);
                          setTestimonialForm(t);
                          setShowAddForm(true);
                        }}
                        className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded text-amber-500 cursor-pointer"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm('Delete this client testimonial?')) {
                            await deleteTestimonial(t.id);
                          }
                        }}
                        className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded text-red-500 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 10: COMPANY PROFILE & SEO */}
        {activeTab === 'company' && (
          <div id="admin-tab-company" className="space-y-6 animate-[fadeIn_0.3s_ease]">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">Company Profile & Meta SEO Engine</h3>
            </div>

            <form onSubmit={handleSaveCompany} className="space-y-5 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-400 block font-bold">HQ Office Address</label>
                  <input
                    type="text"
                    required
                    value={companyForm.address || ''}
                    onChange={e => setCompanyForm({ ...companyForm, address: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 block font-bold">Contact Email</label>
                  <input
                    type="email"
                    required
                    value={companyForm.email || ''}
                    onChange={e => setCompanyForm({ ...companyForm, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 block font-bold">HQ Phone</label>
                  <input
                    type="text"
                    required
                    value={companyForm.phone || ''}
                    onChange={e => setCompanyForm({ ...companyForm, phone: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 block font-bold">WhatsApp Direct</label>
                  <input
                    type="text"
                    required
                    value={companyForm.whatsapp || ''}
                    onChange={e => setCompanyForm({ ...companyForm, whatsapp: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white"
                  />
                </div>
              </div>

              {/* SEO Configurations */}
              <div className="border-t border-slate-800 pt-4 space-y-4">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1">
                  <Settings className="h-4 w-4 text-amber-500" /> SEO Configuration (Meta Tags)
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Homepage Title Tag</label>
                    <input
                      type="text"
                      value={companyForm.seo?.metaTitle || ''}
                      onChange={e => setCompanyForm({
                        ...companyForm,
                        seo: { ...(companyForm.seo || {}), metaTitle: e.target.value } as any
                      })}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 block font-bold">Meta Description</label>
                    <textarea
                      rows={2}
                      value={companyForm.seo?.metaDescription || ''}
                      onChange={e => setCompanyForm({
                        ...companyForm,
                        seo: { ...(companyForm.seo || {}), metaDescription: e.target.value } as any
                      })}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold uppercase tracking-wider px-5 py-3 rounded text-xs cursor-pointer shadow-lg transition-all"
                >
                  Save Profile Settings
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
