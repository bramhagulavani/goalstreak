import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Calendar, Award, LogOut, ShieldCheck, Edit3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import MascotCustomizer from '../components/profile/MascotCustomizer';
import GoalManagement from '../components/profile/GoalManagement';
import Toast from '../components/ui/Toast';

export default function ProfilePage() {
  const { user, profile, goals, checkins, updateProfile, updateGoal, deleteGoal, signOut, isDemoMode } = useAuth();

  const [displayName, setDisplayName] = useState(
    profile?.display_name || user?.user_metadata?.display_name || ''
  );
  const [isUpdatingName, setIsUpdatingName] = useState(false);
  const [toast, setToast] = useState(null);

  function triggerToast(message, type = 'success') {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function handleSaveDisplayName(e) {
    e.preventDefault();
    if (!displayName.trim()) return;

    setIsUpdatingName(true);
    await updateProfile({ display_name: displayName.trim() });
    setIsUpdatingName(false);
    triggerToast('Display name updated successfully! ✨');
  }

  const joinDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    : 'Jul 2026';

  const totalCheckinsCompleted = checkins.filter((c) => c.completed).length;

  return (
    <div className="min-h-screen pb-16 pt-6 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto flex flex-col gap-8">
      {/* Header Info Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/90 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 p-0.5 shadow-md">
            <div className="w-full h-full bg-white rounded-[22px] flex items-center justify-center">
              <User className="w-8 h-8 text-purple-700" />
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-slate-900">{profile?.display_name || 'Streak Crusher'}</h1>
              {isDemoMode && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300">
                  Demo Session
                </span>
              )}
            </div>
            <span className="text-xs font-semibold text-slate-500">{user?.email || 'sparky@goalstreak.app'}</span>
          </div>
        </div>

        {/* User Stats Pills */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/80 border border-slate-200 shadow-xs">
            <Calendar className="w-4 h-4 text-purple-600" />
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 font-bold uppercase">Joined</span>
              <span className="text-xs font-extrabold text-slate-900">{joinDate}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/80 border border-slate-200 shadow-xs">
            <Award className="w-4 h-4 text-emerald-600" />
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 font-bold uppercase">All-Time Check-ins</span>
              <span className="text-xs font-extrabold text-emerald-700">{totalCheckinsCompleted}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mascot Customizer Studio */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-extrabold text-slate-900">Mascot Customizer Studio</h2>
        <MascotCustomizer
          profile={profile}
          onUpdateProfile={async (updates) => {
            await updateProfile(updates);
            triggerToast('Duo mascot style updated! 🎨');
          }}
        />
      </section>

      {/* Active Habits & Goal Management */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-extrabold text-slate-900">Habit Management</h2>
        <GoalManagement
          goals={goals}
          onUpdateGoal={async (id, updates) => {
            await updateGoal(id, updates);
            triggerToast('Goal updated successfully!');
          }}
          onDeleteGoal={async (id) => {
            await deleteGoal(id);
            triggerToast('Goal deleted.', 'error');
          }}
        />
      </section>

      {/* Account Settings Form */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-extrabold text-slate-900">Account Settings</h2>
        <div className="glass-card rounded-3xl p-6 border border-white/90 shadow-xl flex flex-col gap-6">
          <form onSubmit={handleSaveDisplayName} className="flex flex-col sm:flex-row items-end gap-4">
            <div className="w-full sm:flex-1">
              <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                Display Name
              </label>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl glass-input text-slate-900 text-sm font-medium"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={isUpdatingName}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl glass-button text-white text-xs font-bold shadow-lg flex items-center justify-center gap-2 shrink-0"
            >
              <Edit3 className="w-4 h-4" />
              <span>Update Name</span>
            </motion.button>
          </form>

          {/* Session & Sign Out */}
          <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span className="text-xs font-semibold text-slate-600">
                {isDemoMode ? 'Running in Demo Mode (Local Storage)' : 'Connected with Supabase Auth'}
              </span>
            </div>
            <button
              onClick={signOut}
              className="px-4 py-2 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-extrabold transition-all flex items-center gap-2 shadow-xs"
            >
              <LogOut className="w-4 h-4" />
              <span>{isDemoMode ? 'Exit Demo' : 'Sign Out'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Toast Notification */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
