import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit2, Trash2, X, AlertTriangle, Check, Target } from 'lucide-react';

export default function GoalManagement({ goals = [], onUpdateGoal, onDeleteGoal }) {
  const [editingGoal, setEditingGoal] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState('Productivity');

  const [deletingGoal, setDeletingGoal] = useState(null);

  function startEdit(goal) {
    setEditingGoal(goal);
    setEditTitle(goal.title);
    setEditCategory(goal.category);
  }

  function handleSaveEdit(e) {
    e.preventDefault();
    if (!editingGoal || !editTitle.trim()) return;

    onUpdateGoal(editingGoal.id, {
      title: editTitle.trim(),
      category: editCategory,
    });

    setEditingGoal(null);
  }

  function confirmDelete() {
    if (!deletingGoal) return;
    onDeleteGoal(deletingGoal.id);
    setDeletingGoal(null);
  }

  const categories = ['Health', 'Learning', 'Productivity', 'Mindfulness', 'Custom'];

  return (
    <div className="glass-card rounded-3xl p-6 border border-white/10 shadow-xl flex flex-col gap-5">
      <div className="flex items-center gap-2">
        <Target className="w-5 h-5 text-purple-400" />
        <h3 className="text-base font-bold text-white">Active Habit Goals ({goals.length})</h3>
      </div>

      {goals.length === 0 ? (
        <p className="text-xs text-slate-400">No active goals yet. Add one from the Dashboard!</p>
      ) : (
        <div className="space-y-3">
          {goals.map((goal) => (
            <div
              key={goal.id}
              className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-purple-500/30 transition-all"
            >
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">{goal.title}</span>
                <span className="text-xs text-purple-400/80 font-medium">{goal.category}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => startEdit(goal)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-purple-950/60 text-slate-300 hover:text-purple-300 transition-colors"
                  title="Edit Goal"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeletingGoal(goal)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-rose-950/60 text-slate-300 hover:text-rose-400 transition-colors"
                  title="Delete Goal"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Animated Edit Modal */}
      <AnimatePresence>
        {editingGoal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingGoal(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-slate-900 border border-purple-500/30 rounded-3xl p-6 shadow-2xl z-10 glass-card"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">Edit Goal</h3>
                <button onClick={() => setEditingGoal(null)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Title</label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl glass-input text-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Category</label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl glass-input text-white text-sm"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat} className="bg-slate-900 text-white">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingGoal(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl glass-button text-white text-xs font-bold shadow-lg"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Animated Delete Confirmation Modal */}
      <AnimatePresence>
        {deletingGoal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeletingGoal(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-slate-900 border border-rose-500/30 rounded-3xl p-6 shadow-2xl z-10 glass-card"
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="p-3 rounded-full bg-rose-500/20 text-rose-400">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-white">Delete Habit Goal?</h3>
                <p className="text-xs text-slate-400">
                  Are you sure you want to delete <strong className="text-white">"{deletingGoal.title}"</strong>? All past check-in history will be removed.
                </p>

                <div className="flex items-center justify-center gap-3 w-full mt-4">
                  <button
                    onClick={() => setDeletingGoal(null)}
                    className="w-1/2 py-2.5 rounded-2xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmDelete}
                    className="w-1/2 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg transition-colors"
                  >
                    Delete Goal
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
