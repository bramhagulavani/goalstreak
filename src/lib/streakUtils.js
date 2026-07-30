/**
 * Utility functions for streak calculations, month calendar grids, and stats.
 */

// Format Date as YYYY-MM-DD
export function formatDate(date) {
  const d = new Date(date);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

// Get array of all days in current month with status
export function getDaysInCurrentMonth(checkins = []) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-indexed
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = formatDate(now);

  const days = [];
  const checkinMap = new Map();

  checkins.forEach((c) => {
    if (c.completed) {
      checkinMap.set(c.date, true);
    }
  });

  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const dateStr = formatDate(dateObj);

    days.push({
      dayNumber: d,
      dateStr,
      isToday: dateStr === todayStr,
      isFuture: dateObj > now && dateStr !== todayStr,
      isCompleted: Boolean(checkinMap.get(dateStr)),
      dayOfWeek: dateObj.toLocaleDateString('en-US', { weekday: 'narrow' }),
    });
  }

  return days;
}

// Calculate current streak count for a list of checkins (dates format: YYYY-MM-DD)
export function calculateStreak(checkins = []) {
  const completedDates = new Set(
    checkins.filter((c) => c.completed).map((c) => c.date)
  );

  const todayStr = formatDate(new Date());
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = formatDate(yesterday);

  // Check if active streak starts today or yesterday
  let currentDate = new Date();
  if (!completedDates.has(todayStr)) {
    if (completedDates.has(yesterdayStr)) {
      currentDate = yesterday;
    } else {
      return 0;
    }
  }

  let streak = 0;
  while (true) {
    const dateStr = formatDate(currentDate);
    if (completedDates.has(dateStr)) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

// Calculate longest streak historically
export function calculateLongestStreak(checkins = []) {
  const completedDates = Array.from(
    new Set(checkins.filter((c) => c.completed).map((c) => c.date))
  ).sort();

  if (completedDates.length === 0) return 0;

  let maxStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < completedDates.length; i++) {
    const prev = new Date(completedDates[i - 1]);
    const curr = new Date(completedDates[i]);
    const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      currentStreak++;
      if (currentStreak > maxStreak) maxStreak = currentStreak;
    } else if (diffDays > 1) {
      currentStreak = 1;
    }
  }

  return maxStreak;
}

// Generate 30-day daily completions chart data for Recharts
export function generate30DayChartData(checkins = []) {
  const result = [];
  const now = new Date();

  // Create count per date
  const countsByDate = {};
  checkins.forEach((c) => {
    if (c.completed) {
      countsByDate[c.date] = (countsByDate[c.date] || 0) + 1;
    }
  });

  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(now.getDate() - i);
    const dateStr = formatDate(d);
    const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    result.push({
      dateStr,
      label,
      completions: countsByDate[dateStr] || 0,
    });
  }

  return result;
}

// Calculate total overall completion % for current month across all active goals
export function calculateMonthlyCompletionRate(goals = [], checkins = []) {
  if (goals.length === 0) return 0;

  const daysSoFar = new Date().getDate();
  const totalPossible = goals.length * daysSoFar;

  const currentMonthPrefix = formatDate(new Date()).slice(0, 7); // YYYY-MM
  const completedThisMonth = checkins.filter(
    (c) => c.completed && c.date.startsWith(currentMonthPrefix)
  ).length;

  if (totalPossible === 0) return 0;
  return Math.min(100, Math.round((completedThisMonth / totalPossible) * 100));
}
