import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Sparkles } from 'lucide-react';
import { SUGGESTED_GOALS_LIST } from '../../lib/mockData';

export default function SuggestedGoals({ onAddSuggestedGoal, existingGoalTitles = [] }) {
  return (
    <div className="glass-card rounded-3xl p-5 border border-white/10 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-amber-400" />
        <h3 className="text-base font-bold text-white">Suggested Habit Goals</h3>
      </div>
      <p className="text-xs text-slate-400">
        Click any quick goal below to instantly add it to your daily routine!
      </p>

      {/* Quick Add Pills Container */}
      <div className="flex flex-wrap gap-2.5">
        {SUGGESTED_GOALS_LIST.map((item, idx) => {
          const isAlreadyAdded = existingGoalTitles.some(
            (t) => t.toLowerCase() === item.title.toLowerCase()
          );

          return (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              disabled={isAlreadyAdded}
              onClick={() => onAddSuggestedGoal(item)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-semibold transition-all ${
                isAlreadyAdded
                  ? 'bg-slate-900/40 border-white/5 text-slate-600 cursor-not-allowed opacity-50'
                  : 'bg-slate-800/80 border-purple-500/20 text-slate-200 hover:border-purple-400 hover:text-white hover:bg-purple-950/40 shadow-md'
              }`}
            >
              <span>{item.title}</span>
              <Plus className="w-3.5 h-3.5 text-purple-400 group-hover:rotate-90 transition-transform" />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
