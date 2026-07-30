import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Target, Calendar, Sparkles } from 'lucide-react';

export default function AddGoalModal({ isOpen, onClose, onAddGoal }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Productivity');
  const [targetDate, setTargetDate] = useState('');

  const categories = [
    { name: 'Health', emoji: '🏋️‍♂️', color: 'from-emerald-500 to-teal-600' },
    { name: 'Learning', emoji: '📚', color: 'from-blue-500 to-indigo-600' },
    { name: 'Productivity', emoji: '⚡', color: 'from-purple-500 to-pink-600' },
    { name: 'Mindfulness', emoji: '🧘‍♀️', color: 'from-amber-500 to-orange-600' },
    { name: 'Custom', emoji: '✨', color: 'from-cyan-500 to-blue-600' },
  ];

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    onAddGoal({
      title: title.trim(),
      category,
      target_date: targetDate || null,
    });

    setTitle('');
    setTargetDate('');
    onClose();
  }

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          className="relative w-full max-w-md bg-slate-900 border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 glass-card"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-purple-500/20 text-purple-400">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-white">Create New Goal</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Goal Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Read 15 pages of a book"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl glass-input text-white placeholder-slate-500 text-sm"
              />
            </div>

            {/* Category Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Category
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {categories.map((cat) => {
                  const isSelected = category === cat.name;
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => setCategory(cat.name)}
                      className={`flex items-center gap-2 p-2.5 rounded-2xl border text-xs font-semibold transition-all ${
                        isSelected
                          ? `bg-gradient-to-r ${cat.color} text-white border-transparent shadow-lg scale-105`
                          : 'bg-slate-800/50 border-white/10 text-slate-400 hover:border-slate-600 hover:text-white'
                      }`}
                    >
                      <span>{cat.emoji}</span>
                      <span>{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Target Date */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Target / End Date (Optional)
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl glass-input text-white text-sm"
                />
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3.5 rounded-2xl glass-button text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2 mt-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch Goal</span>
            </motion.button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
