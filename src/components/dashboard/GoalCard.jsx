import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flame, Check, Trash2, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { getDaysInCurrentMonth, calculateStreak, formatDate } from '../../lib/streakUtils';

export default function GoalCard({ goal, checkins = [], onToggleCheckin, onDeleteGoal }) {
  const [isMonthExpanded, setIsMonthExpanded] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);

  const goalCheckins = checkins.filter((c) => c.goal_id === goal.id);
  const daysInMonth = getDaysInCurrentMonth(goalCheckins);
  const streakCount = calculateStreak(goalCheckins);

  const todayStr = formatDate(new Date());
  const todayDayObj = daysInMonth.find((d) => d.dateStr === todayStr) || {
    dateStr: todayStr,
    isCompleted: false,
  };

  const isTodayCompleted = todayDayObj.isCompleted;

  const categoryBadges = {
    Health: { bg: 'bg-emerald-100 text-emerald-900 border-emerald-200', emoji: '🏋️‍♂️' },
    Learning: { bg: 'bg-blue-100 text-blue-900 border-blue-200', emoji: '📚' },
    Productivity: { bg: 'bg-purple-100 text-purple-900 border-purple-200', emoji: '⚡' },
    Mindfulness: { bg: 'bg-amber-100 text-amber-900 border-amber-200', emoji: '🧘‍♀️' },
    Custom: { bg: 'bg-cyan-100 text-cyan-900 border-cyan-200', emoji: '✨' },
  };

  const badge = categoryBadges[goal.category] || categoryBadges.Custom;

  async function handleCheckboxToggle() {
    const isNowCompleted = await onToggleCheckin(goal.id, todayStr);

    if (isNowCompleted) {
      setJustCompleted(true);
      setTimeout(() => setJustCompleted(false), 1200);

      confetti({
        particleCount: 85,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#9333EA', '#EC4899', '#38BDF8', '#10B981', '#FBBF24'],
      });
    }
  }

  async function handleCellClick(day) {
    if (day.isFuture) return;
    const isNowCompleted = await onToggleCheckin(goal.id, day.dateStr);

    if (isNowCompleted && day.dateStr === todayStr) {
      setJustCompleted(true);
      setTimeout(() => setJustCompleted(false), 1200);

      confetti({
        particleCount: 85,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#9333EA', '#EC4899', '#38BDF8', '#10B981', '#FBBF24'],
      });
    }
  }

  const todayLabelText = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const currentMonthName = new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className={`glass-card glass-card-hover rounded-3xl p-4 sm:p-5 border transition-all relative group shadow-sm ${
        justCompleted
          ? 'bg-emerald-50/90 border-emerald-300 ring-2 ring-emerald-400/40'
          : 'border-white/90'
      }`}
    >
      {/* Main Two-Column Row */}
      <div className="flex items-center justify-between gap-4">
        {/* LEFT COLUMN: Title, Category Badge, Streak Count */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 flex-1">
          <div className="flex items-center gap-2.5">
            <span className={`px-2.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 shrink-0 ${badge.bg}`}>
              <span>{badge.emoji}</span>
              <span>{goal.category}</span>
            </span>

            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight leading-tight">
              {goal.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-2xl bg-amber-100/90 border border-amber-200 shrink-0">
              <Flame className={`w-3.5 h-3.5 text-amber-600 ${streakCount > 0 ? 'animate-bounce-soft' : 'opacity-40'}`} />
              <span className="text-xs font-extrabold text-amber-950">{streakCount} Streak</span>
            </div>

            {/* View Month History Toggle Button */}
            <button
              onClick={() => setIsMonthExpanded(!isMonthExpanded)}
              className="text-[11px] font-bold text-purple-700 hover:text-purple-900 flex items-center gap-1 px-2 py-1 rounded-xl hover:bg-purple-100/60 transition-colors"
            >
              <span>{isMonthExpanded ? 'Hide Month' : 'View Month'}</span>
              {isMonthExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Date Text + Checkbox + Delete Option */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600 hidden sm:inline">
              Today, {todayLabelText}
            </span>

            {/* Checkbox Trigger */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleCheckboxToggle}
              title={isTodayCompleted ? "Mark incomplete" : "Check-in for today"}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-2xl flex items-center justify-center border transition-all ${
                isTodayCompleted
                  ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-white border-transparent shadow-md shadow-emerald-500/25 ring-2 ring-emerald-400/40'
                  : 'bg-white border-slate-300 text-transparent hover:border-purple-500 hover:text-purple-300 shadow-xs'
              }`}
            >
              <Check className={`w-5 h-5 stroke-[3] transition-transform ${isTodayCompleted ? 'scale-100' : 'scale-0'}`} />
            </motion.button>
          </div>

          {/* Delete Action */}
          {onDeleteGoal && (
            <button
              onClick={() => onDeleteGoal(goal)}
              className="opacity-0 group-hover:opacity-100 p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all"
              title="Delete goal"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* EXPANDABLE MONTH VIEW CONTRIBUTION GRID */}
      <AnimatePresence>
        {isMonthExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden pt-4 mt-3 border-t border-slate-200/70"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 tracking-wider uppercase">
                  {currentMonthName} Contribution Grid
                </span>
                <span className="text-[11px] text-purple-700 font-bold">
                  {goalCheckins.filter((c) => c.completed).length} / {daysInMonth.length} days completed
                </span>
              </div>

              {/* Contribution Days Grid */}
              <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-16 lg:grid-cols-16 gap-1.5">
                {daysInMonth.map((day) => {
                  const isCompleted = day.isCompleted;
                  const isToday = day.isToday;
                  const isFuture = day.isFuture;

                  return (
                    <motion.button
                      key={day.dateStr}
                      whileHover={!isFuture ? { scale: 1.2, zIndex: 10 } : {}}
                      whileTap={!isFuture ? { scale: 0.9 } : {}}
                      onClick={() => handleCellClick(day)}
                      disabled={isFuture}
                      title={`${day.dateStr}${isToday ? ' (Today)' : ''}: ${isCompleted ? 'Completed' : 'Not completed'}`}
                      className={`relative aspect-square rounded-xl flex items-center justify-center text-[10px] font-bold transition-all ${
                        isCompleted
                          ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-xs'
                          : isFuture
                          ? 'bg-slate-100/50 border border-slate-200/50 text-slate-300 cursor-not-allowed'
                          : 'bg-white border border-slate-200 text-slate-700 hover:border-purple-400 hover:text-purple-900 shadow-xs'
                      } ${isToday ? 'ring-2 ring-purple-600 ring-offset-2 ring-offset-amber-50 shadow-md' : ''}`}
                    >
                      {isCompleted ? (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      ) : (
                        <span>{day.dayNumber}</span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
