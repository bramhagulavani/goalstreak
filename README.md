# 🚀 GoalStreak — Playful Daily Goal Check-In Tracker

GoalStreak is a daily goal check-in tracker featuring an original SVG humanized companion mascot duo ("Leo & Maya"), a warm pastel glassmorphism aesthetic, GitHub-style monthly check-in contribution matrices, Recharts streak analytics, and Supabase integration.

---

## ✨ Features

- **Warm Pastel Light Theme**:
  - Soft cream, blush pink, light lavender, and mint gradients blending softly across the app.
  - Light mode glassmorphism with high text contrast (`slate-900`) and vibrant accents.
- **Interactive Companion Mascot Duo ("Leo & Maya")**:
  - Two humanized chibi characters standing side-by-side.
  - Eyes dynamically track username/email input cursor.
  - Both characters cover eyes when password input is focused, and peek playfully when password visibility is toggled.
  - Form error reactions (sympathetic/concerned expression + shake animation).
  - Celebratory jump & confetti bursts on login success or habit check-ins.
  - Per-character customization in the **Mascot Customizer Studio** (choose outfit colors & accessories independently for Leo and Maya).
- **GitHub-Style Contribution Grid**:
  - Month view calendar grid for each habit goal.
  - Instant toggle with checkmark pop-in animation and confetti explosions on completion!
- **Progress Tracker & Recharts Analytics**:
  - Real-time 30-day daily completion trend chart.
  - Overall monthly completion %, longest streak score, and total check-in statistics.
- **Suggested Habit Goals Carousel**:
  - One-click quick-add pills ("Drink 2L Water", "Read 10 Pages", "10-Min Walk", "Meditate 5 Min", "No Phone After 10 PM").
- **Supabase Auth & Database (with Instant Demo Mode)**:
  - Built for Supabase (Auth + Postgres).
  - Out-of-the-box **Demo Mode** with LocalStorage persistence so the app can be tested instantly without setup.

---

## 🛠️ Tech Stack

- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS + Light Warm Pastel Glassmorphism Design System
- **Animations**: Framer Motion + `canvas-confetti`
- **Charts**: Recharts
- **Backend & Auth**: Supabase (`@supabase/supabase-js`)
- **Icons**: Lucide React

---

## 📦 Setup & Local Development

### 1. Clone & Install Dependencies

```bash
cd goalstreak
npm install
```

### 2. Environment Variables Setup

Create a `.env` file in the root directory (based on `.env.example`):

```env
VITE_SUPABASE_URL=https://your-supabase-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_your_anon_publishable_key_here
```

> **Note on Supabase Key Format**: `VITE_SUPABASE_ANON_KEY` supports Supabase's publishable key format (`sb_publishable_xxxxx...`). Treat it as a safe browser drop-in replacement.

### 3. Database Schema Setup

Copy and execute the contents of `schema.sql` inside your Supabase **SQL Editor**. This creates the `profiles`, `goals`, and `checkins` tables with Row Level Security (RLS) policies enabled.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser!

---

## 📜 License

MIT License — Feel free to customize and level up your habits!
