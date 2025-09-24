import { supabase, hasSupabase } from "@/services/supabase";

export async function signInWithEmailLink(email: string) {
  if (!hasSupabase) return true; // mock em dev sem .env
  const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: "casaanalise://" } });
  if (error) throw error;
  return true;
}
