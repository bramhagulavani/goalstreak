import React from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Flame, TrendingUp, CheckCircle2, Award } from 'lucide-react';
import {
  calculateMonthlyCompletionRate,
  calculateLongestStreak,
  generate30DayChartData,
} from '../../lib/streakUtils';

export default function ProgressTracker({ goals = [], checkins = [] }) {
  const completionRate = calculateMonthlyCompletionRate(goals, checkins);
  const longestStreak = calculateLongestStreak(checkins);
  const totalCompleted = checkins.filter((c) => c.completed).length;
  const chartData = generate30DayChartData(checkins);

  return (
    <div className="flex flex-col gap-6">
      {/* Top Stat Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1: Monthly Completion Rate */}
        <motion.div
          whileHover={{ y: -3 }}
          className="glass-card rounded-3xl p-5 border border-purple-500/20 flex items-center justify-between shadow-lg"
        >
          <div className="flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-300/80">
              This Month Rate
            </span>
            <span className="text-3xl font-extrabold text-white mt-1">{completionRate}%</span>
            <span className="text-[11px] text-slate-400 mt-1">Across all active goals</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-purple-600/30 to-pink-600/30 border border-purple-500/30 text-purple-300 shadow-inner">
            <TrendingUp className="w-6 h-6" />
          </div>
        </motion.div>

        {/* Card 2: Longest Streak */}
        <motion.div
          whileHover={{ y: -3 }}
          className="glass-card rounded-3xl p-5 border border-amber-500/20 flex items-center justify-between shadow-lg"
        >
          <div className="flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-300/80">
              Longest Streak
            </span>
            <span className="text-3xl font-extrabold text-white mt-1">{longestStreak} Days</span>
            <span className="text-[11px] text-slate-400 mt-1">Personal record score</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-600/30 to-orange-600/30 border border-amber-500/30 text-amber-300 shadow-inner">
            <Flame className="w-6 h-6 animate-pulse-glow" />
          </div>
        </motion.div>

        {/* Card 3: Total Completed */}
        <motion.div
          whileHover={{ y: -3 }}
          className="glass-card rounded-3xl p-5 border border-emerald-500/20 flex items-center justify-between shadow-lg"
        >
          <div className="flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300/80">
              Total Check-ins
            </span>
            <span className="text-3xl font-extrabold text-white mt-1">{totalCompleted}</span>
            <span className="text-[11px] text-slate-400 mt-1">Completed habits all-time</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-emerald-600/30 to-teal-600/30 border border-emerald-500/30 text-emerald-300 shadow-inner">
            <Award className="w-6 h-6" />
          </div>
        </motion.div>
      </div>

      {/* 30-Day Daily Completions Chart */}
      <div className="glass-card rounded-3xl p-6 border border-white/10 shadow-xl flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">Daily Completions (Last 30 Days)</h3>
          </div>
          <span className="text-xs text-slate-400 bg-slate-900/80 px-3 py-1 rounded-full border border-white/10">
            Real-time Activity
          </span>
        </div>

        <div className="h-60 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A855F7" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#EC4899" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="label" stroke="#64748B" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748B" fontSize={11} tickLine={false} allowDecimals={false} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-slate-900/90 border border-purple-500/30 backdrop-blur-md px-3 py-2 rounded-xl text-xs shadow-2xl">
                        <p className="font-bold text-white">{data.label}</p>
                        <p className="text-purple-300">{data.completions} goals crushed</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="completions"
                stroke="#A855F7"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#chartGlow)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
