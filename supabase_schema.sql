-- ===================================================
-- AVERIS DECISION LAB - SUPABASE CLOUD DATABASE SCHEMA
-- ===================================================
-- Jalankan skrip SQL ini pada menu "SQL Editor" di Dashboard Supabase Anda.

-- 1. Buat Tabel Profil Pengguna (Profiles)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Aktifkan Row Level Security (RLS) untuk profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Kebijakan RLS Profiles: Pengguna hanya dapat membaca dan mengedit profil sendiri
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- 2. Buat Tabel Riwayat Simulasi (Saved Runs)
CREATE TABLE IF NOT EXISTS public.saved_runs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  simulator_id TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  recommendation TEXT NOT NULL,
  payload JSONB DEFAULT '{}'::jsonb NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Aktifkan Row Level Security (RLS) untuk saved_runs
ALTER TABLE public.saved_runs ENABLE ROW LEVEL SECURITY;

-- Kebijakan RLS Saved Runs: Pengguna hanya dapat membaca, menambah, dan menghapus saved_runs miliknya sendiri
CREATE POLICY "Users can view own saved runs" ON public.saved_runs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own saved runs" ON public.saved_runs
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own saved runs" ON public.saved_runs
  FOR DELETE USING (auth.uid() = user_id);

-- 3. Trigger Otomatis Pembuatan Profil saat Registrasi User Baru
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
