import React from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Flame, TrendingUp, CheckCircle2, Award } from 'lucide-react';
import {
  calculateMonthlyCompletionRate,
  calculateLongestStreak,
  generate30DayChartData,
} from '../../lib/streakUtils';

// Helper component for animated Circular Progress Ring
function CircularRing({ percent = 0, size = 120, strokeWidth = 10, strokeGradientId, gradientColors, label, sublabel, icon: Icon }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <defs>
            <linearGradient id={strokeGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={gradientColors[0]} />
              <stop offset="100%" stopColor={gradientColors[1]} />
            </linearGradient>
          </defs>
          {/* Background Track Circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(226, 232, 240, 0.6)"
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Animated Progress Circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={`url(#${strokeGradientId})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          {Icon && <Icon className="w-4 h-4 text-purple-600 mb-0.5" />}
          <span className="text-xl font-extrabold text-slate-900 leading-none">{percent}%</span>
        </div>
      </div>

      <div className="flex flex-col items-center text-center">
        <span className="text-xs font-bold text-slate-800 tracking-tight">{label}</span>
        {sublabel && <span className="text-[10px] text-slate-500 font-semibold">{sublabel}</span>}
      </div>
    </div>
  );
}

export default function ProgressTracker({ goals = [], checkins = [] }) {
  const completionRate = calculateMonthlyCompletionRate(goals, checkins);
  const longestStreak = calculateLongestStreak(checkins);
  const totalCompleted = checkins.filter((c) => c.completed).length;
  const chartData = generate30DayChartData(checkins);

  // Secondary ring percentage mappings
  const maxStreakTarget = 30;
  const streakPercent = Math.min(100, Math.round((longestStreak / maxStreakTarget) * 100));

  const totalTarget = 50;
  const totalPercent = Math.min(100, Math.round((totalCompleted / totalTarget) * 100));

  return (
    <div className="flex flex-col gap-6">
      {/* Top Section: Circular Progress Rings Row */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/90 shadow-xl flex flex-col md:flex-row items-center justify-around gap-8">
        {/* Large Primary Circular Ring */}
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="relative flex items-center justify-center w-36 h-36">
            <svg width={144} height={144} className="transform -rotate-90">
              <defs>
                <linearGradient id="primaryRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9333EA" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
              </defs>
              <circle cx={72} cy={72} r={58} stroke="rgba(226, 232, 240, 0.7)" strokeWidth={12} fill="none" />
              <motion.circle
                cx={72}
                cy={72}
                r={58}
                stroke="url(#primaryRingGrad)"
                strokeWidth={12}
                strokeLinecap="round"
                fill="none"
                strokeDasharray={2 * Math.PI * 58}
                initial={{ strokeDashoffset: 2 * Math.PI * 58 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 58 - (completionRate / 100) * (2 * Math.PI * 58) }}
                transition={{ duration: 1.4, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <TrendingUp className="w-5 h-5 text-purple-600 mb-1" />
              <span className="text-3xl font-extrabold text-slate-900">{completionRate}%</span>
            </div>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-sm font-extrabold text-slate-900">Monthly Completion</span>
            <span className="text-xs text-slate-500 font-semibold">Across all active habits</span>
          </div>
        </div>

        <div className="hidden md:block w-px h-32 bg-slate-200/80" />

        {/* Secondary Circular Rings Row */}
        <div className="flex items-center justify-center gap-8 sm:gap-12">
          {/* Ring 2: Longest Streak */}
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="relative flex items-center justify-center w-24 h-24">
              <svg width={96} height={96} className="transform -rotate-90">
                <defs>
                  <linearGradient id="streakRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </linearGradient>
                </defs>
                <circle cx={48} cy={48} r={38} stroke="rgba(226, 232, 240, 0.7)" strokeWidth={8} fill="none" />
                <motion.circle
                  cx={48}
                  cy={48}
                  r={38}
                  stroke="url(#streakRingGrad)"
                  strokeWidth={8}
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={2 * Math.PI * 38}
                  initial={{ strokeDashoffset: 2 * Math.PI * 38 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 38 - (streakPercent / 100) * (2 * Math.PI * 38) }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <Flame className="w-4 h-4 text-amber-500 mb-0.5" />
                <span className="text-base font-extrabold text-slate-900">{longestStreak}d</span>
              </div>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-xs font-bold text-slate-900">Longest Streak</span>
              <span className="text-[10px] text-slate-500 font-semibold">Best record score</span>
            </div>
          </div>

          {/* Ring 3: Total Check-ins */}
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="relative flex items-center justify-center w-24 h-24">
              <svg width={96} height={96} className="transform -rotate-90">
                <defs>
                  <linearGradient id="checkinRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#0D9488" />
                  </linearGradient>
                </defs>
                <circle cx={48} cy={48} r={38} stroke="rgba(226, 232, 240, 0.7)" strokeWidth={8} fill="none" />
                <motion.circle
                  cx={48}
                  cy={48}
                  r={38}
                  stroke="url(#checkinRingGrad)"
                  strokeWidth={8}
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={2 * Math.PI * 38}
                  initial={{ strokeDashoffset: 2 * Math.PI * 38 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 38 - (totalPercent / 100) * (2 * Math.PI * 38) }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <Award className="w-4 h-4 text-emerald-600 mb-0.5" />
                <span className="text-base font-extrabold text-slate-900">{totalCompleted}</span>
              </div>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-xs font-bold text-slate-900">Total Check-ins</span>
              <span className="text-[10px] text-slate-500 font-semibold">Habits completed</span>
            </div>
          </div>
        </div>
      </div>

      {/* 30-Day Daily Completions Chart */}
      <div className="glass-card rounded-3xl p-6 border border-white/90 shadow-xl flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-purple-600" />
            <h3 className="text-base font-extrabold text-slate-900">Daily Activity Trend (Last 30 Days)</h3>
          </div>
          <span className="text-xs font-bold text-purple-700 bg-purple-100/80 px-3 py-1 rounded-full border border-purple-200">
            Real-time Activity
          </span>
        </div>

        <div className="h-56 w-full pt-2">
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
