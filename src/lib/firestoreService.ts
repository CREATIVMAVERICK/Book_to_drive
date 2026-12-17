import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  limit,
  writeBatch,
  Unsubscribe
} from 'firebase/firestore';
import { db } from './firebase';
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
  DealershipSettings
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
  initialSettings
} from '../data/initialData';

// Firestore collection identifiers
export const COLLECTIONS = {
  VEHICLES: 'vehicles',
  CUSTOMERS: 'customers',
  EMPLOYEES: 'employees',
  LEADS: 'leads',
  TEST_DRIVES: 'test_drives',
  SALES: 'sales',
  FINANCE_APPS: 'finance_applications',
  DOCUMENTS: 'documents',
  NOTIFICATIONS: 'notifications',
  SETTINGS: 'dealerships'
} as const;

/**
 * Check if a Firestore collection is empty
 */
async function isCollectionEmpty(collectionName: string): Promise<boolean> {
  if (!db) return true;
  try {
    const q = query(collection(db, collectionName), limit(1));
    const snapshot = await getDocs(q);
    return snapshot.empty;
  } catch (error) {
    console.warn(`Error checking collection '${collectionName}' emptiness:`, error);
    return false;
  }
}

/**
 * Seeds initial mock data into Cloud Firestore if the respective collection is empty.
 * Executes atomically in batches where applicable.
 */
export async function seedFirestoreIfEmpty(): Promise<void> {
  if (!db) {
    return;
  }

  try {
    // 1. Seed or Sync Vehicles (Idempotent upsert & safe migration of obsolete demo IDs)
    const vehiclesSnap = await getDocs(collection(db, COLLECTIONS.VEHICLES));
    if (vehiclesSnap.empty) {
      console.log('Seeding initial 20 Indian used-car inventory into Firestore...');
      const batch = writeBatch(db);
      for (const vehicle of initialVehicles) {
        const ref = doc(db, COLLECTIONS.VEHICLES, vehicle.id);
        batch.set(ref, vehicle);
      }
      await batch.commit();
    } else {
      // Upsert all 20 Indian vehicles with stable IDs and safely remove obsolete demo IDs
      const existingDocIds = new Set(vehiclesSnap.docs.map(d => d.id));
      const targetVehicleIds = new Set(initialVehicles.map(v => v.id));
      
      const batch = writeBatch(db);
      let opsCount = 0;
      
      // Upsert 20 vehicles
      for (const vehicle of initialVehicles) {
        const ref = doc(db, COLLECTIONS.VEHICLES, vehicle.id);
        batch.set(ref, vehicle, { merge: true });
        opsCount++;
      }
      
      // Clean up only known legacy placeholder IDs if present
      const legacyDemoIds = [
        'veh-001', 'veh-002', 'veh-003', 'veh-004', 'veh-005', 'veh-006',
        'veh-007', 'veh-008', 'veh-009', 'veh-010', 'veh-011', 'veh-012',
        'veh-tucson-2024', 'veh-sonet-2024', 'veh-bmw530i-2024',
        'veh-bmw330li-2024', 'veh-bmwx5-2024', 'veh-bmwx1-2024'
      ];
      
      for (const legacyId of legacyDemoIds) {
        if (existingDocIds.has(legacyId) && !targetVehicleIds.has(legacyId)) {
          const ref = doc(db, COLLECTIONS.VEHICLES, legacyId);
          batch.delete(ref);
          opsCount++;
        }
      }
      
      if (opsCount > 0) {
        await batch.commit();
        console.log(`Synchronized ${initialVehicles.length} vehicles to Firestore with clean stable IDs.`);
      }
    }

    // 2. Seed Customers
    const customersEmpty = await isCollectionEmpty(COLLECTIONS.CUSTOMERS);
    if (customersEmpty) {
      console.log('Seeding initial customers into Firestore...');
      const batch = writeBatch(db);
      for (const customer of initialCustomers) {
        const ref = doc(db, COLLECTIONS.CUSTOMERS, customer.id);
        batch.set(ref, customer);
      }
      await batch.commit();
    }

    // 3. Seed Employees
    const employeesEmpty = await isCollectionEmpty(COLLECTIONS.EMPLOYEES);
    if (employeesEmpty) {
      console.log('Seeding initial employees into Firestore...');
      const batch = writeBatch(db);
      for (const employee of initialEmployees) {
        const ref = doc(db, COLLECTIONS.EMPLOYEES, employee.id);
        batch.set(ref, employee);
      }
      await batch.commit();
    }

    // 4. Seed Leads / Inquiries
    const leadsEmpty = await isCollectionEmpty(COLLECTIONS.LEADS);
    if (leadsEmpty) {
      console.log('Seeding initial leads into Firestore...');
      const batch = writeBatch(db);
      for (const lead of initialLeads) {
        const ref = doc(db, COLLECTIONS.LEADS, lead.id);
        batch.set(ref, lead);
      }
      await batch.commit();
    }

    // 5. Seed Test Drives
    const testDrivesEmpty = await isCollectionEmpty(COLLECTIONS.TEST_DRIVES);
    if (testDrivesEmpty) {
      console.log('Seeding initial test drives into Firestore...');
      const batch = writeBatch(db);
      for (const td of initialTestDrives) {
        const ref = doc(db, COLLECTIONS.TEST_DRIVES, td.id);
        batch.set(ref, td);
      }
      await batch.commit();
    }

    // 6. Seed Sales Deals
    const salesEmpty = await isCollectionEmpty(COLLECTIONS.SALES);
    if (salesEmpty) {
      console.log('Seeding initial sales pipeline into Firestore...');
      const batch = writeBatch(db);
      for (const sale of initialSales) {
        const ref = doc(db, COLLECTIONS.SALES, sale.id);
        batch.set(ref, sale);
      }
      await batch.commit();
    }

    // 7. Seed Finance Applications
    const financeEmpty = await isCollectionEmpty(COLLECTIONS.FINANCE_APPS);
    if (financeEmpty) {
      console.log('Seeding initial finance applications into Firestore...');
      const batch = writeBatch(db);
      for (const fin of initialFinanceApplications) {
        const ref = doc(db, COLLECTIONS.FINANCE_APPS, fin.id);
        batch.set(ref, fin);
      }
      await batch.commit();
    }

    // 8. Seed Documents
    const documentsEmpty = await isCollectionEmpty(COLLECTIONS.DOCUMENTS);
    if (documentsEmpty) {
      console.log('Seeding initial documents into Firestore...');
      const batch = writeBatch(db);
      for (const docItem of initialDocuments) {
        const ref = doc(db, COLLECTIONS.DOCUMENTS, docItem.id);
        batch.set(ref, docItem);
      }
      await batch.commit();
    }

    // 9. Seed System Notifications
    const notifsEmpty = await isCollectionEmpty(COLLECTIONS.NOTIFICATIONS);
    if (notifsEmpty) {
      console.log('Seeding initial notifications into Firestore...');
      const batch = writeBatch(db);
      for (const notif of initialNotifications) {
        const ref = doc(db, COLLECTIONS.NOTIFICATIONS, notif.id);
        batch.set(ref, notif);
      }
      await batch.commit();
    }

    // 10. Seed Dealership Settings
    const settingsRef = doc(db, COLLECTIONS.SETTINGS, 'main_dealership');
    const settingsSnap = await getDoc(settingsRef);
    if (!settingsSnap.exists()) {
      console.log('Seeding dealership settings into Firestore...');
      await setDoc(settingsRef, {
        id: 'dealership-1',
        ...initialSettings
      });
    }

    console.log('Firestore initialization & seeding check completed.');
  } catch (error) {
    console.warn('Notice during Firestore data seeding:', error);
  }
}

// ==========================================
// REAL-TIME LISTENERS
// ==========================================

export function subscribeToCollection<T>(
  collectionName: string,
  onData: (items: T[]) => void,
  fallbackData: T[]
): Unsubscribe {
  if (!db) {
    onData(fallbackData);
    return () => {};
  }

  try {
    const q = collection(db, collectionName);
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const items = snapshot.docs.map((docSnap) => ({
            id: docSnap.id,
            ...docSnap.data()
          })) as T[];
          onData(items);
        } else {
          onData(fallbackData);
        }
      },
      (error) => {
        console.warn(`Snapshot listener error on '${collectionName}':`, error);
        onData(fallbackData);
      }
    );

    return unsubscribe;
  } catch (err) {
    console.warn(`Failed to subscribe to '${collectionName}':`, err);
    onData(fallbackData);
    return () => {};
  }
}

export function subscribeToDealershipSettings(
  onData: (settings: DealershipSettings) => void,
  fallbackSettings: DealershipSettings
): Unsubscribe {
  if (!db) {
    onData(fallbackSettings);
    return () => {};
  }

  try {
    const ref = doc(db, COLLECTIONS.SETTINGS, 'main_dealership');
    const unsubscribe = onSnapshot(
      ref,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          const { id, ...settingsData } = data as any;
          onData(settingsData as DealershipSettings);
        } else {
          onData(fallbackSettings);
        }
      },
      (error) => {
        console.warn('Snapshot listener error on dealership settings:', error);
        onData(fallbackSettings);
      }
    );
    return unsubscribe;
  } catch (err) {
    console.warn('Failed to subscribe to dealership settings:', err);
    onData(fallbackSettings);
    return () => {};
  }
}

// ==========================================
// CRUD OPERATIONS ON CLOUD FIRESTORE
// ==========================================

// --- VEHICLES ---
export async function addVehicleToFirestore(vehicle: Vehicle): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.VEHICLES, vehicle.id);
  await setDoc(ref, vehicle);
}

export async function updateVehicleInFirestore(id: string, updates: Partial<Vehicle>): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.VEHICLES, id);
  await updateDoc(ref, updates);
}

export async function deleteVehicleFromFirestore(id: string): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.VEHICLES, id);
  await deleteDoc(ref);
}

// --- LEADS & INQUIRIES ---
export async function addLeadToFirestore(lead: Lead): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.LEADS, lead.id);
  await setDoc(ref, lead);
}

export async function updateLeadInFirestore(id: string, updates: Partial<Lead>): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.LEADS, id);
  await updateDoc(ref, updates);
}

export async function deleteLeadFromFirestore(id: string): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.LEADS, id);
  await deleteDoc(ref);
}

// --- TEST DRIVES ---
export async function addTestDriveToFirestore(testDrive: TestDrive): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.TEST_DRIVES, testDrive.id);
  await setDoc(ref, testDrive);
}

export async function updateTestDriveInFirestore(id: string, updates: Partial<TestDrive>): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.TEST_DRIVES, id);
  await updateDoc(ref, updates);
}

export async function deleteTestDriveFromFirestore(id: string): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.TEST_DRIVES, id);
  await deleteDoc(ref);
}

// --- CUSTOMERS ---
export async function addCustomerToFirestore(customer: Customer): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.CUSTOMERS, customer.id);
  await setDoc(ref, customer);
}

export async function updateCustomerInFirestore(id: string, updates: Partial<Customer>): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.CUSTOMERS, id);
  await updateDoc(ref, updates);
}

export async function deleteCustomerFromFirestore(id: string): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.CUSTOMERS, id);
  await deleteDoc(ref);
}

// --- SALES ---
export async function addSaleToFirestore(sale: Sale): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.SALES, sale.id);
  await setDoc(ref, sale);
}

export async function updateSaleInFirestore(id: string, updates: Partial<Sale>): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.SALES, id);
  await updateDoc(ref, updates);
}

export async function deleteSaleFromFirestore(id: string): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.SALES, id);
  await deleteDoc(ref);
}

// --- FINANCE APPLICATIONS ---
export async function addFinanceAppToFirestore(finApp: FinanceApplication): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.FINANCE_APPS, finApp.id);
  await setDoc(ref, finApp);
}

export async function updateFinanceAppInFirestore(id: string, updates: Partial<FinanceApplication>): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.FINANCE_APPS, id);
  await updateDoc(ref, updates);
}

export async function deleteFinanceAppFromFirestore(id: string): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.FINANCE_APPS, id);
  await deleteDoc(ref);
}

// --- DOCUMENTS ---
export async function addDocumentToFirestore(docItem: DealershipDocument): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.DOCUMENTS, docItem.id);
  await setDoc(ref, docItem);
}

export async function updateDocumentInFirestore(id: string, updates: Partial<DealershipDocument>): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.DOCUMENTS, id);
  await updateDoc(ref, updates);
}

export async function deleteDocumentFromFirestore(id: string): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.DOCUMENTS, id);
  await deleteDoc(ref);
}

// --- EMPLOYEES ---
export async function addEmployeeToFirestore(emp: Employee): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.EMPLOYEES, emp.id);
  await setDoc(ref, emp);
}

export async function updateEmployeeInFirestore(id: string, updates: Partial<Employee>): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.EMPLOYEES, id);
  await updateDoc(ref, updates);
}

export async function deleteEmployeeFromFirestore(id: string): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.EMPLOYEES, id);
  await deleteDoc(ref);
}

// --- NOTIFICATIONS ---
export async function addNotificationToFirestore(notif: SystemNotification): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.NOTIFICATIONS, notif.id);
  await setDoc(ref, notif);
}

export async function updateNotificationInFirestore(id: string, updates: Partial<SystemNotification>): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.NOTIFICATIONS, id);
  await updateDoc(ref, updates);
}

export async function deleteNotificationFromFirestore(id: string): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.NOTIFICATIONS, id);
  await deleteDoc(ref);
}

// --- DEALERSHIP SETTINGS ---
export async function updateSettingsInFirestore(updates: Partial<DealershipSettings>): Promise<void> {
  if (!db) return;
  const ref = doc(db, COLLECTIONS.SETTINGS, 'main_dealership');
  await updateDoc(ref, updates);
}
