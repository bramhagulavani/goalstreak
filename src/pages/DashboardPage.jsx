import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Target, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ProgressTracker from '../components/dashboard/ProgressTracker';
import GoalCard from '../components/dashboard/GoalCard';
import AddGoalModal from '../components/dashboard/AddGoalModal';
import SuggestedGoals from '../components/dashboard/SuggestedGoals';
import Toast from '../components/ui/Toast';
import GoalMascot from '../components/mascot/GoalMascot';
import { calculateStreak, calculateLongestStreak } from '../lib/streakUtils';

export default function DashboardPage() {
  const { user, profile, goals, checkins, addGoal, toggleCheckin, deleteGoal } = useAuth();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [toast, setToast] = useState(null);
  const [isCheckedOffState, setIsCheckedOffState] = useState(false);

  const currentStreak = calculateStreak(checkins);
  const longestStreak = calculateLongestStreak(checkins);
  const streakCount = Math.max(currentStreak, longestStreak);

  function triggerToast(message, type = 'success') {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }

  async function handleAddGoal(newGoal) {
    await addGoal(newGoal);
    triggerToast(`Goal "${newGoal.title}" created successfully! 🎉`, 'success');
  }

  async function handleAddSuggestedGoal(item) {
    await addGoal({ title: item.title, category: item.category });
    triggerToast(`Added habit "${item.title}"! 🔥`, 'sparkle');
  }

  async function handleToggleCheckin(goalId, dateStr) {
    const isNowCompleted = await toggleCheckin(goalId, dateStr);
    const targetGoal = goals.find((g) => g.id === goalId);
    if (isNowCompleted && targetGoal) {
      setIsCheckedOffState(true);
      setTimeout(() => setIsCheckedOffState(false), 2000);
      triggerToast(`Checked in for "${targetGoal.title}"! 💥`, 'success');
    }
    return isNowCompleted;
  }

  const filteredGoals = goals.filter(
    (g) => selectedCategory === 'All' || g.category === selectedCategory
  );

  const displayName = profile?.display_name || user?.user_metadata?.display_name || 'Streak Crusher';

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen pb-16 pt-6 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex flex-col gap-8"
    >
      {/* Hero Welcome Header with Kai Mascot */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/90 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="flex flex-col gap-2 text-center md:text-left z-10">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-200 flex items-center gap-1.5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Daily Goal Companion</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Welcome back, <span className="bg-gradient-to-r from-purple-700 via-pink-600 to-amber-600 bg-clip-text text-transparent">{displayName}</span>! 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-lg">
            Track your daily habits, build unbroken streaks, and watch your monthly progress glow!
          </p>

          {/* Primary Action Button */}
          <div className="pt-2 flex justify-center md:justify-start">
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setIsAddModalOpen(true)}
              className="px-6 py-3.5 rounded-2xl glass-button text-white text-sm font-bold shadow-xl flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              <span>+ Add Your Goal</span>
            </motion.button>
          </div>
        </div>

        {/* Mascot Avatar Header */}
        <div className="shrink-0 z-10">
          <GoalMascot
            color={profile?.mascot_color || 'lavender'}
            accessory={profile?.mascot_accessory || 'none'}
            faceAccessory={profile?.mascot_face_accessory || 'none'}
            effect={profile?.mascot_effect || 'none'}
            streakCount={streakCount}
            isCheckedOff={isCheckedOffState}
            isMilestone={streakCount >= 100}
            speechText={isCheckedOffState ? "Yay! Amazing work! 🎉" : "Let's crush today's goals!"}
            size="md"
          />
        </div>
      </div>

      {/* Circular Progress Tracker Section */}
      <ProgressTracker goals={goals} checkins={checkins} />

      {/* Suggested Habits Carousel / Panel */}
      <SuggestedGoals
        onAddSuggestedGoal={handleAddSuggestedGoal}
        existingGoalTitles={goals.map((g) => g.title)}
      />

      {/* Main Goals Section Header & Category Filter */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-slate-200/80">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-purple-100 text-purple-700 border border-purple-200">
            <Target className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Your Active Habits ({filteredGoals.length})
          </h2>
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
          {['All', 'Health', 'Learning', 'Productivity', 'Mindfulness', 'Custom'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-white/80 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Vertical List of Goal Cards with Stagger Entrance */}
      {filteredGoals.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card rounded-3xl p-12 text-center flex flex-col items-center gap-4 border border-white/90 shadow-sm"
        >
          <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-purple-700">
            <Target className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-extrabold text-slate-900">No habits found in this category</h3>
          <p className="text-xs text-slate-600 font-medium max-w-sm">
            Click the button below or select a suggested habit to start tracking your daily progress!
          </p>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-5 py-2.5 rounded-2xl glass-button text-white text-xs font-bold shadow-lg flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create Goal Now</span>
          </button>
        </motion.div>
      ) : (
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
          className="flex flex-col gap-4"
        >
          {filteredGoals.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              checkins={checkins}
              onToggleCheckin={handleToggleCheckin}
              onDeleteGoal={async (g) => {
                await deleteGoal(g.id);
                triggerToast(`Goal "${g.title}" deleted.`, 'error');
              }}
            />
          ))}
        </motion.div>
      )}

      {/* Create Goal Modal */}
      <AddGoalModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddGoal={handleAddGoal}
      />

      {/* Toast Notification */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </motion.div>
  );
}
