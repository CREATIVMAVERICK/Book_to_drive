import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  CreditCard, 
  Phone, 
  Percent, 
  Clock, 
  ShieldCheck, 
  FileText, 
  ChevronDown, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  X, 
  Building, 
  IndianRupee 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LiveAnimatedRoad } from '../common/LiveAnimatedRoad';

export const FinancePage: React.FC = () => {
  const { vehicles, addLead, setCustomerTab } = useApp();
  const calculatorRef = useRef<HTMLDivElement>(null);

  // EMI Calculator State matching reference defaults
  const [vehiclePrice, setVehiclePrice] = useState<number>(500000);
  const [downPayment, setDownPayment] = useState<number>(100000);
  const [tenureMonths, setTenureMonths] = useState<number>(48);
  const [interestRate, setInterestRate] = useState<number>(9.5);

  // Modal State
  const [isApplyModalOpen, setIsApplyModalOpen] = useState<boolean>(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState<boolean>(false);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('');
  const [applicantName, setApplicantName] = useState<string>('');
  const [applicantPhone, setApplicantPhone] = useState<string>('');
  const [applicantEmail, setApplicantEmail] = useState<string>('');
  const [employmentType, setEmploymentType] = useState<string>('Salaried');
  const [monthlyIncome, setMonthlyIncome] = useState<string>('₹75,000');
  const [applicationSubmitted, setApplicationSubmitted] = useState<boolean>(false);

  // FAQ Accordion State (first item open by default like screenshot)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Format INR Helper (e.g. ₹5,00,000)
  const formatINR = (val: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Math.round(val));
  };

  // Format INR without currency symbol for raw numbers
  const formatRawINR = (val: number): string => {
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0,
    }).format(Math.round(val));
  };

  // Exact Standard EMI Calculation
  const { loanAmount, emi, totalInterest, totalPayable } = useMemo(() => {
    const principal = Math.max(0, vehiclePrice - downPayment);
    if (principal <= 0) {
      return { loanAmount: 0, emi: 0, totalInterest: 0, totalPayable: downPayment };
    }

    const monthlyRate = interestRate / (12 * 100);
    const numPayments = tenureMonths;

    let calculatedEmi = 0;
    if (monthlyRate === 0) {
      calculatedEmi = principal / numPayments;
    } else {
      const compound = Math.pow(1 + monthlyRate, numPayments);
      calculatedEmi = (principal * monthlyRate * compound) / (compound - 1);
    }

    const totalInterestAmount = calculatedEmi * numPayments - principal;
    const totalPayableAmount = vehiclePrice + totalInterestAmount;

    return {
      loanAmount: principal,
      emi: Math.round(calculatedEmi),
      totalInterest: Math.round(totalInterestAmount),
      totalPayable: Math.round(totalPayableAmount)
    };
  }, [vehiclePrice, downPayment, tenureMonths, interestRate]);

  // Handle Form Submission
  const handleFinanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantPhone) return;

    addLead({
      name: applicantName,
      phone: applicantPhone,
      email: applicantEmail || `${applicantName.toLowerCase().replace(/\s+/g, '')}@example.com`,
      source: 'Website',
      interestedVehicleId: selectedVehicleId || undefined,
      budgetMin: vehiclePrice * 0.8,
      budgetMax: vehiclePrice * 1.1,
      status: 'New',
      notes: `Finance Pre-Approval Request: Vehicle Price: ${formatINR(vehiclePrice)}, Down Payment: ${formatINR(downPayment)}, Loan Amount: ${formatINR(loanAmount)}, Tenure: ${tenureMonths} mos @ ${interestRate}%. Monthly Income: ${monthlyIncome}, Employment: ${employmentType}. Estimated EMI: ${formatINR(emi)}/mo.`,
      score: 88,
    });

    setApplicationSubmitted(true);
    setTimeout(() => {
      setApplicationSubmitted(false);
      setIsApplyModalOpen(false);
      setIsContactModalOpen(false);
      setApplicantName('');
      setApplicantPhone('');
      setApplicantEmail('');
    }, 2800);
  };

  const scrollToCalculator = () => {
    calculatorRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const faqItems = [
    {
      question: "What documents are required for vehicle finance?",
      answer: "You'll need: PAN card, Aadhaar card, latest 3 months bank statements, last 2 years ITR (for self-employed) or salary slips (for salaried), address proof, and 2 passport-size photographs."
    },
    {
      question: "What is the minimum down payment required?",
      answer: "Minimum down payment usually starts from 15% to 20% of the on-road vehicle price, depending on your credit score and the lender's evaluation."
    },
    {
      question: "Can I pre-pay or foreclose my loan?",
      answer: "Yes, most of our banking partners allow part pre-payment and full foreclosure after a lock-in period of 6 to 12 months with nominal or zero foreclosure charges."
    },
    {
      question: "Do you offer finance for used/pre-owned vehicles?",
      answer: "Yes, we provide financing up to 80-85% valuation on all certified pre-owned vehicles in our showroom with tenures up to 60-84 months."
    },
    {
      question: "What credit score is needed for approval?",
      answer: "A credit score of 700+ ensures the best interest rates starting at 8.5%, though we also partner with NBFCs that accommodate scores starting from 650."
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#050505] text-white pt-24 pb-20 overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/25 mb-6">
            <CreditCard className="w-3.5 h-3.5 text-red-500" />
            <span className="text-xs font-semibold text-red-400 tracking-wider uppercase">
              FINANCE SOLUTIONS
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-none mb-6">
            Drive Now,<br />
            <span className="text-[#EF4444]">Pay Easy</span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-8 max-w-2xl">
            Flexible financing options tailored to your budget. Partner with India's leading banks and NBFCs for competitive rates and quick approvals on both new and pre-owned vehicles.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={scrollToCalculator}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#EF4444] hover:bg-red-600 text-white font-bold text-sm tracking-wide transition-all shadow-lg shadow-red-900/30 cursor-pointer active:scale-95"
            >
              <Calculator className="w-4 h-4" />
              Calculate EMI
            </button>
            <button
              onClick={() => setIsContactModalOpen(true)}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#141414] hover:bg-[#1C1C1C] border border-white/10 text-neutral-200 hover:text-white font-semibold text-sm transition-all cursor-pointer active:scale-95"
            >
              <Phone className="w-4 h-4 text-red-400" />
              Talk to Finance Team
            </button>
          </div>
        </div>

        {/* 4 Stat Metric Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16 mt-6 border-t border-white/5 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-[#EF4444] mb-1">8.5%</div>
            <div className="text-xs sm:text-sm text-neutral-400">Interest Rate Starting</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">24h</div>
            <div className="text-xs sm:text-sm text-neutral-400">Hour Approval</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">84</div>
            <div className="text-xs sm:text-sm text-neutral-400">Months Max Tenure</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">80%</div>
            <div className="text-xs sm:text-sm text-neutral-400">Max Vehicle Funding</div>
          </div>
        </div>
      </section>

      {/* 2. PLAN YOUR PURCHASE (EMI CALCULATOR) */}
      <section ref={calculatorRef} className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/25 mb-4">
            <Calculator className="w-3.5 h-3.5 text-red-500" />
            <span className="text-xs font-semibold text-red-400 tracking-wider uppercase">
              EMI CALCULATOR
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-3">
            Plan Your Purchase
          </h2>
          <p className="text-sm text-neutral-400">
            Adjust the sliders to estimate your monthly EMI
          </p>
        </div>

        {/* Calculator Outer Card */}
        <div className="space-y-6">
          
          {/* Top Sliders Card */}
          <div className="rounded-2xl bg-[#0F0F0F] border border-white/10 p-6 sm:p-8 space-y-7 shadow-2xl">
            
            {/* Slider 1: Vehicle Price */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-neutral-300">Vehicle Price</span>
                <span className="text-sm sm:text-base font-bold text-[#EF4444] font-mono">
                  {formatINR(vehiclePrice)}
                </span>
              </div>
              <input
                type="range"
                min={200000}
                max={3000000}
                step={25000}
                value={vehiclePrice}
                onChange={(e) => {
                  const newPrice = Number(e.target.value);
                  setVehiclePrice(newPrice);
                  if (downPayment > newPrice * 0.8) {
                    setDownPayment(Math.round(newPrice * 0.2));
                  }
                }}
                className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-[#EF4444]"
              />
              <div className="flex justify-between text-[11px] text-neutral-500 mt-2 font-mono">
                <span>₹2L</span>
                <span>₹30L</span>
              </div>
            </div>

            {/* Slider 2: Down Payment */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-neutral-300">Down Payment</span>
                <span className="text-sm sm:text-base font-bold text-[#EF4444] font-mono">
                  {formatINR(downPayment)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={Math.min(300000, Math.round(vehiclePrice * 0.8))}
                step={10000}
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-[#EF4444]"
              />
              <div className="flex justify-between text-[11px] text-neutral-500 mt-2 font-mono">
                <span>₹0</span>
                <span>₹3,00,000</span>
              </div>
            </div>

            {/* Slider 3: Loan Tenure */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-neutral-300">Loan Tenure</span>
                <span className="text-sm sm:text-base font-bold text-[#EF4444] font-mono">
                  {tenureMonths} months
                </span>
              </div>
              <input
                type="range"
                min={12}
                max={84}
                step={12}
                value={tenureMonths}
                onChange={(e) => setTenureMonths(Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-[#EF4444]"
              />
              <div className="flex justify-between text-[11px] text-neutral-500 mt-2 font-mono">
                <span>1 yr</span>
                <span>7 yrs</span>
              </div>
            </div>

            {/* Slider 4: Interest Rate */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-neutral-300">Interest Rate</span>
                <span className="text-sm sm:text-base font-bold text-[#EF4444] font-mono">
                  {interestRate.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min={7.0}
                max={16.0}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-[#EF4444]"
              />
              <div className="flex justify-between text-[11px] text-neutral-500 mt-2 font-mono">
                <span>7%</span>
                <span>16%</span>
              </div>
            </div>

          </div>

          {/* Bottom Breakdown & Apply Card */}
          <div className="rounded-2xl bg-[#0F0F0F] border border-white/10 p-6 sm:p-8 space-y-6 shadow-2xl">
            
            {/* Monthly EMI Big Highlight */}
            <div className="space-y-1">
              <div className="text-xs sm:text-sm text-neutral-400 font-medium">Your Monthly EMI</div>
              <div className="text-4xl sm:text-5xl font-black text-[#EF4444] tracking-tight">
                {formatINR(emi)}
              </div>
              <div className="text-xs text-neutral-500">
                per month for {tenureMonths} months
              </div>
            </div>

            {/* 2-Column Details: Loan Amount & Total Interest */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#0A0A0A] border border-white/5">
                <div className="text-xs text-neutral-400 mb-1">Loan Amount</div>
                <div className="text-xl font-bold text-white font-mono">
                  {formatINR(loanAmount)}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#0A0A0A] border border-white/5">
                <div className="text-xs text-neutral-400 mb-1">Total Interest</div>
                <div className="text-xl font-bold text-white font-mono">
                  {formatINR(totalInterest)}
                </div>
              </div>
            </div>

            {/* Total Payable Amount Box */}
            <div className="p-4 rounded-xl bg-[#0A0A0A] border border-white/5">
              <div className="text-xs text-neutral-400 mb-1">Total Payable Amount</div>
              <div className="text-xl sm:text-2xl font-bold text-white font-mono">
                {formatINR(totalPayable)}
              </div>
              <div className="text-xs text-neutral-500 mt-1">
                Includes down payment of {formatINR(downPayment)}
              </div>
            </div>

            {/* Apply Button */}
            <button
              onClick={() => setIsApplyModalOpen(true)}
              className="w-full py-4 rounded-xl bg-[#EF4444] hover:bg-red-600 text-white font-bold text-base transition-all shadow-lg shadow-red-900/30 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <span>Apply for Financing</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Footnote */}
            <div className="text-[11px] text-center text-neutral-500">
              *This is an estimate. Actual rates and terms may vary based on credit assessment, lender policies, and vehicle profile.
            </div>

          </div>

        </div>
      </section>

      {/* 3. PERSPECTIVE ROAD FLOW & CONTINUOUS 3D BACKGROUND */}
      <div className="relative isolate overflow-hidden pt-6 pb-20">
        
        {/* Continuous 3D Perspective Road Canvas running in the background behind all lower sections */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex justify-center">
          <div className="w-full max-w-6xl h-full min-h-[1200px]">
            <LiveAnimatedRoad variant="hero" speed="cruising" className="w-full h-full" opacity={0.8} />
          </div>

          {/* Top ambient horizon glow */}
          <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-[#050505] via-[#050505]/30 to-transparent pointer-events-none" />
          
          {/* Bottom vignette blending cleanly toward footer */}
          <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent pointer-events-none" />
        </div>

        {/* 4. SMART FINANCING VALUE PROPOSITIONS */}
        <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Smart Financing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* Card 1: Competitive Rates */}
            <div className="p-6 rounded-2xl bg-[#0F0F0F]/80 backdrop-blur-md border border-white/10 hover:border-red-500/50 transition-all flex flex-col justify-start shadow-2xl shadow-black/60">
              <div className="w-10 h-10 rounded-xl bg-red-500/15 border border-red-500/30 text-[#EF4444] flex items-center justify-center mb-4 shadow-[0_0_12px_rgba(239,68,68,0.2)]">
                <Percent className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1.5">Competitive Rates</h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Starting from 8.5% with our partner banks and NBFCs
              </p>
            </div>

            {/* Card 2: Quick Approval */}
            <div className="p-6 rounded-2xl bg-[#0F0F0F]/80 backdrop-blur-md border border-white/10 hover:border-red-500/50 transition-all flex flex-col justify-start shadow-2xl shadow-black/60">
              <div className="w-10 h-10 rounded-xl bg-red-500/15 border border-red-500/30 text-[#EF4444] flex items-center justify-center mb-4 shadow-[0_0_12px_rgba(239,68,68,0.2)]">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1.5">Quick Approval</h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Get pre-approved within 24 hours of document submission
              </p>
            </div>

            {/* Card 3: Flexible Tenure */}
            <div className="p-6 rounded-2xl bg-[#0F0F0F]/80 backdrop-blur-md border border-white/10 hover:border-red-500/50 transition-all flex flex-col justify-start shadow-2xl shadow-black/60">
              <div className="w-10 h-10 rounded-xl bg-red-500/15 border border-red-500/30 text-[#EF4444] flex items-center justify-center mb-4 shadow-[0_0_12px_rgba(239,68,68,0.2)]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1.5">Flexible Tenure</h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Choose repayment terms from 12 to 84 months
              </p>
            </div>

            {/* Card 4: Minimal Paperwork */}
            <div className="p-6 rounded-2xl bg-[#0F0F0F]/80 backdrop-blur-md border border-white/10 hover:border-red-500/50 transition-all flex flex-col justify-start shadow-2xl shadow-black/60">
              <div className="w-10 h-10 rounded-xl bg-red-500/15 border border-red-500/30 text-[#EF4444] flex items-center justify-center mb-4 shadow-[0_0_12px_rgba(239,68,68,0.2)]">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1.5">Minimal Paperwork</h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Hassle-free documentation with our finance team assistance
              </p>
            </div>

          </div>
        </section>

        {/* 5. HOW IT WORKS */}
        <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/15 border border-red-500/30 mb-4 shadow-[0_0_12px_rgba(239,68,68,0.2)]">
              <Sparkles className="w-3.5 h-3.5 text-red-500" />
              <span className="text-xs font-semibold text-red-400 tracking-wider uppercase">
                SIMPLE PROCESS
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              How It Works
            </h2>
          </motion.div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            
            {/* Animated Connecting Laser Line (Desktop) */}
            <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent overflow-hidden pointer-events-none">
              <motion.div
                className="absolute top-0 h-px w-28 bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_8px_#ef4444]"
                animate={{ left: ["-25%", "125%"] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            {[
              { step: "01", title: "Choose Your Vehicle", desc: "Select from our inventory of quality-inspected vehicles" },
              { step: "02", title: "Apply Online", desc: "Fill out our finance application with basic details" },
              { step: "03", title: "Get Approved", desc: "Our finance team processes your application within 24 hours" },
              { step: "04", title: "Drive Home", desc: "Complete paperwork and take delivery of your new vehicle" }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="relative text-center space-y-3 z-10"
              >
                <div className="relative w-16 h-16 mx-auto rounded-2xl bg-[#121212]/90 backdrop-blur-md border border-red-500/40 flex items-center justify-center shadow-xl shadow-red-500/15">
                  <span className="text-xl font-bold text-[#EF4444] font-mono drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">{item.step}</span>
                  <motion.div
                    animate={{ scale: [1, 1.25, 1], opacity: [0.7, 0, 0.7] }}
                    transition={{ duration: 2.8, repeat: Infinity, delay: index * 0.5, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-2xl border border-red-500/50 pointer-events-none"
                  />
                </div>
                <h3 className="font-bold text-white text-lg">{item.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-400 max-w-[220px] mx-auto leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}

          </div>
        </section>

        {/* 6. FREQUENTLY ASKED QUESTIONS */}
        <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqItems.map((faq, index) => {
              const isOpen = openFaqIndex === index;

              return (
                <div
                  key={index}
                  className="rounded-xl bg-[#0F0F0F]/80 backdrop-blur-md border border-white/10 overflow-hidden transition-all shadow-xl shadow-black/40 hover:border-red-500/40"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
                  >
                    <span className="font-semibold text-white text-sm sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-red-400' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-neutral-400 leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

      </div>

      {/* 7. MODAL: APPLY FOR FINANCING */}
      <AnimatePresence>
        {(isApplyModalOpen || isContactModalOpen) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-[#0F0F0F] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl text-left"
            >
              {/* Close button */}
              <button
                onClick={() => {
                  setIsApplyModalOpen(false);
                  setIsContactModalOpen(false);
                }}
                className="absolute top-5 right-5 p-1.5 rounded-lg bg-neutral-900 border border-white/10 text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {applicationSubmitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-red-500/20 border border-red-500/40 text-[#EF4444] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Application Received!</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed max-w-sm mx-auto">
                    Thank you, <span className="text-white font-medium">{applicantName}</span>. Our finance specialist will review your estimate of <span className="text-red-400 font-semibold">{formatINR(emi)}/mo</span> and contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase mb-2">
                      <CreditCard className="w-3.5 h-3.5" />
                      {isApplyModalOpen ? 'Instant Pre-Approval' : 'Finance Consultation'}
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      {isApplyModalOpen ? 'Apply for Vehicle Financing' : 'Speak with Our Finance Team'}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1">
                      Estimated EMI: <span className="text-red-400 font-bold">{formatINR(emi)}/month</span> for {tenureMonths} months.
                    </p>
                  </div>

                  <form onSubmit={handleFinanceSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-white/10 text-white text-sm focus:outline-none focus:border-red-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={applicantPhone}
                          onChange={(e) => setApplicantPhone(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-white/10 text-white text-sm focus:outline-none focus:border-red-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="rahul@example.com"
                          value={applicantEmail}
                          onChange={(e) => setApplicantEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-white/10 text-white text-sm focus:outline-none focus:border-red-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                          Employment Type
                        </label>
                        <select
                          value={employmentType}
                          onChange={(e) => setEmploymentType(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-white/10 text-white text-sm focus:outline-none focus:border-red-500"
                        >
                          <option value="Salaried">Salaried Employee</option>
                          <option value="Self-Employed">Self-Employed Professional</option>
                          <option value="Business Owner">Business Owner</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                          Monthly In-Hand
                        </label>
                        <select
                          value={monthlyIncome}
                          onChange={(e) => setMonthlyIncome(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-white/10 text-white text-sm focus:outline-none focus:border-red-500"
                        >
                          <option value="₹25k - ₹50k">₹25,000 - ₹50,000</option>
                          <option value="₹50k - ₹1L">₹50,000 - ₹1,00,000</option>
                          <option value="₹1L - ₹2L">₹1,00,000 - ₹2,00,000</option>
                          <option value="₹2L+">₹2,00,000+</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                        Interested Vehicle (Optional)
                      </label>
                      <select
                        value={selectedVehicleId}
                        onChange={(e) => setSelectedVehicleId(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-white/10 text-white text-sm focus:outline-none focus:border-red-500"
                      >
                        <option value="">Any Vehicle in Budget ({formatINR(vehiclePrice)})</option>
                        {vehicles.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.year} {v.make} {v.model} ({formatINR(v.price)})
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-[#EF4444] hover:bg-red-600 text-white font-bold text-sm tracking-wide transition-all shadow-lg shadow-red-900/30 cursor-pointer mt-2"
                    >
                      Submit for Pre-Approval
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
