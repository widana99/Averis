import { createClient, SupabaseClient } from '@supabase/supabase-js';

const metaEnv = (import.meta as any).env || {};
const supabaseUrl = metaEnv.VITE_SUPABASE_URL || '';
const supabaseAnonKey = metaEnv.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'https://your-supabase-project.supabase.co'
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface SupabaseSavedRun {
  id?: string;
  user_id?: string;
  simulator_id: string;
  title: string;
  summary: string;
  recommendation: string;
  payload: any;
  created_at?: string;
}

// 1. Supabase Cloud Authentication Helpers
export async function signUpWithSupabase(email: string, password: string, fullName: string) {
  if (!supabase) {
    return { user: { email, name: fullName }, error: null, isFallback: true };
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName }
    }
  });
  return { data, error, isFallback: false };
}

export async function signInWithSupabase(email: string, password: string) {
  if (!supabase) {
    return { user: { email, name: email.split('@')[0] }, error: null, isFallback: true };
  }
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });
  return { data, error, isFallback: false };
}

export async function signOutWithSupabase() {
  if (!supabase) return { error: null };
  const { error } = await supabase.auth.signOut();
  return { error };
}

// 2. Saved Runs Cloud Sync Helpers
export async function fetchSavedRunsFromCloud(userId: string) {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('saved_runs')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error || !data) return [];
  return data.map((item: any) => ({
    id: item.id,
    simulatorId: item.simulator_id,
    title: item.title,
    date: new Date(item.created_at).toLocaleDateString('id-ID'),
    summary: item.summary,
    recommendation: item.recommendation,
    payload: item.payload
  }));
}

export async function saveRunToCloud(userId: string, runData: any) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('saved_runs')
    .insert([
      {
        user_id: userId,
        simulator_id: runData.simulatorId,
        title: runData.title,
        summary: runData.summary,
        recommendation: runData.recommendation,
        payload: runData.payload
      }
    ])
    .select();

  if (error) {
    console.error('Supabase Save Error:', error);
    return null;
  }
  return data ? data[0] : null;
}

export async function deleteRunFromCloud(runId: string) {
  if (!supabase) return false;
  const { error } = await supabase
    .from('saved_runs')
    .delete()
    .eq('id', runId);

  return !error;
}
