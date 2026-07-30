import { formatDate } from './streakUtils';

// Helper to generate past dates
function getPastDateStr(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return formatDate(d);
}

export const INITIAL_MOCK_USER = {
  id: 'demo-user-123',
  email: 'sparky@goalstreak.app',
  user_metadata: {
    display_name: 'Alex Streak Master',
  },
  created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
};

export const INITIAL_MOCK_PROFILE = {
  id: 'demo-user-123',
  display_name: 'Alex Streak Master',
  mascot_color: 'purple',
  mascot_accessory: 'crown',
  created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
};

export const INITIAL_MOCK_GOALS = [
  {
    id: 'goal-1',
    user_id: 'demo-user-123',
    title: 'Drink 2.5L Water Daily',
    category: 'Health',
    target_date: null,
    created_at: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'goal-2',
    user_id: 'demo-user-123',
    title: 'Read 15 Pages of a Book',
    category: 'Learning',
    target_date: null,
    created_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'goal-3',
    user_id: 'demo-user-123',
    title: '15-Min Morning Mindfulness',
    category: 'Mindfulness',
    target_date: null,
    created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'goal-4',
    user_id: 'demo-user-123',
    title: 'Focus Deep Work Session (2h)',
    category: 'Productivity',
    target_date: null,
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Generate checkins for the last 20 days with high completion rate
export const INITIAL_MOCK_CHECKINS = (() => {
  const checkins = [];
  const goalIds = ['goal-1', 'goal-2', 'goal-3', 'goal-4'];

  for (let daysAgo = 0; daysAgo < 25; daysAgo++) {
    const dateStr = getPastDateStr(daysAgo);
    goalIds.forEach((goalId, idx) => {
      // Simulate realistic habits: high completion for water & reading
      const isCompleted = Math.random() > 0.15 || (daysAgo <= 5 && idx % 2 === 0);
      if (isCompleted) {
        checkins.push({
          id: `checkin-${goalId}-${dateStr}`,
          goal_id: goalId,
          user_id: 'demo-user-123',
          date: dateStr,
          completed: true,
          created_at: new Date().toISOString(),
        });
      }
    });
  }

  return checkins;
})();

export const SUGGESTED_GOALS_LIST = [
  { title: 'Drink 2L Water 💧', category: 'Health' },
  { title: 'Read 10 Pages 📚', category: 'Learning' },
  { title: '10-Minute Walk 🏃‍♂️', category: 'Health' },
  { title: 'Meditate 5 Min 🧘‍♀️', category: 'Mindfulness' },
  { title: 'No Phone After 10 PM 📱', category: 'Productivity' },
  { title: 'Write 3 Gratitudes ✍️', category: 'Mindfulness' },
  { title: 'Learn 5 New Words 🔤', category: 'Learning' },
  { title: '30 Push-ups / Stretch 🏋️', category: 'Health' },
];
