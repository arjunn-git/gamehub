import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, AlertTriangle, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function AuthPage({ initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode); // 'login' | 'register' | 'forgot' | 'reset'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { signIn, signUp, resetPassword, updatePassword, isConfigured } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/profile';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (!isConfigured) {
      setError('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.');
      return;
    }

    if (mode !== 'reset' && !email.trim()) {
      setError('Please enter a valid email address.');
      return;
    }

    if ((mode === 'login' || mode === 'register' || mode === 'reset') && password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await signIn({ email: email.trim(), password });
        navigate(redirectTo, { replace: true });
      } else if (mode === 'register') {
        if (!username.trim()) {
          setError('Please choose a username.');
          setSubmitting(false);
          return;
        }
        await signUp({ email: email.trim(), password, username: username.trim() });
        setNotice('Account created! Please check your email to verify your address before signing in.');
        setMode('login');
      } else if (mode === 'forgot') {
        await resetPassword(email.trim());
        setNotice('Password reset link sent. Check your inbox.');
      } else if (mode === 'reset') {
        await updatePassword(password);
        setNotice('Password updated successfully. You can now sign in.');
        setMode('login');
      }
    } catch (err) {
      setError(err?.message || 'Authentication failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-hub-950 text-hub-100 flex items-center justify-center px-5 pt-28 pb-16 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[420px] rounded-full blur-[140px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00f0ff 0%, #8b5cf6 50%, transparent 80%)' }}
      />

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-hub-900/70 backdrop-blur-2xl p-7 sm:p-10 shadow-2xl space-y-6">
        <div>
          <span className="text-[11px] font-sans font-semibold tracking-[0.24em] uppercase text-electric-cyan block mb-2">
            GAMEHUB Account
          </span>
          <h1 className="font-display font-black text-3xl text-white uppercase tracking-tight">
            {mode === 'login' && 'Sign In'}
            {mode === 'register' && 'Create Account'}
            {mode === 'forgot' && 'Reset Password'}
            {mode === 'reset' && 'New Password'}
          </h1>
        </div>

        {!isConfigured && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>
              Supabase environment variables are not set. Copy <code>.env.example</code> to <code>.env</code> and add your project credentials.
            </span>
          </div>
        )}

        {error && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {notice && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300">
            <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{notice}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-[11px] font-sans font-semibold uppercase tracking-wider text-hub-400 mb-1.5">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-hub-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="cyber_pilot"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-hub-950/80 border border-white/10 text-sm text-white placeholder-hub-500 focus:outline-none focus:border-electric-cyan"
                />
              </div>
            </div>
          )}

          {mode !== 'reset' && (
            <div>
              <label className="block text-[11px] font-sans font-semibold uppercase tracking-wider text-hub-400 mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-hub-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-hub-950/80 border border-white/10 text-sm text-white placeholder-hub-500 focus:outline-none focus:border-electric-cyan"
                />
              </div>
            </div>
          )}

          {(mode === 'login' || mode === 'register' || mode === 'reset') && (
            <div>
              <label className="block text-[11px] font-sans font-semibold uppercase tracking-wider text-hub-400 mb-1.5">
                {mode === 'reset' ? 'New Password' : 'Password'}
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-hub-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-hub-950/80 border border-white/10 text-sm text-white placeholder-hub-500 focus:outline-none focus:border-electric-cyan"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-hub-950 font-sans text-xs font-bold tracking-[0.14em] uppercase hover:bg-electric-cyan disabled:opacity-50 transition-all"
          >
            <span>{submitting ? 'Processing...' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-sans text-hub-400">
          {mode === 'login' ? (
            <>
              <button type="button" onClick={() => setMode('register')} className="hover:text-white transition-colors">
                Create an account
              </button>
              <button type="button" onClick={() => setMode('forgot')} className="hover:text-white transition-colors">
                Forgot password?
              </button>
            </>
          ) : (
            <button type="button" onClick={() => setMode('login')} className="hover:text-white transition-colors">
              Back to Sign In
            </button>
          )}
          <Link to="/" className="hover:text-electric-cyan transition-colors">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
