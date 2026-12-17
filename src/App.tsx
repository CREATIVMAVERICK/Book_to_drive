import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ToastContainer } from './components/common/Toast';

// Customer Components
import { Navbar } from './components/customer/Navbar';
import { HeroSection } from './components/customer/HeroSection';
import { FeatureSection } from './components/customer/FeatureSection';
import { InventoryBrowser } from './components/customer/InventoryBrowser';
import { CustomerFooter } from './components/customer/CustomerFooter';
import { TestDriveView } from './components/customer/TestDriveView';
import { ContactView } from './components/customer/ContactView';
import { AboutUsPage } from './components/customer/AboutUsPage';
import { FinancePage } from './components/customer/FinancePage';
import { AiConciergePage } from './components/customer/AiConciergePage';
import { VehicleDetailModal } from './components/customer/VehicleDetailModal';
import { VehicleCompareModal } from './components/customer/VehicleCompareModal';
import { AiConciergeModal } from './components/customer/AiConciergeModal';
import { BookTestDriveModal } from './components/customer/BookTestDriveModal';
import { AuthModal } from './components/auth/AuthModal';

// Dealer Components
import { DealerSidebar } from './components/dealer/DealerSidebar';
import { DealerHeader } from './components/dealer/DealerHeader';
import { DashboardOverview } from './components/dealer/DashboardOverview';
import { AiInsightsView } from './components/dealer/AiInsightsView';
import { LeadsView } from './components/dealer/LeadsView';
import { CustomersView } from './components/dealer/CustomersView';
import { InventoryView } from './components/dealer/InventoryView';
import { SalesPipelineView } from './components/dealer/SalesPipelineView';
import { TestDrivesView } from './components/dealer/TestDrivesView';
import { FinanceView } from './components/dealer/FinanceView';
import { DocumentsView } from './components/dealer/DocumentsView';
import { EmployeesView } from './components/dealer/EmployeesView';
import { AutomationLogView } from './components/dealer/AutomationLogView';
import { SettingsView } from './components/dealer/SettingsView';

const MainLayout: React.FC = () => {
  const { mode, customerTab, dealerTab } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile sidebar on mode change
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [mode]);

  // Handle escape key to close sidebar
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Auto-close drawer if screen is resized to desktop width (>= 1024px)
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent background scroll when mobile sidebar is open
  React.useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [mobileMenuOpen]);

  // Render customer views according to customerTab
  const renderCustomerContent = () => {
    switch (customerTab) {
      case 'home':
        return (
          <>
            <HeroSection />
            <FeatureSection />
          </>
        );
      case 'inventory':
        return <InventoryBrowser />;
      case 'finance':
        return <FinancePage />;
      case 'test-drive':
        return <TestDriveView />;
      case 'about':
        return <AboutUsPage />;
      case 'contact':
        return <ContactView />;
      case 'ai-concierge':
        return <AiConciergePage />;
      default:
        return (
          <>
            <HeroSection />
            <FeatureSection />
          </>
        );
    }
  };

  // Render dealer view according to dealerTab
  const renderDealerContent = () => {
    switch (dealerTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'ai-insights':
        return <AiInsightsView />;
      case 'leads':
        return <LeadsView />;
      case 'customers':
        return <CustomersView />;
      case 'inventory':
        return <InventoryView />;
      case 'sales':
        return <SalesPipelineView />;
      case 'test-drives':
        return <TestDrivesView />;
      case 'finance':
        return <FinanceView />;
      case 'documents':
        return <DocumentsView />;
      case 'employees':
        return <EmployeesView />;
      case 'automation':
        return <AutomationLogView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-neutral-200 antialiased selection:bg-red-500 selection:text-white font-sans flex flex-col">
      
      {mode === 'customer' ? (
        /* ================= CUSTOMER SHOWROOM EXPERIENCE ================= */
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1">
            {renderCustomerContent()}
          </main>
          <CustomerFooter />
        </div>
      ) : (
        /* ================= DEALER OPERATIONS PORTAL ================= */
        <div className="flex-1 flex min-h-screen bg-[#0A0A0A] relative">
          {/* Backdrop for mobile & tablet (screens < 1024px) */}
          <div
            className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
              mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-out Sidebar Drawer on mobile/tablet (< lg), docked static sidebar on desktop (>= lg) */}
          <div
            className={`fixed inset-y-0 left-0 z-50 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 lg:z-auto ${
              mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
            }`}
          >
            <DealerSidebar onClose={() => setMobileMenuOpen(false)} />
          </div>

          {/* Main Dealer Work Area */}
          <div className="flex-1 flex flex-col min-w-0 overflow-y-auto max-h-screen">
            <DealerHeader 
              mobileMenuOpen={mobileMenuOpen}
              onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)} 
            />
            <main className="flex-1 pb-12">
              {renderDealerContent()}
            </main>
          </div>
        </div>
      )}

      {/* Global Interactive Modals */}
      <VehicleDetailModal />
      <VehicleCompareModal />
      <AiConciergeModal />
      <BookTestDriveModal />
      <AuthModal />

      {/* Reactive System Notification Toasts */}
      <ToastContainer />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
