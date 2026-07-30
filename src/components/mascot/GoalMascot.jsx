import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * GoalMascot Component: "Sparky"
 * 
 * Props:
 * - isPasswordFocused: boolean (triggers paws covering eyes)
 * - showPassword: boolean (causes mascot to peek through paws)
 * - inputLength: number (causes eyes to track input left-to-right)
 * - speechText: string (speech bubble content)
 * - color: string ('purple' | 'cyan' | 'pink' | 'emerald' | 'amber')
 * - accessory: string ('crown' | 'shades' | 'party' | 'sparkles' | 'none')
 * - size: 'sm' | 'md' | 'lg' | 'xl'
 */
export default function GoalMascot({
  isPasswordFocused = false,
  showPassword = false,
  inputLength = 0,
  speechText = "Hello! Ready to crush your goals?",
  color = 'purple',
  accessory = 'crown',
  size = 'md',
  onClick,
}) {
  const [pupilX, setPupilX] = useState(0);

  // Eye-tracking calculation based on typing length
  useEffect(() => {
    if (!isPasswordFocused) {
      // Map input length (0 to 30) to pupil offset (-5 to +5 px)
      const offset = Math.min(Math.max((inputLength - 10) * 0.4, -6), 6);
      setPupilX(offset);
    }
  }, [inputLength, isPasswordFocused]);

  // Color mappings for body gradient & glow
  const colorGradients = {
    purple: { bodyStart: '#A855F7', bodyEnd: '#7C3AED', glow: 'rgba(168, 85, 247, 0.4)', cheeks: '#EC4899' },
    cyan: { bodyStart: '#06B6D4', bodyEnd: '#0284C7', glow: 'rgba(6, 182, 212, 0.4)', cheeks: '#38BDF8' },
    pink: { bodyStart: '#F43F5E', bodyEnd: '#E11D48', glow: 'rgba(244, 63, 94, 0.4)', cheeks: '#FB7185' },
    emerald: { bodyStart: '#10B981', bodyEnd: '#059669', glow: 'rgba(16, 185, 129, 0.4)', cheeks: '#34D399' },
    amber: { bodyStart: '#F59E0B', bodyEnd: '#D97706', glow: 'rgba(245, 158, 11, 0.4)', cheeks: '#FBBF24' },
  };

  const theme = colorGradients[color] || colorGradients.purple;

  // Scale size
  const sizeMap = {
    sm: 'w-24 h-24',
    md: 'w-36 h-36',
    lg: 'w-48 h-48',
    xl: 'w-64 h-64',
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none group">
      {/* Speech Bubble */}
      {speechText && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="absolute -top-14 z-20 px-4 py-2 bg-slate-900/90 backdrop-blur-md text-white text-xs md:text-sm font-semibold rounded-2xl border border-purple-500/30 shadow-xl max-w-[220px] text-center"
        >
          {speechText}
          {/* Arrow */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-slate-900/90" />
        </motion.div>
      )}

      {/* SVG Mascot Character */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
        className={`relative ${sizeMap[size] || sizeMap.md} cursor-pointer`}
        onClick={onClick}
      >
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full filter drop-shadow-2xl"
          style={{ filter: `drop-shadow(0 10px 20px ${theme.glow})` }}
        >
          <defs>
            <linearGradient id={`mascotGrad-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.bodyStart} />
              <stop offset="100%" stopColor={theme.bodyEnd} />
            </linearGradient>

            <linearGradient id="eyeShine" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>

            <radialGradient id="bellyGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Sparkles / Background Accents */}
          {accessory === 'sparkles' && (
            <g className="animate-pulse">
              <path d="M 30,30 L 35,40 L 45,45 L 35,50 L 30,60 L 25,50 L 15,45 L 25,40 Z" fill="#FDE047" opacity="0.8" />
              <path d="M 170,40 L 173,46 L 180,48 L 173,50 L 170,56 L 167,50 L 160,48 L 167,46 Z" fill="#FDE047" opacity="0.8" />
            </g>
          )}

          {/* Main Body - Cute Soft Blob */}
          <path
            d="M 100 25 C 150 25 175 60 175 110 C 175 160 145 180 100 180 C 55 180 25 160 25 110 C 25 60 50 25 100 25 Z"
            fill={`url(#mascotGrad-${color})`}
          />

          {/* Belly Soft Highlight */}
          <ellipse cx="100" cy="125" rx="45" ry="35" fill="url(#bellyGlow)" />

          {/* Cheeks */}
          <circle cx="65" cy="115" r="9" fill={theme.cheeks} opacity="0.5" />
          <circle cx="135" cy="115" r="9" fill={theme.cheeks} opacity="0.5" />

          {/* Cute Mouth */}
          <path
            d={isPasswordFocused ? "M 90 120 Q 100 115 110 120" : "M 88 116 Q 100 130 112 116"}
            fill="none"
            stroke="#1E1B4B"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Eyes Group */}
          <g>
            {/* Left Eye Socket */}
            <ellipse cx="70" cy="90" rx="16" ry="20" fill="#1E1B4B" />
            {/* Right Eye Socket */}
            <ellipse cx="130" cy="90" rx="16" ry="20" fill="#1E1B4B" />

            {/* Left Pupil (Moves with pupilX unless covering eyes) */}
            <motion.ellipse
              animate={{
                cx: 70 + pupilX,
                cy: isPasswordFocused ? 88 : 90,
                ry: isPasswordFocused && !showPassword ? 2 : 12,
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              rx="9"
              fill="url(#eyeShine)"
            />
            {/* Left Eye Glint */}
            <circle cx={73 + pupilX} cy="85" r="3.5" fill="#FFFFFF" />

            {/* Right Pupil */}
            <motion.ellipse
              animate={{
                cx: 130 + pupilX,
                cy: isPasswordFocused ? 88 : 90,
                ry: isPasswordFocused && !showPassword ? 2 : 12,
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              rx="9"
              fill="url(#eyeShine)"
            />
            {/* Right Eye Glint */}
            <circle cx={133 + pupilX} cy="85" r="3.5" fill="#FFFFFF" />
          </g>

          {/* Paws / Hands */}
          {/* Left Paw */}
          <motion.path
            animate={{
              d: isPasswordFocused
                ? showPassword
                  ? "M 45 105 C 55 90 65 75 75 75 C 85 75 80 90 70 110" // Peeking
                  : "M 40 110 C 50 80 65 65 78 72 C 85 78 75 105 60 120" // Fully Covering
                : "M 30 120 C 35 125 45 135 48 125 C 50 115 40 110 30 120", // Relaxed
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            fill={`url(#mascotGrad-${color})`}
            stroke="#1E1B4B"
            strokeWidth="2.5"
          />

          {/* Right Paw */}
          <motion.path
            animate={{
              d: isPasswordFocused
                ? showPassword
                  ? "M 155 105 C 145 90 135 75 125 75 C 115 75 120 90 130 110" // Peeking
                  : "M 160 110 C 150 80 135 65 122 72 C 115 78 125 105 140 120" // Fully Covering
                : "M 170 120 C 165 125 155 135 152 125 C 150 115 160 110 170 120", // Relaxed
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            fill={`url(#mascotGrad-${color})`}
            stroke="#1E1B4B"
            strokeWidth="2.5"
          />

          {/* ACCESSORIES */}
          {/* Crown */}
          {accessory === 'crown' && (
            <g transform="translate(68, 0)">
              <polygon points="0,35 12,15 32,28 52,15 64,35" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
              <circle cx="12" cy="15" r="3" fill="#EF4444" />
              <circle cx="32" cy="28" r="3" fill="#3B82F6" />
              <circle cx="52" cy="15" r="3" fill="#10B981" />
            </g>
          )}

          {/* Cool Sunglasses */}
          {accessory === 'shades' && !isPasswordFocused && (
            <g transform="translate(50, 75)">
              <path d="M 0 5 Q 25 -5 50 5 Q 75 -5 100 5 L 95 25 Q 75 35 50 22 Q 25 35 5 25 Z" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
              <line x1="10" y1="10" x2="35" y2="20" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />
              <line x1="60" y1="10" x2="85" y2="20" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />
            </g>
          )}

          {/* Party Hat */}
          {accessory === 'party' && (
            <g transform="translate(75, -5)">
              <polygon points="25,5 0,45 50,45" fill="#EC4899" />
              <circle cx="25" cy="5" r="5" fill="#FDE047" />
              <line x1="5" y1="35" x2="45" y2="35" stroke="#38BDF8" strokeWidth="4" strokeDasharray="6,4" />
            </g>
          )}
        </svg>
      </motion.div>
    </div>
  );
}
