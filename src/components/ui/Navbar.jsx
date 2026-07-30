import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Target, User, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { calculateStreak } from '../../lib/streakUtils';

export default function Navbar({ activeTab, setActiveTab }) {
  const { user, profile, checkins, signOut, isDemoMode } = useAuth();
  const overallStreak = calculateStreak(checkins);

  return (
    <header className="sticky top-0 z-40 w-full px-4 py-3 bg-slate-950/70 backdrop-blur-xl border-b border-white/10 shadow-lg">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand Logo & Name */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 p-0.5 shadow-lg shadow-purple-500/30 group-hover:shadow-pink-500/40 transition-shadow">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-400 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold bg-gradient-to-r from-white via-purple-200 to-pink-300 bg-clip-text text-transparent tracking-tight">
              GoalStreak
            </span>
            <span className="text-[10px] text-purple-400/80 font-semibold uppercase tracking-widest -mt-1">
              Daily Level Up
            </span>
          </div>
        </motion.div>

        {/* Global Stats Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-950/40 border border-purple-500/30 shadow-inner">
          <Flame className="w-5 h-5 text-amber-400 animate-bounce-soft" />
          <span className="text-sm font-bold text-amber-300">{overallStreak} Day Streak!</span>
        </div>

        {/* Navigation Tabs & Profile Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          <nav className="flex items-center bg-slate-900/80 p-1 rounded-2xl border border-white/10">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`relative px-3 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2 ${
                activeTab === 'dashboard' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {activeTab === 'dashboard' && (
                <motion.div
                  layoutId="activeNavTab"
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-md"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Target className="w-4 h-4 z-10" />
              <span className="z-10">Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`relative px-3 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2 ${
                activeTab === 'profile' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {activeTab === 'profile' && (
                <motion.div
                  layoutId="activeNavTab"
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-md"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <User className="w-4 h-4 z-10" />
              <span className="z-10">Profile</span>
            </button>
          </nav>

          {/* User Signout Button */}
          {user && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={signOut}
              title={isDemoMode ? "Exit Demo Mode" : "Sign Out"}
              className="p-2 rounded-xl bg-slate-900/80 hover:bg-rose-950/60 border border-white/10 hover:border-rose-500/40 text-slate-400 hover:text-rose-300 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </motion.button>
          )}
        </div>
      </div>
    </header>
  );
}
