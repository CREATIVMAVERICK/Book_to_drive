import express, { Request, Response } from 'express';
import mongoose from 'mongoose';
import { GoogleGenAI } from '@google/genai';
import {
  initialVehicles,
  initialCustomers,
  initialEmployees,
  initialLeads,
  initialTestDrives,
  initialSales,
  initialFinanceApplications,
  initialDocuments,
  initialNotifications,
  initialSettings
} from '../src/data/initialData';
import {
  VehicleModel,
  LeadModel,
  CustomerModel,
  TestDriveModel,
  SaleModel,
  FinanceAppModel,
  DocumentModel,
  EmployeeModel,
  NotificationModel,
  SettingsModel
} from '../src/models';

const app = express();
app.use(express.json());

// In-memory fallback
let vehicles = [...initialVehicles];
let customers = [...initialCustomers];
let employees = [...initialEmployees];
let leads = [...initialLeads];
let testDrives = [...initialTestDrives];
let sales = [...initialSales];
let financeApps = [...initialFinanceApplications];
let documents = [...initialDocuments];
let notifications = [...initialNotifications];
let settings = { ...initialSettings };

let isConnected = false;

async function initMongo() {
  if (isConnected && mongoose.connection.readyState === 1) return true;
  const uri = process.env.MONGODB_URI;
  if (!uri) return false;
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3500 });
    isConnected = true;
    return true;
  } catch {
    isConnected = false;
    return false;
  }
}

// Middleware to ensure DB connection attempt
app.use(async (_req, _res, next) => {
  await initMongo();
  next();
});

// Helper for notifications
async function addNotification(
  type: string,
  title: string,
  message: string,
  relatedId?: string,
  relatedType?: 'lead' | 'testDrive' | 'sale' | 'vehicle' | 'finance'
) {
  const notif = {
    id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    type: type as any,
    title,
    message,
    read: false,
    timestamp: new Date().toISOString(),
    relatedId,
    relatedType
  };
  if (isConnected) {
    try {
      await NotificationModel.create(notif);
    } catch {}
  }
  notifications.unshift(notif);
  return notif;
}

// Health check
app.get('/api/health', async (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    environment: 'Vercel Serverless Function',
    service: 'BookToDrive API',
    database: {
      mode: isConnected ? 'mongodb' : 'in-memory-fallback',
      connected: isConnected
    },
    timestamp: new Date().toISOString(),
    counts: {
      vehicles: isConnected ? await VehicleModel.countDocuments() : vehicles.length,
      leads: isConnected ? await LeadModel.countDocuments() : leads.length,
      customers: isConnected ? await CustomerModel.countDocuments() : customers.length
    }
  });
});

// Inventory
app.get('/api/inventory', async (_req: Request, res: Response) => {
  try {
    if (isConnected) {
      const dbVehicles = await VehicleModel.find({}).sort({ createdAt: -1 }).lean();
      return res.json({ vehicles: dbVehicles });
    }
    res.json({ vehicles });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch inventory', details: err.message });
  }
});

app.get('/api/inventory/:id', async (req: Request, res: Response) => {
  try {
    if (isConnected) {
      const vehicle = await VehicleModel.findOne({ id: req.params.id }).lean();
      if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });
      return res.json({ vehicle });
    }
    const vehicle = vehicles.find((v) => v.id === req.params.id);
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });
    res.json({ vehicle });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch vehicle', details: err.message });
  }
});

app.post('/api/inventory', async (req: Request, res: Response) => {
  try {
    const newVehicle = {
      ...req.body,
      id: req.body.id || `veh-${Date.now().toString().slice(-4)}`,
      stockNumber: req.body.stockNumber || `BTD-${Math.floor(1000 + Math.random() * 9000)}`,
      status: req.body.status || 'available',
      images: req.body.images && req.body.images.length > 0 ? req.body.images : [
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85'
      ],
      createdAt: new Date().toISOString()
    };
    if (isConnected) {
      await VehicleModel.create(newVehicle);
    }
    vehicles.unshift(newVehicle);
    await addNotification('system', 'New Vehicle Added', `${newVehicle.year} ${newVehicle.make} ${newVehicle.model} added to inventory.`, newVehicle.id, 'vehicle');
    res.status(201).json({ vehicle: newVehicle });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to create vehicle', details: err.message });
  }
});

// Leads
app.get('/api/leads', async (_req: Request, res: Response) => {
  try {
    if (isConnected) {
      const dbLeads = await LeadModel.find({}).sort({ createdAt: -1 }).lean();
      return res.json({ leads: dbLeads });
    }
    res.json({ leads });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch leads', details: err.message });
  }
});

app.post('/api/leads', async (req: Request, res: Response) => {
  try {
    const newLead = {
      ...req.body,
      id: req.body.id || `lead-${Date.now().toString().slice(-4)}`,
      status: req.body.status || 'New',
      createdAt: new Date().toISOString(),
      score: req.body.score || Math.floor(75 + Math.random() * 20)
    };
    if (isConnected) {
      await LeadModel.create(newLead);
    }
    leads.unshift(newLead);
    await addNotification('lead_created', 'New Inbound Lead', `${newLead.name} inquired via ${newLead.source}.`, newLead.id, 'lead');
    res.status(201).json({ lead: newLead });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to create lead', details: err.message });
  }
});

// Customers
app.get('/api/customers', async (_req: Request, res: Response) => {
  try {
    if (isConnected) {
      const dbCustomers = await CustomerModel.find({}).sort({ createdAt: -1 }).lean();
      return res.json({ customers: dbCustomers });
    }
    res.json({ customers });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch customers', details: err.message });
  }
});

// Test Drives
app.get('/api/test-drives', async (_req: Request, res: Response) => {
  try {
    if (isConnected) {
      const dbDrives = await TestDriveModel.find({}).sort({ date: -1 }).lean();
      return res.json({ testDrives: dbDrives });
    }
    res.json({ testDrives });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch test drives', details: err.message });
  }
});

app.post('/api/test-drives', async (req: Request, res: Response) => {
  try {
    const newDrive = {
      ...req.body,
      id: req.body.id || `td-${Date.now().toString().slice(-4)}`,
      status: req.body.status || 'Scheduled',
      createdAt: new Date().toISOString()
    };
    if (isConnected) {
      await TestDriveModel.create(newDrive);
    }
    testDrives.unshift(newDrive);
    await addNotification('test_drive_booked', 'Test Drive Booked', `${newDrive.customerName} booked a test drive on ${newDrive.date} at ${newDrive.timeSlot}.`, newDrive.id, 'testDrive');
    res.status(201).json({ testDrive: newDrive });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to book test drive', details: err.message });
  }
});

// Sales
app.get('/api/sales', async (_req: Request, res: Response) => {
  try {
    if (isConnected) {
      const dbSales = await SaleModel.find({}).sort({ createdAt: -1 }).lean();
      return res.json({ sales: dbSales });
    }
    res.json({ sales });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch sales', details: err.message });
  }
});

// Finance
app.get('/api/finance', async (_req: Request, res: Response) => {
  try {
    if (isConnected) {
      const dbFinance = await FinanceAppModel.find({}).sort({ submittedAt: -1 }).lean();
      return res.json({ financeApplications: dbFinance });
    }
    res.json({ financeApplications: financeApps });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch finance', details: err.message });
  }
});

// Documents
app.get('/api/documents', async (_req: Request, res: Response) => {
  try {
    if (isConnected) {
      const dbDocs = await DocumentModel.find({}).sort({ uploadedAt: -1 }).lean();
      return res.json({ documents: dbDocs });
    }
    res.json({ documents });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch documents', details: err.message });
  }
});

// Employees
app.get('/api/employees', async (_req: Request, res: Response) => {
  try {
    if (isConnected) {
      const dbEmployees = await EmployeeModel.find({}).lean();
      return res.json({ employees: dbEmployees });
    }
    res.json({ employees });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch employees', details: err.message });
  }
});

// Notifications
app.get('/api/notifications', async (_req: Request, res: Response) => {
  try {
    if (isConnected) {
      const dbNotifs = await NotificationModel.find({}).sort({ timestamp: -1 }).lean();
      return res.json({ notifications: dbNotifs });
    }
    res.json({ notifications });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch notifications', details: err.message });
  }
});

// Settings
app.get('/api/settings', async (_req: Request, res: Response) => {
  try {
    if (isConnected) {
      let dbSettings = await SettingsModel.findOne({ id: 'main_dealership' }).lean();
      if (!dbSettings) {
        dbSettings = await SettingsModel.create({ id: 'main_dealership', ...initialSettings });
      }
      return res.json({ settings: dbSettings });
    }
    res.json({ settings });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch settings', details: err.message });
  }
});

// AI Concierge
app.post('/api/ai/concierge', async (req: Request, res: Response) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    let curVehicles: any[] = [];
    if (isConnected) {
      curVehicles = await VehicleModel.find({ status: 'available' }).lean();
    } else {
      curVehicles = vehicles.filter((v) => v.status === 'available');
    }

    if (process.env.GEMINI_API_KEY) {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `You are the BookToDrive AI Concierge. Client asks: "${message}". Current vehicles in stock: ${JSON.stringify(curVehicles.slice(0, 10))}. Provide helpful advice and recommend matched vehicle IDs. Respond in JSON with replyText, recommendedVehicleIds, suggestedFollowUps.`;
      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      const parsed = JSON.parse(response.text || '{}');
      return res.json({
        replyText: parsed.replyText || 'Here is what we have for you.',
        recommendedVehicleIds: parsed.recommendedVehicleIds || [],
        suggestedFollowUps: parsed.suggestedFollowUps || ['Book a test drive', 'Calculate financing']
      });
    }

    const topMatches = curVehicles.slice(0, 3);
    res.json({
      replyText: `Here are the top vehicles matching your inquiry for "${message}".`,
      recommendedVehicleIds: topMatches.map((v) => v.id),
      suggestedFollowUps: ['Book a test drive', 'Explore financing']
    });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to process AI request', details: err.message });
  }
});

export default app;
