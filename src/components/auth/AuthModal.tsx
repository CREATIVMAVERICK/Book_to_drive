import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Mail, Lock, User as UserIcon, Shield, ArrowRight, CheckCircle2, AlertCircle, Sparkles, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserRole } from '../../types';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    signUpWithFirebase,
    signInWithFirebase,
    demoLogin,
    authUser,
    authLoading
  } = useApp();

  const [mode, setMode] = useState<'signin' | 'signup' | 'demo'>('signin');
  const [role, setRole] = useState<UserRole>('customer');

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setFormLoading(true);

    try {
      if (mode === 'signup') {
        if (!name.trim()) {
          throw new Error('Please enter your full name.');
        }
        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters.');
        }
        await signUpWithFirebase(email.trim(), password, name.trim(), role, phone.trim() || undefined);
        setSuccessMsg('Account created successfully!');
        setTimeout(() => {
          closeAuthModal();
        }, 600);
      } else {
        await signInWithFirebase(email.trim(), password);
        setSuccessMsg('Signed in successfully!');
        setTimeout(() => {
          closeAuthModal();
        }, 600);
      }
    } catch (err: any) {
      console.error('Firebase Auth Error:', err);
      let userFriendlyMsg = err.message || 'Authentication failed. Please check your credentials.';
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        userFriendlyMsg = 'Invalid email or password. Please verify your credentials.';
      } else if (err.code === 'auth/email-already-in-use') {
        userFriendlyMsg = 'This email is already registered. Please sign in instead.';
      } else if (err.code === 'auth/weak-password') {
        userFriendlyMsg = 'Password is too weak. Please use at least 6 characters.';
      } else if (err.code === 'auth/invalid-email') {
        userFriendlyMsg = 'Please enter a valid email address.';
      }
      setError(userFriendlyMsg);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDemoSelect = (selectedRole: UserRole) => {
    demoLogin(selectedRole);
    closeAuthModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeAuthModal}
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-md bg-[#0D0D0D] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-10"
      >
        {/* Header Ribbon & Close */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#171717] border border-white/10 flex items-center justify-center text-red-500 font-bold shadow-inner">
              <Shield className="w-4 h-4 text-red-500" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                {mode === 'signin' && 'Sign in to BookToDrive'}
                {mode === 'signup' && 'Create Your Account'}
                {mode === 'demo' && 'Select Demo Role'}
              </h2>
              <p className="text-xs text-neutral-400">
                {mode === 'signin' && 'Access test drives, applications, and saved vehicles'}
                {mode === 'signup' && 'Register a profile with Firebase Cloud Auth'}
                {mode === 'demo' && 'Quick-test preconfigured personas'}
              </p>
            </div>
          </div>

          <button
            onClick={closeAuthModal}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-3 p-1.5 m-4 bg-[#141414] border border-white/5 rounded-xl text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setError(null);
              setSuccessMsg(null);
            }}
            className={`py-1.5 rounded-lg transition-all cursor-pointer ${
              mode === 'signin'
                ? 'bg-neutral-800 text-white shadow-sm font-bold border border-white/10'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError(null);
              setSuccessMsg(null);
            }}
            className={`py-1.5 rounded-lg transition-all cursor-pointer ${
              mode === 'signup'
                ? 'bg-neutral-800 text-white shadow-sm font-bold border border-white/10'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Create Account
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('demo');
              setError(null);
              setSuccessMsg(null);
            }}
            className={`py-1.5 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1 ${
              mode === 'demo'
                ? 'bg-neutral-800 text-red-400 shadow-sm font-bold border border-white/10'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3 h-3 text-red-400" />
            <span>Demo</span>
          </button>
        </div>

        {/* Error / Success feedback */}
        <div className="px-6">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 mb-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-400"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-xs text-emerald-400"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </motion.div>
          )}
        </div>

        {/* Form Body */}
        {mode !== 'demo' ? (
          <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-3.5">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jordan Sterling"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#141414] border border-white/10 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">
                    Account Role
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['customer', 'dealer', 'admin'] as UserRole[]).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={`py-2 px-2 rounded-xl text-xs font-semibold capitalize border transition-all cursor-pointer ${
                          role === r
                            ? 'bg-red-500/10 border-red-500 text-red-400'
                            : 'bg-[#141414] border-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#141414] border border-white/10 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#141414] border border-white/10 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>
            </div>

            {mode === 'signup' && (
              <div>
                <label className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">
                  Phone (Optional)
                </label>
                <input
                  type="tel"
                  placeholder="(555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={formLoading || authLoading}
              className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-xs shadow-lg shadow-red-950/50 flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
            >
              {formLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>{mode === 'signin' ? 'Sign In with Firebase' : 'Register Account'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        ) : (
          /* Demo Personas Selector */
          <div className="px-6 pb-6 space-y-2.5">
            <div className="p-2.5 rounded-xl bg-neutral-900/60 border border-white/5 text-[11px] text-neutral-400">
              <span className="font-semibold text-neutral-200">Note:</span> Demo logins simulate roles locally in the interface without writing to Firebase Auth. Use the <strong className="text-white">Sign In / Create Account</strong> tabs for real Firebase credentials.
            </div>

            <button
              type="button"
              onClick={() => handleDemoSelect('customer')}
              className="w-full p-3 rounded-xl bg-[#141414] border border-white/5 hover:border-white/20 text-left transition-all group cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs">
                  C
                </div>
                <div>
                  <div className="text-xs font-bold text-white group-hover:text-red-400 transition-colors">
                    Customer Experience
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    Sarah Connor (sarah.c@example.com)
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors" />
            </button>

            <button
              type="button"
              onClick={() => handleDemoSelect('dealer')}
              className="w-full p-3 rounded-xl bg-[#141414] border border-white/5 hover:border-white/20 text-left transition-all group cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white group-hover:text-red-400 transition-colors">
                    Dealership Manager
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    Victoria Vance (General Sales Mgr)
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors" />
            </button>

            <button
              type="button"
              onClick={() => handleDemoSelect('admin')}
              className="w-full p-3 rounded-xl bg-[#141414] border border-white/5 hover:border-white/20 text-left transition-all group cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center font-bold text-xs">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white group-hover:text-red-400 transition-colors">
                    Platform Administrator
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    Alex Vance (Platform Director)
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors" />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
