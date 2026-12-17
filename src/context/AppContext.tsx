import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Vehicle,
  Customer,
  Employee,
  Lead,
  TestDrive,
  Sale,
  FinanceApplication,
  DealershipDocument,
  SystemNotification,
  DealershipSettings,
  VehicleStatus,
  AppUser,
  UserRole
} from '../types';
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
  initialSettings,
  initialAutomationLogs
} from '../data/initialData';
import { CustomerTab, AutomationLog } from '../types';
import { formatINR } from '../utils/formatters';
import { auth, db } from '../lib/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import {
  seedFirestoreIfEmpty,
  subscribeToCollection,
  subscribeToDealershipSettings,
  COLLECTIONS,
  addVehicleToFirestore,
  updateVehicleInFirestore,
  deleteVehicleFromFirestore,
  addLeadToFirestore,
  updateLeadInFirestore,
  deleteLeadFromFirestore,
  addTestDriveToFirestore,
  updateTestDriveInFirestore,
  deleteTestDriveFromFirestore,
  addCustomerToFirestore,
  updateCustomerInFirestore,
  deleteCustomerFromFirestore,
  addSaleToFirestore,
  updateSaleInFirestore,
  deleteSaleFromFirestore,
  addFinanceAppToFirestore,
  updateFinanceAppInFirestore,
  deleteFinanceAppFromFirestore,
  addDocumentToFirestore,
  updateDocumentInFirestore,
  deleteDocumentFromFirestore,
  addEmployeeToFirestore,
  updateEmployeeInFirestore,
  deleteEmployeeFromFirestore,
  addNotificationToFirestore,
  updateNotificationInFirestore,
  deleteNotificationFromFirestore,
  updateSettingsInFirestore
} from '../lib/firestoreService';

export type AppMode = 'customer' | 'dealer';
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

interface AppContextType {
  // Mode & Navigation
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  customerTab: CustomerTab;
  setCustomerTab: (tab: CustomerTab) => void;
  dealerTab: DealerTab;
  setDealerTab: (tab: DealerTab) => void;

  // Firebase Authentication & User State
  authUser: AppUser | null;
  firebaseRawUser: FirebaseUser | null;
  authLoading: boolean;
  signUpWithFirebase: (email: string, password: string, name: string, role?: UserRole, phone?: string) => Promise<AppUser>;
  signInWithFirebase: (email: string, password: string) => Promise<AppUser>;
  signOutUser: () => Promise<void>;
  demoLogin: (role: UserRole) => void;

  // Legacy employee representation for dealership internal assignment
  currentUser: Employee;
  setCurrentUser: (emp: Employee) => void;

  // Global Auth Modal
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;

  // Data Collections
  vehicles: Vehicle[];
  customers: Customer[];
  employees: Employee[];
  leads: Lead[];
  testDrives: TestDrive[];
  sales: Sale[];
  financeApps: FinanceApplication[];
  documents: DealershipDocument[];
  notifications: SystemNotification[];
  automationLogs: AutomationLog[];
  settings: DealershipSettings;
  unreadNotifsCount: number;

  // Loading & sync
  isLoading: boolean;
  refreshAllData: () => Promise<void>;

  // Customer Modals & Interactions
  selectedVehicle: Vehicle | null;
  setSelectedVehicle: (v: Vehicle | null) => void;
  isTestDriveModalOpen: boolean;
  setIsTestDriveModalOpen: (open: boolean) => void;
  testDriveVehicle: Vehicle | null;
  setTestDriveVehicle: (v: Vehicle | null) => void;
  isAiConciergeOpen: boolean;
  setIsAiConciergeOpen: (open: boolean) => void;

  // Vehicle Comparison State
  comparedVehicleIds: string[];
  toggleCompareVehicle: (vehicleOrId: Vehicle | string) => void;
  addVehicleToCompare: (vehicleOrId: Vehicle | string) => void;
  removeVehicleFromCompare: (vehicleId: string) => void;
  clearComparedVehicles: () => void;
  isCompareModalOpen: boolean;
  setIsCompareModalOpen: (open: boolean) => void;

  // Actions - Inventory
  addVehicle: (vehicleData: Partial<Vehicle>) => Promise<Vehicle>;
  updateVehicle: (id: string, updates: Partial<Vehicle>) => Promise<Vehicle>;
  updateVehicleStatus: (id: string, status: VehicleStatus) => Promise<void>;
  deleteVehicle: (id: string) => Promise<void>;

  // Actions - Leads
  addLead: (leadData: Partial<Lead>) => Promise<Lead>;
  updateLead: (id: string, updates: Partial<Lead>) => Promise<Lead>;
  deleteLead: (id: string) => Promise<void>;
  convertLeadToCustomer: (id: string) => Promise<{ customer: Customer; lead: Lead }>;

  // Actions - Customers
  addCustomer: (custData: Partial<Customer>) => Promise<Customer>;
  updateCustomer: (id: string, updates: Partial<Customer>) => Promise<Customer>;
  deleteCustomer: (id: string) => Promise<void>;

  // Actions - Test Drives
  bookTestDrive: (driveData: Partial<TestDrive>) => Promise<TestDrive>;
  updateTestDrive: (id: string, updates: Partial<TestDrive>) => Promise<TestDrive>;
  deleteTestDrive: (id: string) => Promise<void>;

  // Actions - Sales
  addSale: (saleData: Partial<Sale>) => Promise<Sale>;
  updateSale: (id: string, updates: Partial<Sale>) => Promise<Sale>;
  deleteSale: (id: string) => Promise<void>;

  // Actions - Finance
  addFinanceApp: (finData: Partial<FinanceApplication>) => Promise<FinanceApplication>;
  updateFinanceApp: (id: string, updates: Partial<FinanceApplication>) => Promise<FinanceApplication>;
  deleteFinanceApp: (id: string) => Promise<void>;

  // Actions - Documents
  addDocument: (docData: Partial<DealershipDocument>) => Promise<DealershipDocument>;
  updateDocument: (id: string, updates: Partial<DealershipDocument>) => Promise<DealershipDocument>;
  deleteDocument: (id: string) => Promise<void>;

  // Actions - Employees
  addEmployee: (empData: Partial<Employee>) => Promise<Employee>;
  updateEmployee: (id: string, updates: Partial<Employee>) => Promise<Employee>;
  deleteEmployee: (id: string) => Promise<void>;

  // Actions - Settings & Notifications
  updateSettings: (newSettings: Partial<DealershipSettings>) => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;

  // Toast / System alert
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<AppMode>('customer');
  const [customerTab, setCustomerTab] = useState<CustomerTab>('home');
  const [dealerTab, setDealerTab] = useState<DealerTab>('dashboard');
  const [employeesList, setEmployeesList] = useState<Employee[]>(initialEmployees);
  const [currentUser, setCurrentUser] = useState<Employee>(initialEmployees[1]); // Default to Victoria Vance (GSM)

  // ==========================================
  // REAL FIREBASE AUTHENTICATION & USER PROFILE
  // ==========================================
  const [authUser, setAuthUser] = useState<AppUser | null>(null);
  const [firebaseRawUser, setFirebaseRawUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  const openAuthModal = useCallback(() => setIsAuthModalOpen(true), []);
  const closeAuthModal = useCallback(() => setIsAuthModalOpen(false), []);

  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [testDrives, setTestDrives] = useState<TestDrive[]>(initialTestDrives);
  const [sales, setSales] = useState<Sale[]>(initialSales);
  const [financeApps, setFinanceApps] = useState<FinanceApplication[]>(initialFinanceApplications);
  const [documents, setDocuments] = useState<DealershipDocument[]>(initialDocuments);
  const [notifications, setNotifications] = useState<SystemNotification[]>(initialNotifications);
  const [automationLogs, setAutomationLogs] = useState<AutomationLog[]>(initialAutomationLogs);
  const [settings, setSettings] = useState<DealershipSettings>(initialSettings);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Customer UI interaction states
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isTestDriveModalOpen, setIsTestDriveModalOpen] = useState<boolean>(false);
  const [testDriveVehicle, setTestDriveVehicle] = useState<Vehicle | null>(null);
  const [isAiConciergeOpen, setIsAiConciergeOpen] = useState<boolean>(false);
  const [comparedVehicleIds, setComparedVehicleIds] = useState<string[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState<boolean>(false);

  // Toast system
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4000);
  }, []);

  // Vehicle Comparison Handlers
  const toggleCompareVehicle = useCallback((vehicleOrId: Vehicle | string) => {
    const id = typeof vehicleOrId === 'string' ? vehicleOrId : vehicleOrId.id;
    const vehicle = vehicles.find((v) => v.id === id);
    const vehicleName = vehicle ? `${vehicle.year} ${vehicle.make} ${vehicle.model}` : 'Vehicle';

    setComparedVehicleIds((prev) => {
      if (prev.includes(id)) {
        showToast(`Removed ${vehicleName} from comparison`, 'info');
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 4) {
        showToast('Maximum of 4 vehicles can be compared simultaneously', 'info');
        return prev;
      }
      showToast(`Added ${vehicleName} to comparison (${prev.length + 1}/4)`);
      return [...prev, id];
    });
  }, [vehicles, showToast]);

  const addVehicleToCompare = useCallback((vehicleOrId: Vehicle | string) => {
    const id = typeof vehicleOrId === 'string' ? vehicleOrId : vehicleOrId.id;
    const vehicle = vehicles.find((v) => v.id === id);
    const vehicleName = vehicle ? `${vehicle.year} ${vehicle.make} ${vehicle.model}` : 'Vehicle';

    setComparedVehicleIds((prev) => {
      if (prev.includes(id)) return prev;
      if (prev.length >= 4) {
        showToast('Maximum of 4 vehicles can be compared simultaneously', 'info');
        return prev;
      }
      showToast(`Added ${vehicleName} to comparison (${prev.length + 1}/4)`);
      return [...prev, id];
    });
  }, [vehicles, showToast]);

  const removeVehicleFromCompare = useCallback((vehicleId: string) => {
    setComparedVehicleIds((prev) => prev.filter((id) => id !== vehicleId));
  }, []);

  const clearComparedVehicles = useCallback(() => {
    setComparedVehicleIds([]);
    showToast('Comparison cleared', 'info');
  }, [showToast]);

  // Listen to Firebase Auth state changes
  useEffect(() => {
    if (!auth) {
      setAuthLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseRawUser(user);
      if (user) {
        try {
          // Fetch user profile & role from Firestore 'users' collection
          let userProfile: AppUser | null = null;
          if (db) {
            const userDocRef = doc(db, 'users', user.uid);
            const userDocSnap = await getDoc(userDocRef);

            if (userDocSnap.exists()) {
              const data = userDocSnap.data();
              userProfile = {
                id: user.uid,
                email: user.email || '',
                name: data.name || user.displayName || user.email?.split('@')[0] || 'User',
                role: (data.role as UserRole) || 'customer',
                phone: data.phone || '',
                dealershipId: data.dealershipId || '',
                createdAt: data.createdAt || new Date().toISOString(),
                photoURL: user.photoURL || undefined,
                isDemo: false
              };
            } else {
              // Create default customer profile document if it doesn't exist yet
              const defaultName = user.displayName || user.email?.split('@')[0] || 'Customer';
              userProfile = {
                id: user.uid,
                email: user.email || '',
                name: defaultName,
                role: 'customer',
                createdAt: new Date().toISOString(),
                photoURL: user.photoURL || undefined,
                isDemo: false
              };
              await setDoc(userDocRef, {
                uid: user.uid,
                email: user.email,
                name: defaultName,
                role: 'customer',
                createdAt: serverTimestamp()
              });
            }
          } else {
            userProfile = {
              id: user.uid,
              email: user.email || '',
              name: user.displayName || user.email?.split('@')[0] || 'User',
              role: 'customer',
              createdAt: new Date().toISOString(),
              photoURL: user.photoURL || undefined,
              isDemo: false
            };
          }

          setAuthUser(userProfile);

          // If role is dealer or admin, allow seamless switching to dealer mode
          if (userProfile.role === 'admin' || userProfile.role === 'dealer') {
            // Find corresponding employee if available
            const matchingEmp = initialEmployees.find((e) => e.email.toLowerCase() === user.email?.toLowerCase());
            if (matchingEmp) {
              setCurrentUser(matchingEmp);
            }
          }
        } catch (err) {
          console.error('Error fetching Firestore user profile:', err);
          setAuthUser({
            id: user.uid,
            email: user.email || '',
            name: user.displayName || user.email?.split('@')[0] || 'User',
            role: 'customer',
            createdAt: new Date().toISOString(),
            isDemo: false
          });
        }
      } else {
        // If not in a demo session, clear authUser
        setAuthUser((prev) => (prev?.isDemo ? prev : null));
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Firebase Sign Up
  const signUpWithFirebase = async (
    email: string,
    password: string,
    name: string,
    role: UserRole = 'customer',
    phone?: string
  ): Promise<AppUser> => {
    if (!auth) {
      const localUid = `user-${Date.now()}`;
      const newProfile: AppUser = {
        id: localUid,
        email,
        name,
        role,
        phone: phone || '',
        createdAt: new Date().toISOString(),
        isDemo: true
      };
      setAuthUser(newProfile);
      showToast(`Welcome to BookToDrive, ${name}!`, 'success');
      return newProfile;
    }

    const cred = await createUserWithEmailAndPassword(auth, email, password);
    const uid = cred.user.uid;

    const newProfile: AppUser = {
      id: uid,
      email: cred.user.email || email,
      name,
      role,
      phone: phone || '',
      createdAt: new Date().toISOString(),
      isDemo: false
    };

    // Store in Firestore users collection
    if (db) {
      const userDocRef = doc(db, 'users', uid);
      await setDoc(userDocRef, {
        uid,
        email,
        name,
        role,
        phone: phone || '',
        createdAt: serverTimestamp()
      });
    }

    setAuthUser(newProfile);
    showToast(`Welcome to BookToDrive, ${name}!`, 'success');
    return newProfile;
  };

  // Firebase Sign In
  const signInWithFirebase = async (email: string, password: string): Promise<AppUser> => {
    if (!auth) {
      const matchingEmp = employeesList.find((e) => e.email.toLowerCase() === email.toLowerCase());
      const role: UserRole = matchingEmp ? (matchingEmp.role === 'admin' ? 'admin' : 'dealer') : 'customer';
      const localProfile: AppUser = {
        id: matchingEmp ? matchingEmp.id : `user-${Date.now()}`,
        email,
        name: matchingEmp ? matchingEmp.name : email.split('@')[0],
        role,
        createdAt: new Date().toISOString(),
        isDemo: true
      };
      setAuthUser(localProfile);
      if (role === 'admin' || role === 'dealer') {
        if (matchingEmp) setCurrentUser(matchingEmp);
        setMode('dealer');
      }
      showToast(`Signed in as ${localProfile.name}`, 'success');
      return localProfile;
    }

    const cred = await signInWithEmailAndPassword(auth, email, password);
    const uid = cred.user.uid;

    let profile: AppUser = {
      id: uid,
      email: cred.user.email || email,
      name: cred.user.displayName || email.split('@')[0],
      role: 'customer',
      createdAt: new Date().toISOString(),
      isDemo: false
    };

    if (db) {
      const userDocRef = doc(db, 'users', uid);
      const snap = await getDoc(userDocRef);
      if (snap.exists()) {
        const data = snap.data();
        profile = {
          id: uid,
          email: cred.user.email || email,
          name: data.name || cred.user.displayName || email.split('@')[0],
          role: (data.role as UserRole) || 'customer',
          phone: data.phone || '',
          dealershipId: data.dealershipId || '',
          createdAt: data.createdAt || new Date().toISOString(),
          isDemo: false
        };
      }
    }

    setAuthUser(profile);
    if (profile.role === 'admin' || profile.role === 'dealer') {
      setMode('dealer');
    }
    showToast(`Signed in as ${profile.name}`, 'success');
    return profile;
  };

  // Firebase Sign Out
  const signOutUser = async (): Promise<void> => {
    if (auth && !authUser?.isDemo) {
      await signOut(auth);
    }
    setAuthUser(null);
    setMode('customer');
    setCustomerTab('home');
    showToast('Signed out successfully', 'info');
  };

  // Separate Demo Mode Login (explicitly marked as isDemo: true)
  const demoLogin = (role: UserRole) => {
    let demoUser: AppUser;
    if (role === 'admin') {
      demoUser = {
        id: 'demo-admin-1',
        name: 'Alex Vance (Platform Director)',
        email: 'admin@booktodrive.com',
        role: 'admin',
        createdAt: '2024-01-01',
        isDemo: true
      };
      setCurrentUser(initialEmployees[0]);
      setMode('dealer');
      setDealerTab('dashboard');
    } else if (role === 'dealer') {
      demoUser = {
        id: 'demo-dealer-1',
        name: 'Victoria Vance (General Sales Mgr)',
        email: 'victoria.vance@booktodrive.com',
        role: 'dealer',
        dealershipId: 'dealership-1',
        createdAt: '2024-01-01',
        isDemo: true
      };
      setCurrentUser(initialEmployees[1]);
      setMode('dealer');
      setDealerTab('dashboard');
    } else {
      demoUser = {
        id: 'demo-cust-1',
        name: 'Sarah Connor',
        email: 'sarah.c@example.com',
        role: 'customer',
        phone: '(555) 019-2834',
        createdAt: '2024-02-15',
        isDemo: true
      };
      setMode('customer');
      setCustomerTab('home');
    }

    setAuthUser(demoUser);
    showToast(`Demo persona active: ${demoUser.name} (${demoUser.role})`, 'info');
  };

  // Real-time Firestore synchronization & initial seeding
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    // 1. Seed Firestore on initial setup if collections are empty
    seedFirestoreIfEmpty().finally(() => {
      if (isMounted) setIsLoading(false);
    });

    // 2. Real-time Snapshot Subscriptions
    const unsubVehicles = subscribeToCollection<Vehicle>(
      COLLECTIONS.VEHICLES,
      (items) => {
        if (isMounted && items && items.length > 0) {
          setVehicles(items);
        }
      },
      initialVehicles
    );

    const unsubCustomers = subscribeToCollection<Customer>(
      COLLECTIONS.CUSTOMERS,
      (items) => {
        if (isMounted && items && items.length > 0) {
          setCustomers(items);
        }
      },
      initialCustomers
    );

    const unsubEmployees = subscribeToCollection<Employee>(
      COLLECTIONS.EMPLOYEES,
      (items) => {
        if (isMounted && items && items.length > 0) {
          setEmployeesList(items);
          if (items.length > 0) {
            setCurrentUser((prev) => prev || items[0]);
          }
        }
      },
      initialEmployees
    );

    const unsubLeads = subscribeToCollection<Lead>(
      COLLECTIONS.LEADS,
      (items) => {
        if (isMounted && items && items.length > 0) {
          setLeads(items);
        }
      },
      initialLeads
    );

    const unsubTestDrives = subscribeToCollection<TestDrive>(
      COLLECTIONS.TEST_DRIVES,
      (items) => {
        if (isMounted && items && items.length > 0) {
          setTestDrives(items);
        }
      },
      initialTestDrives
    );

    const unsubSales = subscribeToCollection<Sale>(
      COLLECTIONS.SALES,
      (items) => {
        if (isMounted && items && items.length > 0) {
          setSales(items);
        }
      },
      initialSales
    );

    const unsubFinance = subscribeToCollection<FinanceApplication>(
      COLLECTIONS.FINANCE_APPS,
      (items) => {
        if (isMounted && items && items.length > 0) {
          setFinanceApps(items);
        }
      },
      initialFinanceApplications
    );

    const unsubDocs = subscribeToCollection<DealershipDocument>(
      COLLECTIONS.DOCUMENTS,
      (items) => {
        if (isMounted && items && items.length > 0) {
          setDocuments(items);
        }
      },
      initialDocuments
    );

    const unsubNotifs = subscribeToCollection<SystemNotification>(
      COLLECTIONS.NOTIFICATIONS,
      (items) => {
        if (isMounted && items) {
          setNotifications(items);
        }
      },
      initialNotifications
    );

    const unsubSettings = subscribeToDealershipSettings(
      (st) => {
        if (isMounted && st) {
          setSettings(st);
        }
      },
      initialSettings
    );

    return () => {
      isMounted = false;
      unsubVehicles();
      unsubCustomers();
      unsubEmployees();
      unsubLeads();
      unsubTestDrives();
      unsubSales();
      unsubFinance();
      unsubDocs();
      unsubNotifs();
      unsubSettings();
    };
  }, []);

  // Explicit refresh method for manual reload
  const refreshAllData = useCallback(async () => {
    try {
      setIsLoading(true);
      await seedFirestoreIfEmpty();
    } catch (err) {
      console.warn('Refresh notice:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const unreadNotifsCount = notifications.filter((n) => !n.read).length;

  // ==========================================
  // INVENTORY OPERATIONS (FIRESTORE)
  // ==========================================
  const addVehicle = async (data: Partial<Vehicle>): Promise<Vehicle> => {
    const newVehicle: Vehicle = {
      id: data.id || `veh-${Date.now()}`,
      vin: data.vin || 'VIN' + Math.floor(Math.random() * 1000000),
      stockNumber: data.stockNumber || `BTD-${Math.floor(1000 + Math.random() * 9000)}`,
      make: data.make || 'Custom Make',
      model: data.model || 'Model',
      year: data.year || 2024,
      trim: data.trim || 'Standard',
      price: Number(data.price) || 50000,
      msrp: data.msrp ? Number(data.msrp) : undefined,
      mileage: Number(data.mileage) || 0,
      bodyType: data.bodyType || 'SUV',
      fuelType: data.fuelType || 'Gasoline',
      transmission: data.transmission || 'Automatic',
      drivetrain: data.drivetrain || 'AWD',
      exteriorColor: data.exteriorColor || 'Metallic Black',
      interiorColor: data.interiorColor || 'Black Leather',
      engine: data.engine || 'Turbo Engine',
      horsepower: Number(data.horsepower) || 300,
      mpgCity: Number(data.mpgCity) || 24,
      mpgHwy: Number(data.mpgHwy) || 32,
      status: data.status || 'available',
      featured: data.featured || false,
      images: data.images && data.images.length ? data.images : [
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85'
      ],
      features: data.features || ['Keyless Go', 'Premium Audio'],
      description: data.description || 'Showroom vehicle.',
      location: data.location || 'Showroom Floor',
      createdAt: new Date().toISOString()
    };

    // Optimistic local state update
    setVehicles((prev) => [newVehicle, ...prev.filter((v) => v.id !== newVehicle.id)]);

    try {
      await addVehicleToFirestore(newVehicle);
      // Also notify server backend if online
      fetch('/api/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newVehicle)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore addVehicle notice:', err);
    }

    showToast(`${newVehicle.year} ${newVehicle.make} ${newVehicle.model} added to inventory`);
    return newVehicle;
  };

  const updateVehicle = async (id: string, updates: Partial<Vehicle>): Promise<Vehicle> => {
    const updatedVehicle = { ...vehicles.find((v) => v.id === id)!, ...updates, updatedAt: new Date().toISOString() };
    setVehicles((prev) => prev.map((v) => (v.id === id ? updatedVehicle : v)));

    try {
      await updateVehicleInFirestore(id, { ...updates, updatedAt: new Date().toISOString() });
      fetch(`/api/inventory/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore updateVehicle notice:', err);
    }

    showToast('Vehicle updated successfully');
    return updatedVehicle;
  };

  const updateVehicleStatus = async (id: string, status: VehicleStatus) => {
    setVehicles((prev) => prev.map((v) => (v.id === id ? { ...v, status, updatedAt: new Date().toISOString() } : v)));
    try {
      await updateVehicleInFirestore(id, { status, updatedAt: new Date().toISOString() });
    } catch (err) {
      console.warn('Firestore updateVehicleStatus notice:', err);
    }
    showToast(`Vehicle status updated to ${status.toUpperCase()}`);
  };

  const deleteVehicle = async (id: string) => {
    setVehicles((prev) => prev.filter((v) => v.id !== id));
    try {
      await deleteVehicleFromFirestore(id);
      fetch(`/api/inventory/${id}`, { method: 'DELETE' }).catch(() => {});
    } catch (err) {
      console.warn('Firestore deleteVehicle notice:', err);
    }
    showToast('Vehicle removed from inventory', 'info');
  };

  // ==========================================
  // LEADS & INQUIRIES OPERATIONS (FIRESTORE)
  // ==========================================
  const addLead = async (data: Partial<Lead>): Promise<Lead> => {
    const newLead: Lead = {
      id: data.id || `lead-${Date.now()}`,
      name: data.name || 'Anonymous Inquiry',
      email: data.email || 'inquiry@example.com',
      phone: data.phone || '(555) 000-0000',
      source: data.source || 'Website',
      interestedVehicleId: data.interestedVehicleId,
      budgetMin: data.budgetMin ? Number(data.budgetMin) : undefined,
      budgetMax: data.budgetMax ? Number(data.budgetMax) : undefined,
      status: data.status || 'New',
      assignedEmployeeId: data.assignedEmployeeId,
      notes: data.notes || '',
      score: data.score || Math.floor(75 + Math.random() * 20),
      createdAt: new Date().toISOString()
    };

    setLeads((prev) => [newLead, ...prev]);

    // Create a companion system notification
    const leadNotif: SystemNotification = {
      id: `notif-${Date.now()}`,
      type: 'lead_created',
      title: `New Inquiry from ${newLead.name}`,
      message: `${newLead.name} submitted an inquiry via ${newLead.source}.`,
      read: false,
      timestamp: new Date().toISOString(),
      relatedId: newLead.id,
      relatedType: 'lead'
    };
    setNotifications((prev) => [leadNotif, ...prev]);

    try {
      await addLeadToFirestore(newLead);
      await addNotificationToFirestore(leadNotif);
      fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLead)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore addLead notice:', err);
    }

    showToast(`Inquiry created for ${newLead.name}`);
    return newLead;
  };

  const updateLead = async (id: string, updates: Partial<Lead>): Promise<Lead> => {
    const updatedLead = { ...leads.find((l) => l.id === id)!, ...updates };
    setLeads((prev) => prev.map((l) => (l.id === id ? updatedLead : l)));

    try {
      await updateLeadInFirestore(id, updates);
      fetch(`/api/leads/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore updateLead notice:', err);
    }

    showToast('Lead updated');
    return updatedLead;
  };

  const deleteLead = async (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
    try {
      await deleteLeadFromFirestore(id);
      fetch(`/api/leads/${id}`, { method: 'DELETE' }).catch(() => {});
    } catch (err) {
      console.warn('Firestore deleteLead notice:', err);
    }
    showToast('Lead deleted', 'info');
  };

  const convertLeadToCustomer = async (id: string) => {
    const lead = leads.find((l) => l.id === id);
    if (!lead) throw new Error('Lead not found');

    const newCust: Customer = {
      id: `cust-${Date.now()}`,
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      notes: `Converted from lead (${lead.source}). ${lead.notes}`,
      createdAt: new Date().toISOString()
    };

    setCustomers((prev) => [newCust, ...prev]);
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, customerId: newCust.id, status: 'Qualified' } : l)));

    try {
      await addCustomerToFirestore(newCust);
      await updateLeadInFirestore(id, { customerId: newCust.id, status: 'Qualified' });
      fetch(`/api/leads/${id}/convert-customer`, { method: 'POST' }).catch(() => {});
    } catch (err) {
      console.warn('Firestore convertLead notice:', err);
    }

    showToast(`Converted ${newCust.name} to registered Customer`);
    return { customer: newCust, lead };
  };

  // ==========================================
  // CUSTOMERS OPERATIONS (FIRESTORE)
  // ==========================================
  const addCustomer = async (data: Partial<Customer>): Promise<Customer> => {
    const newCust: Customer = {
      id: data.id || `cust-${Date.now()}`,
      name: data.name || 'New Customer',
      email: data.email || 'customer@example.com',
      phone: data.phone || '',
      address: data.address,
      city: data.city,
      state: data.state,
      zip: data.zip,
      notes: data.notes,
      preferredContactMethod: data.preferredContactMethod || 'Email',
      creditScoreTier: data.creditScoreTier || 'Good (700-749)',
      createdAt: new Date().toISOString()
    };

    setCustomers((prev) => [newCust, ...prev]);

    try {
      await addCustomerToFirestore(newCust);
      fetch('/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCust)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore addCustomer notice:', err);
    }

    showToast(`Customer ${newCust.name} profile created`);
    return newCust;
  };

  const updateCustomer = async (id: string, updates: Partial<Customer>): Promise<Customer> => {
    const updatedCust = { ...customers.find((c) => c.id === id)!, ...updates };
    setCustomers((prev) => prev.map((c) => (c.id === id ? updatedCust : c)));

    try {
      await updateCustomerInFirestore(id, updates);
      fetch(`/api/customers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore updateCustomer notice:', err);
    }

    showToast('Customer profile updated');
    return updatedCust;
  };

  const deleteCustomer = async (id: string) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    try {
      await deleteCustomerFromFirestore(id);
      fetch(`/api/customers/${id}`, { method: 'DELETE' }).catch(() => {});
    } catch (err) {
      console.warn('Firestore deleteCustomer notice:', err);
    }
    showToast('Customer deleted', 'info');
  };

  // ==========================================
  // TEST DRIVE OPERATIONS (FIRESTORE)
  // ==========================================
  const bookTestDrive = async (data: Partial<TestDrive>): Promise<TestDrive> => {
    const fallbackDrive: TestDrive = {
      id: data.id || `td-${Date.now()}`,
      vehicleId: data.vehicleId || (vehicles[0]?.id ?? 'veh-tucson-2024'),
      customerId: data.customerId,
      customerName: data.customerName || 'Guest Driver',
      customerEmail: data.customerEmail || 'driver@example.com',
      customerPhone: data.customerPhone || '',
      date: data.date || new Date().toISOString().split('T')[0],
      timeSlot: data.timeSlot || '10:00 AM',
      licenseNumber: data.licenseNumber,
      status: data.status || 'Scheduled',
      notes: data.notes,
      assignedEmployeeId: data.assignedEmployeeId || employeesList[2]?.id,
      createdAt: new Date().toISOString()
    };

    setTestDrives((prev) => [fallbackDrive, ...prev]);

    // Create system notification
    const tdNotif: SystemNotification = {
      id: `notif-${Date.now()}`,
      type: 'test_drive_booked',
      title: `Test Drive Booked: ${fallbackDrive.customerName}`,
      message: `Scheduled test drive for ${fallbackDrive.date} at ${fallbackDrive.timeSlot}.`,
      read: false,
      timestamp: new Date().toISOString(),
      relatedId: fallbackDrive.id,
      relatedType: 'testDrive'
    };
    setNotifications((prev) => [tdNotif, ...prev]);

    try {
      await addTestDriveToFirestore(fallbackDrive);
      await addNotificationToFirestore(tdNotif);
      fetch('/api/test-drives', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fallbackDrive)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore bookTestDrive notice:', err);
    }

    showToast(`Test drive confirmed for ${fallbackDrive.customerName} on ${fallbackDrive.date}!`);
    return fallbackDrive;
  };

  const updateTestDrive = async (id: string, updates: Partial<TestDrive>): Promise<TestDrive> => {
    const updatedDrive = { ...testDrives.find((td) => td.id === id)!, ...updates };
    setTestDrives((prev) => prev.map((td) => (td.id === id ? updatedDrive : td)));

    try {
      await updateTestDriveInFirestore(id, updates);
      fetch(`/api/test-drives/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore updateTestDrive notice:', err);
    }

    showToast('Test drive status updated');
    return updatedDrive;
  };

  const deleteTestDrive = async (id: string) => {
    setTestDrives((prev) => prev.filter((td) => td !== undefined && td.id !== id));
    try {
      await deleteTestDriveFromFirestore(id);
      fetch(`/api/test-drives/${id}`, { method: 'DELETE' }).catch(() => {});
    } catch (err) {
      console.warn('Firestore deleteTestDrive notice:', err);
    }
    showToast('Test drive removed', 'info');
  };

  // ==========================================
  // SALES PIPELINE OPERATIONS (FIRESTORE)
  // ==========================================
  const addSale = async (data: Partial<Sale>): Promise<Sale> => {
    const newSale: Sale = {
      id: data.id || `sale-${Date.now()}`,
      dealNumber: data.dealNumber || `DEAL-2026-${Math.floor(100 + Math.random() * 900)}`,
      vehicleId: data.vehicleId || (vehicles[0]?.id ?? 'veh-tucson-2024'),
      customerId: data.customerId || (customers[0]?.id ?? 'cust-1'),
      employeeId: data.employeeId || currentUser.id,
      salePrice: Number(data.salePrice) || 100000,
      tradeInAllowance: Number(data.tradeInAllowance) || 0,
      downPayment: Number(data.downPayment) || 20000,
      taxRate: Number(data.taxRate) || 0.08625,
      fees: Number(data.fees) || 1200,
      totalAmount: Number(data.totalAmount) || 108625,
      status: data.status || 'New Deal',
      paymentType: data.paymentType || 'Finance',
      deliveryDate: data.deliveryDate,
      notes: data.notes,
      createdAt: new Date().toISOString()
    };

    setSales((prev) => [newSale, ...prev]);

    try {
      await addSaleToFirestore(newSale);
      fetch('/api/sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSale)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore addSale notice:', err);
    }

    showToast(`Deal ${newSale.dealNumber} created in pipeline`);
    return newSale;
  };

  const updateSale = async (id: string, updates: Partial<Sale>): Promise<Sale> => {
    const updatedSale = { ...sales.find((s) => s.id === id)!, ...updates, updatedAt: new Date().toISOString() };
    setSales((prev) => prev.map((s) => (s.id === id ? updatedSale : s)));

    // If marked Delivered, update vehicle locally and in Firestore
    if (updates.status === 'Delivered') {
      const sale = sales.find((s) => s.id === id);
      if (sale) {
        setVehicles((prev) => prev.map((v) => (v.id === sale.vehicleId ? { ...v, status: 'sold' } : v)));
        updateVehicleInFirestore(sale.vehicleId, { status: 'sold' }).catch(() => {});
      }
    }

    try {
      await updateSaleInFirestore(id, updates);
      fetch(`/api/sales/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore updateSale notice:', err);
    }

    showToast('Deal updated in pipeline');
    return updatedSale;
  };

  const deleteSale = async (id: string) => {
    setSales((prev) => prev.filter((s) => s.id !== id));
    try {
      await deleteSaleFromFirestore(id);
      fetch(`/api/sales/${id}`, { method: 'DELETE' }).catch(() => {});
    } catch (err) {
      console.warn('Firestore deleteSale notice:', err);
    }
    showToast('Deal removed from pipeline', 'info');
  };

  // ==========================================
  // FINANCE OPERATIONS (FIRESTORE)
  // ==========================================
  const addFinanceApp = async (data: Partial<FinanceApplication>): Promise<FinanceApplication> => {
    const newFinApp: FinanceApplication = {
      id: data.id || `fin-${Date.now()}`,
      saleId: data.saleId,
      customerId: data.customerId || (customers[0]?.id ?? 'cust-1'),
      vehicleId: data.vehicleId || (vehicles[0]?.id ?? 'veh-tucson-2024'),
      requestedAmount: Number(data.requestedAmount) || Number(data.loanAmount) || 80000,
      loanAmount: Number(data.requestedAmount) || Number(data.loanAmount) || 80000,
      downPayment: Number(data.downPayment) || 20000,
      interestRate: Number(data.interestRate) || 5.25,
      termMonths: Number(data.termMonths) || 60,
      monthlyPayment: Number(data.monthlyPayment) || 1518,
      creditScore: Number(data.creditScore) || 750,
      employer: data.employer || data.employmentStatus || '',
      employmentStatus: data.employer || data.employmentStatus || '',
      annualIncome: Number(data.annualIncome) || 180000,
      status: data.status || 'Submitted',
      lenderName: data.lenderName || data.lender || 'Chase Auto Premier',
      lender: data.lenderName || data.lender || 'HDFC Auto Finance Premier',
      submittedAt: new Date().toISOString()
    };

    setFinanceApps((prev) => [newFinApp, ...prev]);

    // Create system notification
    const finNotif: SystemNotification = {
      id: `notif-${Date.now()}`,
      type: 'finance_approved',
      title: `Finance Application: ${formatINR(newFinApp.requestedAmount ?? newFinApp.loanAmount ?? 0)}`,
      message: `Credit application submitted for vehicle ${newFinApp.vehicleId}.`,
      read: false,
      timestamp: new Date().toISOString(),
      relatedId: newFinApp.id,
      relatedType: 'finance'
    };
    setNotifications((prev) => [finNotif, ...prev]);

    try {
      await addFinanceAppToFirestore(newFinApp);
      await addNotificationToFirestore(finNotif);
      fetch('/api/finance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFinApp)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore addFinanceApp notice:', err);
    }

    showToast('Finance application submitted to lenders');
    return newFinApp;
  };

  const updateFinanceApp = async (id: string, updates: Partial<FinanceApplication>): Promise<FinanceApplication> => {
    const updatedFin = { ...financeApps.find((f) => f.id === id)!, ...updates };
    setFinanceApps((prev) => prev.map((f) => (f.id === id ? updatedFin : f)));

    try {
      await updateFinanceAppInFirestore(id, updates);
      fetch(`/api/finance/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore updateFinanceApp notice:', err);
    }

    showToast(`Finance application status: ${updates.status || 'Updated'}`);
    return updatedFin;
  };

  const deleteFinanceApp = async (id: string) => {
    setFinanceApps((prev) => prev.filter((f) => f.id !== id));
    try {
      await deleteFinanceAppFromFirestore(id);
      fetch(`/api/finance/${id}`, { method: 'DELETE' }).catch(() => {});
    } catch (err) {
      console.warn('Firestore deleteFinanceApp notice:', err);
    }
    showToast('Finance record deleted', 'info');
  };

  // ==========================================
  // DOCUMENTS OPERATIONS (FIRESTORE)
  // ==========================================
  const addDocument = async (data: Partial<DealershipDocument>): Promise<DealershipDocument> => {
    const newDoc: DealershipDocument = {
      id: data.id || `doc-${Date.now()}`,
      title: data.title || 'Untitled Document',
      type: data.type || 'Contract',
      fileUrl: data.fileUrl || 'https://example.com/docs/file.pdf',
      fileSize: data.fileSize || '1.8 MB',
      relatedType: data.relatedType || 'customer',
      relatedId: data.relatedId || (customers[0]?.id ?? 'cust-1'),
      status: data.status || 'Draft',
      uploadedAt: new Date().toISOString()
    };

    setDocuments((prev) => [newDoc, ...prev]);

    try {
      await addDocumentToFirestore(newDoc);
      fetch('/api/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDoc)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore addDocument notice:', err);
    }

    showToast(`Document "${newDoc.title}" uploaded`);
    return newDoc;
  };

  const updateDocument = async (id: string, updates: Partial<DealershipDocument>): Promise<DealershipDocument> => {
    const updatedDoc = { ...documents.find((d) => d.id === id)!, ...updates };
    setDocuments((prev) => prev.map((d) => (d.id === id ? updatedDoc : d)));

    try {
      await updateDocumentInFirestore(id, updates);
      fetch(`/api/documents/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore updateDocument notice:', err);
    }

    showToast('Document updated');
    return updatedDoc;
  };

  const deleteDocument = async (id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
    try {
      await deleteDocumentFromFirestore(id);
      fetch(`/api/documents/${id}`, { method: 'DELETE' }).catch(() => {});
    } catch (err) {
      console.warn('Firestore deleteDocument notice:', err);
    }
    showToast('Document removed', 'info');
  };

  // ==========================================
  // EMPLOYEES OPERATIONS (FIRESTORE)
  // ==========================================
  const addEmployee = async (data: Partial<Employee>): Promise<Employee> => {
    const newEmp: Employee = {
      id: data.id || `emp-${Date.now()}`,
      name: data.name || 'New Staff Member',
      email: data.email || 'staff@booktodrive.com',
      phone: data.phone || '(555) 201-9000',
      role: data.role || 'Sales Consultant',
      department: data.department || 'Sales',
      active: true,
      avatar: data.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      salesCount: 0,
      dealsClosed: 0,
      hireDate: new Date().toISOString().split('T')[0]
    };

    setEmployeesList((prev) => [newEmp, ...prev]);

    try {
      await addEmployeeToFirestore(newEmp);
      fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEmp)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore addEmployee notice:', err);
    }

    showToast(`Employee ${newEmp.name} added`);
    return newEmp;
  };

  const updateEmployee = async (id: string, updates: Partial<Employee>): Promise<Employee> => {
    const updatedEmp = { ...employeesList.find((e) => e.id === id)!, ...updates };
    setEmployeesList((prev) => prev.map((e) => (e.id === id ? updatedEmp : e)));
    if (currentUser.id === id) {
      setCurrentUser(updatedEmp);
    }

    try {
      await updateEmployeeInFirestore(id, updates);
      fetch(`/api/employees/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore updateEmployee notice:', err);
    }

    showToast('Employee profile updated');
    return updatedEmp;
  };

  const deleteEmployee = async (id: string) => {
    setEmployeesList((prev) => prev.filter((e) => e.id !== id));
    try {
      await deleteEmployeeFromFirestore(id);
      fetch(`/api/employees/${id}`, { method: 'DELETE' }).catch(() => {});
    } catch (err) {
      console.warn('Firestore deleteEmployee notice:', err);
    }
    showToast('Employee removed', 'info');
  };

  // ==========================================
  // SETTINGS & NOTIFICATIONS OPERATIONS (FIRESTORE)
  // ==========================================
  const updateSettings = async (newSettings: Partial<DealershipSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
    try {
      await updateSettingsInFirestore(newSettings);
      fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings)
      }).catch(() => {});
    } catch (err) {
      console.warn('Firestore updateSettings notice:', err);
    }
    showToast('Dealership settings saved');
  };

  const markNotificationRead = async (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    try {
      await updateNotificationInFirestore(id, { read: true });
      fetch(`/api/notifications/${id}/read`, { method: 'PATCH' }).catch(() => {});
    } catch (err) {
      console.warn('Firestore markNotificationRead notice:', err);
    }
  };

  const markAllNotificationsRead = async () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    try {
      notifications.filter((n) => !n.read).forEach((n) => {
        updateNotificationInFirestore(n.id, { read: true }).catch(() => {});
      });
      fetch('/api/notifications/read-all', { method: 'PATCH' }).catch(() => {});
    } catch (err) {
      console.warn('Firestore markAllNotificationsRead notice:', err);
    }
    showToast('All notifications marked as read', 'info');
  };

  const deleteNotification = async (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    try {
      await deleteNotificationFromFirestore(id);
      fetch(`/api/notifications/${id}`, { method: 'DELETE' }).catch(() => {});
    } catch (err) {
      console.warn('Firestore deleteNotification notice:', err);
    }
  };

  return (
    <AppContext.Provider
      value={{
        mode,
        setMode,
        customerTab,
        setCustomerTab,
        dealerTab,
        setDealerTab,

        // Firebase Authentication State & Handlers
        authUser,
        firebaseRawUser,
        authLoading,
        signUpWithFirebase,
        signInWithFirebase,
        signOutUser,
        demoLogin,

        currentUser,
        setCurrentUser,

        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,

        vehicles,
        customers,
        employees: employeesList,
        leads,
        testDrives,
        sales,
        financeApps,
        documents,
        notifications,
        automationLogs,
        settings,
        unreadNotifsCount,

        isLoading,
        refreshAllData,

        selectedVehicle,
        setSelectedVehicle,
        isTestDriveModalOpen,
        setIsTestDriveModalOpen,
        testDriveVehicle,
        setTestDriveVehicle,
        isAiConciergeOpen,
        setIsAiConciergeOpen,

        comparedVehicleIds,
        toggleCompareVehicle,
        addVehicleToCompare,
        removeVehicleFromCompare,
        clearComparedVehicles,
        isCompareModalOpen,
        setIsCompareModalOpen,

        addVehicle,
        updateVehicle,
        updateVehicleStatus,
        deleteVehicle,

        addLead,
        updateLead,
        deleteLead,
        convertLeadToCustomer,

        addCustomer,
        updateCustomer,
        deleteCustomer,

        bookTestDrive,
        updateTestDrive,
        deleteTestDrive,

        addSale,
        updateSale,
        deleteSale,

        addFinanceApp,
        updateFinanceApp,
        deleteFinanceApp,

        addDocument,
        updateDocument,
        deleteDocument,

        addEmployee,
        updateEmployee,
        deleteEmployee,

        updateSettings,
        markNotificationRead,
        markAllNotificationsRead,
        deleteNotification,

        toast,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
