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
          className="glass-card rounded-3xl p-5 border border-purple-200/80 flex items-center justify-between shadow-md"
        >
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
              This Month Rate
            </span>
            <span className="text-3xl font-extrabold text-slate-900 mt-1">{completionRate}%</span>
            <span className="text-[11px] text-slate-500 font-medium mt-1">Across active goals</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-purple-100/80 border border-purple-200 text-purple-700 shadow-xs">
            <TrendingUp className="w-6 h-6" />
          </div>
        </motion.div>

        {/* Card 2: Longest Streak */}
        <motion.div
          whileHover={{ y: -3 }}
          className="glass-card rounded-3xl p-5 border border-amber-200/80 flex items-center justify-between shadow-md"
        >
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Longest Streak
            </span>
            <span className="text-3xl font-extrabold text-slate-900 mt-1">{longestStreak} Days</span>
            <span className="text-[11px] text-slate-500 font-medium mt-1">Personal record score</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-amber-100/80 border border-amber-200 text-amber-700 shadow-xs">
            <Flame className="w-6 h-6 animate-pulse-glow" />
          </div>
        </motion.div>

        {/* Card 3: Total Completed */}
        <motion.div
          whileHover={{ y: -3 }}
          className="glass-card rounded-3xl p-5 border border-emerald-200/80 flex items-center justify-between shadow-md"
        >
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Total Check-ins
            </span>
            <span className="text-3xl font-extrabold text-slate-900 mt-1">{totalCompleted}</span>
            <span className="text-[11px] text-slate-500 font-medium mt-1">Completed habits all-time</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-emerald-100/80 border border-emerald-200 text-emerald-700 shadow-xs">
            <Award className="w-6 h-6" />
          </div>
        </motion.div>
      </div>

      {/* 30-Day Daily Completions Chart */}
      <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-lg flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-purple-600" />
            <h3 className="text-base font-bold text-slate-900">Daily Completions (Last 30 Days)</h3>
          </div>
          <span className="text-xs font-bold text-purple-700 bg-purple-100/80 px-3 py-1 rounded-full border border-purple-200">
            Real-time Activity
          </span>
        </div>

        <div className="h-60 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="chartGlowLight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9333EA" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#EC4899" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(203, 213, 225, 0.4)" />
              <XAxis dataKey="label" stroke="#64748B" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748B" fontSize={11} tickLine={false} allowDecimals={false} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white/95 border border-purple-200 backdrop-blur-md px-3.5 py-2 rounded-xl text-xs shadow-xl">
                        <p className="font-bold text-slate-900">{data.label}</p>
                        <p className="text-purple-700 font-semibold">{data.completions} goals crushed</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="completions"
                stroke="#9333EA"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#chartGlowLight)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
