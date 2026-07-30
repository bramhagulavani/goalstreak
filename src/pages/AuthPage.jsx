import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Eye, EyeOff, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import GoalMascot from '../components/mascot/GoalMascot';

export default function AuthPage({ onLoginSuccess }) {
  const { signUp, signIn, loadDemoMode, isDemoMode } = useAuth();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasShakeError, setHasShakeError] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage('');
    setHasShakeError(false);

    if (!email || !password || (isSignUp && !displayName)) {
      triggerError('Please fill out all required fields.');
      return;
    }

    if (password.length < 6) {
      triggerError('Password must be at least 6 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      if (isSignUp) {
        const { error } = await signUp(email, password, displayName);
        if (error) throw error;
      } else {
        const { error } = await signIn(email, password);
        if (error) throw error;
      }
      if (onLoginSuccess) onLoginSuccess();
    } catch (err) {
      triggerError(err.message || 'Authentication failed. Please check credentials.');
    } finally {
      setIsSubmitting(false);
    }
  }

  function triggerError(msg) {
    setErrorMessage(msg);
    setHasShakeError(true);
    setTimeout(() => setHasShakeError(false), 500);
  }

  function handleDemoClick() {
    loadDemoMode();
    if (onLoginSuccess) onLoginSuccess();
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden animated-mesh-bg">
      {/* Dynamic Background Glow Blobs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-purple-600/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-pink-600/25 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side Hero & Mascot (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col items-center text-center gap-4 py-4">
          <GoalMascot
            isPasswordFocused={isPasswordFocused}
            showPassword={showPassword}
            inputLength={email.length}
            speechText={
              isPasswordFocused
                ? showPassword
                  ? "I'm peeking! 🫣"
                  : "No peeking at passwords! 🙈"
                : isSignUp
                ? "Join GoalStreak today! 🎉"
                : "Hello! Ready to crush goals?"
            }
            size="xl"
          />

          <div className="flex flex-col gap-2 mt-4">
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-white via-purple-200 to-pink-300 bg-clip-text text-transparent tracking-tight">
              GoalStreak
            </h1>
            <p className="text-sm text-slate-300 max-w-xs">
              Playful daily check-in tracker designed to keep your habits glowing every single day.
            </p>
          </div>
        </div>

        {/* Right Side Glassmorphic Form Card (7 Cols) */}
        <motion.div
          layout
          className={`lg:col-span-7 glass-card rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl relative ${
            hasShakeError ? 'animate-shake' : ''
          }`}
        >
          {/* Tab Switcher */}
          <div className="flex items-center p-1 bg-slate-900/80 rounded-2xl border border-white/10 mb-8">
            <button
              onClick={() => {
                setIsSignUp(false);
                setErrorMessage('');
              }}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all relative ${
                !isSignUp ? 'text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {!isSignUp && (
                <motion.div
                  layoutId="authTab"
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">Log In</span>
            </button>

            <button
              onClick={() => {
                setIsSignUp(true);
                setErrorMessage('');
              }}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all relative ${
                isSignUp ? 'text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {isSignUp && (
                <motion.div
                  layoutId="authTab"
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">Sign Up</span>
            </button>
          </div>

          {/* Inline Error Box */}
          <AnimatePresence>
            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 px-4 py-3 rounded-2xl bg-rose-950/80 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center justify-between"
              >
                <span>{errorMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Display Name (SignUp only) */}
            {isSignUp && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
                  Display Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required={isSignUp}
                    placeholder="Alex Champ"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-2xl glass-input text-white text-sm"
                  />
                </div>
              </motion.div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="alex@goalstreak.app"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl glass-input text-white text-sm"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onFocus={() => setIsPasswordFocused(true)}
                  onBlur={() => setIsPasswordFocused(false)}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-11 py-3 rounded-2xl glass-input text-white text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-slate-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Action */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-2xl glass-button text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2 mt-4"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{isSignUp ? 'Create Account' : 'Sign In to Dashboard'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </form>

          {/* Instant Demo Mode Alternative */}
          <div className="mt-6 pt-6 border-t border-white/10 flex flex-col items-center gap-3">
            <span className="text-xs text-slate-400">Want to test without signing in?</span>
            <button
              onClick={handleDemoClick}
              className="px-5 py-2.5 rounded-2xl bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/30 text-purple-300 text-xs font-bold transition-all flex items-center gap-2 shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Explore Instant Demo Mode</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
