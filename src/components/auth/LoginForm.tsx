'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Eye, EyeOff, Zap, ArrowRight, AlertCircle } from 'lucide-react';

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600)); // Simulate network
    const result = login(email, password);
    setLoading(false);
    if (result.success) {
      router.push('/dashboard');
    } else {
      setError(result.error || 'Login failed');
    }
  };

  const quickLogin = (role: 'admin' | 'employee') => {
    if (role === 'admin') {
      setEmail('alex@nexus.io');
      setPassword('admin123');
    } else {
      setEmail('priya@nexus.io');
      setPassword('emp123');
    }
  };

  return (
    <div className="relative w-full max-w-md animate-fade-in">
      {/* Card */}
      <div className="glass-card border border-border rounded-2xl p-8 shadow-elevated">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-cyan/15 border border-cyan/30 flex items-center justify-center animate-pulse-glow">
            <Zap className="w-5 h-5 text-cyan" />
          </div>
          <div>
            <h1 className="font-display text-xl font-800 text-text-bright tracking-tight" style={{fontFamily: 'Syne, sans-serif', fontWeight: 800}}>
              NEXUS
            </h1>
            <p className="text-xs text-text-dim font-mono" style={{fontFamily: 'JetBrains Mono, monospace'}}>
              command center
            </p>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-text-bright mb-1" style={{fontFamily: 'Syne, sans-serif'}}>
            Welcome back
          </h2>
          <p className="text-sm text-text-dim">Sign in to access your team workspace</p>
        </div>

        {/* Quick login pills */}
        <div className="flex gap-2 mb-6">
          <span className="text-xs text-muted mt-1 shrink-0">Quick:</span>
          <button
            type="button"
            onClick={() => quickLogin('admin')}
            className="px-3 py-1 rounded-lg text-xs border border-border bg-surface text-cyan hover:border-cyan/40 hover:bg-cyan/5 transition-all"
          >
            Admin Demo
          </button>
          <button
            type="button"
            onClick={() => quickLogin('employee')}
            className="px-3 py-1 rounded-lg text-xs border border-border bg-surface text-violet-bright hover:border-violet/40 hover:bg-violet/5 transition-all"
          >
            Employee Demo
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-xs font-medium text-text-dim mb-2 uppercase tracking-widest">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@nexus.io"
              required
              className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm text-text-bright placeholder-muted focus:outline-none focus:border-cyan/60 focus:ring-1 focus:ring-cyan/20 transition-all"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-medium text-text-dim mb-2 uppercase tracking-widest">
              Password
            </label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-surface border border-border rounded-xl px-4 py-3 pr-12 text-sm text-text-bright placeholder-muted focus:outline-none focus:border-cyan/60 focus:ring-1 focus:ring-cyan/20 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-text transition-colors"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 px-4 py-3 bg-rose/10 border border-rose/30 rounded-xl text-sm text-rose-bright animate-fade-in">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-cyan hover:bg-cyan-bright disabled:bg-cyan/50 text-void font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 shadow-glow-cyan hover:shadow-glow-cyan group"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-void/30 border-t-void rounded-full animate-spin" />
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        {/* Credentials hint */}
        <div className="mt-6 p-4 bg-surface border border-border/60 rounded-xl">
          <p className="text-xs text-muted font-mono leading-relaxed" style={{fontFamily: 'JetBrains Mono, monospace'}}>
            <span className="text-cyan/70">admin:</span> alex@nexus.io / admin123<br />
            <span className="text-violet/70">employee:</span> priya@nexus.io / emp123
          </p>
        </div>
      </div>

      {/* Bottom glow line */}
      <div className="mt-4 h-px glow-line opacity-40" />
    </div>
  );
}
