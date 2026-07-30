import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Mail, Lock, User, Eye, EyeOff, Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import GoalMascot from '../components/mascot/GoalMascot';

export default function AuthPage({ onLoginSuccess }) {
  const { signUp, signIn, loadDemoMode, profile } = useAuth();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasShakeError, setHasShakeError] = useState(false);
  const [isSuccessState, setIsSuccessState] = useState(false);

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

      setIsSuccessState(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#9333EA', '#EC4899', '#38BDF8', '#10B981', '#FBBF24'],
      });

      setTimeout(() => {
        if (onLoginSuccess) onLoginSuccess();
      }, 1000);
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
    setIsSuccessState(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    loadDemoMode();
    setTimeout(() => {
      if (onLoginSuccess) onLoginSuccess();
    }, 600);
  }

  const speechMessage = isSuccessState
    ? "Awesome! Thumbs up! 🎉"
    : hasShakeError
    ? "Oops! Let's check those details..."
    : isPasswordFocused
    ? showPassword
      ? "I peeked! 🫣"
      : "No peeking at passwords! 🙈"
    : isEmailFocused
    ? "I'm watching your email! 👀"
    : isSignUp
    ? "Join GoalStreak today! 🎉"
    : "Hey there! Let's crush some goals today!";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.25 }}
      className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 overflow-hidden animated-mesh-bg"
    >
      {/* Soft Pastel Ambient Glow Blobs */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-pink-300/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side Hero & Mascot Kai (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col items-center text-center gap-4 py-4">
          <GoalMascot
            isEmailFocused={isEmailFocused}
            isPasswordFocused={isPasswordFocused}
            showPassword={showPassword}
            inputLength={email.length}
            hasError={hasShakeError}
            isSuccess={isSuccessState}
            speechText={speechMessage}
            color={profile?.mascot_color || 'teal'}
            hairColor={profile?.mascot_hair_color || 'dark'}
            accessory={profile?.mascot_accessory || 'none'}
            size="xl"
          />

          <div className="flex flex-col gap-2 mt-4">
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-purple-800 via-pink-600 to-amber-600 bg-clip-text text-transparent tracking-tight">
              GoalStreak
            </h1>
            <p className="text-sm font-semibold text-slate-700 max-w-xs leading-relaxed">
              Playful daily habit tracker designed to keep your goals glowing every single day.
            </p>
          </div>
        </div>

        {/* Right Side Glassmorphic Light Form Card (7 Cols) */}
        <motion.div
          layout
          className={`lg:col-span-7 glass-card rounded-3xl p-6 sm:p-10 border border-white/90 shadow-2xl relative ${
            hasShakeError ? 'animate-shake' : ''
          }`}
        >
          {/* Tab Switcher */}
          <div className="flex items-center p-1 bg-slate-200/70 rounded-2xl border border-slate-300/60 mb-8">
            <button
              onClick={() => {
                setIsSignUp(false);
                setErrorMessage('');
              }}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all relative ${
                !isSignUp ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {!isSignUp && (
                <motion.div
                  layoutId="authTabLight"
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-md"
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
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all relative ${
                isSignUp ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isSignUp && (
                <motion.div
                  layoutId="authTabLight"
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-md"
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
                className="mb-6 px-4 py-3 rounded-2xl bg-rose-100 border border-rose-300 text-rose-900 text-xs font-bold flex items-center justify-between shadow-xs"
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
                <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1.5">
                  Display Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required={isSignUp}
                    placeholder="Alex Champ"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-2xl glass-input text-slate-900 text-sm font-medium"
                  />
                </div>
              </motion.div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  placeholder="alex@goalstreak.app"
                  value={email}
                  onFocus={() => {
                    setIsEmailFocused(true);
                    setIsPasswordFocused(false);
                  }}
                  onBlur={() => setIsEmailFocused(false)}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl glass-input text-slate-900 text-sm font-medium"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onFocus={() => {
                    setIsPasswordFocused(true);
                    setIsEmailFocused(false);
                  }}
                  onBlur={() => setIsPasswordFocused(false)}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-11 py-3 rounded-2xl glass-input text-slate-900 text-sm font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-slate-500 hover:text-slate-900 transition-colors"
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
              className="w-full py-3.5 rounded-2xl glass-button text-white font-extrabold text-sm shadow-xl flex items-center justify-center gap-2 mt-4"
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
          <div className="mt-6 pt-6 border-t border-slate-200/80 flex flex-col items-center gap-3">
            <span className="text-xs font-semibold text-slate-600">Want to test without signing in?</span>
            <button
              onClick={handleDemoClick}
              className="px-5 py-2.5 rounded-2xl bg-amber-100/80 hover:bg-amber-200/80 border border-amber-300 text-amber-950 text-xs font-bold transition-all flex items-center gap-2 shadow-xs"
            >
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Explore Instant Demo Mode</span>
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
