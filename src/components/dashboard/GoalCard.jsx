import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flame, Check, Trash2, Calendar } from 'lucide-react';
import { getDaysInCurrentMonth, calculateStreak, formatDate } from '../../lib/streakUtils';

export default function GoalCard({ goal, checkins = [], onToggleCheckin, onDeleteGoal }) {
  const goalCheckins = checkins.filter((c) => c.goal_id === goal.id);
  const daysInMonth = getDaysInCurrentMonth(goalCheckins);
  const streakCount = calculateStreak(goalCheckins);
  const todayStr = formatDate(new Date());

  const categoryBadges = {
    Health: { bg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30', emoji: '🏋️‍♂️' },
    Learning: { bg: 'bg-blue-500/20 text-blue-300 border-blue-500/30', emoji: '📚' },
    Productivity: { bg: 'bg-purple-500/20 text-purple-300 border-purple-500/30', emoji: '⚡' },
    Mindfulness: { bg: 'bg-amber-500/20 text-amber-300 border-amber-500/30', emoji: '🧘‍♀️' },
    Custom: { bg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30', emoji: '✨' },
  };

  const badge = categoryBadges[goal.category] || categoryBadges.Custom;

  async function handleCellClick(day) {
    if (day.isFuture) return; // Prevent future checkins

    const isNowCompleted = await onToggleCheckin(goal.id, day.dateStr);

    // Trigger fireworks if completing today's checkin
    if (isNowCompleted && day.dateStr === todayStr) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#A855F7', '#EC4899', '#38BDF8', '#10B981', '#FBBF24'],
      });
    }
  }

  const currentMonthName = new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="glass-card glass-card-hover rounded-3xl p-5 sm:p-6 border border-white/10 flex flex-col gap-5 relative group"
    >
      {/* Header Row: Category Badge, Title, Streak & Delete Action */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${badge.bg}`}>
              <span>{badge.emoji}</span>
              <span>{goal.category}</span>
            </span>
            {goal.target_date && (
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-slate-400" />
                Target: {goal.target_date}
              </span>
            )}
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight">{goal.title}</h3>
        </div>

        {/* Streak & Delete */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-950/40 border border-amber-500/30">
            <Flame className={`w-4 h-4 text-amber-400 ${streakCount > 0 ? 'animate-bounce-soft' : 'opacity-40'}`} />
            <span className="text-xs font-bold text-amber-300">{streakCount} Streak</span>
          </div>

          {onDeleteGoal && (
            <button
              onClick={() => onDeleteGoal(goal)}
              className="opacity-0 group-hover:opacity-100 p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 transition-all"
              title="Delete goal"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Month View Contribution Grid */}
      <div className="flex flex-col gap-2.5 pt-2 border-t border-white/5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
            {currentMonthName} Check-in Matrix
          </span>
          <span className="text-[11px] text-purple-300 font-medium">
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
                    ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 shadow-md shadow-emerald-500/20'
                    : isFuture
                    ? 'bg-slate-900/40 border border-white/5 text-slate-700 cursor-not-allowed'
                    : 'bg-slate-800/80 border border-white/10 text-slate-400 hover:border-purple-400/60 hover:text-white'
                } ${isToday ? 'ring-2 ring-purple-400 ring-offset-2 ring-offset-slate-950 shadow-lg shadow-purple-500/40' : ''}`}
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
  );
}
