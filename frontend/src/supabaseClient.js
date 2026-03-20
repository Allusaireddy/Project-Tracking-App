import { createClient } from '@supabase/supabase-js';

// In a real app we'd load these strictly from Vite's import.meta.env
// We'll fall back to hardcoded URL for demo ease, but user must provide anon key
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://oekeqvqrvaxeivriypwe.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9la2VxdnFydmF4ZWl2cml5cHdlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM5ODM0OTAsImV4cCI6MjA4OTU1OTQ5MH0.Mquibd6Ges37MKQwgs23xpucp2IvIUZaIhhHSdOoh3U";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
