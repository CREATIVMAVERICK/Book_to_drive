export type UserRole = 'customer' | 'dealer' | 'admin';

export interface AppUser {
  id: string; // Firebase Auth UID
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  dealershipId?: string;
  createdAt: string;
  photoURL?: string;
  isDemo?: boolean;
}

export type VehicleStatus = 'available' | 'reserved' | 'sold' | 'archived';
export type FuelType = 'Gasoline' | 'Electric' | 'Hybrid' | 'Plug-in Hybrid' | 'Diesel';
export type TransmissionType = 'Automatic' | 'Manual' | 'Dual-Clutch' | 'Single-Speed';
export type BodyType = 'SUV' | 'Sedan' | 'Coupe' | 'Truck' | 'Convertible' | 'Hatchback' | 'Wagon' | 'Van' | 'MPV';
export type DrivetrainType = 'AWD' | 'RWD' | 'FWD' | '4WD';

export interface Vehicle {
  id: string;
  vin: string;
  stockNumber: string;
  make: string;
  model: string;
  year: number;
  trim: string;
  price: number;
  msrp?: number;
  mileage: number;
  bodyType: BodyType;
  fuelType: FuelType;
  transmission: TransmissionType;
  drivetrain: DrivetrainType;
  exteriorColor: string;
  interiorColor: string;
  engine: string;
  horsepower: number;
  torque?: number;
  mpgCity: number;
  mpgHwy: number;
  status: VehicleStatus;
  images: string[];
  features: string[];
  description: string;
  location: string;
  dealershipId?: string;
  featured?: boolean;
  createdAt: string;
  updatedAt?: string;
}

export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
export type LeadSource = 'Website' | 'Walk-in' | 'Phone' | 'AI Concierge' | 'Referral' | 'CarGurus' | 'Autotrader' | 'WhatsApp' | 'CarWale';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  source: LeadSource;
  interestedVehicleId?: string;
  budgetMin?: number;
  budgetMax?: number;
  status: LeadStatus;
  assignedEmployeeId?: string;
  notes: string;
  customerId?: string;
  nextFollowUpDate?: string;
  lastContactDate?: string;
  createdAt: string;
  score?: number; // AI calculated intent score 0-100
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  avatar?: string;
  notes?: string;
  preferredContactMethod?: 'Email' | 'Phone' | 'SMS';
  creditScoreTier?: 'Excellent (750+)' | 'Good (700-749)' | 'Fair (640-699)' | 'Rebuilding (<640)';
  createdAt: string;
}

export type TestDriveStatus = 'Scheduled' | 'Completed' | 'Cancelled' | 'No Show';

export interface TestDrive {
  id: string;
  vehicleId: string;
  customerId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "10:00 AM"
  licenseNumber?: string;
  status: TestDriveStatus;
  notes?: string;
  assignedEmployeeId?: string;
  createdAt: string;
}

export type SaleStatus =
  | 'New Deal'
  | 'Negotiation'
  | 'Finance'
  | 'Approved'
  | 'Ready for Delivery'
  | 'Delivered'
  | 'Cancelled';

export type PaymentType = 'Cash' | 'Finance' | 'Lease';

export interface Sale {
  id: string;
  dealNumber: string;
  vehicleId: string;
  customerId: string;
  employeeId: string;
  salePrice: number;
  tradeInAllowance?: number;
  downPayment: number;
  taxRate: number;
  fees: number;
  totalAmount: number;
  status: SaleStatus;
  paymentType: PaymentType;
  deliveryDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

export type FinanceStatus = 'Draft' | 'Submitted' | 'Underwriting' | 'Approved' | 'Declined' | 'Funded';

export interface FinanceApplication {
  id: string;
  saleId?: string;
  customerId: string;
  vehicleId: string;
  requestedAmount: number;
  loanAmount?: number; // Alias for requestedAmount
  downPayment: number;
  interestRate: number; // e.g. 5.49%
  termMonths: number; // 24, 36, 48, 60, 72, 84
  monthlyPayment: number;
  creditScore?: number;
  employer?: string;
  employmentStatus?: string;
  annualIncome?: number;
  status: FinanceStatus;
  lenderName?: string;
  lender?: string; // Alias for lenderName
  submittedAt: string;
  approvedAt?: string;
  notes?: string;
}

export type DocumentType =
  | 'Contract'
  | 'Driver License'
  | 'Insurance'
  | 'Vehicle Inspection'
  | 'Finance Agreement'
  | 'Title Transfer'
  | 'Window Sticker';

export type DocumentStatus = 'Draft' | 'Pending Signature' | 'Signed' | 'Archived';

export interface DealershipDocument {
  id: string;
  title: string;
  type: DocumentType;
  fileUrl?: string;
  fileSize?: string;
  relatedType: 'customer' | 'vehicle' | 'sale' | 'finance';
  relatedId: string;
  status: DocumentStatus;
  uploadedAt: string;
}

export type EmployeeRole =
  | 'Dealer Principal'
  | 'General Sales Manager'
  | 'Sales Consultant'
  | 'Finance Manager'
  | 'Service Advisor'
  | 'Inventory Specialist';

export type DepartmentType = 'Executive' | 'Sales' | 'Finance' | 'Operations' | 'Service';

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: EmployeeRole;
  department: DepartmentType;
  active: boolean;
  avatar: string;
  salesCount: number;
  dealsClosed: number;
  hireDate: string;
  commissionRate?: number;
  monthlyTarget?: number;
}

export type FinanceApp = FinanceApplication | any;
export type Document = DealershipDocument | any;


export type NotificationType =
  | 'lead_created'
  | 'test_drive_booked'
  | 'lead_assigned'
  | 'finance_approved'
  | 'vehicle_reserved'
  | 'vehicle_sold'
  | 'system';

export interface SystemNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  timestamp: string;
  relatedId?: string;
  relatedType?: 'lead' | 'testDrive' | 'sale' | 'vehicle' | 'finance';
}

export interface DealershipSettings {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  website: string;
  openingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  testDriveSlotDurationMinutes: number;
  enableAiRecommendations: boolean;
  enableInstantBriefing: boolean;
  notificationEmail: string;
  currencySymbol: string;
  defaultTaxRatePercent: number;
  defaultDocFee: number;
}

export type CustomerTab = 'home' | 'inventory' | 'finance' | 'test-drive' | 'about' | 'contact' | 'ai-concierge';

export type DealerTab =
  | 'dashboard'
  | 'ai-insights'
  | 'leads'
  | 'customers'
  | 'inventory'
  | 'sales'
  | 'test-drives'
  | 'finance'
  | 'documents'
  | 'employees'
  | 'automation'
  | 'settings';

export interface AutomationLog {
  id: string;
  workflowName: string;
  trigger: string;
  action: string;
  status: 'success' | 'running' | 'failed';
  executedAt: string;
  details: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  recommendedVehicleIds?: string[];
  suggestedPrompts?: string[];
  isAction?: boolean;
  actionType?: 'book_test_drive' | 'calculate_finance' | 'view_vehicle';
  actionData?: any;
}

