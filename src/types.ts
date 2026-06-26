export interface Project {
  id: string;
  title: string;
  slug: string;
  category: 'Residential' | 'Commercial' | 'Industrial' | 'Government' | 'Hotels' | 'Hospitals' | 'Factories' | 'Schools' | 'Roads' | 'Bridges' | 'Apartment Buildings';
  client: string;
  location: string;
  budget: string;
  duration: string;
  status: 'Planning' | 'In Progress' | 'Completed';
  completion_date: string;
  description: string;
  thumbnail: string;
  project_images: string[];
  technologies: string[];
  materials: string[];
  specifications: { label: string; value: string }[];
  created_at: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  icon: string; // Lucide icon name
  description: string;
  cover_image: string;
  benefits: string[];
  process: { step: number; title: string; desc: string }[];
  gallery: string[];
  faqs: { question: string; answer: string }[];
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  cover_image: string;
  content: string;
  author: string;
  category: string;
  tags: string[];
  created_at: string;
}

export interface Career {
  id: string;
  title: string;
  department: string;
  location: string;
  salary: string;
  description: string;
  status: 'Active' | 'Closed';
  requirements: string[];
  benefits: string[];
}

export interface Application {
  id: string;
  career_id: string;
  name: string;
  email: string;
  phone: string;
  resume: string; // text representation or simulated url
  cover_letter?: string;
  status: 'Pending' | 'Reviewed' | 'Rejected';
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
}

export interface QuoteRequest {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  project_type: string;
  location: string;
  budget: string;
  timeline: string;
  attachment?: string;
  message: string;
  status: 'Pending' | 'Reviewed' | 'Approved' | 'Declined';
  created_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  designation: string;
  rating: number;
  review: string;
  photo: string;
  project?: string;
}

export interface CompanyInfo {
  name: string;
  logo: string;
  address: string;
  email: string;
  phone: string;
  whatsapp: string;
  socialLinks: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
  stats: {
    label: string;
    value: number;
    suffix: string;
  }[];
  partners: { name: string; logo: string }[];
  clients: { name: string; logo: string }[];
  hero: {
    title: string;
    subtitle: string;
    bgImage: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
  };
}

export interface DatabaseSchema {
  projects: Project[];
  services: Service[];
  blogs: Blog[];
  careers: Career[];
  applications: Application[];
  contact_messages: ContactMessage[];
  quote_requests: QuoteRequest[];
  testimonials: Testimonial[];
  company_info: CompanyInfo;
}
