import React, { createContext, useContext, useState, useEffect } from 'react';
import { DatabaseSchema, Project, Service, Blog, Career, Application, ContactMessage, QuoteRequest, Testimonial, CompanyInfo } from '../types';

interface AppContextType {
  data: DatabaseSchema | null;
  loading: boolean;
  error: string | null;
  adminUser: { email: string; name: string; role: string } | null;
  loginAdmin: (email: string, password: string) => Promise<boolean>;
  logoutAdmin: () => void;
  
  // Projects
  createProject: (project: Omit<Project, 'id' | 'created_at'>) => Promise<boolean>;
  updateProject: (id: string, project: Partial<Project>) => Promise<boolean>;
  deleteProject: (id: string) => Promise<boolean>;
  
  // Services
  createService: (service: Omit<Service, 'id'>) => Promise<boolean>;
  updateService: (id: string, service: Partial<Service>) => Promise<boolean>;
  deleteService: (id: string) => Promise<boolean>;
  
  // Blogs
  createBlog: (blog: Omit<Blog, 'id' | 'created_at'>) => Promise<boolean>;
  updateBlog: (id: string, blog: Partial<Blog>) => Promise<boolean>;
  deleteBlog: (id: string) => Promise<boolean>;
  
  // Careers
  createCareer: (career: Omit<Career, 'id'>) => Promise<boolean>;
  updateCareer: (id: string, career: Partial<Career>) => Promise<boolean>;
  deleteCareer: (id: string) => Promise<boolean>;
  
  // Applications
  submitApplication: (app: Omit<Application, 'id' | 'created_at' | 'status'>) => Promise<boolean>;
  updateApplicationStatus: (id: string, status: 'Pending' | 'Reviewed' | 'Rejected') => Promise<boolean>;
  deleteApplication: (id: string) => Promise<boolean>;
  
  // Contact Messages
  submitContactMessage: (msg: Omit<ContactMessage, 'id' | 'created_at'>) => Promise<boolean>;
  deleteContactMessage: (id: string) => Promise<boolean>;
  
  // Quote Requests
  submitQuoteRequest: (quote: Omit<QuoteRequest, 'id' | 'created_at' | 'status'>) => Promise<boolean>;
  updateQuoteStatus: (id: string, status: 'Pending' | 'Reviewed' | 'Approved' | 'Declined') => Promise<boolean>;
  deleteQuoteRequest: (id: string) => Promise<boolean>;

  // Testimonials
  createTestimonial: (test: Omit<Testimonial, 'id'>) => Promise<boolean>;
  updateTestimonial: (id: string, test: Partial<Testimonial>) => Promise<boolean>;
  deleteTestimonial: (id: string) => Promise<boolean>;

  // Company Info & Content Edits
  updateCompanyInfo: (info: Partial<CompanyInfo>) => Promise<boolean>;
  
  // Utility Refresh
  refreshData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<DatabaseSchema | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<{ email: string; name: string; role: string } | null>(null);

  // Check if admin session in localStorage
  useEffect(() => {
    const savedAdmin = localStorage.getItem('apex_admin_session');
    if (savedAdmin) {
      try {
        setAdminUser(JSON.parse(savedAdmin));
      } catch (e) {
        localStorage.removeItem('apex_admin_session');
      }
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/db');
      if (!res.ok) {
        throw new Error('Could not fetch enterprise dataset');
      }
      const json = await res.json();
      setData(json);
      setError(null);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Server connection error. Running in offline/fallback mode.');
    } finally {
      setLoading(false);
    }
  };

  const loginAdmin = async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const result = await res.json();
      if (result.success) {
        setAdminUser(result.user);
        localStorage.setItem('apex_admin_session', JSON.stringify(result.user));
        return true;
      }
      return false;
    } catch (e) {
      console.error(e);
      // Fallback in case of network issues for smooth preview experience
      if (email === 'admin@apex.com' && password === 'admin123') {
        const fallbackUser = { email, name: 'Principal Administrator', role: 'admin' };
        setAdminUser(fallbackUser);
        localStorage.setItem('apex_admin_session', JSON.stringify(fallbackUser));
        return true;
      }
      return false;
    }
  };

  const logoutAdmin = () => {
    setAdminUser(null);
    localStorage.removeItem('apex_admin_session');
  };

  const executeApiCall = async (url: string, method: string, body?: any): Promise<boolean> => {
    try {
      const headers: HeadersInit = { 'Content-Type': 'application/json' };
      const config: RequestInit = { method, headers };
      if (body) {
        config.body = JSON.stringify(body);
      }
      const res = await fetch(url, config);
      if (res.ok) {
        await fetchData(); // Refresh local dataset
        return true;
      }
      return false;
    } catch (e) {
      console.error(`API Error on ${method} ${url}:`, e);
      return false;
    }
  };

  // Projects CRUD
  const createProject = (project: Omit<Project, 'id' | 'created_at'>) => 
    executeApiCall('/api/projects', 'POST', project);

  const updateProject = (id: string, project: Partial<Project>) => 
    executeApiCall(`/api/projects/${id}`, 'PUT', project);

  const deleteProject = (id: string) => 
    executeApiCall(`/api/projects/${id}`, 'DELETE');

  // Services CRUD
  const createService = (service: Omit<Service, 'id'>) => 
    executeApiCall('/api/services', 'POST', service);

  const updateService = (id: string, service: Partial<Service>) => 
    executeApiCall(`/api/services/${id}`, 'PUT', service);

  const deleteService = (id: string) => 
    executeApiCall(`/api/services/${id}`, 'DELETE');

  // Blogs CRUD
  const createBlog = (blog: Omit<Blog, 'id' | 'created_at'>) => 
    executeApiCall('/api/blogs', 'POST', blog);

  const updateBlog = (id: string, blog: Partial<Blog>) => 
    executeApiCall(`/api/blogs/${id}`, 'PUT', blog);

  const deleteBlog = (id: string) => 
    executeApiCall(`/api/blogs/${id}`, 'DELETE');

  // Careers CRUD
  const createCareer = (career: Omit<Career, 'id'>) => 
    executeApiCall('/api/careers', 'POST', career);

  const updateCareer = (id: string, career: Partial<Career>) => 
    executeApiCall(`/api/careers/${id}`, 'PUT', career);

  const deleteCareer = (id: string) => 
    executeApiCall(`/api/careers/${id}`, 'DELETE');

  // Applications
  const submitApplication = (app: Omit<Application, 'id' | 'created_at' | 'status'>) => 
    executeApiCall('/api/applications', 'POST', app);

  const updateApplicationStatus = (id: string, status: 'Pending' | 'Reviewed' | 'Rejected') => 
    executeApiCall(`/api/applications/${id}`, 'PUT', { status });

  const deleteApplication = (id: string) => 
    executeApiCall(`/api/applications/${id}`, 'DELETE');

  // Contact Messages
  const submitContactMessage = (msg: Omit<ContactMessage, 'id' | 'created_at'>) => 
    executeApiCall('/api/contact_messages', 'POST', msg);

  const deleteContactMessage = (id: string) => 
    executeApiCall(`/api/contact_messages/${id}`, 'DELETE');

  // Quote Requests
  const submitQuoteRequest = (quote: Omit<QuoteRequest, 'id' | 'created_at' | 'status'>) => 
    executeApiCall('/api/quote_requests', 'POST', quote);

  const updateQuoteStatus = (id: string, status: 'Pending' | 'Reviewed' | 'Approved' | 'Declined') => 
    executeApiCall(`/api/quote_requests/${id}`, 'PUT', { status });

  const deleteQuoteRequest = (id: string) => 
    executeApiCall(`/api/quote_requests/${id}`, 'DELETE');

  // Testimonials
  const createTestimonial = (test: Omit<Testimonial, 'id'>) =>
    executeApiCall('/api/testimonials', 'POST', test);

  const updateTestimonial = (id: string, test: Partial<Testimonial>) =>
    executeApiCall(`/api/testimonials/${id}`, 'PUT', test);

  const deleteTestimonial = (id: string) =>
    executeApiCall(`/api/testimonials/${id}`, 'DELETE');

  // Company Info & Content Edits
  const updateCompanyInfo = (info: Partial<CompanyInfo>) => 
    executeApiCall('/api/company_info', 'PUT', info);

  return (
    <AppContext.Provider value={{
      data,
      loading,
      error,
      adminUser,
      loginAdmin,
      logoutAdmin,
      createProject,
      updateProject,
      deleteProject,
      createService,
      updateService,
      deleteService,
      createBlog,
      updateBlog,
      deleteBlog,
      createCareer,
      updateCareer,
      deleteCareer,
      submitApplication,
      updateApplicationStatus,
      deleteApplication,
      submitContactMessage,
      deleteContactMessage,
      submitQuoteRequest,
      updateQuoteStatus,
      deleteQuoteRequest,
      createTestimonial,
      updateTestimonial,
      deleteTestimonial,
      updateCompanyInfo,
      refreshData: fetchData
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
