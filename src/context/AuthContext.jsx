import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import {
  INITIAL_MOCK_USER,
  INITIAL_MOCK_PROFILE,
  INITIAL_MOCK_GOALS,
  INITIAL_MOCK_CHECKINS,
} from '../lib/mockData';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [loading, setLoading] = useState(true);

  // App goals & checkins state (works both with Supabase and in Demo mode)
  const [goals, setGoals] = useState([]);
  const [checkins, setCheckins] = useState([]);

  // Initialize Auth state
  useEffect(() => {
    let mounted = true;

    async function initAuth() {
      if (isSupabaseConfigured && supabase) {
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user && mounted) {
            setUser(session.user);
            await fetchUserProfile(session.user.id);
            await fetchUserGoalsAndCheckins(session.user.id);
          } else {
            // Default to demo session if Supabase has no active user
            loadDemoMode();
          }

          // Listen for auth changes
          const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (_event, session) => {
              if (session?.user) {
                setUser(session.user);
                setIsDemoMode(false);
                await fetchUserProfile(session.user.id);
                await fetchUserGoalsAndCheckins(session.user.id);
              } else {
                setUser(null);
                setProfile(null);
              }
            }
          );

          return () => subscription.unsubscribe();
        } catch (err) {
          console.warn('Supabase auth error, falling back to Demo Mode:', err);
          loadDemoMode();
        } finally {
          if (mounted) setLoading(false);
        }
      } else {
        // Supabase not configured -> direct Demo Mode
        loadDemoMode();
        if (mounted) setLoading(false);
      }
    }

    initAuth();

    return () => {
      mounted = false;
    };
  }, []);

  function loadDemoMode() {
    setIsDemoMode(true);
    setUser(INITIAL_MOCK_USER);

    // Load persisted local storage or fallback to mock
    const savedProfile = localStorage.getItem('gs_demo_profile');
    setProfile(savedProfile ? JSON.parse(savedProfile) : INITIAL_MOCK_PROFILE);

    const savedGoals = localStorage.getItem('gs_demo_goals');
    setGoals(savedGoals ? JSON.parse(savedGoals) : INITIAL_MOCK_GOALS);

    const savedCheckins = localStorage.getItem('gs_demo_checkins');
    setCheckins(savedCheckins ? JSON.parse(savedCheckins) : INITIAL_MOCK_CHECKINS);
  }

  // Persist demo mode changes to local storage
  useEffect(() => {
    if (isDemoMode) {
      if (profile) localStorage.setItem('gs_demo_profile', JSON.stringify(profile));
      if (goals) localStorage.setItem('gs_demo_goals', JSON.stringify(goals));
      if (checkins) localStorage.setItem('gs_demo_checkins', JSON.stringify(checkins));
    }
  }, [isDemoMode, profile, goals, checkins]);

  // Fetch profile from Supabase
  async function fetchUserProfile(userId) {
    if (!supabase) return;
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching profile:', error);
      }
      if (data) {
        setProfile(data);
      } else {
        // Fallback default profile
        setProfile({ id: userId, display_name: user?.email?.split('@')[0] || 'Goal Crusher', mascot_color: 'purple', mascot_accessory: 'crown' });
      }
    } catch (e) {
      console.error(e);
    }
  }

  // Fetch Goals & Checkins from Supabase
  async function fetchUserGoalsAndCheckins(userId) {
    if (!supabase) return;
    try {
      const { data: goalsData } = await supabase.from('goals').select('*').eq('user_id', userId);
      const { data: checkinsData } = await supabase.from('checkins').select('*').eq('user_id', userId);

      if (goalsData) setGoals(goalsData);
      if (checkinsData) setCheckins(checkinsData);
    } catch (e) {
      console.error(e);
    }
  }

  // Auth Functions
  async function signUp(email, password, displayName) {
    if (!isSupabaseConfigured || !supabase) {
      // Demo signup
      const newUser = { id: `user-${Date.now()}`, email, user_metadata: { display_name: displayName } };
      setUser(newUser);
      setProfile({ id: newUser.id, display_name: displayName, mascot_color: 'purple', mascot_accessory: 'crown' });
      setIsDemoMode(true);
      return { data: { user: newUser }, error: null };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: displayName },
      },
    });

    if (data?.user && !error) {
      // Insert profile record if trigger didn't catch it
      await supabase.from('profiles').upsert({
        id: data.user.id,
        display_name: displayName,
        mascot_color: 'purple',
        mascot_accessory: 'crown',
      });
    }

    return { data, error };
  }

  async function signIn(email, password) {
    if (!isSupabaseConfigured || !supabase) {
      // Demo signin
      const newUser = { id: `user-${Date.now()}`, email, user_metadata: { display_name: email.split('@')[0] } };
      setUser(newUser);
      setIsDemoMode(true);
      return { data: { user: newUser }, error: null };
    }

    return await supabase.auth.signInWithPassword({ email, password });
  }

  async function signOut() {
    if (isSupabaseConfigured && supabase && !isDemoMode) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setProfile(null);
    setIsDemoMode(false);
  }

  // Profile Update
  async function updateProfile(updates) {
    const updated = { ...profile, ...updates };
    setProfile(updated);

    if (isSupabaseConfigured && supabase && !isDemoMode && user) {
      await supabase.from('profiles').upsert({
        id: user.id,
        ...updates,
      });
    }
  }

  // Goal & Checkin Operations
  async function addGoal(newGoal) {
    const goalObj = {
      id: `goal-${Date.now()}`,
      user_id: user?.id || 'demo-user-123',
      title: newGoal.title,
      category: newGoal.category || 'Custom',
      target_date: newGoal.target_date || null,
      created_at: new Date().toISOString(),
    };

    setGoals((prev) => [goalObj, ...prev]);

    if (isSupabaseConfigured && supabase && !isDemoMode && user) {
      const { data, error } = await supabase.from('goals').insert([{
        user_id: user.id,
        title: newGoal.title,
        category: newGoal.category || 'Custom',
        target_date: newGoal.target_date || null,
      }]).select().single();

      if (data && !error) {
        setGoals((prev) => prev.map((g) => (g.id === goalObj.id ? data : g)));
      }
    }
  }

  async function updateGoal(goalId, updates) {
    setGoals((prev) => prev.map((g) => (g.id === goalId ? { ...g, ...updates } : g)));

    if (isSupabaseConfigured && supabase && !isDemoMode) {
      await supabase.from('goals').update(updates).eq('id', goalId);
    }
  }

  async function deleteGoal(goalId) {
    setGoals((prev) => prev.filter((g) => g.id !== goalId));
    setCheckins((prev) => prev.filter((c) => c.goal_id !== goalId));

    if (isSupabaseConfigured && supabase && !isDemoMode) {
      await supabase.from('goals').delete().eq('id', goalId);
    }
  }

  async function toggleCheckin(goalId, dateStr) {
    const existingIndex = checkins.findIndex((c) => c.goal_id === goalId && c.date === dateStr);
    let newCheckins = [...checkins];
    let isNowCompleted = false;

    if (existingIndex >= 0) {
      // Toggle existing checkin
      const target = newCheckins[existingIndex];
      isNowCompleted = !target.completed;
      newCheckins[existingIndex] = { ...target, completed: isNowCompleted };
    } else {
      // Create new completion
      isNowCompleted = true;
      newCheckins.push({
        id: `checkin-${Date.now()}`,
        goal_id: goalId,
        user_id: user?.id || 'demo-user-123',
        date: dateStr,
        completed: true,
        created_at: new Date().toISOString(),
      });
    }

    setCheckins(newCheckins);

    if (isSupabaseConfigured && supabase && !isDemoMode && user) {
      if (existingIndex >= 0) {
        await supabase
          .from('checkins')
          .update({ completed: isNowCompleted })
          .eq('goal_id', goalId)
          .eq('date', dateStr);
      } else {
        await supabase.from('checkins').insert([{
          goal_id: goalId,
          user_id: user.id,
          date: dateStr,
          completed: true,
        }]);
      }
    }

    return isNowCompleted;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isDemoMode,
        loading,
        goals,
        checkins,
        signUp,
        signIn,
        signOut,
        loadDemoMode,
        updateProfile,
        addGoal,
        updateGoal,
        deleteGoal,
        toggleCheckin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
