import mongoose, { Schema, Model } from 'mongoose';
import {
  Vehicle,
  Lead,
  Customer,
  TestDrive,
  Sale,
  FinanceApplication,
  DealershipDocument,
  Employee,
  SystemNotification,
  DealershipSettings
} from '../types';

// ============================================================================
// 1. VEHICLE SCHEMA & MODEL
// ============================================================================
const VehicleSchema = new Schema<Vehicle>(
  {
    id: { type: String, required: true, unique: true, index: true },
    vin: { type: String, required: true, index: true },
    stockNumber: { type: String, required: true },
    make: { type: String, required: true, index: true },
    model: { type: String, required: true, index: true },
    year: { type: Number, required: true },
    trim: { type: String, default: '' },
    price: { type: Number, required: true, index: true },
    msrp: { type: Number },
    mileage: { type: Number, required: true },
    bodyType: { type: String, required: true },
    fuelType: { type: String, required: true },
    transmission: { type: String, required: true },
    drivetrain: { type: String, required: true },
    exteriorColor: { type: String, default: '' },
    interiorColor: { type: String, default: '' },
    engine: { type: String, default: '' },
    horsepower: { type: Number, default: 0 },
    torque: { type: Number },
    mpgCity: { type: Number, default: 0 },
    mpgHwy: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['available', 'reserved', 'sold', 'archived'],
      default: 'available',
      index: true
    },
    images: { type: [String], default: [] },
    features: { type: [String], default: [] },
    description: { type: String, default: '' },
    location: { type: String, default: 'Showroom Floor' },
    dealershipId: { type: String, default: 'dealership-1' },
    featured: { type: Boolean, default: false },
    createdAt: { type: String, default: () => new Date().toISOString() },
    updatedAt: { type: String, default: () => new Date().toISOString() }
  },
  {
    timestamps: false,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        delete (ret as any).__v;
        return ret;
      }
    }
  }
);

// ============================================================================
// 2. LEAD SCHEMA & MODEL
// ============================================================================
const LeadSchema = new Schema<Lead>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    source: { type: String, default: 'Website' },
    interestedVehicleId: { type: String },
    budgetMin: { type: Number },
    budgetMax: { type: Number },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Qualified', 'Negotiation', 'Closed Won', 'Closed Lost'],
      default: 'New',
      index: true
    },
    assignedEmployeeId: { type: String },
    notes: { type: String, default: '' },
    customerId: { type: String },
    nextFollowUpDate: { type: String },
    lastContactDate: { type: String },
    score: { type: Number, default: 50 },
    createdAt: { type: String, default: () => new Date().toISOString() }
  },
  {
    timestamps: false,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        delete (ret as any).__v;
        return ret;
      }
    }
  }
);

// ============================================================================
// 3. CUSTOMER SCHEMA & MODEL
// ============================================================================
const CustomerSchema = new Schema<Customer>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, index: true },
    phone: { type: String, required: true },
    address: { type: String, default: '' },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    zip: { type: String, default: '' },
    avatar: { type: String, default: '' },
    notes: { type: String, default: '' },
    preferredContactMethod: { type: String, default: 'Email' },
    creditScoreTier: { type: String, default: 'Good (700-749)' },
    createdAt: { type: String, default: () => new Date().toISOString() }
  },
  {
    timestamps: false,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        delete (ret as any).__v;
        return ret;
      }
    }
  }
);

// ============================================================================
// 4. TEST DRIVE SCHEMA & MODEL
// ============================================================================
const TestDriveSchema = new Schema<TestDrive>(
  {
    id: { type: String, required: true, unique: true, index: true },
    vehicleId: { type: String, required: true, index: true },
    customerId: { type: String },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    customerPhone: { type: String, required: true },
    date: { type: String, required: true, index: true },
    timeSlot: { type: String, required: true },
    licenseNumber: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Scheduled', 'Completed', 'Cancelled', 'No Show'],
      default: 'Scheduled',
      index: true
    },
    notes: { type: String, default: '' },
    assignedEmployeeId: { type: String },
    createdAt: { type: String, default: () => new Date().toISOString() }
  },
  {
    timestamps: false,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        delete (ret as any).__v;
        return ret;
      }
    }
  }
);

// ============================================================================
// 5. SALE SCHEMA & MODEL
// ============================================================================
const SaleSchema = new Schema<Sale>(
  {
    id: { type: String, required: true, unique: true, index: true },
    dealNumber: { type: String, required: true },
    vehicleId: { type: String, required: true },
    customerId: { type: String, required: true },
    employeeId: { type: String, required: true },
    salePrice: { type: Number, required: true },
    tradeInAllowance: { type: Number, default: 0 },
    downPayment: { type: Number, default: 0 },
    taxRate: { type: Number, default: 0.0825 },
    fees: { type: Number, default: 495 },
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: [
        'New Deal',
        'Negotiation',
        'Finance',
        'Approved',
        'Ready for Delivery',
        'Delivered',
        'Cancelled'
      ],
      default: 'New Deal'
    },
    paymentType: {
      type: String,
      enum: ['Cash', 'Finance', 'Lease'],
      default: 'Finance'
    },
    deliveryDate: { type: String },
    notes: { type: String, default: '' },
    createdAt: { type: String, default: () => new Date().toISOString() },
    updatedAt: { type: String, default: () => new Date().toISOString() }
  },
  {
    timestamps: false,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        delete (ret as any).__v;
        return ret;
      }
    }
  }
);

// ============================================================================
// 6. FINANCE APPLICATION SCHEMA & MODEL
// ============================================================================
const FinanceAppSchema = new Schema<FinanceApplication>(
  {
    id: { type: String, required: true, unique: true, index: true },
    saleId: { type: String },
    customerId: { type: String, required: true },
    vehicleId: { type: String, required: true },
    requestedAmount: { type: Number, required: true },
    loanAmount: { type: Number },
    downPayment: { type: Number, default: 0 },
    interestRate: { type: Number, default: 5.99 },
    termMonths: { type: Number, default: 60 },
    monthlyPayment: { type: Number, default: 0 },
    creditScore: { type: Number },
    employer: { type: String },
    employmentStatus: { type: String },
    annualIncome: { type: Number },
    status: {
      type: String,
      enum: ['Draft', 'Submitted', 'Underwriting', 'Approved', 'Declined', 'Funded'],
      default: 'Submitted'
    },
    lenderName: { type: String },
    lender: { type: String },
    submittedAt: { type: String, default: () => new Date().toISOString() },
    approvedAt: { type: String },
    notes: { type: String, default: '' }
  },
  {
    timestamps: false,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        delete (ret as any).__v;
        return ret;
      }
    }
  }
);

// ============================================================================
// 7. DEALERSHIP DOCUMENT SCHEMA & MODEL
// ============================================================================
const DocumentItemSchema = new Schema<DealershipDocument>(
  {
    id: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    type: { type: String, required: true },
    fileUrl: { type: String },
    fileSize: { type: String },
    relatedType: {
      type: String,
      enum: ['customer', 'vehicle', 'sale', 'finance'],
      required: true
    },
    relatedId: { type: String, required: true, index: true },
    status: {
      type: String,
      enum: ['Draft', 'Pending Signature', 'Signed', 'Archived'],
      default: 'Draft'
    },
    uploadedAt: { type: String, default: () => new Date().toISOString() }
  },
  {
    timestamps: false,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        delete (ret as any).__v;
        return ret;
      }
    }
  }
);

// ============================================================================
// 8. EMPLOYEE SCHEMA & MODEL
// ============================================================================
const EmployeeSchema = new Schema<Employee>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    role: { type: String, required: true },
    department: { type: String, required: true },
    active: { type: Boolean, default: true },
    avatar: { type: String, default: '' },
    salesCount: { type: Number, default: 0 },
    dealsClosed: { type: Number, default: 0 },
    hireDate: { type: String, default: () => new Date().toISOString() },
    commissionRate: { type: Number },
    monthlyTarget: { type: Number }
  },
  {
    timestamps: false,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        delete (ret as any).__v;
        return ret;
      }
    }
  }
);

// ============================================================================
// 9. NOTIFICATION SCHEMA & MODEL
// ============================================================================
const NotificationSchema = new Schema<SystemNotification>(
  {
    id: { type: String, required: true, unique: true, index: true },
    type: { type: String, required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
    timestamp: { type: String, default: () => new Date().toISOString() },
    relatedId: { type: String },
    relatedType: { type: String }
  },
  {
    timestamps: false,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        delete (ret as any).__v;
        return ret;
      }
    }
  }
);

// ============================================================================
// 10. SETTINGS SCHEMA & MODEL
// ============================================================================
export interface SettingsWithId extends DealershipSettings {
  id: string;
}

const SettingsSchema = new Schema<SettingsWithId>(
  {
    id: { type: String, default: 'main_dealership', unique: true },
    name: { type: String, default: 'BookToDrive Prestige Automall' },
    tagline: { type: String, default: 'Precision Engineered Pre-Owned Vehicles' },
    email: { type: String, default: 'concierge@booktodrive.com' },
    phone: { type: String, default: '+1 (800) 555-AUTO' },
    address: { type: String, default: '1200 Silicon Expressway' },
    city: { type: String, default: 'Gurugram' },
    state: { type: String, default: 'Delhi NCR' },
    zip: { type: String, default: '122015' },
    website: { type: String, default: 'https://booktodrive.in' },
    openingHours: {
      weekdays: { type: String, default: '9:30 AM - 7:30 PM' },
      saturday: { type: String, default: '9:30 AM - 8:00 PM' },
      sunday: { type: String, default: '10:00 AM - 6:00 PM' }
    },
    testDriveSlotDurationMinutes: { type: Number, default: 45 },
    enableAiRecommendations: { type: Boolean, default: true },
    enableInstantBriefing: { type: Boolean, default: true },
    notificationEmail: { type: String, default: 'concierge@booktodrive.in' },
    currencySymbol: { type: String, default: '₹' },
    defaultTaxRatePercent: { type: Number, default: 12.0 },
    defaultDocFee: { type: Number, default: 15000 }
  },
  {
    timestamps: false,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        delete (ret as any).__v;
        return ret;
      }
    }
  }
);

// Strongly typed Model exports
export const VehicleModel: Model<Vehicle> =
  (mongoose.models.Vehicle as Model<Vehicle>) || mongoose.model<Vehicle>('Vehicle', VehicleSchema);

export const LeadModel: Model<Lead> =
  (mongoose.models.Lead as Model<Lead>) || mongoose.model<Lead>('Lead', LeadSchema);

export const CustomerModel: Model<Customer> =
  (mongoose.models.Customer as Model<Customer>) ||
  mongoose.model<Customer>('Customer', CustomerSchema);

export const TestDriveModel: Model<TestDrive> =
  (mongoose.models.TestDrive as Model<TestDrive>) ||
  mongoose.model<TestDrive>('TestDrive', TestDriveSchema);

export const SaleModel: Model<Sale> =
  (mongoose.models.Sale as Model<Sale>) || mongoose.model<Sale>('Sale', SaleSchema);

export const FinanceAppModel: Model<FinanceApplication> =
  (mongoose.models.FinanceApp as Model<FinanceApplication>) ||
  mongoose.model<FinanceApplication>('FinanceApp', FinanceAppSchema);

export const DocumentModel: Model<DealershipDocument> =
  (mongoose.models.DealershipDocument as Model<DealershipDocument>) ||
  mongoose.model<DealershipDocument>('DealershipDocument', DocumentItemSchema);

export const EmployeeModel: Model<Employee> =
  (mongoose.models.Employee as Model<Employee>) ||
  mongoose.model<Employee>('Employee', EmployeeSchema);

export const NotificationModel: Model<SystemNotification> =
  (mongoose.models.Notification as Model<SystemNotification>) ||
  mongoose.model<SystemNotification>('Notification', NotificationSchema);

export const SettingsModel: Model<SettingsWithId> =
  (mongoose.models.DealershipSettings as Model<SettingsWithId>) ||
  mongoose.model<SettingsWithId>('DealershipSettings', SettingsSchema);
