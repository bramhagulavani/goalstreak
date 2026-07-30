import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Target, User, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { calculateStreak } from '../../lib/streakUtils';

export default function Navbar({ activeTab, setActiveTab }) {
  const { user, checkins, signOut, isDemoMode } = useAuth();
  const overallStreak = calculateStreak(checkins);

  return (
    <header className="sticky top-0 z-40 w-full px-4 py-3 bg-white/85 backdrop-blur-xl border-b border-slate-200/80 shadow-xs">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand Logo & Name */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 p-0.5 shadow-md shadow-purple-500/20 group-hover:shadow-pink-500/30 transition-shadow">
            <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-600 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold bg-gradient-to-r from-purple-700 via-pink-600 to-amber-600 bg-clip-text text-transparent tracking-tight">
              GoalStreak
            </span>
            <span className="text-[10px] text-purple-600 font-bold uppercase tracking-widest -mt-1">
              Daily Level Up
            </span>
          </div>
        </motion.div>

        {/* Global Stats Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/80 shadow-xs">
          <Flame className="w-4 h-4 text-amber-600 animate-bounce-soft" />
          <span className="text-xs font-extrabold text-amber-900">{overallStreak} Day Streak!</span>
        </div>

        {/* Navigation Tabs & Profile Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          <nav className="flex items-center bg-slate-100/90 p-1 rounded-2xl border border-slate-200/80">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`relative px-3 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center gap-2 ${
                activeTab === 'dashboard' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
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
              className={`relative px-3 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center gap-2 ${
                activeTab === 'profile' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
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
              className="p-2 rounded-xl bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-300 text-slate-500 hover:text-rose-600 transition-colors shadow-xs"
            >
              <LogOut className="w-4 h-4" />
            </motion.button>
          )}
        </div>
      </div>
    </header>
  );
}
