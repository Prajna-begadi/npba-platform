'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { UserRole } from '@/lib/supabase/client';
import { Eye, EyeOff, Shield, GraduationCap, ArrowRight, AlertCircle } from 'lucide-react';
import Logo from '@/components/ui/Logo';

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<UserRole>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [securityMessage, setSecurityMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  // Read redirect triggers (e.g. concurrent logins or session expirations)
  const [mounted, setMounted] = useState(false);
  useState(() => {
    // Avoid double effect executions on React StrictMode and safely handle client window checking
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      const reason = searchParams.get('reason');
      if (reason === 'session_expired') {
        setSecurityMessage('Security Alert: You have been logged out because your account was logged in on another device or window.');
      } else if (reason === 'deactivated') {
        setSecurityMessage('Access Denied: Your academy registration is deactivated. Please contact GM Nischitha.');
      }
    }
  });

  const demoCredentials = {
    admin: { email: 'admin@npba.in', password: 'Admin@123' },
    student: { email: 'student@npba.in', password: 'Student@123' },
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password, activeTab);
      // Hard navigate after login so the page fully reloads with fresh auth state.
      // This avoids race conditions where the admin dashboard guard runs before
      // React has committed the new auth context state.
      const dest = activeTab === 'admin' ? '/admin/dashboard' : '/student/dashboard';
      window.location.href = dest;
    } catch (err: any) {
      const msg = err?.message || 'Invalid credentials. Please try again.';
      console.error('[Login Error]', msg);
      setError(msg);
    } finally {
      setLoading(false);
    }
  };


  const fillDemo = () => {
    setEmail(demoCredentials[activeTab].email);
    setPassword(demoCredentials[activeTab].password);
  };

  return (
    <div className="min-h-screen bg-[#0a1628] flex items-center justify-center p-4">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-red-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/5 blur-[100px] rounded-full" />
        <div className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-lg"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <Logo size={48} />
            <div className="text-left">
              <p className="text-white font-bold text-lg">NPBA</p>
              <p className="text-gray-400 text-xs tracking-widest uppercase">Pro Badminton</p>
            </div>
          </Link>
          <h1 className="text-white text-2xl font-bold mt-6 mb-2">Welcome Back</h1>
          <p className="text-gray-400 text-sm">Sign in to your academy portal</p>
        </div>

        {/* Role Tabs */}
        <div className="glass rounded-2xl p-6">
          <div className="flex rounded-xl bg-white/5 p-1 mb-6">
            {(['student', 'admin'] as UserRole[]).map((role) => (
              <button
                key={role}
                onClick={() => { setActiveTab(role); setError(''); }}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all duration-300 ${
                  activeTab === role
                    ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-600/20'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {role === 'admin' ? <Shield className="w-4 h-4" /> : <GraduationCap className="w-4 h-4" />}
                {role === 'admin' ? 'Admin' : 'Student'} Login
              </button>
            ))}
          </div>

          {/* Demo hint */}
          <button
            onClick={fillDemo}
            className="w-full mb-5 py-2 rounded-xl border border-dashed border-white/20 text-gray-400 text-xs hover:border-red-500/40 hover:text-red-400 transition-all"
          >
            🎯 Click to fill demo {activeTab} credentials
          </button>

          {securityMessage && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 flex items-center gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {securityMessage}
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-12 px-8 py-8">
            <div>
              <label className="text-gray-400 text-base font-medium mb-6 block">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={activeTab === 'admin' ? 'admin@npba.in' : 'student@npba.in'}
                className="w-full px-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-all text-lg"
              />
            </div>
            
            <div className="h-4" /> {/* Extra spacing as requested */}

            <div>
              <label className="text-gray-400 text-base font-medium mb-6 block">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-all text-lg pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 py-5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-red-600/30 flex items-center justify-center text-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {activeTab === 'admin' ? 'Access Admin Dashboard' : 'Enter Student Portal'}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-gray-500 text-xs mt-6">
          &copy; {new Date().getFullYear()} Nischitha Pro Badminton Academy. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}
