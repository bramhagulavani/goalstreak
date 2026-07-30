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
    <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-xl flex flex-col gap-5">
      <div className="flex items-center gap-2">
        <Target className="w-5 h-5 text-purple-600" />
        <h3 className="text-base font-bold text-slate-900">Active Habit Goals ({goals.length})</h3>
      </div>

      {goals.length === 0 ? (
        <p className="text-xs text-slate-500 font-medium">No active goals yet. Add one from the Dashboard!</p>
      ) : (
        <div className="space-y-3">
          {goals.map((goal) => (
            <div
              key={goal.id}
              className="flex items-center justify-between p-4 rounded-2xl bg-white/80 border border-slate-200/80 hover:border-purple-300 transition-all shadow-xs"
            >
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-900">{goal.title}</span>
                <span className="text-xs text-purple-700 font-bold">{goal.category}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => startEdit(goal)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-purple-900 transition-colors"
                  title="Edit Goal"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeletingGoal(goal)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 transition-colors"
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
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white border border-purple-100 rounded-3xl p-6 shadow-2xl z-10 glass-card"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900">Edit Goal</h3>
                <button onClick={() => setEditingGoal(null)} className="text-slate-400 hover:text-slate-700">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Title</label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl glass-input text-slate-900 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Category</label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl glass-input text-slate-900 text-sm font-medium"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat} className="bg-white text-slate-900">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingGoal(null)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-900"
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
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white border border-rose-200 rounded-3xl p-6 shadow-2xl z-10 glass-card"
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="p-3 rounded-full bg-rose-100 text-rose-600">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Delete Habit Goal?</h3>
                <p className="text-xs text-slate-600 font-medium">
                  Are you sure you want to delete <strong className="text-slate-900">"{deletingGoal.title}"</strong>? All past check-in history will be removed.
                </p>

                <div className="flex items-center justify-center gap-3 w-full mt-4">
                  <button
                    onClick={() => setDeletingGoal(null)}
                    className="w-1/2 py-2.5 rounded-2xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmDelete}
                    className="w-1/2 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-lg transition-colors"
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
