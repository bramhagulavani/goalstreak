import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Kai - Exact SVG Source of Truth Mascot Component for GoalStreak
 * 
 * SVG ViewBox: 0 0 400 450
 * Outline stroke color: Dark Purple (#3B0764)
 * 
 * Props:
 * - isEmailFocused: boolean (eyes glance toward email field)
 * - isPasswordFocused: boolean (hands raise to cover eyes)
 * - showPassword: boolean (right hand parts slightly to peek)
 * - inputLength: number (pupil shift magnitude)
 * - speechText: string (speech bubble text)
 * - hasError: boolean (ears droop, sad frown, body shake)
 * - isSuccess: boolean (jump bounce, big smile, streak flame pulse)
 * - isCheckedOff: boolean (spin / happy bounce)
 * - isMilestone: boolean (100+ day streak indicator)
 * - streakDays: number | streakCount: number (Evolution Tier 1..365+)
 * - color: 'lavender' | 'mint' | 'coral' | 'peach' | 'sky blue' | 'yellow'
 * - accessory: 'none' | 'flower' | 'headphones' | 'graduation cap' | 'leaf' | 'crown' | 'wizard hat' | 'halo'
 * - faceAccessory: 'none' | 'glasses' | 'sunglasses'
 * - effect: 'none' | 'sparkles' | 'stars' | 'tiny hearts' | 'tiny clouds'
 * - size: 'sm' | 'md' | 'lg' | 'xl'
 */
export default function GoalMascot({
  isEmailFocused = false,
  isPasswordFocused = false,
  showPassword = false,
  inputLength = 0,
  speechText = "Hi! I'm Kai! Ready to crush your goals?",
  hasError = false,
  isSuccess = false,
  isCheckedOff = false,
  isMilestone = false,
  streakDays = 0,
  streakCount = 0,
  color = 'lavender',
  accessory = 'none',
  faceAccessory = 'none',
  effect = 'none',
  size = 'md',
  onClick,
}) {
  const [showSpeech, setShowSpeech] = useState(true);
  const [isBlinking, setIsBlinking] = useState(false);

  const effectiveStreak = Math.max(streakDays, streakCount);

  // Periodic Eye Blink Loop (every 4-6 seconds)
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 4500);
    return () => clearInterval(blinkInterval);
  }, []);

  // Speech bubble auto-fade
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSpeech(false);
    }, 4500);
    return () => clearTimeout(timer);
  }, [speechText]);

  useEffect(() => {
    if (isEmailFocused || isPasswordFocused) {
      setShowSpeech(false);
    }
  }, [isEmailFocused, isPasswordFocused]);

  // Body Gradient Palette Definitions
  const colorGradients = {
    lavender: { stop0: '#F3E8FF', stop60: '#D8B4FE', stop100: '#C084FC', flame: '#FFB7B2' },
    mint: { stop0: '#ECFDF5', stop60: '#A7F3D0', stop100: '#34D399', flame: '#6EE7B7' },
    coral: { stop0: '#FFF1F2', stop60: '#FECDD3', stop100: '#FB7185', flame: '#FDA4AF' },
    peach: { stop0: '#FFF7ED', stop60: '#FFEDD5', stop100: '#FDBA74', flame: '#FCA5A5' },
    'sky blue': { stop0: '#F0F9FF', stop60: '#BAE6FD', stop100: '#38BDF8', flame: '#7DD3FC' },
    yellow: { stop0: '#FEFCE8', stop60: '#FEF08A', stop100: '#FDE047', flame: '#FCA5A5' },
  };

  const theme = colorGradients[color] || colorGradients.lavender;

  // Size mapping
  const sizeMap = {
    sm: 'w-28 h-32',
    md: 'w-44 h-48',
    lg: 'w-56 h-64',
    xl: 'w-72 h-80',
  };

  // Active head accessory (Supports explicit selection or 100+ day streak crown)
  const effectiveHeadAccessory =
    accessory !== 'none'
      ? accessory
      : effectiveStreak >= 100 || isMilestone
      ? 'crown'
      : 'none';

  // Evolution Tier Configurations for streakFlame
  const isTier1 = effectiveStreak < 7; // Day 1-6
  const isTier2 = effectiveStreak >= 7 && effectiveStreak < 30; // Day 7-29
  const isTier3 = effectiveStreak >= 30 && effectiveStreak < 100; // Day 30-99
  const isTier4 = effectiveStreak >= 100 && effectiveStreak < 365; // Day 100-364
  const isTier5 = effectiveStreak >= 365; // Day 365+

  // Hand Position Math on Password Focus & Peek
  const getHandTransform = (isRightHand) => {
    if (isPasswordFocused) {
      if (showPassword && isRightHand) {
        // Right hand parts slightly so right eye peeks
        return { x: -45, y: -18 };
      }
      // Fully covering eyes
      return isRightHand ? { x: -85, y: -40 } : { x: 85, y: -40 };
    }
    if (isSuccess || isCheckedOff) {
      return isRightHand ? { x: 10, y: -20 } : { x: -10, y: -20 };
    }
    return { x: 0, y: 0 };
  };

  // Pupil Offset Math on Email Focus
  const pupilOffsetX = isEmailFocused ? Math.min(4 + inputLength * 0.25, 8) : 0;
  const pupilOffsetY = isEmailFocused ? 2 : 0;

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Speech Bubble */}
      <AnimatePresence>
        {speechText && showSpeech && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className="absolute -top-14 z-30 px-4 py-2 bg-white/95 backdrop-blur-md text-slate-900 text-xs sm:text-sm font-extrabold rounded-2xl border border-purple-200 shadow-xl max-w-[260px] text-center"
          >
            {speechText}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white/95" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Mascot Container */}
      <motion.div
        animate={
          hasError
            ? { x: [-8, 8, -8, 8, 0] }
            : isCheckedOff
            ? { rotate: [0, 360], y: [0, -20, 0] }
            : isSuccess
            ? { y: [0, -28, 0] }
            : {}
        }
        transition={
          hasError
            ? { duration: 0.45 }
            : isCheckedOff
            ? { duration: 0.7, ease: 'easeInOut' }
            : isSuccess
            ? { type: 'spring', stiffness: 300, damping: 15 }
            : {}
        }
        className={`relative ${sizeMap[size] || sizeMap.md} cursor-pointer select-none`}
        onClick={onClick}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" className="w-full h-full overflow-visible">
          <defs>
            {/* Custom Body Gradient */}
            <linearGradient id={`bodyGradient-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.stop0} />
              <stop offset="60%" stopColor={theme.stop60} />
              <stop offset="100%" stopColor={theme.stop100} />
            </linearGradient>

            {/* Glass Reflection Highlight */}
            <linearGradient id="glassHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            {/* Shifting Gradient for Day 365+ Legendary Flame */}
            <linearGradient id="legendaryFlameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFB7B2" />
              <stop offset="50%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>

            {/* Soft Shadow Filter */}
            <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="8" />
              <feOffset dx="0" dy="12" result="offsetblur" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.15" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Soft Glow Filter for Day 30+ Streak Flame */}
            <filter id="flameGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComponentTransfer in="blur">
                <feFuncA type="linear" slope="0.8" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ============================================================ */}
          {/* GROUND SHADOW ELLIPSE */}
          {/* ============================================================ */}
          <motion.ellipse
            cx="200"
            cy="390"
            rx="65"
            ry="12"
            fill="#3B0764"
            opacity="0.12"
            animate={{
              rx: isSuccess ? [65, 45, 65] : [65, 52, 65],
              opacity: isSuccess ? [0.12, 0.05, 0.12] : [0.12, 0.06, 0.12],
            }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          />

          {/* ============================================================ */}
          {/* MAIN CHARACTER GROUP (Filter Soft Shadow + 3s Floating Loop) */}
          {/* ============================================================ */}
          <motion.g
            filter="url(#softShadow)"
            animate={{
              y: isSuccess ? [0, -20, 0] : [0, -14, 0],
            }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          >
            {/* LEFT EAR */}
            <motion.path
              id="leftEar"
              d="M 125 100 C 110 70, 130 40, 145 65 C 155 80, 140 110, 125 100 Z"
              fill={`url(#bodyGradient-${color})`}
              stroke="#3B0764"
              strokeWidth="6"
              strokeLinejoin="round"
              animate={hasError ? { rotate: -16, y: 4 } : { rotate: 0, y: 0 }}
              style={{ transformOrigin: '135px 85px' }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            />

            {/* RIGHT EAR */}
            <motion.path
              id="rightEar"
              d="M 275 100 C 290 70, 270 40, 255 65 C 245 80, 260 110, 275 100 Z"
              fill={`url(#bodyGradient-${color})`}
              stroke="#3B0764"
              strokeWidth="6"
              strokeLinejoin="round"
              animate={hasError ? { rotate: 16, y: 4 } : { rotate: 0, y: 0 }}
              style={{ transformOrigin: '265px 85px' }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            />

            {/* MAIN BODY PATH */}
            <motion.path
              id="body"
              d="M 200 110 C 270 110, 310 160, 310 230 C 310 310, 260 340, 200 340 C 140 340, 90 310, 90 230 C 90 160, 130 110, 200 110 Z"
              fill={`url(#bodyGradient-${color})`}
              stroke="#3B0764"
              strokeWidth="7"
              strokeLinecap="round"
            />

            {/* GLASS REFLECTION HIGHLIGHT */}
            <path
              id="glassHighlight"
              d="M 125 150 C 150 125, 230 125, 270 155"
              fill="none"
              stroke="url(#glassHighlight)"
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* CHEEKS BLUSH */}
            <ellipse id="leftCheek" cx="145" cy="235" rx="16" ry="10" fill="#FFB7B2" opacity="0.8" />
            <ellipse id="rightCheek" cx="255" cy="235" rx="16" ry="10" fill="#FFB7B2" opacity="0.8" />

            {/* ============================================================ */}
            {/* EYES & PUPILS */}
            {/* ============================================================ */}

            {/* LEFT EYE GROUP */}
            <motion.g
              id="leftEye"
              animate={{
                scaleY: isBlinking ? 0.1 : isPasswordFocused ? 0.35 : 1,
              }}
              style={{ transformOrigin: '165px 205px' }}
              transition={{ duration: isBlinking ? 0.1 : 0.2 }}
            >
              {/* Left Eye Socket */}
              <ellipse cx="165" cy="205" rx="16" ry="22" fill="#2E1A47" />

              {/* Left Pupil White Highlights (shift right on email focus) */}
              <motion.g animate={{ x: pupilOffsetX, y: pupilOffsetY }}>
                <circle cx="160" cy="195" r="7" fill="#FFFFFF" />
                <circle cx="170" cy="215" r="3" fill="#FFFFFF" />
              </motion.g>
            </motion.g>

            {/* RIGHT EYE GROUP */}
            <motion.g
              id="rightEye"
              animate={{
                scaleY: isBlinking ? 0.1 : isPasswordFocused && !showPassword ? 0.35 : 1,
              }}
              style={{ transformOrigin: '235px 205px' }}
              transition={{ duration: isBlinking ? 0.1 : 0.2 }}
            >
              {/* Right Eye Socket */}
              <ellipse cx="235" cy="205" rx="16" ry="22" fill="#2E1A47" />

              {/* Right Pupil White Highlights (shift right on email focus) */}
              <motion.g animate={{ x: pupilOffsetX, y: pupilOffsetY }}>
                <circle cx="230" cy="195" r="7" fill="#FFFFFF" />
                <circle cx="240" cy="215" r="3" fill="#FFFFFF" />
              </motion.g>
            </motion.g>

            {/* ============================================================ */}
            {/* MOUTH PATH */}
            {/* ============================================================ */}
            <motion.path
              id="mouth"
              animate={{
                d: hasError
                  ? "M 193 234 Q 200 226 207 234" // Sad Frown
                  : isSuccess || isCheckedOff
                  ? "M 190 226 Q 200 242 210 226 Z" // Big Open Smile
                  : isPasswordFocused && showPassword
                  ? "M 193 228 Q 200 234 207 228" // Playful Smile
                  : "M 193 228 Q 200 236 207 228", // Normal Smile
                fill: isSuccess || isCheckedOff ? "#FFB7B2" : "none",
              }}
              stroke="#2E1A47"
              strokeWidth="5"
              strokeLinecap="round"
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            />

            {/* ============================================================ */}
            {/* HANDS (Animate up/inward on password focus, part on peek) */}
            {/* ============================================================ */}

            {/* LEFT HAND */}
            <motion.circle
              id="leftHand"
              cx="80"
              cy="245"
              r="16"
              fill="#E9D5FF"
              stroke="#3B0764"
              strokeWidth="6"
              animate={getHandTransform(false)}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            />

            {/* RIGHT HAND */}
            <motion.circle
              id="rightHand"
              cx="320"
              cy="245"
              r="16"
              fill="#E9D5FF"
              stroke="#3B0764"
              strokeWidth="6"
              animate={getHandTransform(true)}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            />

            {/* ============================================================ */}
            {/* STREAK FLAME (5 Evolution Tiers) */}
            {/* ============================================================ */}
            <motion.path
              id="streakFlame"
              d="M 200 85 C 190 65, 200 50, 205 45 C 210 55, 215 65, 200 85 Z"
              fill={isTier5 ? "url(#legendaryFlameGrad)" : theme.flame}
              stroke="#3B0764"
              strokeWidth="4"
              style={{ transformOrigin: '200px 85px' }}
              filter={isTier3 || isTier4 || isTier5 ? "url(#flameGlow)" : "none"}
              animate={
                isTier1
                  ? { opacity: 0.4, scale: 0.85 }
                  : isTier2
                  ? { opacity: 1, scale: [1, 1.08, 1] }
                  : isTier3
                  ? { opacity: 1, scale: [1, 1.15, 1] }
                  : isTier4
                  ? { opacity: 1, scale: [1.2, 1.32, 1.2] }
                  : { opacity: 1, scale: [1.25, 1.4, 1.25], rotate: [0, -5, 5, 0] }
              }
              transition={{
                repeat: Infinity,
                duration: isTier5 ? 1.8 : 2.5,
                ease: 'easeInOut',
              }}
            />

            {/* Sparkle Particles Orbiting Flame for Tier 4 & Tier 5 (Day 100+) */}
            {(isTier4 || isTier5) && (
              <g>
                <motion.circle
                  cx="186"
                  cy="50"
                  r="3"
                  fill="#FDE047"
                  animate={{ y: [0, -6, 0], opacity: [0.6, 1, 0.6] }}
                  transition={{ repeat: Infinity, duration: 1.8 }}
                />
                <motion.circle
                  cx="220"
                  cy="45"
                  r="2.5"
                  fill="#38BDF8"
                  animate={{ y: [0, -8, 0], opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2.2, delay: 0.3 }}
                />
              </g>
            )}

            {/* ============================================================ */}
            {/* OVERLAY CUSTOMIZER ACCESSORIES */}
            {/* ============================================================ */}
            {faceAccessory === 'glasses' && !isPasswordFocused && (
              <g transform="translate(132, 185)">
                <circle cx="33" cy="20" r="20" fill="none" stroke="#3B0764" strokeWidth="4" />
                <circle cx="103" cy="20" r="20" fill="none" stroke="#3B0764" strokeWidth="4" />
                <line x1="53" y1="20" x2="83" y2="20" stroke="#3B0764" strokeWidth="4" />
              </g>
            )}

            {faceAccessory === 'sunglasses' && !isPasswordFocused && (
              <g transform="translate(125, 182)">
                <path d="M 0 6 Q 38 -5 75 6 Q 112 -5 150 6 L 140 32 Q 112 44 75 28 Q 38 44 10 32 Z" fill="#3B0764" />
                <line x1="16" y1="12" x2="55" y2="25" stroke="#FFFFFF" strokeWidth="3" opacity="0.7" />
                <line x1="90" y1="12" x2="130" y2="25" stroke="#FFFFFF" strokeWidth="3" opacity="0.7" />
              </g>
            )}

            {effectiveHeadAccessory === 'flower' && (
              <g transform="translate(135, 75)">
                {[0, 72, 144, 216, 288].map((deg) => (
                  <ellipse key={deg} cx="16" cy="16" rx="10" ry="6" fill="#F472B6" transform={`rotate(${deg} 16 16)`} />
                ))}
                <circle cx="16" cy="16" r="7" fill="#FDE047" stroke="#3B0764" strokeWidth="1.5" />
              </g>
            )}

            {effectiveHeadAccessory === 'headphones' && (
              <g transform="translate(80, 100)">
                <path d="M 20 100 C 20 20, 220 20, 220 100" fill="none" stroke="#3B0764" strokeWidth="8" strokeLinecap="round" />
                <rect x="5" y="85" width="25" height="35" rx="12" fill="#F43F5E" stroke="#3B0764" strokeWidth="3" />
                <rect x="210" y="85" width="25" height="35" rx="12" fill="#F43F5E" stroke="#3B0764" strokeWidth="3" />
              </g>
            )}

            {effectiveHeadAccessory === 'crown' && (
              <g transform="translate(155, 60)">
                <polygon points="0,32 18,8 45,24 72,8 90,32" fill="#FBBF24" stroke="#3B0764" strokeWidth="3" />
                <circle cx="18" cy="8" r="4" fill="#EF4444" />
                <circle cx="45" cy="24" r="4" fill="#3B82F6" />
                <circle cx="72" cy="8" r="4" fill="#10B981" />
              </g>
            )}

            {effectiveHeadAccessory === 'halo' && (
              <g transform="translate(135, 60)">
                <ellipse cx="65" cy="15" rx="55" ry="12" fill="none" stroke="#FBBF24" strokeWidth="5" opacity="0.95" />
              </g>
            )}

            {/* ============================================================ */}
            {/* PARTICLE EFFECTS */}
            {/* ============================================================ */}
            {effect === 'sparkles' && (
              <g>
                <motion.path
                  animate={{ y: [0, -12, 0], opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  d="M 60 160 L 66 175 L 81 181 L 66 187 L 60 202 L 54 187 L 39 181 L 54 175 Z"
                  fill="#FBBF24"
                />
                <motion.path
                  animate={{ y: [0, -14, 0], opacity: [0.6, 1, 0.6] }}
                  transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
                  d="M 330 170 L 336 182 L 348 188 L 336 194 L 330 206 L 324 194 L 312 188 L 324 182 Z"
                  fill="#38BDF8"
                />
              </g>
            )}

            {effect === 'tiny hearts' && (
              <g>
                <motion.path
                  animate={{ y: [-4, -16, -4], opacity: [0.6, 1, 0.6] }}
                  transition={{ repeat: Infinity, duration: 2.2 }}
                  d="M 65 190 C 65 182 55 174 46 182 C 37 174 27 182 27 190 C 27 202 46 212 46 212 C 46 212 65 202 65 190 Z"
                  fill="#FB7185"
                />
                <motion.path
                  animate={{ y: [-2, -18, -2], opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2.7, delay: 0.4 }}
                  d="M 365 200 C 365 192 355 184 346 192 C 337 184 327 192 327 200 C 327 212 346 222 346 222 C 346 222 365 212 365 200 Z"
                  fill="#F472B6"
                />
              </g>
            )}

            {effect === 'tiny clouds' && (
              <g>
                <motion.path
                  animate={{ x: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                  d="M 40 200 C 30 200 24 192 32 184 C 32 176 44 172 52 178 C 60 170 76 174 76 184 C 84 184 88 194 80 200 Z"
                  fill="#FFFFFF"
                  opacity="0.85"
                />
                <motion.path
                  animate={{ x: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                  d="M 310 210 C 300 210 294 202 302 194 C 302 186 314 182 322 188 C 330 180 346 184 346 194 C 354 194 358 204 350 210 Z"
                  fill="#FFFFFF"
                  opacity="0.85"
                />
              </g>
            )}
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}



