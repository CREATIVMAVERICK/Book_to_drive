import express from 'express';
import http from 'http';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import mongoose from 'mongoose';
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
} from './src/data/initialData';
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
} from './src/models';

dotenv.config();

// In-memory fallback persistent state store for the server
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

// Database connection state
let isMongoConnected = false;
let mongoDiagnosticNotice = 'Running in high-performance in-memory mode.';

/**
 * Connect to external MongoDB if MONGODB_URI is provided.
 * Gracefully falls back to in-memory seeded store if absent or unreachable.
 */
async function connectDatabase(): Promise<boolean> {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.trim() === '') {
    mongoDiagnosticNotice = 'MONGODB_URI not provided. In-memory mode active.';
    console.log('[Database] MONGODB_URI not provided. Running in high-performance in-memory mode.');
    return false;
  }

  // Handle Mongoose connection events safely to prevent uncaught error events
  mongoose.connection.removeAllListeners('error');
  mongoose.connection.on('error', () => {
    isMongoConnected = false;
  });

  try {
    console.log('[Database] Attempting connection to MongoDB Atlas...');
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3500,
      connectTimeoutMS: 3500,
      autoIndex: true
    });
    isMongoConnected = true;
    mongoDiagnosticNotice = 'Connected to MongoDB Atlas.';
    console.log('[Database] Successfully connected to MongoDB Atlas.');

    // Auto-seed initial datasets if collections are fresh and empty
    await seedDatabase();
    return true;
  } catch (err: any) {
    // Cleanly tear down any pending sockets so Mongoose does not loop in background
    try {
      await mongoose.disconnect();
    } catch {}

    isMongoConnected = false;
    const isWhitelistIssue =
      err.message &&
      (err.message.includes('whitelist') ||
        err.message.includes('buffering timed out') ||
        err.message.includes('ECONNREFUSED'));

    if (isWhitelistIssue) {
      mongoDiagnosticNotice =
        'MongoDB Atlas IP restriction: Add 0.0.0.0/0 to Atlas Network Access IP Whitelist.';
      console.log(
        '[Database] Atlas notice: Connection was blocked by MongoDB Atlas IP access rules. Serving all requests seamlessly via in-memory storage. (To connect live Atlas, add 0.0.0.0/0 in Atlas Network Access).'
      );
    } else {
      mongoDiagnosticNotice = `MongoDB unreachable (${err.message}). In-memory mode active.`;
      console.log(
        `[Database] Notice: MongoDB unreachable (${err.message}). Serving all requests seamlessly via in-memory storage.`
      );
    }

    return false;
  }
}

/**
 * Idempotent seeder: populates MongoDB collections on boot if they are empty
 */
async function seedDatabase(): Promise<void> {
  if (!isMongoConnected) return;

  try {
    const vehicleCount = await VehicleModel.countDocuments();
    if (vehicleCount === 0) {
      console.log('[Database] Fresh MongoDB detected. Seeding initial vehicle inventory...');
      await VehicleModel.insertMany(initialVehicles);
      console.log(`[Database] Seeded ${initialVehicles.length} vehicles.`);
    }

    const customerCount = await CustomerModel.countDocuments();
    if (customerCount === 0) {
      await CustomerModel.insertMany(initialCustomers);
      console.log(`[Database] Seeded ${initialCustomers.length} customers.`);
    }

    const employeeCount = await EmployeeModel.countDocuments();
    if (employeeCount === 0) {
      await EmployeeModel.insertMany(initialEmployees);
      console.log(`[Database] Seeded ${initialEmployees.length} employees.`);
    }

    const leadCount = await LeadModel.countDocuments();
    if (leadCount === 0) {
      await LeadModel.insertMany(initialLeads);
      console.log(`[Database] Seeded ${initialLeads.length} leads.`);
    }

    const testDriveCount = await TestDriveModel.countDocuments();
    if (testDriveCount === 0) {
      await TestDriveModel.insertMany(initialTestDrives);
      console.log(`[Database] Seeded ${initialTestDrives.length} test drives.`);
    }

    const saleCount = await SaleModel.countDocuments();
    if (saleCount === 0) {
      await SaleModel.insertMany(initialSales);
      console.log(`[Database] Seeded ${initialSales.length} sales records.`);
    }

    const financeCount = await FinanceAppModel.countDocuments();
    if (financeCount === 0) {
      await FinanceAppModel.insertMany(initialFinanceApplications);
      console.log(`[Database] Seeded ${initialFinanceApplications.length} finance applications.`);
    }

    const docCount = await DocumentModel.countDocuments();
    if (docCount === 0) {
      await DocumentModel.insertMany(initialDocuments);
      console.log(`[Database] Seeded ${initialDocuments.length} dealership documents.`);
    }

    const notifCount = await NotificationModel.countDocuments();
    if (notifCount === 0) {
      await NotificationModel.insertMany(initialNotifications);
      console.log(`[Database] Seeded ${initialNotifications.length} notifications.`);
    }

    const settingsDoc = await SettingsModel.findOne({ id: 'main_dealership' });
    if (!settingsDoc) {
      await SettingsModel.create({ id: 'main_dealership', ...initialSettings });
      console.log('[Database] Seeded dealership settings.');
    }

    console.log('[Database] Database verification and seeding complete.');
  } catch (err: any) {
    console.warn('[Database] Seeding notice:', err.message);
  }
}

// Initialize Gemini Client
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!geminiClient && process.env.GEMINI_API_KEY) {
    geminiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return geminiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Attempt database connection on server initialization
  await connectDatabase();

  // Helper to record system notification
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

    if (isMongoConnected) {
      try {
        await NotificationModel.create(notif);
      } catch (err) {
        console.warn('[Database] Failed to record notification in MongoDB:', err);
      }
    }

    notifications.unshift(notif);
    return notif;
  }

  // ==========================================
  // INVENTORY API
  // ==========================================
  app.get('/api/inventory', async (req, res) => {
    try {
      if (isMongoConnected) {
        const dbVehicles = await VehicleModel.find({}).sort({ createdAt: -1 }).lean();
        return res.json({ vehicles: dbVehicles });
      }
      res.json({ vehicles });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch inventory', details: err.message });
    }
  });

  app.get('/api/inventory/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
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

  app.post('/api/inventory', async (req, res) => {
    try {
      const newVehicle = {
        ...req.body,
        id: req.body.id || `veh-${Date.now().toString().slice(-4)}`,
        stockNumber: req.body.stockNumber || `BTD-${Math.floor(1000 + Math.random() * 9000)}`,
        status: req.body.status || 'available',
        images:
          req.body.images && req.body.images.length > 0
            ? req.body.images
            : [
                'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85'
              ],
        createdAt: new Date().toISOString()
      };

      if (isMongoConnected) {
        await VehicleModel.create(newVehicle);
      }
      vehicles.unshift(newVehicle);

      await addNotification(
        'system',
        'New Vehicle Added',
        `${newVehicle.year} ${newVehicle.make} ${newVehicle.model} added to inventory.`,
        newVehicle.id,
        'vehicle'
      );
      res.status(201).json({ vehicle: newVehicle });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to create vehicle', details: err.message });
    }
  });

  app.put('/api/inventory/:id', async (req, res) => {
    try {
      const updateData = { ...req.body, updatedAt: new Date().toISOString() };

      if (isMongoConnected) {
        const updated = await VehicleModel.findOneAndUpdate(
          { id: req.params.id },
          { $set: updateData },
          { new: true }
        ).lean();
        if (!updated) return res.status(404).json({ error: 'Vehicle not found' });

        const index = vehicles.findIndex((v) => v.id === req.params.id);
        if (index !== -1) vehicles[index] = { ...vehicles[index], ...updateData };

        return res.json({ vehicle: updated });
      }

      const index = vehicles.findIndex((v) => v.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Vehicle not found' });
      vehicles[index] = { ...vehicles[index], ...updateData };
      res.json({ vehicle: vehicles[index] });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to update vehicle', details: err.message });
    }
  });

  app.patch('/api/inventory/:id/status', async (req, res) => {
    try {
      const { status } = req.body;
      const updateData = { status, updatedAt: new Date().toISOString() };

      if (isMongoConnected) {
        const current = await VehicleModel.findOne({ id: req.params.id });
        if (!current) return res.status(404).json({ error: 'Vehicle not found' });
        const oldStatus = current.status;

        current.status = status;
        current.updatedAt = updateData.updatedAt;
        await current.save();

        if (status === 'reserved') {
          await addNotification(
            'vehicle_reserved',
            'Vehicle Reserved',
            `${current.year} ${current.make} ${current.model} has been reserved.`,
            current.id,
            'vehicle'
          );
        } else if (status === 'sold') {
          await addNotification(
            'vehicle_sold',
            'Vehicle Sold',
            `${current.year} ${current.make} ${current.model} has been marked as SOLD.`,
            current.id,
            'vehicle'
          );
        }

        const index = vehicles.findIndex((v) => v.id === req.params.id);
        if (index !== -1) vehicles[index].status = status;

        return res.json({ vehicle: current.toJSON(), previousStatus: oldStatus });
      }

      const index = vehicles.findIndex((v) => v.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Vehicle not found' });
      const oldStatus = vehicles[index].status;
      vehicles[index].status = status;
      vehicles[index].updatedAt = new Date().toISOString();

      if (status === 'reserved') {
        await addNotification(
          'vehicle_reserved',
          'Vehicle Reserved',
          `${vehicles[index].year} ${vehicles[index].make} ${vehicles[index].model} has been reserved.`,
          vehicles[index].id,
          'vehicle'
        );
      } else if (status === 'sold') {
        await addNotification(
          'vehicle_sold',
          'Vehicle Sold',
          `${vehicles[index].year} ${vehicles[index].make} ${vehicles[index].model} has been marked as SOLD.`,
          vehicles[index].id,
          'vehicle'
        );
      }
      res.json({ vehicle: vehicles[index], previousStatus: oldStatus });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to update vehicle status', details: err.message });
    }
  });

  app.delete('/api/inventory/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const deleted = await VehicleModel.findOneAndDelete({ id: req.params.id }).lean();
        if (!deleted) return res.status(404).json({ error: 'Vehicle not found' });

        const index = vehicles.findIndex((v) => v.id === req.params.id);
        if (index !== -1) vehicles.splice(index, 1);

        return res.json({ success: true, vehicle: deleted });
      }

      const index = vehicles.findIndex((v) => v.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Vehicle not found' });
      const removed = vehicles.splice(index, 1)[0];
      res.json({ success: true, vehicle: removed });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to delete vehicle', details: err.message });
    }
  });

  // ==========================================
  // LEADS API
  // ==========================================
  app.get('/api/leads', async (req, res) => {
    try {
      if (isMongoConnected) {
        const dbLeads = await LeadModel.find({}).sort({ createdAt: -1 }).lean();
        return res.json({ leads: dbLeads });
      }
      res.json({ leads });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch leads', details: err.message });
    }
  });

  app.post('/api/leads', async (req, res) => {
    try {
      const newLead = {
        ...req.body,
        id: req.body.id || `lead-${Date.now().toString().slice(-4)}`,
        status: req.body.status || 'New',
        createdAt: new Date().toISOString(),
        score: req.body.score || Math.floor(75 + Math.random() * 20)
      };

      if (isMongoConnected) {
        await LeadModel.create(newLead);
      }
      leads.unshift(newLead);

      await addNotification(
        'lead_created',
        'New Inbound Lead',
        `${newLead.name} inquired via ${newLead.source}.`,
        newLead.id,
        'lead'
      );
      res.status(201).json({ lead: newLead });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to create lead', details: err.message });
    }
  });

  app.put('/api/leads/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const updated = await LeadModel.findOneAndUpdate(
          { id: req.params.id },
          { $set: req.body },
          { new: true }
        ).lean();
        if (!updated) return res.status(404).json({ error: 'Lead not found' });

        const index = leads.findIndex((l) => l.id === req.params.id);
        if (index !== -1) leads[index] = { ...leads[index], ...req.body };

        return res.json({ lead: updated });
      }

      const index = leads.findIndex((l) => l.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Lead not found' });
      leads[index] = { ...leads[index], ...req.body };
      res.json({ lead: leads[index] });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to update lead', details: err.message });
    }
  });

  app.delete('/api/leads/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const deleted = await LeadModel.findOneAndDelete({ id: req.params.id }).lean();
        if (!deleted) return res.status(404).json({ error: 'Lead not found' });

        const index = leads.findIndex((l) => l.id === req.params.id);
        if (index !== -1) leads.splice(index, 1);

        return res.json({ success: true, lead: deleted });
      }

      const index = leads.findIndex((l) => l.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Lead not found' });
      const deleted = leads.splice(index, 1)[0];
      res.json({ success: true, lead: deleted });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to delete lead', details: err.message });
    }
  });

  // Convert lead to customer
  app.post('/api/leads/:id/convert-customer', async (req, res) => {
    try {
      let leadObj: any = null;
      let existingCust: any = null;

      if (isMongoConnected) {
        leadObj = await LeadModel.findOne({ id: req.params.id });
        if (!leadObj) return res.status(404).json({ error: 'Lead not found' });

        existingCust = await CustomerModel.findOne({
          email: new RegExp(`^${leadObj.email}$`, 'i')
        });

        if (!existingCust) {
          existingCust = await CustomerModel.create({
            id: `cust-${Date.now().toString().slice(-4)}`,
            name: leadObj.name,
            email: leadObj.email,
            phone: leadObj.phone,
            notes: `Converted from Lead ${leadObj.id} (${leadObj.source}). ${leadObj.notes || ''}`,
            createdAt: new Date().toISOString()
          });
        }

        leadObj.customerId = existingCust.id;
        leadObj.status = 'Qualified';
        await leadObj.save();

        return res.json({ customer: existingCust.toJSON(), lead: leadObj.toJSON() });
      }

      const lead = leads.find((l) => l.id === req.params.id);
      if (!lead) return res.status(404).json({ error: 'Lead not found' });

      existingCust = customers.find((c) => c.email.toLowerCase() === lead.email.toLowerCase());
      if (!existingCust) {
        existingCust = {
          id: `cust-${Date.now().toString().slice(-4)}`,
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          notes: `Converted from Lead ${lead.id} (${lead.source}). ${lead.notes || ''}`,
          createdAt: new Date().toISOString()
        };
        customers.unshift(existingCust);
      }
      lead.customerId = existingCust.id;
      lead.status = 'Qualified';
      res.json({ customer: existingCust, lead });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to convert lead', details: err.message });
    }
  });

  // ==========================================
  // CUSTOMERS API
  // ==========================================
  app.get('/api/customers', async (req, res) => {
    try {
      if (isMongoConnected) {
        const dbCustomers = await CustomerModel.find({}).sort({ createdAt: -1 }).lean();
        return res.json({ customers: dbCustomers });
      }
      res.json({ customers });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch customers', details: err.message });
    }
  });

  app.post('/api/customers', async (req, res) => {
    try {
      const newCust = {
        ...req.body,
        id: req.body.id || `cust-${Date.now().toString().slice(-4)}`,
        createdAt: new Date().toISOString()
      };

      if (isMongoConnected) {
        await CustomerModel.create(newCust);
      }
      customers.unshift(newCust);

      res.status(201).json({ customer: newCust });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to create customer', details: err.message });
    }
  });

  app.put('/api/customers/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const updated = await CustomerModel.findOneAndUpdate(
          { id: req.params.id },
          { $set: req.body },
          { new: true }
        ).lean();
        if (!updated) return res.status(404).json({ error: 'Customer not found' });

        const index = customers.findIndex((c) => c.id === req.params.id);
        if (index !== -1) customers[index] = { ...customers[index], ...req.body };

        return res.json({ customer: updated });
      }

      const index = customers.findIndex((c) => c.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Customer not found' });
      customers[index] = { ...customers[index], ...req.body };
      res.json({ customer: customers[index] });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to update customer', details: err.message });
    }
  });

  app.delete('/api/customers/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const deleted = await CustomerModel.findOneAndDelete({ id: req.params.id }).lean();
        if (!deleted) return res.status(404).json({ error: 'Customer not found' });

        const index = customers.findIndex((c) => c.id === req.params.id);
        if (index !== -1) customers.splice(index, 1);

        return res.json({ success: true, customer: deleted });
      }

      const index = customers.findIndex((c) => c.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Customer not found' });
      const deleted = customers.splice(index, 1)[0];
      res.json({ success: true, customer: deleted });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to delete customer', details: err.message });
    }
  });

  // ==========================================
  // TEST DRIVES API
  // ==========================================
  app.get('/api/test-drives', async (req, res) => {
    try {
      if (isMongoConnected) {
        const dbDrives = await TestDriveModel.find({}).sort({ date: -1 }).lean();
        return res.json({ testDrives: dbDrives });
      }
      res.json({ testDrives });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch test drives', details: err.message });
    }
  });

  app.post('/api/test-drives', async (req, res) => {
    try {
      const newDrive = {
        ...req.body,
        id: req.body.id || `td-${Date.now().toString().slice(-4)}`,
        status: req.body.status || 'Scheduled',
        createdAt: new Date().toISOString()
      };

      let custObj: any = null;

      if (isMongoConnected) {
        if (newDrive.customerEmail) {
          custObj = await CustomerModel.findOne({
            email: new RegExp(`^${newDrive.customerEmail}$`, 'i')
          });
        }

        if (!custObj && newDrive.customerName && newDrive.customerEmail) {
          custObj = await CustomerModel.create({
            id: `cust-${Date.now().toString().slice(-4)}`,
            name: newDrive.customerName,
            email: newDrive.customerEmail,
            phone: newDrive.customerPhone || '',
            notes: `Created from test-drive booking for vehicle ${newDrive.vehicleId}`,
            createdAt: new Date().toISOString()
          });
        }

        if (custObj) {
          newDrive.customerId = custObj.id;
        }

        await TestDriveModel.create(newDrive);
      } else {
        // In-memory customer creation
        let cust = customers.find(
          (c) => c.email.toLowerCase() === (newDrive.customerEmail || '').toLowerCase()
        );
        if (!cust && newDrive.customerName && newDrive.customerEmail) {
          cust = {
            id: `cust-${Date.now().toString().slice(-4)}`,
            name: newDrive.customerName,
            email: newDrive.customerEmail,
            phone: newDrive.customerPhone || '',
            notes: `Created from test-drive booking for vehicle ${newDrive.vehicleId}`,
            createdAt: new Date().toISOString()
          };
          customers.unshift(cust);
          newDrive.customerId = cust.id;
          custObj = cust;
        }
      }

      testDrives.unshift(newDrive);

      // Notification
      let vehicleName = 'Selected Vehicle';
      if (isMongoConnected) {
        const v = await VehicleModel.findOne({ id: newDrive.vehicleId }).lean();
        if (v) vehicleName = `${v.year} ${v.make} ${v.model}`;
      } else {
        const v = vehicles.find((item) => item.id === newDrive.vehicleId);
        if (v) vehicleName = `${v.year} ${v.make} ${v.model}`;
      }

      await addNotification(
        'test_drive_booked',
        'Test Drive Booked',
        `${newDrive.customerName} scheduled a test drive for ${vehicleName} on ${newDrive.date} at ${newDrive.timeSlot}.`,
        newDrive.id,
        'testDrive'
      );

      res.status(201).json({ testDrive: newDrive, customer: custObj });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to schedule test drive', details: err.message });
    }
  });

  app.put('/api/test-drives/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const updated = await TestDriveModel.findOneAndUpdate(
          { id: req.params.id },
          { $set: req.body },
          { new: true }
        ).lean();
        if (!updated) return res.status(404).json({ error: 'Test drive not found' });

        const index = testDrives.findIndex((td) => td.id === req.params.id);
        if (index !== -1) testDrives[index] = { ...testDrives[index], ...req.body };

        return res.json({ testDrive: updated });
      }

      const index = testDrives.findIndex((td) => td.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Test drive not found' });
      testDrives[index] = { ...testDrives[index], ...req.body };
      res.json({ testDrive: testDrives[index] });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to update test drive', details: err.message });
    }
  });

  app.delete('/api/test-drives/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const deleted = await TestDriveModel.findOneAndDelete({ id: req.params.id }).lean();
        if (!deleted) return res.status(404).json({ error: 'Test drive not found' });

        const index = testDrives.findIndex((td) => td.id === req.params.id);
        if (index !== -1) testDrives.splice(index, 1);

        return res.json({ success: true, testDrive: deleted });
      }

      const index = testDrives.findIndex((td) => td.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Test drive not found' });
      const deleted = testDrives.splice(index, 1)[0];
      res.json({ success: true, testDrive: deleted });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to delete test drive', details: err.message });
    }
  });

  // ==========================================
  // SALES PIPELINE API
  // ==========================================
  app.get('/api/sales', async (req, res) => {
    try {
      if (isMongoConnected) {
        const dbSales = await SaleModel.find({}).sort({ createdAt: -1 }).lean();
        return res.json({ sales: dbSales });
      }
      res.json({ sales });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch sales', details: err.message });
    }
  });

  app.post('/api/sales', async (req, res) => {
    try {
      const newSale = {
        ...req.body,
        id: req.body.id || `sale-${Date.now().toString().slice(-4)}`,
        dealNumber: req.body.dealNumber || `DEAL-2026-${Math.floor(100 + Math.random() * 900)}`,
        status: req.body.status || 'New Deal',
        createdAt: new Date().toISOString()
      };

      if (isMongoConnected) {
        await SaleModel.create(newSale);

        // Update vehicle status
        if (newSale.vehicleId) {
          const vStatus = newSale.status === 'Delivered' ? 'sold' : 'reserved';
          await VehicleModel.findOneAndUpdate({ id: newSale.vehicleId }, { status: vStatus });
        }
      } else {
        if (newSale.vehicleId) {
          const vIdx = vehicles.findIndex((v) => v.id === newSale.vehicleId);
          if (vIdx !== -1) {
            vehicles[vIdx].status = newSale.status === 'Delivered' ? 'sold' : 'reserved';
          }
        }
      }

      sales.unshift(newSale);

      await addNotification(
        'system',
        'New Deal Created',
        `Deal ${newSale.dealNumber} initiated for $${(newSale.salePrice || 0).toLocaleString()}.`,
        newSale.id,
        'sale'
      );

      res.status(201).json({ sale: newSale });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to create sale', details: err.message });
    }
  });

  app.put('/api/sales/:id', async (req, res) => {
    try {
      const updateData = { ...req.body, updatedAt: new Date().toISOString() };

      if (isMongoConnected) {
        const updated = await SaleModel.findOneAndUpdate(
          { id: req.params.id },
          { $set: updateData },
          { new: true }
        ).lean();
        if (!updated) return res.status(404).json({ error: 'Sale not found' });

        if (updated.vehicleId) {
          let vStatus = 'available';
          if (updated.status === 'Delivered') vStatus = 'sold';
          else if (updated.status !== 'Cancelled') vStatus = 'reserved';

          await VehicleModel.findOneAndUpdate({ id: updated.vehicleId }, { status: vStatus });
        }

        const index = sales.findIndex((s) => s.id === req.params.id);
        if (index !== -1) sales[index] = { ...sales[index], ...updateData };

        return res.json({ sale: updated });
      }

      const index = sales.findIndex((s) => s.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Sale not found' });
      sales[index] = { ...sales[index], ...updateData };

      const vehicleId = sales[index].vehicleId;
      const vIdx = vehicles.findIndex((v) => v.id === vehicleId);
      if (vIdx !== -1) {
        if (sales[index].status === 'Delivered') {
          vehicles[vIdx].status = 'sold';
        } else if (sales[index].status === 'Cancelled') {
          vehicles[vIdx].status = 'available';
        } else {
          vehicles[vIdx].status = 'reserved';
        }
      }

      res.json({ sale: sales[index] });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to update sale', details: err.message });
    }
  });

  app.delete('/api/sales/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const deleted = await SaleModel.findOneAndDelete({ id: req.params.id }).lean();
        if (!deleted) return res.status(404).json({ error: 'Sale not found' });

        const index = sales.findIndex((s) => s.id === req.params.id);
        if (index !== -1) sales.splice(index, 1);

        return res.json({ success: true, sale: deleted });
      }

      const index = sales.findIndex((s) => s.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Sale not found' });
      const deleted = sales.splice(index, 1)[0];
      res.json({ success: true, sale: deleted });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to delete sale', details: err.message });
    }
  });

  // ==========================================
  // FINANCE API
  // ==========================================
  app.get('/api/finance', async (req, res) => {
    try {
      if (isMongoConnected) {
        const dbFinance = await FinanceAppModel.find({}).sort({ submittedAt: -1 }).lean();
        return res.json({ financeApplications: dbFinance });
      }
      res.json({ financeApplications: financeApps });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch finance applications', details: err.message });
    }
  });

  app.post('/api/finance', async (req, res) => {
    try {
      const newFin = {
        ...req.body,
        id: req.body.id || `fin-${Date.now().toString().slice(-4)}`,
        status: req.body.status || 'Submitted',
        submittedAt: new Date().toISOString()
      };

      if (isMongoConnected) {
        await FinanceAppModel.create(newFin);
      }
      financeApps.unshift(newFin);

      res.status(201).json({ financeApplication: newFin });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to create finance application', details: err.message });
    }
  });

  app.put('/api/finance/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const current = await FinanceAppModel.findOne({ id: req.params.id });
        if (!current) return res.status(404).json({ error: 'Finance app not found' });

        const oldStatus = current.status;
        Object.assign(current, req.body);

        if (req.body.status === 'Approved' && oldStatus !== 'Approved') {
          current.approvedAt = new Date().toISOString();
          await addNotification(
            'finance_approved',
            'Finance Approved',
            `Finance application approved for $${(current.requestedAmount || 0).toLocaleString()} at ${current.interestRate}% APR.`,
            current.id,
            'finance'
          );
        }

        await current.save();

        const index = financeApps.findIndex((f) => f.id === req.params.id);
        if (index !== -1) financeApps[index] = { ...financeApps[index], ...req.body };

        return res.json({ financeApplication: current.toJSON() });
      }

      const index = financeApps.findIndex((f) => f.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Finance app not found' });
      const oldStatus = financeApps[index].status;
      financeApps[index] = { ...financeApps[index], ...req.body };

      if (req.body.status === 'Approved' && oldStatus !== 'Approved') {
        financeApps[index].approvedAt = new Date().toISOString();
        await addNotification(
          'finance_approved',
          'Finance Approved',
          `Finance application approved for $${(financeApps[index].requestedAmount || 0).toLocaleString()} at ${financeApps[index].interestRate}% APR.`,
          financeApps[index].id,
          'finance'
        );
      }
      res.json({ financeApplication: financeApps[index] });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to update finance application', details: err.message });
    }
  });

  app.delete('/api/finance/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const deleted = await FinanceAppModel.findOneAndDelete({ id: req.params.id }).lean();
        if (!deleted) return res.status(404).json({ error: 'Finance app not found' });

        const index = financeApps.findIndex((f) => f.id === req.params.id);
        if (index !== -1) financeApps.splice(index, 1);

        return res.json({ success: true, financeApplication: deleted });
      }

      const index = financeApps.findIndex((f) => f.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Finance app not found' });
      const deleted = financeApps.splice(index, 1)[0];
      res.json({ success: true, financeApplication: deleted });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to delete finance application', details: err.message });
    }
  });

  // ==========================================
  // DOCUMENTS API
  // ==========================================
  app.get('/api/documents', async (req, res) => {
    try {
      if (isMongoConnected) {
        const dbDocs = await DocumentModel.find({}).sort({ uploadedAt: -1 }).lean();
        return res.json({ documents: dbDocs });
      }
      res.json({ documents });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch documents', details: err.message });
    }
  });

  app.post('/api/documents', async (req, res) => {
    try {
      const newDoc = {
        ...req.body,
        id: req.body.id || `doc-${Date.now().toString().slice(-4)}`,
        uploadedAt: new Date().toISOString()
      };

      if (isMongoConnected) {
        await DocumentModel.create(newDoc);
      }
      documents.unshift(newDoc);

      res.status(201).json({ document: newDoc });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to create document', details: err.message });
    }
  });

  app.put('/api/documents/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const updated = await DocumentModel.findOneAndUpdate(
          { id: req.params.id },
          { $set: req.body },
          { new: true }
        ).lean();
        if (!updated) return res.status(404).json({ error: 'Document not found' });

        const index = documents.findIndex((d) => d.id === req.params.id);
        if (index !== -1) documents[index] = { ...documents[index], ...req.body };

        return res.json({ document: updated });
      }

      const index = documents.findIndex((d) => d.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Document not found' });
      documents[index] = { ...documents[index], ...req.body };
      res.json({ document: documents[index] });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to update document', details: err.message });
    }
  });

  app.delete('/api/documents/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const deleted = await DocumentModel.findOneAndDelete({ id: req.params.id }).lean();
        if (!deleted) return res.status(404).json({ error: 'Document not found' });

        const index = documents.findIndex((d) => d.id === req.params.id);
        if (index !== -1) documents.splice(index, 1);

        return res.json({ success: true, document: deleted });
      }

      const index = documents.findIndex((d) => d.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Document not found' });
      const deleted = documents.splice(index, 1)[0];
      res.json({ success: true, document: deleted });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to delete document', details: err.message });
    }
  });

  // ==========================================
  // EMPLOYEES API
  // ==========================================
  app.get('/api/employees', async (req, res) => {
    try {
      if (isMongoConnected) {
        const dbEmployees = await EmployeeModel.find({}).lean();
        return res.json({ employees: dbEmployees });
      }
      res.json({ employees });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch employees', details: err.message });
    }
  });

  app.post('/api/employees', async (req, res) => {
    try {
      const newEmp = {
        ...req.body,
        id: req.body.id || `emp-${Date.now().toString().slice(-4)}`,
        active: req.body.active !== undefined ? req.body.active : true,
        salesCount: req.body.salesCount || 0,
        dealsClosed: req.body.dealsClosed || 0,
        hireDate: req.body.hireDate || new Date().toISOString().split('T')[0],
        avatar:
          req.body.avatar ||
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
      };

      if (isMongoConnected) {
        await EmployeeModel.create(newEmp);
      }
      employees.unshift(newEmp);

      res.status(201).json({ employee: newEmp });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to create employee', details: err.message });
    }
  });

  app.put('/api/employees/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const updated = await EmployeeModel.findOneAndUpdate(
          { id: req.params.id },
          { $set: req.body },
          { new: true }
        ).lean();
        if (!updated) return res.status(404).json({ error: 'Employee not found' });

        const index = employees.findIndex((e) => e.id === req.params.id);
        if (index !== -1) employees[index] = { ...employees[index], ...req.body };

        return res.json({ employee: updated });
      }

      const index = employees.findIndex((e) => e.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Employee not found' });
      employees[index] = { ...employees[index], ...req.body };
      res.json({ employee: employees[index] });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to update employee', details: err.message });
    }
  });

  app.delete('/api/employees/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        const deleted = await EmployeeModel.findOneAndDelete({ id: req.params.id }).lean();
        if (!deleted) return res.status(404).json({ error: 'Employee not found' });

        const index = employees.findIndex((e) => e.id === req.params.id);
        if (index !== -1) employees.splice(index, 1);

        return res.json({ success: true, employee: deleted });
      }

      const index = employees.findIndex((e) => e.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Employee not found' });
      const deleted = employees.splice(index, 1)[0];
      res.json({ success: true, employee: deleted });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to delete employee', details: err.message });
    }
  });

  // ==========================================
  // NOTIFICATIONS API
  // ==========================================
  app.get('/api/notifications', async (req, res) => {
    try {
      if (isMongoConnected) {
        const dbNotifs = await NotificationModel.find({}).sort({ timestamp: -1 }).lean();
        return res.json({ notifications: dbNotifs });
      }
      res.json({ notifications });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch notifications', details: err.message });
    }
  });

  app.patch('/api/notifications/:id/read', async (req, res) => {
    try {
      if (isMongoConnected) {
        await NotificationModel.findOneAndUpdate({ id: req.params.id }, { $set: { read: true } });
        const allNotifs = await NotificationModel.find({}).sort({ timestamp: -1 }).lean();
        return res.json({ success: true, notifications: allNotifs });
      }

      const notif = notifications.find((n) => n.id === req.params.id);
      if (notif) notif.read = true;
      res.json({ success: true, notifications });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to mark notification read', details: err.message });
    }
  });

  app.patch('/api/notifications/read-all', async (req, res) => {
    try {
      if (isMongoConnected) {
        await NotificationModel.updateMany({}, { $set: { read: true } });
        const allNotifs = await NotificationModel.find({}).sort({ timestamp: -1 }).lean();
        return res.json({ success: true, notifications: allNotifs });
      }

      notifications.forEach((n) => (n.read = true));
      res.json({ success: true, notifications });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to mark all notifications read', details: err.message });
    }
  });

  app.delete('/api/notifications/:id', async (req, res) => {
    try {
      if (isMongoConnected) {
        await NotificationModel.findOneAndDelete({ id: req.params.id });
        const allNotifs = await NotificationModel.find({}).sort({ timestamp: -1 }).lean();
        return res.json({ success: true, notifications: allNotifs });
      }

      const index = notifications.findIndex((n) => n.id === req.params.id);
      if (index !== -1) notifications.splice(index, 1);
      res.json({ success: true, notifications });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to delete notification', details: err.message });
    }
  });

  // ==========================================
  // SETTINGS API
  // ==========================================
  app.get('/api/settings', async (req, res) => {
    try {
      if (isMongoConnected) {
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

  app.put('/api/settings', async (req, res) => {
    try {
      if (isMongoConnected) {
        const updated = await SettingsModel.findOneAndUpdate(
          { id: 'main_dealership' },
          { $set: req.body },
          { new: true, upsert: true }
        ).lean();
        settings = { ...settings, ...req.body };
        return res.json({ settings: updated });
      }

      settings = { ...settings, ...req.body };
      res.json({ settings });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to update settings', details: err.message });
    }
  });

  // ==========================================
  // AI CONCIERGE API (Gemini Powered)
  // ==========================================
  app.post('/api/ai/concierge', async (req, res) => {
    try {
      const { message, conversationHistory } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      // Compact representation of available inventory for the prompt
      let availableVehicles: any[] = [];
      if (isMongoConnected) {
        availableVehicles = await VehicleModel.find({ status: 'available' }).lean();
      } else {
        availableVehicles = vehicles.filter((v) => v.status === 'available');
      }

      const inventoryCatalog = availableVehicles.map((v) => ({
        id: v.id,
        year: v.year,
        make: v.make,
        model: v.model,
        trim: v.trim,
        price: v.price,
        mileage: v.mileage,
        bodyType: v.bodyType,
        fuelType: v.fuelType,
        transmission: v.transmission,
        drivetrain: v.drivetrain,
        horsepower: v.horsepower,
        description: v.description,
        features: v.features
      }));

      const ai = getGeminiClient();

      if (ai) {
        const systemPrompt = `You are the BookToDrive AI Concierge, a knowledgeable, sophisticated automotive consultant at BookToDrive Prestige Motors.
Your mission is to help luxury and performance car buyers discover their perfect vehicle, answer technical questions, compare specifications, calculate financing insights, and seamlessly invite them to book test drives.

IMPORTANT GUIDELINES:
1. ONLY recommend vehicles that currently exist in the following live showroom catalog:
${JSON.stringify(inventoryCatalog, null, 2)}
2. If a requested vehicle is not in inventory, state so politely and recommend the closest high-match in stock.
3. Be conversational, refined, and automotive-literate (discuss torque curves, electric architecture, air suspension, handling, cabin acoustics).
4. Provide structured JSON recommendations at the end of your message if specific vehicles match.

You must respond in JSON format with the following schema:
{
  "replyText": "Your markdown-formatted response to the client. Keep it engaging, precise and helpful.",
  "recommendedVehicleIds": ["veh-001", "veh-002"], // IDs of matched vehicles from the catalog, or empty array
  "suggestedFollowUps": ["Question 1", "Question 2", "Book a test drive"] // 2 to 4 contextual follow-up prompts
}`;

        const promptText = `Customer message: "${message}"\nPrevious conversation summary: ${JSON.stringify(
          (conversationHistory || []).slice(-4)
        )}`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: promptText,
          config: {
            systemInstruction: systemPrompt,
            responseMimeType: 'application/json',
            temperature: 0.7
          }
        });

        const rawText = response.text || '{}';
        try {
          const parsed = JSON.parse(rawText);
          const matchedVehicles = (parsed.recommendedVehicleIds || [])
            .map((id: string) => availableVehicles.find((v) => v.id === id))
            .filter(Boolean);

          return res.json({
            replyText: parsed.replyText || 'Here is what I found in our showroom for you.',
            recommendedVehicleIds: parsed.recommendedVehicleIds || [],
            recommendedVehicles: matchedVehicles,
            suggestedFollowUps: parsed.suggestedFollowUps || [
              'Schedule a test drive',
              'Estimate monthly payments',
              'Compare with another model'
            ]
          });
        } catch {
          return res.json({
            replyText: rawText,
            recommendedVehicleIds: [],
            recommendedVehicles: [],
            suggestedFollowUps: [
              'Show all available SUVs',
              'Filter electric vehicles',
              'Book a test drive'
            ]
          });
        }
      }

      // Intelligent deterministic fallback if API key is not configured
      const lower = message.toLowerCase();
      let matched = availableVehicles;

      if (lower.includes('electric') || lower.includes('ev') || lower.includes('battery')) {
        matched = matched.filter((v) => v.fuelType === 'Electric');
      } else if (lower.includes('suv') || lower.includes('truck')) {
        matched = matched.filter((v) => v.bodyType === 'SUV' || v.bodyType === 'Truck');
      } else if (
        lower.includes('coupe') ||
        lower.includes('sport') ||
        lower.includes('porsche') ||
        lower.includes('fast')
      ) {
        matched = matched.filter((v) => v.bodyType === 'Coupe' || v.horsepower >= 500);
      } else if (
        lower.includes('budget') ||
        lower.includes('under 100k') ||
        lower.includes('cheap') ||
        lower.includes('under $100,000')
      ) {
        matched = matched.filter((v) => v.price <= 100000);
      } else if (lower.includes('lowest mileage') || lower.includes('low mileage')) {
        matched = [...matched].sort((a, b) => a.mileage - b.mileage).slice(0, 3);
      }

      if (matched.length === 0) {
        matched = availableVehicles.slice(0, 2);
      }

      const topMatches = matched.slice(0, 3);

      return res.json({
        replyText: `I analyzed our live inventory for **"${message}"**. Here are the most compelling luxury and performance vehicles currently available on our showroom floor that match your criteria. Each vehicle comes complete with comprehensive inspection records and test-drive readiness.`,
        recommendedVehicleIds: topMatches.map((v) => v.id),
        recommendedVehicles: topMatches,
        suggestedFollowUps: [
          'Book a VIP test drive',
          'Calculate lease & financing',
          'Show vehicles under $100,000',
          'Compare specifications'
        ]
      });
    } catch (error: any) {
      console.error('AI Concierge Error:', error);
      res.status(500).json({
        error: 'Failed to process AI Concierge request',
        details: error.message
      });
    }
  });

  // ==========================================
  // AI BUSINESS BRIEFING API (Dealer Dashboard)
  // ==========================================
  app.post('/api/ai/business-briefing', async (req, res) => {
    try {
      let curVehicles = vehicles;
      let curLeads = leads;
      let curDrives = testDrives;
      let curSales = sales;

      if (isMongoConnected) {
        [curVehicles, curLeads, curDrives, curSales] = await Promise.all([
          VehicleModel.find({}).lean(),
          LeadModel.find({}).lean(),
          TestDriveModel.find({}).lean(),
          SaleModel.find({}).lean()
        ]);
      }

      const activeInventoryCount = curVehicles.filter((v) => v.status === 'available').length;
      const reservedCount = curVehicles.filter((v) => v.status === 'reserved').length;
      const soldCount = curVehicles.filter((v) => v.status === 'sold').length;
      const totalInventoryValue = curVehicles
        .filter((v) => v.status === 'available')
        .reduce((sum, v) => sum + v.price, 0);

      const highIntentLeads = curLeads.filter(
        (l) => (l.score || 0) >= 85 && l.status !== 'Closed Won' && l.status !== 'Closed Lost'
      );
      const upcomingTestDrivesCount = curDrives.filter((t) => t.status === 'Scheduled').length;
      const openDealsCount = curSales.filter(
        (s) => s.status !== 'Delivered' && s.status !== 'Cancelled'
      ).length;
      const pipelineVolume = curSales
        .filter((s) => s.status !== 'Delivered' && s.status !== 'Cancelled')
        .reduce((sum, s) => sum + s.salePrice, 0);

      const totalRevenue = curSales
        .filter((s) => s.status === 'Delivered')
        .reduce((sum, s) => sum + s.salePrice, 0);

      const ai = getGeminiClient();

      if (ai) {
        const briefingPrompt = `You are the AI Dealership Executive Copilot for BookToDrive.
Analyze the following live dealership metrics and provide a concise, sharp, high-impact executive briefing for the General Sales Manager.

Current Dealership State:
- Available Inventory: ${activeInventoryCount} vehicles ($${totalInventoryValue.toLocaleString()} asset value)
- Reserved: ${reservedCount}, Sold this period: ${soldCount}
- High-Intent Leads Requiring Immediate Action: ${highIntentLeads.length} leads (Total leads: ${curLeads.length})
- Scheduled Upcoming Test Drives: ${upcomingTestDrivesCount}
- Active Pipeline Deals: ${openDealsCount} deals ($${pipelineVolume.toLocaleString()} pipeline volume)
- Delivered Closed Revenue: $${totalRevenue.toLocaleString()}
- Key Active Leads: ${JSON.stringify(
          highIntentLeads.map((l) => ({
            name: l.name,
            vehicle: l.interestedVehicleId,
            status: l.status,
            score: l.score,
            nextFollowUp: l.nextFollowUpDate
          }))
        )}

Generate a JSON response matching this schema:
{
  "summary": "1-2 punchy sentences summarizing today's executive status and revenue momentum",
  "keyHighlights": [
    "Highlight 1 (e.g. high intent lead urgency)",
    "Highlight 2 (e.g. test drive conversion opportunity)",
    "Highlight 3 (e.g. inventory turn recommendation)"
  ],
  "actionItems": [
    { "title": "Urgent Action Title", "description": "Specific action detail", "priority": "High" | "Medium", "assignedTo": "Role" }
  ],
  "inventoryOpportunity": "One specific vehicle or segment that should be actively showcased today."
}`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: briefingPrompt,
          config: {
            responseMimeType: 'application/json',
            temperature: 0.6
          }
        });

        const parsed = JSON.parse(response.text || '{}');
        return res.json({ briefing: parsed });
      }

      // Fallback business briefing
      return res.json({
        briefing: {
          summary: `${highIntentLeads.length} high-intent buyers require strategic follow-up today, while $${pipelineVolume.toLocaleString()} remains active across ${openDealsCount} open sales negotiations.`,
          keyHighlights: [
            `${upcomingTestDrivesCount} VIP test drives scheduled for today and tomorrow with pre-approved buyers.`,
            `Showroom inventory sits at ${activeInventoryCount} frontline vehicles valued at $${(totalInventoryValue / 1000000).toFixed(1)}M.`,
            `Mercedes-AMG G 63 and Corvette Z06 are experiencing highest inquiry velocity this week.`
          ],
          actionItems: [
            {
              title: 'Finalize Marcus Vance 911 GT3 Negotiation',
              description:
                'Customer requested build sheet review before Friday test drive; high probability of same-day contract.',
              priority: 'High',
              assignedTo: 'Jordan Hayes'
            },
            {
              title: 'Prep Audi RS e-tron GT for Elena Rostova',
              description:
                'Confirm 800V fast-charge battery prep and interior detailing prior to 11:00 AM appointment.',
              priority: 'High',
              assignedTo: 'Dominic Reyes'
            },
            {
              title: 'Follow-up on Chase Auto Finance Stips',
              description:
                'Submit verified insurance documents for David Chen DEAL-2026-089.',
              priority: 'Medium',
              assignedTo: 'Sophia Patel'
            }
          ],
          inventoryOpportunity:
            'Electric GT Sedans (Audi RS e-tron GT & Lucid/Tesla) are receiving 40% of digital concierge inquiries.'
        }
      });
    } catch (err: any) {
      console.error('AI Briefing Error:', err);
      res.status(500).json({ error: 'Failed to generate AI Business Briefing', details: err.message });
    }
  });

  // ==========================================
  // VEO VIDEO GENERATION API
  // ==========================================
  app.post('/api/generate-video', async (req, res) => {
    try {
      const { imageBase64, mimeType = 'image/jpeg', prompt, aspectRatio = '16:9' } = req.body;
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(400).json({
          error: 'Gemini API client not initialized. Ensure GEMINI_API_KEY is configured.'
        });
      }

      const defaultPrompt =
        'Cinematic seamless looping video of a luxury red sports car driving smoothly on a scenic coastal highway, smooth continuous motion, loop style, photorealistic, 4k detail';

      const payload: any = {
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt || defaultPrompt,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: aspectRatio === '9:16' ? '9:16' : '16:9'
        }
      };

      if (imageBase64) {
        const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
        payload.image = {
          imageBytes: cleanBase64,
          mimeType: mimeType || 'image/jpeg'
        };
      }

      const operation = await ai.models.generateVideos(payload);
      res.json({ operationName: operation.name });
    } catch (err: any) {
      console.error('Video generation start error:', err);
      res.status(500).json({ error: err.message || 'Failed to start Veo video generation' });
    }
  });

  app.post('/api/video-status', async (req, res) => {
    try {
      const { operationName } = req.body;
      if (!operationName) return res.status(400).json({ error: 'operationName is required' });
      const ai = getGeminiClient();
      if (!ai) return res.status(400).json({ error: 'Gemini API not configured' });

      const op = { name: operationName } as any;
      const updated = await ai.operations.getVideosOperation({ operation: op });
      res.json({
        done: !!updated.done,
        error: updated.error || null,
        response: updated.response || null
      });
    } catch (err: any) {
      console.error('Video status check error:', err);
      res.status(500).json({ error: err.message || 'Failed to poll video status' });
    }
  });

  app.post('/api/video-download', async (req, res) => {
    try {
      const { operationName } = req.body;
      if (!operationName) return res.status(400).json({ error: 'operationName is required' });
      const ai = getGeminiClient();
      if (!ai) return res.status(400).json({ error: 'Gemini API not configured' });

      const op = { name: operationName } as any;
      const updated = await ai.operations.getVideosOperation({ operation: op });
      const uri = updated.response?.generatedVideos?.[0]?.video?.uri;
      if (!uri) {
        return res.status(404).json({ error: 'Generated video URI not found in operation' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      const videoRes = await fetch(uri, {
        headers: { 'x-goog-api-key': apiKey || '' }
      });

      if (!videoRes.ok) {
        return res.status(videoRes.status).json({
          error: `Failed to fetch video from upstream URI: ${videoRes.statusText}`
        });
      }

      res.setHeader('Content-Type', 'video/mp4');
      const arrayBuffer = await videoRes.arrayBuffer();
      res.send(Buffer.from(arrayBuffer));
    } catch (err: any) {
      console.error('Video download error:', err);
      res.status(500).json({ error: err.message || 'Failed to stream video file' });
    }
  });

  // ==========================================
  // PUBLIC VIDEOS DISCOVERY & SERVING
  // ==========================================
  app.get('/api/public-videos', (req, res) => {
    try {
      const publicDir = path.join(process.cwd(), 'public');
      const assetsDir = path.join(process.cwd(), 'assets');
      const videoExtensions = ['.mp4', '.webm', '.mov', '.ogg', '.m4v'];
      const videos: string[] = [];

      if (fs.existsSync(publicDir)) {
        const files = fs.readdirSync(publicDir);
        files.forEach((file) => {
          if (file.includes('.bak')) return;
          const ext = path.extname(file).toLowerCase();
          if (videoExtensions.includes(ext)) {
            videos.push(`/${file}`);
          }
        });
      }

      if (fs.existsSync(assetsDir)) {
        const files = fs.readdirSync(assetsDir);
        files.forEach((file) => {
          const ext = path.extname(file).toLowerCase();
          if (videoExtensions.includes(ext)) {
            videos.push(`/assets/${file}`);
          }
        });
      }

      res.json({ videos });
    } catch (err: any) {
      console.error('Error scanning public videos:', err);
      res.status(500).json({ error: 'Failed to scan videos', videos: [] });
    }
  });

  // Health check endpoint
  app.get('/api/health', async (req, res) => {
    let vehicleCount = vehicles.length;
    let leadCount = leads.length;
    let customerCount = customers.length;
    let testDriveCount = testDrives.length;
    let saleCount = sales.length;

    if (isMongoConnected) {
      try {
        [vehicleCount, leadCount, customerCount, testDriveCount, saleCount] = await Promise.all([
          VehicleModel.countDocuments(),
          LeadModel.countDocuments(),
          CustomerModel.countDocuments(),
          TestDriveModel.countDocuments(),
          SaleModel.countDocuments()
        ]);
      } catch {}
    }

    res.json({
      status: 'ok',
      service: 'BookToDrive API',
      database: {
        mode: isMongoConnected ? 'mongodb' : 'in-memory-fallback',
        connected: isMongoConnected,
        notice: mongoDiagnosticNotice
      },
      timestamp: new Date().toISOString(),
      counts: {
        vehicles: vehicleCount,
        leads: leadCount,
        customers: customerCount,
        testDrives: testDriveCount,
        sales: saleCount
      }
    });
  });

  // Dedicated High-Performance Static & Video/Image Streaming Handler
  const publicPath = path.join(process.cwd(), 'public');
  if (fs.existsSync(publicPath)) {
    app.use(
      express.static(publicPath, {
        maxAge: '30d',
        setHeaders: (res, filePath) => {
          res.setHeader('Accept-Ranges', 'bytes');
          if (filePath.endsWith('.mp4')) {
            res.setHeader('Content-Type', 'video/mp4');
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (filePath.endsWith('.webm')) {
            res.setHeader('Content-Type', 'video/webm');
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (filePath.match(/\.(jpg|jpeg|png|webp|svg|gif|avif)$/i)) {
            res.setHeader(
              'Cache-Control',
              'public, max-age=2592000, stale-while-revalidate=86400'
            );
          }
        }
      })
    );
  }

  const server = http.createServer(app);

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: {
          server
        }
      },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`BookToDrive Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
