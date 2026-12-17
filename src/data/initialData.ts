import {
  Vehicle,
  Customer,
  Lead,
  TestDrive,
  Sale,
  FinanceApplication,
  DealershipDocument,
  Employee,
  SystemNotification,
  DealershipSettings
} from '../types';
import { indianDemoVehicles } from './indianVehicles';

export const initialVehicles: Vehicle[] = indianDemoVehicles;


export const initialCustomers: Customer[] = [
  {
    id: 'cust-101',
    name: 'Aarav Mehta',
    email: 'aarav.mehta@delhicapital.in',
    phone: '+91 98112 34567',
    address: '428 Vasant Vihar, Block C',
    city: 'New Delhi',
    state: 'Delhi',
    zip: '110057',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    notes: 'Looking for a reliable pre-owned SUV with automatic transmission. Prefers WhatsApp and email follow-ups.',
    preferredContactMethod: 'Email',
    creditScoreTier: 'Excellent (750+)',
    createdAt: '2026-08-01T10:00:00Z'
  },
  {
    id: 'cust-102',
    name: 'Priya Sharma',
    email: 'priya.sharma@mumbaidesign.com',
    phone: '+91 98201 54321',
    address: '810 Pali Hill, Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
    zip: '400050',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    notes: 'Interested in German sedans with DSG gearbox (VW Virtus / Skoda Slavia). Requested loan pre-approval.',
    preferredContactMethod: 'Phone',
    creditScoreTier: 'Excellent (750+)',
    createdAt: '2026-08-03T11:30:00Z'
  },
  {
    id: 'cust-103',
    name: 'Vikramaditya Singhania',
    email: 'vikram.singhania@techinvest.in',
    phone: '+91 98450 12345',
    address: '1504 100ft Road, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    zip: '560038',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    notes: 'Active deal on Mahindra Thar LX 4x4. Finance application approved with HDFC Bank Auto Loans.',
    preferredContactMethod: 'SMS',
    creditScoreTier: 'Excellent (750+)',
    createdAt: '2026-08-04T16:20:00Z'
  },
  {
    id: 'cust-104',
    name: 'Ananya Iyer',
    email: 'ananya.iyer@chennaiconsult.com',
    phone: '+91 98400 67890',
    address: '220 TTK Road, Alwarpet',
    city: 'Chennai',
    state: 'Tamil Nadu',
    zip: '600018',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    notes: 'Completed test drive on Tata Harrier XZ+. Inquired about exchange bonus on 2018 Honda City.',
    preferredContactMethod: 'Phone',
    creditScoreTier: 'Good (700-749)',
    createdAt: '2026-08-09T14:15:00Z'
  },
  {
    id: 'cust-105',
    name: 'Rohan Verma',
    email: 'rohan.verma@apexgroup.in',
    phone: '+91 98490 98765',
    address: '675 Road No. 36, Jubilee Hills',
    city: 'Hyderabad',
    state: 'Telangana',
    zip: '500033',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    notes: 'Purchased Toyota Innova Crysta last month. Fully satisfied with delivery and Fastag setup.',
    preferredContactMethod: 'Email',
    creditScoreTier: 'Excellent (750+)',
    createdAt: '2026-07-25T09:00:00Z'
  }
];

export const initialEmployees: Employee[] = [
  {
    id: 'emp-001',
    name: 'Rajeshwar Kapoor',
    email: 'rajeshwar.kapoor@booktodrive.in',
    phone: '+91 98111 00001',
    role: 'Dealer Principal',
    department: 'Executive',
    active: true,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    salesCount: 42,
    dealsClosed: 38,
    hireDate: '2022-01-15'
  },
  {
    id: 'emp-002',
    name: 'Simran Batra',
    email: 'simran.batra@booktodrive.in',
    phone: '+91 98111 00002',
    role: 'General Sales Manager',
    department: 'Sales',
    active: true,
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80',
    salesCount: 86,
    dealsClosed: 81,
    hireDate: '2022-03-01'
  },
  {
    id: 'emp-003',
    name: 'Karan Malhotra',
    email: 'karan.malhotra@booktodrive.in',
    phone: '+91 98111 00003',
    role: 'Sales Consultant',
    department: 'Sales',
    active: true,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    salesCount: 34,
    dealsClosed: 29,
    hireDate: '2023-05-10'
  },
  {
    id: 'emp-004',
    name: 'Sunita Deshmukh',
    email: 'sunita.deshmukh@booktodrive.in',
    phone: '+91 98111 00004',
    role: 'Finance Manager',
    department: 'Finance',
    active: true,
    avatar: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=200&q=80',
    salesCount: 52,
    dealsClosed: 49,
    hireDate: '2022-08-20'
  },
  {
    id: 'emp-005',
    name: 'Amitabh Sen',
    email: 'amitabh.sen@booktodrive.in',
    phone: '+91 98111 00005',
    role: 'Inventory Specialist',
    department: 'Operations',
    active: true,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    salesCount: 12,
    dealsClosed: 10,
    hireDate: '2023-11-01'
  }
];

export const initialLeads: Lead[] = [
  {
    id: 'lead-201',
    name: 'Aarav Mehta',
    email: 'aarav.mehta@delhicapital.in',
    phone: '+91 98112 34567',
    source: 'Website',
    interestedVehicleId: 'veh-creta-sxo-2021', // Hyundai Creta SX (O) Turbo
    budgetMin: 1300000,
    budgetMax: 1550000,
    status: 'Negotiation',
    assignedEmployeeId: 'emp-003', // Karan Malhotra
    customerId: 'cust-101',
    notes: 'Requested service records and 140-point inspection certificate. Scheduled private test drive for this Friday afternoon.',
    nextFollowUpDate: '2026-08-26',
    lastContactDate: '2026-08-23',
    score: 95,
    createdAt: '2026-08-18T14:22:00Z'
  },
  {
    id: 'lead-202',
    name: 'Priya Sharma',
    email: 'priya.sharma@mumbaidesign.com',
    phone: '+91 98201 54321',
    source: 'AI Concierge',
    interestedVehicleId: 'veh-virtus-gt-2022', // VW Virtus GT Plus DSG
    budgetMin: 1450000,
    budgetMax: 1650000,
    status: 'Qualified',
    assignedEmployeeId: 'emp-002', // Simran Batra
    customerId: 'cust-102',
    notes: 'Engaged through AI Concierge inquiry on German performance sedans with DSG. Inquired about warranty extension and trade-in exchange bonus.',
    nextFollowUpDate: '2026-08-25',
    lastContactDate: '2026-08-22',
    score: 88,
    createdAt: '2026-08-20T09:10:00Z'
  },
  {
    id: 'lead-203',
    name: 'Vikramaditya Singhania',
    email: 'vikram.singhania@techinvest.in',
    phone: '+91 98450 12345',
    source: 'WhatsApp',
    interestedVehicleId: 'veh-thar-lx-2022', // Mahindra Thar LX 4x4
    budgetMin: 1350000,
    budgetMax: 1550000,
    status: 'New',
    assignedEmployeeId: 'emp-003',
    customerId: 'cust-103',
    notes: 'Inquired if Hard Top Thar includes off-road accessories and RTO NOC transfer for Karnataka registration.',
    nextFollowUpDate: '2026-08-24',
    score: 82,
    createdAt: '2026-08-24T07:30:00Z'
  },
  {
    id: 'lead-204',
    name: 'Ananya Iyer',
    email: 'ananya.iyer@chennaiconsult.com',
    phone: '+91 98400 67890',
    source: 'Walk-in',
    interestedVehicleId: 'veh-harrier-xz-2021', // Tata Harrier XZ+
    budgetMin: 1450000,
    budgetMax: 1650000,
    status: 'Contacted',
    assignedEmployeeId: 'emp-003',
    customerId: 'cust-104',
    notes: 'Completed test drive with Karan. Loved the JBL audio system and road presence. Awaiting HDFC Bank loan sanction.',
    nextFollowUpDate: '2026-08-27',
    lastContactDate: '2026-08-21',
    score: 75,
    createdAt: '2026-08-19T16:45:00Z'
  },
  {
    id: 'lead-205',
    name: 'Rohan Verma',
    email: 'rohan.verma@apexgroup.in',
    phone: '+91 98490 98765',
    source: 'CarWale',
    interestedVehicleId: 'veh-city-zx-2020', // Honda City ZX CVT
    budgetMin: 1050000,
    budgetMax: 1200000,
    status: 'Qualified',
    assignedEmployeeId: 'emp-002',
    customerId: 'cust-105',
    notes: 'Pre-approved with auto loan for ₹11.5 Lakh. Looking for immediate weekend delivery.',
    nextFollowUpDate: '2026-08-25',
    lastContactDate: '2026-08-23',
    score: 92,
    createdAt: '2026-08-22T12:15:00Z'
  },
  {
    id: 'lead-206',
    name: 'Sneha Kulkarni',
    email: 'sneha.k@punetech.in',
    phone: '+91 98220 11223',
    source: 'AI Concierge',
    interestedVehicleId: 'veh-swift-zxi-2022', // Maruti Swift ZXi+
    budgetMin: 680000,
    budgetMax: 760000,
    status: 'New',
    assignedEmployeeId: 'emp-003',
    notes: 'Interested in city fuel efficiency and low annual maintenance packages.',
    nextFollowUpDate: '2026-08-25',
    score: 78,
    createdAt: '2026-08-24T06:40:00Z'
  }
];

export const initialTestDrives: TestDrive[] = [
  {
    id: 'td-301',
    vehicleId: 'veh-creta-sxo-2021', // Hyundai Creta SX (O) Turbo
    customerId: 'cust-101',
    customerName: 'Aarav Mehta',
    customerEmail: 'aarav.mehta@delhicapital.in',
    customerPhone: '+91 98112 34567',
    date: '2026-08-26',
    timeSlot: '02:00 PM',
    licenseNumber: 'DL-04-2022001928',
    status: 'Scheduled',
    assignedEmployeeId: 'emp-003',
    notes: 'Customer holds valid driving license with clean record. Route: Gurgaon Expressway Corridor & City Loop.',
    createdAt: '2026-08-22T10:00:00Z'
  },
  {
    id: 'td-302',
    vehicleId: 'veh-virtus-gt-2022', // VW Virtus GT Plus DSG
    customerId: 'cust-102',
    customerName: 'Priya Sharma',
    customerEmail: 'priya.sharma@mumbaidesign.com',
    customerPhone: '+91 98201 54321',
    date: '2026-08-25',
    timeSlot: '11:00 AM',
    licenseNumber: 'MH-02-2021008492',
    status: 'Scheduled',
    assignedEmployeeId: 'emp-002',
    notes: 'Interested in DSG paddle shifters demonstration and highway acceleration run.',
    createdAt: '2026-08-23T14:30:00Z'
  },
  {
    id: 'td-303',
    vehicleId: 'veh-harrier-xz-2021', // Tata Harrier XZ+
    customerId: 'cust-104',
    customerName: 'Ananya Iyer',
    customerEmail: 'ananya.iyer@chennaiconsult.com',
    customerPhone: '+91 98400 67890',
    date: '2026-08-21',
    timeSlot: '03:30 PM',
    licenseNumber: 'KA-01-2020003918',
    status: 'Completed',
    assignedEmployeeId: 'emp-003',
    notes: 'Test drive completed successfully. Customer praised the punchy 170PS Kryotec diesel engine and suspension comfort.',
    createdAt: '2026-08-19T11:00:00Z'
  },
  {
    id: 'td-304',
    vehicleId: 'veh-thar-lx-2022', // Mahindra Thar LX 4x4
    customerId: 'cust-103',
    customerName: 'Vikramaditya Singhania',
    customerEmail: 'vikram.singhania@techinvest.in',
    customerPhone: '+91 98450 12345',
    date: '2026-08-27',
    timeSlot: '10:00 AM',
    licenseNumber: 'DL-01-2021009182',
    status: 'Scheduled',
    assignedEmployeeId: 'emp-003',
    notes: 'Requested demonstration of 4x4 low range mechanical transfer case engagement.',
    createdAt: '2026-08-24T05:00:00Z'
  }
];

export const initialSales: Sale[] = [
  {
    id: 'sale-401',
    dealNumber: 'DEAL-2026-089',
    vehicleId: 'veh-thar-lx-2022', // Mahindra Thar LX
    customerId: 'cust-103', // Vikramaditya Singhania
    employeeId: 'emp-002', // Simran Batra
    salePrice: 1475000,
    tradeInAllowance: 250000,
    downPayment: 300000,
    taxRate: 0.12,
    fees: 15000,
    totalAmount: 1387000,
    status: 'Finance',
    paymentType: 'Finance',
    deliveryDate: '2026-08-28',
    notes: 'Finance package sanctioned through HDFC Auto Loan. Trade-in exchange: 2017 Maruti Baleno Alpha.',
    createdAt: '2026-08-21T16:00:00Z'
  },
  {
    id: 'sale-402',
    dealNumber: 'DEAL-2026-088',
    vehicleId: 'veh-innova-crysta-2019', // Toyota Innova Crysta
    customerId: 'cust-105', // Rohan Verma
    employeeId: 'emp-001', // Rajeshwar Kapoor
    salePrice: 1825000,
    tradeInAllowance: 0,
    downPayment: 1825000,
    taxRate: 0.12,
    fees: 18000,
    totalAmount: 2062000,
    status: 'Delivered',
    paymentType: 'Cash',
    deliveryDate: '2026-08-15',
    notes: 'RTGS wire transfer received in full. Vehicle prepped with 3M Ceramic coating, FASTag fitted, and delivered to residence.',
    createdAt: '2026-08-12T11:00:00Z'
  },
  {
    id: 'sale-403',
    dealNumber: 'DEAL-2026-090',
    vehicleId: 'veh-creta-sxo-2021', // Hyundai Creta SX (O) Turbo
    customerId: 'cust-101', // Aarav Mehta
    employeeId: 'emp-003', // Karan Malhotra
    salePrice: 1420000,
    tradeInAllowance: 0,
    downPayment: 400000,
    taxRate: 0.12,
    fees: 12000,
    totalAmount: 1602400,
    status: 'Negotiation',
    paymentType: 'Finance',
    notes: 'Customer negotiating inclusion of complimentary 2-year extended warranty package and zero-depreciation insurance.',
    createdAt: '2026-08-23T15:30:00Z'
  },
  {
    id: 'sale-404',
    dealNumber: 'DEAL-2026-091',
    vehicleId: 'veh-city-zx-2020', // Honda City ZX
    customerId: 'cust-104', // Ananya Iyer
    employeeId: 'emp-002', // Simran Batra
    salePrice: 1135000,
    tradeInAllowance: 150000,
    downPayment: 250000,
    taxRate: 0.12,
    fees: 10000,
    totalAmount: 1131200,
    status: 'Approved',
    paymentType: 'Finance',
    deliveryDate: '2026-08-29',
    notes: 'Credit approved at Prime Tier (8.25% p.a. / 48 months with ICICI Bank). Awaiting RTO Form 29/30 signature.',
    createdAt: '2026-08-22T13:00:00Z'
  }
];

export const initialFinanceApplications: FinanceApplication[] = [
  {
    id: 'fin-501',
    saleId: 'sale-401',
    customerId: 'cust-103',
    vehicleId: 'veh-thar-lx-2022',
    requestedAmount: 925000,
    loanAmount: 925000,
    downPayment: 300000,
    interestRate: 8.25,
    termMonths: 48,
    monthlyPayment: 22695.50,
    creditScore: 812,
    employer: 'Singhania TechVentures Pvt Ltd (Founder)',
    annualIncome: 3600000,
    status: 'Approved',
    lenderName: 'HDFC Auto Finance Premier',
    lender: 'HDFC Auto Finance Premier',
    submittedAt: '2026-08-22T10:00:00Z',
    approvedAt: '2026-08-23T09:15:00Z',
    notes: 'Super Prime Tier 1 approval. Sanctioned rate 8.25% p.a. for 48 months tenure.'
  },
  {
    id: 'fin-502',
    saleId: 'sale-404',
    customerId: 'cust-104',
    vehicleId: 'veh-city-zx-2020',
    requestedAmount: 735000,
    loanAmount: 735000,
    downPayment: 250000,
    interestRate: 8.49,
    termMonths: 48,
    monthlyPayment: 17945.20,
    creditScore: 785,
    employer: 'Chennai Consulting Partners LLP',
    annualIncome: 2400000,
    status: 'Approved',
    lenderName: 'ICICI Bank Auto Loans',
    lender: 'ICICI Bank Auto Loans',
    submittedAt: '2026-08-23T11:30:00Z',
    approvedAt: '2026-08-23T16:00:00Z',
    notes: 'Approved via automated instant digital sanction with zero physical paperwork.'
  }
];

export const initialDocuments: DealershipDocument[] = [
  {
    id: 'doc-601',
    title: 'Purchase Agreement & Bill of Sale - DEAL-2026-089 (Mahindra Thar 4x4)',
    type: 'Contract',
    fileUrl: 'https://example.com/contracts/deal-089.pdf',
    fileSize: '2.4 MB',
    relatedType: 'sale',
    relatedId: 'sale-401',
    status: 'Pending Signature',
    uploadedAt: '2026-08-23T14:00:00Z'
  },
  {
    id: 'doc-602',
    title: '140-Point Certified Inspection Certificate - Hyundai Creta SX (O)',
    type: 'Vehicle Inspection',
    fileUrl: 'https://example.com/inspections/creta-sxo.pdf',
    fileSize: '4.8 MB',
    relatedType: 'vehicle',
    relatedId: 'veh-creta-sxo-2021',
    status: 'Signed',
    uploadedAt: '2026-08-10T12:00:00Z'
  },
  {
    id: 'doc-603',
    title: 'Driver License & Aadhaar KYC Verification - Aarav Mehta',
    type: 'Driver License',
    fileUrl: 'https://example.com/licenses/amehta-kyc.pdf',
    fileSize: '1.1 MB',
    relatedType: 'customer',
    relatedId: 'cust-101',
    status: 'Signed',
    uploadedAt: '2026-08-18T14:30:00Z'
  },
  {
    id: 'doc-604',
    title: 'RTO Form 29 & 30 Ownership Transfer - Singhania Thar LX',
    type: 'Finance Agreement',
    fileUrl: 'https://example.com/finance/singhania-rto.pdf',
    fileSize: '3.1 MB',
    relatedType: 'finance',
    relatedId: 'fin-501',
    status: 'Signed',
    uploadedAt: '2026-08-23T17:00:00Z'
  },
  {
    id: 'doc-605',
    title: 'Comprehensive Insurance & FASTag Registration - VW Virtus GT',
    type: 'Window Sticker',
    fileUrl: 'https://example.com/stickers/virtus-gt.pdf',
    fileSize: '1.8 MB',
    relatedType: 'vehicle',
    relatedId: 'veh-virtus-gt-2022',
    status: 'Signed',
    uploadedAt: '2026-08-12T15:00:00Z'
  }
];

export const initialNotifications: SystemNotification[] = [
  {
    id: 'notif-701',
    type: 'lead_created',
    title: 'New High-Intent Lead',
    message: 'Aarav Mehta inquired about the 2021 Hyundai Creta SX (O) Turbo (₹14.20 Lakh).',
    read: false,
    timestamp: '2026-08-24T07:30:00Z',
    relatedId: 'lead-201',
    relatedType: 'lead'
  },
  {
    id: 'notif-702',
    type: 'test_drive_booked',
    title: 'Doorstep Test Drive Scheduled',
    message: 'Priya Sharma booked Volkswagen Virtus GT Plus DSG for tomorrow at 11:00 AM.',
    read: false,
    timestamp: '2026-08-23T14:30:00Z',
    relatedId: 'td-302',
    relatedType: 'testDrive'
  },
  {
    id: 'notif-703',
    type: 'finance_approved',
    title: 'Finance Sanction Granted',
    message: 'HDFC Auto Finance sanctioned ₹9.25 Lakh for Vikramaditya Singhania (Mahindra Thar LX) at 8.25% p.a.',
    read: false,
    timestamp: '2026-08-23T09:15:00Z',
    relatedId: 'fin-501',
    relatedType: 'finance'
  },
  {
    id: 'notif-704',
    type: 'vehicle_reserved',
    title: 'Vehicle Status Updated',
    message: '2022 Mahindra Thar LX 4x4 marked as RESERVED for DEAL-2026-089. RTO Form 29/30 initiated.',
    read: true,
    timestamp: '2026-08-21T16:00:00Z',
    relatedId: 'veh-thar-lx-2022',
    relatedType: 'vehicle'
  },
  {
    id: 'notif-705',
    type: 'vehicle_sold',
    title: 'Vehicle Delivered & Deal Closed',
    message: 'Toyota Innova Crysta delivered to Rohan Verma (₹18.25 Lakh full payment via RTGS).',
    read: true,
    timestamp: '2026-08-15T12:00:00Z',
    relatedId: 'veh-innova-crysta-2019',
    relatedType: 'vehicle'
  }
];

export const initialAutomationLogs = [
  {
    id: 'auto-001',
    workflowName: 'AI Concierge Instant Lead Enrichment',
    trigger: 'New Inbound Showroom Inquiry',
    action: 'Score lead intent, extract vehicle preferences & dispatch WhatsApp alert',
    status: 'success' as const,
    executedAt: '2026-08-24T08:15:00Z',
    details: 'Customer Aarav Mehta scored 95/100 intent for 2021 Hyundai Creta. Auto-assigned to Karan Malhotra.'
  },
  {
    id: 'auto-002',
    workflowName: 'Doorstep Test Drive Slot Reservation',
    trigger: 'VIP Test Drive Booking',
    action: 'Reserve dealer trade plate, dispatch driver & send WhatsApp confirmation with tracking',
    status: 'success' as const,
    executedAt: '2026-08-23T14:31:00Z',
    details: 'Confirmed doorstep drive for Priya Sharma with 2022 VW Virtus GT Plus DSG.'
  },
  {
    id: 'auto-003',
    workflowName: 'Banking Portal API Auto-Sanction',
    trigger: 'Online Loan Application Submitted',
    action: 'Transmit PAN & CIBIL score to HDFC Bank & ICICI Bank digital underwriting',
    status: 'success' as const,
    executedAt: '2026-08-23T09:16:00Z',
    details: 'HDFC Auto Finance approved loan at 8.25% p.a. for Vikramaditya Singhania.'
  },
  {
    id: 'auto-004',
    workflowName: 'RTO Transfer & FASTag Reconciliation',
    trigger: 'Deal State Changed to Approved',
    action: 'Lock vehicle status to Reserved, auto-generate Form 29 & 30, and notify RTO desk',
    status: 'success' as const,
    executedAt: '2026-08-21T16:01:00Z',
    details: '2022 Mahindra Thar LX 4x4 locked to pending delivery state.'
  }
];

export const initialSettings: DealershipSettings = {
  name: 'BookToDrive India',
  tagline: "India's Premier Smart Automotive Dealership & Workflow Hub",
  email: 'sales@booktodrive.in',
  phone: '+91 98111 23456',
  address: 'Plot 45, Udyog Vihar Phase 4',
  city: 'Gurugram',
  state: 'Delhi NCR',
  zip: '122015',
  website: 'www.booktodrive.in',
  openingHours: {
    weekdays: '9:30 AM – 7:30 PM',
    saturday: '9:30 AM – 8:00 PM',
    sunday: '10:00 AM – 6:00 PM'
  },
  testDriveSlotDurationMinutes: 45,
  enableAiRecommendations: true,
  enableInstantBriefing: true,
  notificationEmail: 'concierge@booktodrive.in',
  currencySymbol: '₹',
  defaultTaxRatePercent: 12.0,
  defaultDocFee: 15000
};

