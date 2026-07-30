import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * GoalMascot Component: Handsome Modern Boy "Kai"
 * 
 * Props:
 * - isEmailFocused: boolean (eyes look rightwards towards email field)
 * - isPasswordFocused: boolean (eyelids close shut, hand scratches head)
 * - showPassword: boolean (peeks with one eye open + raised eyebrow)
 * - inputLength: number (pupil tracking offset)
 * - speechText: string (speech bubble message)
 * - hasError: boolean (concerned/confused expression)
 * - isSuccess: boolean (celebratory wink & thumbs up)
 * - color: string ('purple' | 'cyan' | 'coral' | 'emerald' | 'amber')
 * - hairColor: string ('dark' | 'brown' | 'blonde' | 'blue' | 'amber')
 * - accessory: string ('glasses' | 'cap' | 'crown' | 'party' | 'sparkles' | 'none')
 * - size: 'sm' | 'md' | 'lg' | 'xl'
 */
export default function GoalMascot({
  isEmailFocused = false,
  isPasswordFocused = false,
  showPassword = false,
  inputLength = 0,
  speechText = "Hey there! Let's crush some goals today!",
  hasError = false,
  isSuccess = false,
  color = 'purple',
  hairColor = 'dark',
  accessory = 'glasses',
  size = 'md',
  onClick,
}) {
  const [pupilX, setPupilX] = useState(0);
  const [showSpeech, setShowSpeech] = useState(true);

  // Auto-hide speech bubble after 4.5 seconds or on interaction
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSpeech(false);
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isEmailFocused || isPasswordFocused) {
      setShowSpeech(false);
    }
  }, [isEmailFocused, isPasswordFocused]);

  // Pupil calculation: if email focused, look rightwards towards form field (+8px)
  useEffect(() => {
    if (isEmailFocused) {
      const tracking = Math.min(Math.max((inputLength - 10) * 0.3, 0), 5);
      setPupilX(7 + tracking); // Looking rightwards towards the input card
    } else if (!isPasswordFocused) {
      setPupilX(0);
    }
  }, [inputLength, isEmailFocused, isPasswordFocused]);

  // Palette definitions
  const outfitThemes = {
    purple: { main: '#9333EA', alt: '#C084FC', glow: 'rgba(147, 51, 234, 0.25)' },
    cyan: { main: '#0284C7', alt: '#38BDF8', glow: 'rgba(2, 132, 199, 0.25)' },
    coral: { main: '#E11D48', alt: '#FB7185', glow: 'rgba(225, 29, 72, 0.25)' },
    emerald: { main: '#059669', alt: '#34D399', glow: 'rgba(5, 150, 105, 0.25)' },
    amber: { main: '#D97706', alt: '#FBBF24', glow: 'rgba(217, 119, 6, 0.25)' },
  };

  const hairThemes = {
    dark: '#1E293B',
    brown: '#582C12',
    blonde: '#D97706',
    blue: '#2563EB',
    amber: '#B45309',
  };

  const theme = outfitThemes[color] || outfitThemes.purple;
  const hair = hairThemes[hairColor] || hairThemes.dark;
  const skin = '#FDE68A'; // Warm natural skin tone

  const sizeMap = {
    sm: 'w-28 h-36',
    md: 'w-44 h-56',
    lg: 'w-56 h-72',
    xl: 'w-64 h-80',
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Speech Bubble with Auto-fade */}
      <AnimatePresence>
        {speechText && showSpeech && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="absolute -top-14 z-20 px-4 py-2 bg-white/95 backdrop-blur-md text-slate-900 text-xs sm:text-sm font-extrabold rounded-2xl border border-purple-200 shadow-xl max-w-[240px] text-center"
          >
            {speechText}
            {/* Arrow Pointer */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white/95" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* SVG Mascot Character: "Kai" */}
      <motion.div
        animate={
          isSuccess
            ? { y: [0, -18, 0], rotate: [0, -3, 3, 0] }
            : hasError
            ? { x: [-5, 5, -5, 5, 0] }
            : { y: [0, -4, 0] }
        }
        transition={
          isSuccess
            ? { repeat: Infinity, duration: 0.5 }
            : hasError
            ? { duration: 0.4 }
            : { repeat: Infinity, duration: 4.5, ease: 'easeInOut' }
        }
        className={`relative ${sizeMap[size] || sizeMap.md} cursor-pointer drop-shadow-xl`}
        onClick={onClick}
      >
        <svg viewBox="0 0 200 240" className="w-full h-full">
          <defs>
            <filter id="kaiGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor={theme.glow} />
            </filter>
            <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={theme.main} />
              <stop offset="100%" stopColor={theme.alt} />
            </linearGradient>
          </defs>

          {/* Shadow Base */}
          <ellipse cx="100" cy="225" rx="55" ry="10" fill="#CBD5E1" opacity="0.6" />

          {/* ============================================================ */}
          {/* BODY & CASUAL HOODIE OUTFIT */}
          {/* ============================================================ */}
          <g>
            {/* Shoulders / Torso */}
            <path
              d="M 40 160 Q 100 148 160 160 L 168 220 Q 100 228 32 220 Z"
              fill="url(#bodyGrad)"
              stroke="#334155"
              strokeWidth="2.5"
            />
            {/* Hoodie Collar Strings */}
            <path d="M 85 162 L 85 185" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M 115 162 L 115 185" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <circle cx="85" cy="187" r="3" fill="#FFFFFF" />
            <circle cx="115" cy="187" r="3" fill="#FFFFFF" />
            {/* Inner T-shirt Neckline */}
            <path d="M 75 160 Q 100 174 125 160" fill="none" stroke="#FFFFFF" strokeWidth="3" />
          </g>

          {/* ============================================================ */}
          {/* HEAD & NECK */}
          {/* ============================================================ */}
          <g>
            {/* Neck */}
            <rect x="84" y="140" width="32" height="24" rx="8" fill={skin} stroke="#334155" strokeWidth="2.5" />

            {/* Head Contour (Handsome Jawline) */}
            <path
              d="M 50 75 Q 50 140 100 145 Q 150 140 150 75 Q 150 35 100 35 Q 50 35 50 75 Z"
              fill={skin}
              stroke="#334155"
              strokeWidth="2.5"
            />

            {/* Ears */}
            <ellipse cx="48" cy="92" rx="7" ry="11" fill={skin} stroke="#334155" strokeWidth="2" />
            <ellipse cx="152" cy="92" rx="7" ry="11" fill={skin} stroke="#334155" strokeWidth="2" />

            {/* Cheeks Warm Blush */}
            <circle cx="68" cy="106" r="8" fill="#F43F5E" opacity="0.3" />
            <circle cx="132" cy="106" r="8" fill="#F43F5E" opacity="0.3" />

            {/* Nose (Subtle Modern Contour) */}
            <path d="M 98 94 Q 102 98 100 102" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* ============================================================ */}
          {/* EYEBROWS */}
          {/* ============================================================ */}
          <g>
            {/* Left Eyebrow */}
            <motion.path
              animate={{
                d: hasError
                  ? "M 66 74 Q 75 80 84 74" // Concerned slope
                  : showPassword
                  ? "M 66 66 Q 75 62 84 66" // Raised eyebrow when peeking!
                  : "M 66 70 Q 75 66 84 70",
              }}
              stroke={hair}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Right Eyebrow */}
            <motion.path
              animate={{
                d: hasError
                  ? "M 116 74 Q 125 80 134 74"
                  : "M 116 70 Q 125 66 134 70",
              }}
              stroke={hair}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* ============================================================ */}
          {/* EYES & EYELIDS (Driven by email/password focus states) */}
          {/* ============================================================ */}
          <g>
            {/* Left Eye Sockets */}
            <ellipse cx="75" cy="86" rx="11" ry="13" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
            {/* Right Eye Socket */}
            <ellipse cx="125" cy="86" rx="11" ry="13" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />

            {/* Left Pupil */}
            <motion.g animate={{ x: pupilX, y: isEmailFocused ? 2 : 0 }}>
              <ellipse cx="75" cy="86" rx="6" ry="8" fill="#1E293B" />
              <circle cx="77" cy="83" r="2.5" fill="#FFFFFF" />
            </motion.g>

            {/* Right Pupil */}
            <motion.g animate={{ x: pupilX, y: isEmailFocused ? 2 : 0 }}>
              <ellipse cx="125" cy="86" rx="6" ry="8" fill="#1E293B" />
              <circle cx="127" cy="83" r="2.5" fill="#FFFFFF" />
            </motion.g>

            {/* EYELIDS (Smooth closure on Password Focus / Peeking on Show Password) */}
            {/* Left Eyelid */}
            <motion.path
              animate={{
                d: isPasswordFocused && !showPassword
                  ? "M 63 86 Q 75 96 87 86 Z" // Fully Closed Lid
                  : isPasswordFocused && showPassword
                  ? "M 63 80 Q 75 88 87 80 Z" // Peeking Half-Open Lid!
                  : "M 63 73 Q 75 73 87 73 Z", // Open Lid
              }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              fill={skin}
              stroke="#334155"
              strokeWidth="2"
            />

            {/* Right Eyelid */}
            <motion.path
              animate={{
                d: isPasswordFocused
                  ? "M 113 86 Q 125 96 137 86 Z" // Closed Lid
                  : "M 113 73 Q 125 73 137 73 Z", // Open Lid
              }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              fill={skin}
              stroke="#334155"
              strokeWidth="2"
            />
          </g>

          {/* ============================================================ */}
          {/* MOUTH */}
          {/* ============================================================ */}
          <path
            d={
              hasError
                ? "M 88 122 Q 100 114 112 122" // Concerned curve
                : isSuccess
                ? "M 85 115 Q 100 132 115 115 Z" // Big happy open smile
                : isPasswordFocused && showPassword
                ? "M 88 116 Q 100 128 112 116" // Playful smile
                : "M 88 118 Q 100 125 112 118" // Friendly casual smile
            }
            fill={isSuccess ? "#F43F5E" : "none"}
            stroke="#334155"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* ============================================================ */}
          {/* STYLISH MODERN HAIR CUT */}
          {/* ============================================================ */}
          <g>
            <path
              d="M 46 72 C 42 32, 75 22, 100 22 C 130 22, 158 35, 154 75 C 146 55, 132 40, 110 42 C 90 44, 75 36, 46 72 Z"
              fill={hair}
              stroke="#1E293B"
              strokeWidth="1.5"
            />
            {/* Front Swoop Lock */}
            <path
              d="M 75 42 Q 95 32 120 46 Q 100 48 85 55 Z"
              fill={hair}
              opacity="0.9"
            />
          </g>

          {/* ============================================================ */}
          {/* HAND / ARM GESTURE (Scratching head on Password focus) */}
          {/* ============================================================ */}
          <motion.g
            animate={{
              y: isPasswordFocused ? -65 : 0,
              x: isPasswordFocused ? -30 : 0,
              rotate: isPasswordFocused ? 35 : 0,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            {/* Right Arm */}
            <path
              d="M 160 170 Q 180 190 175 210"
              fill="none"
              stroke={theme.main}
              strokeWidth="16"
              strokeLinecap="round"
            />
            {/* Right Hand */}
            <circle cx="175" cy="212" r="10" fill={skin} stroke="#334155" strokeWidth="2" />
          </motion.g>

          {/* Left Arm (Relaxed) */}
          <g>
            <path
              d="M 40 170 Q 20 190 25 210"
              fill="none"
              stroke={theme.main}
              strokeWidth="16"
              strokeLinecap="round"
            />
            <circle cx="25" cy="212" r="10" fill={skin} stroke="#334155" strokeWidth="2" />
          </g>

          {/* ============================================================ */}
          {/* ACCESSORIES */}
          {/* ============================================================ */}
          {accessory === 'glasses' && !isPasswordFocused && (
            <g transform="translate(60, 72)">
              <rect x="0" y="0" width="32" height="24" rx="6" fill="none" stroke="#0F172A" strokeWidth="3" />
              <rect x="48" y="0" width="32" height="24" rx="6" fill="none" stroke="#0F172A" strokeWidth="3" />
              <line x1="32" y1="10" x2="48" y2="10" stroke="#0F172A" strokeWidth="3" />
            </g>
          )}

          {accessory === 'cap' && (
            <g transform="translate(42, 10)">
              <path d="M 10 32 C 10 10, 100 10, 100 32 Z" fill="#0284C7" />
              <path d="M 0 32 Q 50 24 110 32 L 125 36 Q 50 36 0 32 Z" fill="#0369A1" />
            </g>
          )}

          {accessory === 'crown' && (
            <g transform="translate(68, 2)">
              <polygon points="0,25 12,5 32,18 52,5 64,25" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
              <circle cx="12" cy="5" r="3" fill="#EF4444" />
              <circle cx="32" cy="18" r="3" fill="#3B82F6" />
              <circle cx="52" cy="5" r="3" fill="#10B981" />
            </g>
          )}

          {accessory === 'party' && (
            <g transform="translate(75, -5)">
              <polygon points="25,5 0,40 50,40" fill="#EC4899" />
              <circle cx="25" cy="5" r="4" fill="#FDE047" />
            </g>
          )}

          {accessory === 'sparkles' && (
            <g>
              <path d="M 25,35 L 30,45 L 40,50 L 30,55 L 25,65 L 20,55 L 10,50 L 20,45 Z" fill="#FDE047" />
              <path d="M 165,45 L 170,52 L 178,55 L 170,58 L 165,65 L 160,58 L 152,55 L 160,52 Z" fill="#FDE047" />
            </g>
          )}
        </svg>
      </motion.div>
    </div>
  );
}
