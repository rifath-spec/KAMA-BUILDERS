import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { seedDatabase } from './src/db_seed.js';
import { DatabaseSchema } from './src/types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const DB_FILE_PATH = path.join(__dirname, 'db_store.json');

// Initialize local JSON file-based database store
function getDatabase(): DatabaseSchema {
  try {
    if (fs.existsSync(DB_FILE_PATH)) {
      const rawData = fs.readFileSync(DB_FILE_PATH, 'utf-8');
      return JSON.parse(rawData);
    }
  } catch (error) {
    console.error("Error reading db_store.json, resetting to seed data:", error);
  }
  
  // Write seed data if not present
  try {
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(seedDatabase, null, 2), 'utf-8');
  } catch (err) {
    console.error("Error writing db_store.json:", err);
  }
  return seedDatabase;
}

function saveDatabase(db: DatabaseSchema) {
  try {
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(db, null, 2), 'utf-8');
  } catch (error) {
    console.error("Error saving db_store.json:", error);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // Log requests in dev
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
  });

  // API - Auth Login
  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@apex.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

    if (email === adminEmail && password === adminPassword) {
      return res.json({
        success: true,
        user: {
          email,
          role: 'admin',
          name: 'Principal Administrator'
        },
        token: 'simulated-jwt-token-apex'
      });
    }
    return res.status(401).json({ success: false, message: 'Invalid administrative credentials.' });
  });

  // API - Fetch entire DB (Convenient for Client sync/export)
  app.get('/api/db', (req, res) => {
    const db = getDatabase();
    res.json(db);
  });

  // API - Company Info (Fetch & Update)
  app.get('/api/company_info', (req, res) => {
    const db = getDatabase();
    res.json(db.company_info);
  });

  app.put('/api/company_info', (req, res) => {
    const db = getDatabase();
    db.company_info = { ...db.company_info, ...req.body };
    saveDatabase(db);
    res.json(db.company_info);
  });

  // API - Projects CRUD
  app.get('/api/projects', (req, res) => {
    const db = getDatabase();
    res.json(db.projects);
  });

  app.post('/api/projects', (req, res) => {
    const db = getDatabase();
    const newProject = {
      id: 'p_' + Date.now(),
      created_at: new Date().toISOString(),
      project_images: [],
      technologies: [],
      materials: [],
      specifications: [],
      ...req.body
    };
    db.projects.push(newProject);
    saveDatabase(db);
    res.status(210).json(newProject);
  });

  app.put('/api/projects/:id', (req, res) => {
    const db = getDatabase();
    const index = db.projects.findIndex(p => p.id === req.params.id);
    if (index !== -1) {
      db.projects[index] = { ...db.projects[index], ...req.body };
      saveDatabase(db);
      return res.json(db.projects[index]);
    }
    res.status(404).json({ message: 'Project not found' });
  });

  app.delete('/api/projects/:id', (req, res) => {
    const db = getDatabase();
    db.projects = db.projects.filter(p => p.id !== req.params.id);
    saveDatabase(db);
    res.json({ success: true, message: 'Project deleted' });
  });

  // API - Services CRUD
  app.get('/api/services', (req, res) => {
    const db = getDatabase();
    res.json(db.services);
  });

  app.post('/api/services', (req, res) => {
    const db = getDatabase();
    const newService = {
      id: 's_' + Date.now(),
      benefits: [],
      process: [],
      gallery: [],
      faqs: [],
      ...req.body
    };
    db.services.push(newService);
    saveDatabase(db);
    res.status(210).json(newService);
  });

  app.put('/api/services/:id', (req, res) => {
    const db = getDatabase();
    const index = db.services.findIndex(s => s.id === req.params.id);
    if (index !== -1) {
      db.services[index] = { ...db.services[index], ...req.body };
      saveDatabase(db);
      return res.json(db.services[index]);
    }
    res.status(404).json({ message: 'Service not found' });
  });

  app.delete('/api/services/:id', (req, res) => {
    const db = getDatabase();
    db.services = db.services.filter(s => s.id !== req.params.id);
    saveDatabase(db);
    res.json({ success: true, message: 'Service deleted' });
  });

  // API - Blogs CRUD
  app.get('/api/blogs', (req, res) => {
    const db = getDatabase();
    res.json(db.blogs);
  });

  app.post('/api/blogs', (req, res) => {
    const db = getDatabase();
    const newBlog = {
      id: 'b_' + Date.now(),
      created_at: new Date().toISOString(),
      tags: [],
      ...req.body
    };
    db.blogs.push(newBlog);
    saveDatabase(db);
    res.status(210).json(newBlog);
  });

  app.put('/api/blogs/:id', (req, res) => {
    const db = getDatabase();
    const index = db.blogs.findIndex(b => b.id === req.params.id);
    if (index !== -1) {
      db.blogs[index] = { ...db.blogs[index], ...req.body };
      saveDatabase(db);
      return res.json(db.blogs[index]);
    }
    res.status(404).json({ message: 'Blog article not found' });
  });

  app.delete('/api/blogs/:id', (req, res) => {
    const db = getDatabase();
    db.blogs = db.blogs.filter(b => b.id !== req.params.id);
    saveDatabase(db);
    res.json({ success: true, message: 'Blog article deleted' });
  });

  // API - Careers CRUD
  app.get('/api/careers', (req, res) => {
    const db = getDatabase();
    res.json(db.careers);
  });

  app.post('/api/careers', (req, res) => {
    const db = getDatabase();
    const newCareer = {
      id: 'c_' + Date.now(),
      status: 'Active',
      requirements: [],
      benefits: [],
      ...req.body
    };
    db.careers.push(newCareer);
    saveDatabase(db);
    res.status(210).json(newCareer);
  });

  app.put('/api/careers/:id', (req, res) => {
    const db = getDatabase();
    const index = db.careers.findIndex(c => c.id === req.params.id);
    if (index !== -1) {
      db.careers[index] = { ...db.careers[index], ...req.body };
      saveDatabase(db);
      return res.json(db.careers[index]);
    }
    res.status(404).json({ message: 'Career post not found' });
  });

  app.delete('/api/careers/:id', (req, res) => {
    const db = getDatabase();
    db.careers = db.careers.filter(c => c.id !== req.params.id);
    saveDatabase(db);
    res.json({ success: true, message: 'Career post deleted' });
  });

  // API - Applications (Submit & View)
  app.get('/api/applications', (req, res) => {
    const db = getDatabase();
    res.json(db.applications);
  });

  app.post('/api/applications', (req, res) => {
    const db = getDatabase();
    const newApp = {
      id: 'app_' + Date.now(),
      created_at: new Date().toISOString(),
      status: 'Pending',
      ...req.body
    };
    db.applications.push(newApp);
    saveDatabase(db);
    res.status(210).json(newApp);
  });

  app.put('/api/applications/:id', (req, res) => {
    const db = getDatabase();
    const index = db.applications.findIndex(a => a.id === req.params.id);
    if (index !== -1) {
      db.applications[index] = { ...db.applications[index], ...req.body };
      saveDatabase(db);
      return res.json(db.applications[index]);
    }
    res.status(404).json({ message: 'Application not found' });
  });

  app.delete('/api/applications/:id', (req, res) => {
    const db = getDatabase();
    db.applications = db.applications.filter(a => a.id !== req.params.id);
    saveDatabase(db);
    res.json({ success: true, message: 'Application deleted' });
  });

  // API - Contact Messages (Submit & View)
  app.get('/api/contact_messages', (req, res) => {
    const db = getDatabase();
    res.json(db.contact_messages);
  });

  app.post('/api/contact_messages', (req, res) => {
    const db = getDatabase();
    const newMessage = {
      id: 'msg_' + Date.now(),
      created_at: new Date().toISOString(),
      ...req.body
    };
    db.contact_messages.push(newMessage);
    saveDatabase(db);
    res.status(210).json(newMessage);
  });

  app.delete('/api/contact_messages/:id', (req, res) => {
    const db = getDatabase();
    db.contact_messages = db.contact_messages.filter(m => m.id !== req.params.id);
    saveDatabase(db);
    res.json({ success: true, message: 'Message deleted' });
  });

  // API - Quote Requests (Submit & View)
  app.get('/api/quote_requests', (req, res) => {
    const db = getDatabase();
    res.json(db.quote_requests);
  });

  app.post('/api/quote_requests', (req, res) => {
    const db = getDatabase();
    const newQuote = {
      id: 'quote_' + Date.now(),
      created_at: new Date().toISOString(),
      status: 'Pending',
      ...req.body
    };
    db.quote_requests.push(newQuote);
    saveDatabase(db);
    res.status(210).json(newQuote);
  });

  app.put('/api/quote_requests/:id', (req, res) => {
    const db = getDatabase();
    const index = db.quote_requests.findIndex(q => q.id === req.params.id);
    if (index !== -1) {
      db.quote_requests[index] = { ...db.quote_requests[index], ...req.body };
      saveDatabase(db);
      return res.json(db.quote_requests[index]);
    }
    res.status(404).json({ message: 'Quote request not found' });
  });

  app.delete('/api/quote_requests/:id', (req, res) => {
    const db = getDatabase();
    db.quote_requests = db.quote_requests.filter(q => q.id !== req.params.id);
    saveDatabase(db);
    res.json({ success: true, message: 'Quote request deleted' });
  });

  // API - Testimonials CRUD
  app.get('/api/testimonials', (req, res) => {
    const db = getDatabase();
    res.json(db.testimonials);
  });

  app.post('/api/testimonials', (req, res) => {
    const db = getDatabase();
    const newTestimonial = {
      id: 't_' + Date.now(),
      ...req.body
    };
    db.testimonials.push(newTestimonial);
    saveDatabase(db);
    res.status(210).json(newTestimonial);
  });

  app.put('/api/testimonials/:id', (req, res) => {
    const db = getDatabase();
    const index = db.testimonials.findIndex(t => t.id === req.params.id);
    if (index !== -1) {
      db.testimonials[index] = { ...db.testimonials[index], ...req.body };
      saveDatabase(db);
      return res.json(db.testimonials[index]);
    }
    res.status(404).json({ message: 'Testimonial not found' });
  });

  app.delete('/api/testimonials/:id', (req, res) => {
    const db = getDatabase();
    db.testimonials = db.testimonials.filter(t => t.id !== req.params.id);
    saveDatabase(db);
    res.json({ success: true, message: 'Testimonial deleted' });
  });

  // Vite Integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[APEX SERVER] Running at http://localhost:${PORT}`);
  });
}

startServer();
