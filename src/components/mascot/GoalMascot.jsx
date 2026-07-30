import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * GoalMascot Component: Cute Abstract Companion "Sparky" (Cosmic Star-Fox / Blob)
 * 
 * Props:
 * - isEmailFocused: boolean (eyes/pupils shift rightwards to track email field)
 * - isPasswordFocused: boolean (paws move up to fully cover eyes)
 * - showPassword: boolean (paws part slightly to peek through)
 * - inputLength: number (pupil tracking offset)
 * - speechText: string (speech bubble message)
 * - hasError: boolean (concerned brow/ear droop & gentle shake)
 * - isSuccess: boolean (celebratory bounce & wave)
 * - color: string ('purple' | 'cyan' | 'coral' | 'emerald' | 'amber')
 * - accessory: string ('crown' | 'shades' | 'party' | 'sparkles' | 'none')
 * - size: 'sm' | 'md' | 'lg' | 'xl'
 */
export default function GoalMascot({
  isEmailFocused = false,
  isPasswordFocused = false,
  showPassword = false,
  inputLength = 0,
  speechText = "Hello! Ready to crush your goals?",
  hasError = false,
  isSuccess = false,
  color = 'purple',
  accessory = 'crown',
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

  // Pupil offset math: shift rightwards towards email field when focused
  useEffect(() => {
    if (isEmailFocused) {
      const tracking = Math.min(Math.max((inputLength - 10) * 0.35, 0), 6);
      setPupilX(7 + tracking);
    } else if (!isPasswordFocused) {
      setPupilX(0);
    }
  }, [inputLength, isEmailFocused, isPasswordFocused]);

  // Soft Abstract Color Themes (Soft colored linework, no pure black)
  const colorGradients = {
    purple: { bodyStart: '#A855F7', bodyEnd: '#7C3AED', dark: '#6D28D9', cheeks: '#EC4899', belly: '#FAF5FF' },
    cyan: { bodyStart: '#06B6D4', bodyEnd: '#0284C7', dark: '#0369A1', cheeks: '#38BDF8', belly: '#F0F9FF' },
    coral: { bodyStart: '#F43F5E', bodyEnd: '#E11D48', dark: '#BE123C', cheeks: '#FB7185', belly: '#FFF1F2' },
    emerald: { bodyStart: '#10B981', bodyEnd: '#059669', dark: '#047857', cheeks: '#34D399', belly: '#ECFDF5' },
    amber: { bodyStart: '#F59E0B', bodyEnd: '#D97706', dark: '#B45309', cheeks: '#FBBF24', belly: '#FFFBEB' },
  };

  const theme = colorGradients[color] || colorGradients.purple;

  const sizeMap = {
    sm: 'w-28 h-28',
    md: 'w-44 h-44',
    lg: 'w-56 h-56',
    xl: 'w-64 h-64',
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
            className="absolute -top-14 z-20 px-4 py-2 bg-white/95 backdrop-blur-md text-slate-800 text-xs sm:text-sm font-extrabold rounded-2xl border border-purple-100 shadow-xl max-w-[240px] text-center"
          >
            {speechText}
            {/* Arrow Pointer */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white/95" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* SVG Abstract Mascot Character: Sparky (Cosmic Star-Fox / Blob) */}
      <motion.div
        animate={
          isSuccess
            ? { y: [0, -18, 0], rotate: [0, -3, 3, 0] }
            : hasError
            ? { x: [-6, 6, -6, 6, 0], rotate: [0, -4, 4, 0] }
            : { y: [0, -5, 0] }
        }
        transition={
          isSuccess
            ? { repeat: Infinity, duration: 0.55 }
            : hasError
            ? { duration: 0.45 }
            : { repeat: Infinity, duration: 4.5, ease: 'easeInOut' }
        }
        className={`relative ${sizeMap[size] || sizeMap.md} cursor-pointer drop-shadow-lg`}
        onClick={onClick}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <linearGradient id={`sparkyGrad-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.bodyStart} />
              <stop offset="100%" stopColor={theme.bodyEnd} />
            </linearGradient>

            <linearGradient id="eyeShine" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
          </defs>

          {/* Floor Shadow Base */}
          <ellipse cx="100" cy="182" rx="52" ry="9" fill="#CBD5E1" opacity="0.45" />

          {/* ============================================================ */}
          {/* ABSTRACT EARS (Cute Star-Fox Curved Ears) */}
          {/* ============================================================ */}
          <g>
            {/* Left Ear */}
            <motion.path
              animate={{
                rotate: hasError ? -12 : 0,
              }}
              d="M 45 65 C 20 20, 50 15, 68 45 Z"
              fill={`url(#sparkyGrad-${color})`}
            />
            <path d="M 48 60 C 32 30, 50 25, 62 48 Z" fill={theme.cheeks} opacity="0.4" />

            {/* Right Ear */}
            <motion.path
              animate={{
                rotate: hasError ? 12 : 0,
              }}
              d="M 155 65 C 180 20, 150 15, 132 45 Z"
              fill={`url(#sparkyGrad-${color})`}
            />
            <path d="M 152 60 C 168 30, 150 25, 138 48 Z" fill={theme.cheeks} opacity="0.4" />
          </g>

          {/* ============================================================ */}
          {/* ABSTRACT MAIN BODY (Cute Rounded Blob Shape) */}
          {/* ============================================================ */}
          <path
            d="M 100 32 C 152 32, 172 65, 172 115 C 172 165, 142 178, 100 178 C 58 178, 28 165, 28 115 C 28 65, 48 32, 100 32 Z"
            fill={`url(#sparkyGrad-${color})`}
          />

          {/* Soft Belly Patch */}
          <ellipse cx="100" cy="128" rx="42" ry="32" fill={theme.belly} opacity="0.9" />

          {/* Cheeks Warm Blush */}
          <circle cx="62" cy="116" r="9" fill={theme.cheeks} opacity="0.5" />
          <circle cx="138" cy="116" r="9" fill={theme.cheeks} opacity="0.5" />

          {/* ============================================================ */}
          {/* EYES & PUPILS (Hidden when Password Focused) */}
          {/* ============================================================ */}
          <g>
            {/* Left Eye Socket */}
            <ellipse cx="72" cy="92" rx="14" ry="17" fill="#2D2D3A" />
            {/* Right Eye Socket */}
            <ellipse cx="128" cy="92" rx="14" ry="17" fill="#2D2D3A" />

            {/* Left Pupil (Tracks Email Focus) */}
            <motion.g animate={{ x: pupilX, y: isEmailFocused ? 2 : 0 }}>
              <ellipse cx="72" cy="92" rx="8" ry="10" fill="url(#eyeShine)" />
              <circle cx="75" cy="87" r="3.5" fill="#FFFFFF" />
            </motion.g>

            {/* Right Pupil (Tracks Email Focus) */}
            <motion.g animate={{ x: pupilX, y: isEmailFocused ? 2 : 0 }}>
              <ellipse cx="128" cy="92" rx="8" ry="10" fill="url(#eyeShine)" />
              <circle cx="131" cy="87" r="3.5" fill="#FFFFFF" />
            </motion.g>

            {/* EYELIDS (Smooth closure on Password Focus / Peeking on Show Password) */}
            {/* Left Eyelid */}
            <motion.path
              animate={{
                d: isPasswordFocused && !showPassword
                  ? "M 58 92 Q 72 104 86 92 Z" // Fully Closed Lid
                  : isPasswordFocused && showPassword
                  ? "M 58 84 Q 72 94 86 84 Z" // Peeking Half-Open Lid!
                  : "M 58 75 Q 72 75 86 75 Z", // Open Lid
              }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              fill={`url(#sparkyGrad-${color})`}
            />

            {/* Right Eyelid */}
            <motion.path
              animate={{
                d: isPasswordFocused
                  ? "M 114 92 Q 128 104 142 92 Z" // Closed Lid
                  : "M 114 75 Q 128 75 142 75 Z", // Open Lid
              }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              fill={`url(#sparkyGrad-${color})`}
            />
          </g>

          {/* ============================================================ */}
          {/* MOUTH */}
          {/* ============================================================ */}
          <path
            d={
              hasError
                ? "M 88 122 Q 100 114 112 122" // Worried curve
                : isSuccess
                ? "M 86 116 Q 100 134 114 116 Z" // Open happy smile
                : isPasswordFocused && showPassword
                ? "M 88 116 Q 100 128 112 116" // Playful smile
                : "M 88 116 Q 100 126 112 116" // Cute warm smile
            }
            fill={isSuccess ? "#FB7185" : "none"}
            stroke="#2D2D3A"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* ============================================================ */}
          {/* ANATOMICALLY ATTACHED PAWS / ARMS */}
          {/* 
            Idle: Resting on sides of body.
            Password Focus: BOTH paws move up and FULLY COVER EYES!
            Show Password Toggle: Paws part slightly to peek through!
            Success: One paw waves/raises up!
          */}
          {/* ============================================================ */}

          {/* LEFT PAW */}
          <motion.g
            animate={
              isPasswordFocused
                ? showPassword
                  ? { x: -12, y: -24 } // Paws part slightly when peeking!
                  : { x: 0, y: -24 } // Fully covering left eye (x:72, y:92)
                : isSuccess
                ? { y: [0, -8, 0] }
                : { x: 0, y: 0 }
            }
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          >
            {/* Left Arm Path anchored to Left Shoulder (36, 125) */}
            <path
              d={
                isPasswordFocused
                  ? "M 38 125 Q 30 92 68 92"
                  : "M 36 125 C 32 135 44 148 48 138 C 50 128 40 120 36 125"
              }
              fill={`url(#sparkyGrad-${color})`}
            />
            {/* Left Paw Oval */}
            {isPasswordFocused && (
              <ellipse cx="68" cy="92" rx="16" ry="13" fill={`url(#sparkyGrad-${color})`} stroke={theme.dark} strokeWidth="1" />
            )}
          </motion.g>

          {/* RIGHT PAW */}
          <motion.g
            animate={
              isPasswordFocused
                ? { x: 0, y: -24 } // Fully covering right eye (x:128, y:92)
                : isSuccess
                ? { x: 10, y: -30, rotate: -20 } // Waving up!
                : { x: 0, y: 0 }
            }
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          >
            {/* Right Arm Path anchored to Right Shoulder (164, 125) */}
            <path
              d={
                isPasswordFocused
                  ? "M 162 125 Q 170 92 132 92"
                  : isSuccess
                  ? "M 162 125 Q 185 95 170 80"
                  : "M 164 125 C 168 135 156 148 152 138 C 150 128 160 120 164 125"
              }
              fill={`url(#sparkyGrad-${color})`}
            />
            {/* Right Paw Oval */}
            {isPasswordFocused ? (
              <ellipse cx="132" cy="92" rx="16" ry="13" fill={`url(#sparkyGrad-${color})`} stroke={theme.dark} strokeWidth="1" />
            ) : isSuccess ? (
              <circle cx="170" cy="80" r="9" fill={`url(#sparkyGrad-${color})`} />
            ) : null}
          </motion.g>

          {/* ============================================================ */}
          {/* ACCESSORIES */}
          {/* ============================================================ */}
          {accessory === 'crown' && (
            <g transform="translate(68, 8)">
              <polygon points="0,25 12,5 32,18 52,5 64,25" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
              <circle cx="12" cy="5" r="3" fill="#EF4444" />
              <circle cx="32" cy="18" r="3" fill="#3B82F6" />
              <circle cx="52" cy="5" r="3" fill="#10B981" />
            </g>
          )}

          {accessory === 'shades' && !isPasswordFocused && (
            <g transform="translate(50, 78)">
              <path d="M 0 5 Q 25 -5 50 5 Q 75 -5 100 5 L 95 25 Q 75 35 50 22 Q 25 35 5 25 Z" fill="#0F172A" />
              <line x1="10" y1="10" x2="35" y2="20" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />
              <line x1="60" y1="10" x2="85" y2="20" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />
            </g>
          )}

          {accessory === 'party' && (
            <g transform="translate(75, 2)">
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
