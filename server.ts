import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { initialConfig, initialEnquiriesSeed } from './src/data/initialData.ts';
import { Enquiry, BusinessConfig } from './src/types.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'melvin2025';

// Data storage directory
const DATA_DIR = path.join(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const CONFIG_FILE = path.join(DATA_DIR, 'config.json');

// Ensure data folder and files exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function loadEnquiries(): Enquiry[] {
  try {
    if (fs.existsSync(ENQUIRIES_FILE)) {
      const data = fs.readFileSync(ENQUIRIES_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error reading enquiries file:', err);
  }
  // Fallback to initial seeds
  saveEnquiries(initialEnquiriesSeed);
  return initialEnquiriesSeed;
}

function saveEnquiries(enquiries: Enquiry[]): void {
  try {
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(enquiries, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving enquiries:', err);
  }
}

function loadConfig(): BusinessConfig {
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      const data = fs.readFileSync(CONFIG_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error reading config file:', err);
  }
  saveConfig(initialConfig);
  return initialConfig;
}

function saveConfig(config: BusinessConfig): void {
  try {
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving config:', err);
  }
}

// Middleware
app.use(express.json());

// API: Get Public Business Config
app.get('/api/config', (_req: Request, res: Response) => {
  const config = loadConfig();
  res.json({ success: true, config });
});

// API: Submit Customer Enquiry
app.post('/api/enquiries', (req: Request, res: Response) => {
  const {
    fullName,
    email,
    phone,
    category,
    enquiryType,
    preferredContact,
    quantity,
    budgetRange,
    subject,
    message,
    website_honey, // Honeypot spam trap
  } = req.body;

  // Anti-spam honeypot
  if (website_honey) {
    return res.status(400).json({ error: 'Spam detected.' });
  }

  // Field validations
  if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
    return res.status(400).json({ error: 'Please provide a valid full name (minimum 2 characters).' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email.trim())) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const phoneDigits = (phone || '').replace(/[^0-9+]/g, '');
  if (!phone || phoneDigits.length < 7) {
    return res.status(400).json({ error: 'Please provide a valid phone number (at least 7 digits).' });
  }

  if (!category || typeof category !== 'string') {
    return res.status(400).json({ error: 'Please select a product or service category of interest.' });
  }

  if (!enquiryType || typeof enquiryType !== 'string') {
    return res.status(400).json({ error: 'Please select the type of enquiry.' });
  }

  if (!subject || typeof subject !== 'string' || subject.trim().length < 3) {
    return res.status(400).json({ error: 'Please provide an enquiry subject.' });
  }

  if (!message || typeof message !== 'string' || message.trim().length < 8) {
    return res.status(400).json({ error: 'Please provide an enquiry message describing your request in detail.' });
  }

  const cleanEnquiry: Enquiry = {
    id: `MTC-${Math.floor(1000 + Math.random() * 9000)}`,
    fullName: fullName.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    category: category.trim(),
    enquiryType: enquiryType.trim() as any,
    preferredContact: (preferredContact || 'WhatsApp') as any,
    quantity: quantity ? String(quantity).trim() : undefined,
    budgetRange: budgetRange ? String(budgetRange).trim() : undefined,
    subject: subject.trim(),
    message: message.trim(),
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  const currentEnquiries = loadEnquiries();
  currentEnquiries.unshift(cleanEnquiry);
  saveEnquiries(currentEnquiries);

  console.log(`[ENQUIRY RECEIVED] ${cleanEnquiry.id} from ${cleanEnquiry.fullName} (${cleanEnquiry.email}) for ${cleanEnquiry.category}`);

  return res.status(201).json({
    success: true,
    enquiryId: cleanEnquiry.id,
    message: 'Thank you for contacting Melvin Textiles and Clothing Enterprises! Your enquiry has been received. We appreciate your interest and look forward to assisting you.',
  });
});

// Admin Auth Middleware Helper
function verifyAdmin(req: Request, res: Response, next: () => void) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Admin token required.' });
  }
  const token = authHeader.split(' ')[1];
  if (token !== `mtc-token-${ADMIN_PASSWORD}`) {
    return res.status(403).json({ error: 'Forbidden: Invalid admin credentials.' });
  }
  next();
}

// API: Admin Login
app.post('/api/admin/login', (req: Request, res: Response) => {
  const { password } = req.body;
  if (!password) {
    return res.status(400).json({ error: 'Password required' });
  }

  if (password === ADMIN_PASSWORD) {
    return res.json({
      success: true,
      token: `mtc-token-${ADMIN_PASSWORD}`,
      businessName: 'Melvin Textiles and Clothing Enterprises',
    });
  }

  return res.status(401).json({ error: 'Incorrect administrator password.' });
});

// API: Admin Get Enquiries
app.get('/api/admin/enquiries', verifyAdmin, (_req: Request, res: Response) => {
  const enquiries = loadEnquiries();
  res.json({ success: true, enquiries });
});

// API: Admin Update Enquiry Status / Notes
app.patch('/api/admin/enquiries/:id', verifyAdmin, (req: Request, res: Response) => {
  const { id } = req.params;
  const { status, staffNotes } = req.body;

  const enquiries = loadEnquiries();
  const index = enquiries.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Enquiry not found.' });
  }

  if (status) {
    enquiries[index].status = status;
  }
  if (staffNotes !== undefined) {
    enquiries[index].staffNotes = staffNotes;
  }

  saveEnquiries(enquiries);
  res.json({ success: true, enquiry: enquiries[index] });
});

// API: Admin Delete Enquiry
app.delete('/api/admin/enquiries/:id', verifyAdmin, (req: Request, res: Response) => {
  const { id } = req.params;
  let enquiries = loadEnquiries();
  const initialLength = enquiries.length;
  enquiries = enquiries.filter((e) => e.id !== id);

  if (enquiries.length === initialLength) {
    return res.status(404).json({ error: 'Enquiry not found.' });
  }

  saveEnquiries(enquiries);
  res.json({ success: true, message: 'Enquiry deleted successfully.' });
});

// API: Admin Update Config
app.put('/api/admin/config', verifyAdmin, (req: Request, res: Response) => {
  const newConfig = req.body;
  if (!newConfig || !newConfig.businessName) {
    return res.status(400).json({ error: 'Invalid business configuration payload.' });
  }

  saveConfig(newConfig);
  res.json({ success: true, config: newConfig });
});

// API: Export Enquiries as CSV
app.get('/api/admin/export', verifyAdmin, (_req: Request, res: Response) => {
  const enquiries = loadEnquiries();
  const headers = ['ID', 'Date', 'Full Name', 'Email', 'Phone', 'Category', 'Enquiry Type', 'Preferred Contact', 'Quantity', 'Budget', 'Subject', 'Status', 'Staff Notes'];
  
  const csvRows = [headers.join(',')];
  for (const e of enquiries) {
    const row = [
      `"${e.id}"`,
      `"${e.createdAt}"`,
      `"${(e.fullName || '').replace(/"/g, '""')}"`,
      `"${(e.email || '').replace(/"/g, '""')}"`,
      `"${(e.phone || '').replace(/"/g, '""')}"`,
      `"${(e.category || '').replace(/"/g, '""')}"`,
      `"${(e.enquiryType || '').replace(/"/g, '""')}"`,
      `"${(e.preferredContact || '').replace(/"/g, '""')}"`,
      `"${(e.quantity || '').replace(/"/g, '""')}"`,
      `"${(e.budgetRange || '').replace(/"/g, '""')}"`,
      `"${(e.subject || '').replace(/"/g, '""')}"`,
      `"${(e.status || '').replace(/"/g, '""')}"`,
      `"${(e.staffNotes || '').replace(/"/g, '""')}"`,
    ];
    csvRows.push(row.join(','));
  }

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename=melvin_textiles_enquiries_${Date.now()}.csv`);
  res.status(200).send(csvRows.join('\n'));
});

// Setup Vite or Static File Serving
async function startServer() {
  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Melvin Textiles server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
