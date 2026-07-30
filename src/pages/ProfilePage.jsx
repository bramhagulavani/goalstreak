import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Calendar, Award, LogOut, CheckCircle2, ShieldCheck, Edit3 } from 'lucide-react';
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
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 p-0.5 shadow-xl">
            <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center">
              <User className="w-8 h-8 text-purple-300" />
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-white">{profile?.display_name || 'Streak Crusher'}</h1>
              {isDemoMode && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Demo Session
                </span>
              )}
            </div>
            <span className="text-xs text-slate-400">{user?.email || 'sparky@goalstreak.app'}</span>
          </div>
        </div>

        {/* User Stats Pills */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/80 border border-white/10">
            <Calendar className="w-4 h-4 text-purple-400" />
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase">Joined</span>
              <span className="text-xs font-bold text-white">{joinDate}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/80 border border-white/10">
            <Award className="w-4 h-4 text-emerald-400" />
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase">All-Time Check-ins</span>
              <span className="text-xs font-bold text-emerald-300">{totalCheckinsCompleted}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mascot Customizer Studio */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-bold text-white">Mascot Customizer Studio</h2>
        <MascotCustomizer
          profile={profile}
          onUpdateProfile={async (updates) => {
            await updateProfile(updates);
            triggerToast('Mascot style updated! 🎨');
          }}
        />
      </section>

      {/* Active Habits & Goal Management */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-bold text-white">Habit Management</h2>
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
        <h2 className="text-lg font-bold text-white">Account Settings</h2>
        <div className="glass-card rounded-3xl p-6 border border-white/10 shadow-xl flex flex-col gap-6">
          <form onSubmit={handleSaveDisplayName} className="flex flex-col sm:flex-row items-end gap-4">
            <div className="w-full sm:flex-1">
              <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                Display Name
              </label>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl glass-input text-white text-sm"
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
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span className="text-xs text-slate-400">
                {isDemoMode ? 'Running in Demo Mode (Local Storage)' : 'Connected with Supabase Auth'}
              </span>
            </div>
            <button
              onClick={signOut}
              className="px-4 py-2 rounded-2xl bg-rose-950/60 hover:bg-rose-900 border border-rose-500/30 text-rose-300 text-xs font-bold transition-all flex items-center gap-2"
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
