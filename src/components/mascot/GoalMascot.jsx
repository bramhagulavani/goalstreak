import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * GoalMascot Component: Humanized Cartoon Duo "Leo & Maya"
 * 
 * Props:
 * - isPasswordFocused: boolean (triggers both characters covering eyes)
 * - showPassword: boolean (causes both characters to peek / uncover happy)
 * - inputLength: number (eye pupil tracking offset)
 * - speechText: string (speech bubble message)
 * - hasError: boolean (concerned brow/head tilt)
 * - isSuccess: boolean (celebratory jump/high-five)
 * - c1Color: string (Leo outfit/theme color)
 * - c1Accessory: string (Leo accessory)
 * - c2Color: string (Maya outfit/theme color)
 * - c2Accessory: string (Maya accessory)
 * - size: 'sm' | 'md' | 'lg' | 'xl'
 */
export default function GoalMascot({
  isPasswordFocused = false,
  showPassword = false,
  inputLength = 0,
  speechText = "Hey there! Let's crush some goals today!",
  hasError = false,
  isSuccess = false,
  c1Color = 'purple',
  c1Accessory = 'crown',
  c2Color = 'pink',
  c2Accessory = 'shades',
  size = 'md',
  onClick,
}) {
  const [pupilX, setPupilX] = useState(0);

  // Eye pupil offset mapping
  useEffect(() => {
    if (!isPasswordFocused) {
      const offset = Math.min(Math.max((inputLength - 10) * 0.4, -6), 6);
      setPupilX(offset);
    }
  }, [inputLength, isPasswordFocused]);

  // Color mappings
  const themeMap = {
    purple: { primary: '#9333EA', secondary: '#C084FC', skin: '#FED7AA', hair: '#475569' },
    cyan: { primary: '#0284C7', secondary: '#38BDF8', skin: '#FDE68A', hair: '#334155' },
    emerald: { primary: '#059669', secondary: '#34D399', skin: '#FED7AA', hair: '#78350F' },
    amber: { primary: '#D97706', secondary: '#FBBF24', skin: '#FEF08A', hair: '#1E293B' },
    coral: { primary: '#E11D48', secondary: '#FB7185', skin: '#FED7AA', hair: '#581C87' },
    pink: { primary: '#DB2777', secondary: '#F472B6', skin: '#FDE68A', hair: '#881337' },
    mint: { primary: '#0D9488', secondary: '#2DD4BF', skin: '#FED7AA', hair: '#134E4A' },
    peach: { primary: '#EA580C', secondary: '#FB923C', skin: '#FEF08A', hair: '#451A03' },
  };

  const t1 = themeMap[c1Color] || themeMap.purple;
  const t2 = themeMap[c2Color] || themeMap.pink;

  const sizeMap = {
    sm: 'w-36 h-28',
    md: 'w-60 h-44',
    lg: 'w-72 h-56',
    xl: 'w-88 h-64',
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Speech Bubble */}
      {speechText && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="absolute -top-12 sm:-top-14 z-20 px-4 py-2 bg-white/95 backdrop-blur-md text-slate-800 text-xs sm:text-sm font-bold rounded-2xl border border-purple-200 shadow-xl max-w-[240px] text-center"
        >
          {speechText}
          {/* Arrow Pointer */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white/95" />
        </motion.div>
      )}

      {/* SVG Cartoon Duo Container */}
      <motion.div
        animate={
          isSuccess
            ? { y: [0, -16, 0] }
            : hasError
            ? { x: [-4, 4, -4, 4, 0] }
            : { y: [0, -5, 0] }
        }
        transition={
          isSuccess
            ? { repeat: Infinity, duration: 0.6 }
            : hasError
            ? { duration: 0.4 }
            : { repeat: Infinity, duration: 4, ease: 'easeInOut' }
        }
        className={`relative ${sizeMap[size] || sizeMap.md} cursor-pointer drop-shadow-xl`}
        onClick={onClick}
      >
        <svg viewBox="0 0 320 200" className="w-full h-full">
          <defs>
            {/* Soft Shadow Filter */}
            <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#94A3B8" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* ============================================================ */}
          {/* CHARACTER 1: LEO (Left) */}
          {/* ============================================================ */}
          <g transform="translate(40, 30)">
            {/* Leo Shadow */}
            <ellipse cx="60" cy="155" rx="40" ry="10" fill="#CBD5E1" opacity="0.5" />

            {/* Leo Body / Outfit */}
            <path d="M 30 110 Q 60 100 90 110 L 95 155 Q 60 160 25 155 Z" fill={t1.primary} />
            <path d="M 48 110 L 60 130 L 72 110 Z" fill="#FFFFFF" /> {/* Shirt Collar */}

            {/* Leo Head */}
            <rect x="30" y="45" width="60" height="65" rx="28" fill={t1.skin} stroke="#475569" strokeWidth="2.5" />

            {/* Leo Hair (Short Chibi Cut) */}
            <path
              d="M 28 55 C 28 25, 92 25, 92 55 C 80 40, 70 50, 60 42 C 50 50, 40 40, 28 55 Z"
              fill={t1.hair}
            />

            {/* Leo Cheeks */}
            <circle cx="42" cy="85" r="5" fill="#F43F5E" opacity="0.4" />
            <circle cx="78" cy="85" r="5" fill="#F43F5E" opacity="0.4" />

            {/* Leo Brows */}
            <motion.path
              animate={{
                d: hasError
                  ? "M 40 68 Q 46 72 52 68" // Concerned brow
                  : "M 40 65 Q 46 62 52 65",
              }}
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <motion.path
              animate={{
                d: hasError
                  ? "M 68 68 Q 74 72 80 68" // Concerned brow
                  : "M 68 65 Q 74 62 80 65",
              }}
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Leo Eyes Group */}
            <g>
              {/* Left Eye */}
              <ellipse cx="46" cy="74" rx="8" ry={isPasswordFocused && !showPassword ? "2" : "10"} fill="#1E293B" />
              <motion.circle
                animate={{ cx: 46 + pupilX }}
                transition={{ type: 'spring', stiffness: 350 }}
                cy="72"
                r="3"
                fill="#FFFFFF"
              />

              {/* Right Eye */}
              <ellipse cx="74" cy="74" rx="8" ry={isPasswordFocused && !showPassword ? "2" : "10"} fill="#1E293B" />
              <motion.circle
                animate={{ cx: 74 + pupilX }}
                transition={{ type: 'spring', stiffness: 350 }}
                cy="72"
                r="3"
                fill="#FFFFFF"
              />
            </g>

            {/* Leo Mouth */}
            <path
              d={
                hasError
                  ? "M 52 94 Q 60 88 68 94" // Sad/surprised
                  : isPasswordFocused && showPassword
                  ? "M 50 90 Q 60 102 70 90" // Happy open mouth
                  : "M 52 90 Q 60 98 68 90" // Smile
              }
              fill={isPasswordFocused && showPassword ? "#F43F5E" : "none"}
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Leo Hands / Covering Eyes */}
            <motion.g
              animate={{
                y: isPasswordFocused ? (showPassword ? -8 : -18) : 0,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {/* Left Hand */}
              <circle
                cx={isPasswordFocused ? 46 : 24}
                cy={isPasswordFocused ? 76 : 125}
                r="9"
                fill={t1.skin}
                stroke="#1E293B"
                strokeWidth="2"
              />
              {/* Right Hand */}
              <circle
                cx={isPasswordFocused ? 74 : 96}
                cy={isPasswordFocused ? 76 : 125}
                r="9"
                fill={t1.skin}
                stroke="#1E293B"
                strokeWidth="2"
              />
            </motion.g>

            {/* Leo Accessory */}
            {c1Accessory === 'crown' && (
              <polygon points="40,25 48,10 60,20 72,10 80,25" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
            )}
            {c1Accessory === 'shades' && !isPasswordFocused && (
              <path d="M 36 68 Q 60 62 84 68 L 80 80 Q 60 88 40 80 Z" fill="#0F172A" />
            )}
            {c1Accessory === 'party' && (
              <polygon points="60,2 45,30 75,30" fill="#EC4899" />
            )}
            {c1Accessory === 'sparkles' && (
              <path d="M 20,20 L 25,30 L 35,35 L 25,40 L 20,50 L 15,40 L 5,35 L 15,30 Z" fill="#FDE047" />
            )}
          </g>


          {/* ============================================================ */}
          {/* CHARACTER 2: MAYA (Right) */}
          {/* ============================================================ */}
          <g transform="translate(160, 30)">
            {/* Maya Shadow */}
            <ellipse cx="60" cy="155" rx="40" ry="10" fill="#CBD5E1" opacity="0.5" />

            {/* Maya Body / Dress */}
            <path d="M 30 110 Q 60 100 90 110 L 98 155 Q 60 162 22 155 Z" fill={t2.primary} />
            <path d="M 45 110 L 60 125 L 75 110 Z" fill={t2.secondary} /> {/* Dress Trim */}

            {/* Maya Hair Space Buns */}
            <circle cx="28" cy="40" r="14" fill={t2.hair} />
            <circle cx="92" cy="40" r="14" fill={t2.hair} />

            {/* Maya Head */}
            <rect x="30" y="45" width="60" height="65" rx="28" fill={t2.skin} stroke="#475569" strokeWidth="2.5" />

            {/* Maya Bangs */}
            <path
              d="M 30 55 Q 60 70 90 55 Q 75 42 60 48 Q 45 42 30 55 Z"
              fill={t2.hair}
            />

            {/* Maya Cheeks */}
            <circle cx="42" cy="85" r="6" fill="#FB7185" opacity="0.5" />
            <circle cx="78" cy="85" r="6" fill="#FB7185" opacity="0.5" />

            {/* Maya Brows */}
            <motion.path
              animate={{
                d: hasError
                  ? "M 40 68 Q 46 72 52 68"
                  : "M 40 64 Q 46 61 52 64",
              }}
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <motion.path
              animate={{
                d: hasError
                  ? "M 68 68 Q 74 72 80 68"
                  : "M 68 64 Q 74 61 80 64",
              }}
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Maya Eyes Group */}
            <g>
              {/* Left Eye */}
              <ellipse cx="46" cy="74" rx="8" ry={isPasswordFocused && !showPassword ? "2" : "10"} fill="#1E293B" />
              <motion.circle
                animate={{ cx: 46 + pupilX }}
                transition={{ type: 'spring', stiffness: 350 }}
                cy="72"
                r="3"
                fill="#FFFFFF"
              />

              {/* Right Eye */}
              <ellipse cx="74" cy="74" rx="8" ry={isPasswordFocused && !showPassword ? "2" : "10"} fill="#1E293B" />
              <motion.circle
                animate={{ cx: 74 + pupilX }}
                transition={{ type: 'spring', stiffness: 350 }}
                cy="72"
                r="3"
                fill="#FFFFFF"
              />
            </g>

            {/* Maya Mouth */}
            <path
              d={
                hasError
                  ? "M 52 94 Q 60 88 68 94"
                  : isPasswordFocused && showPassword
                  ? "M 50 90 Q 60 102 70 90"
                  : "M 52 90 Q 60 98 68 90"
              }
              fill={isPasswordFocused && showPassword ? "#F43F5E" : "none"}
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Maya Hands / Covering Eyes */}
            <motion.g
              animate={{
                y: isPasswordFocused ? (showPassword ? -8 : -18) : 0,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {/* Left Hand */}
              <circle
                cx={isPasswordFocused ? 46 : 24}
                cy={isPasswordFocused ? 76 : 125}
                r="8.5"
                fill={t2.skin}
                stroke="#1E293B"
                strokeWidth="2"
              />
              {/* Right Hand */}
              <circle
                cx={isPasswordFocused ? 74 : 96}
                cy={isPasswordFocused ? 76 : 125}
                r="8.5"
                fill={t2.skin}
                stroke="#1E293B"
                strokeWidth="2"
              />
            </motion.g>

            {/* Maya Accessory */}
            {c2Accessory === 'crown' && (
              <polygon points="40,25 48,10 60,20 72,10 80,25" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
            )}
            {c2Accessory === 'shades' && !isPasswordFocused && (
              <path d="M 36 68 Q 60 62 84 68 L 80 80 Q 60 88 40 80 Z" fill="#0F172A" />
            )}
            {c2Accessory === 'party' && (
              <polygon points="60,2 45,30 75,30" fill="#38BDF8" />
            )}
            {c2Accessory === 'sparkles' && (
              <path d="M 90,20 L 95,30 L 105,35 L 95,40 L 90,50 L 85,40 L 75,35 L 85,30 Z" fill="#FDE047" />
            )}
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
