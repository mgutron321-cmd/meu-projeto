import { supabase, hasSupabase } from "@/services/supabase";

export async function getBanca() {
  if (!hasSupabase) return { saldo: 1250.55 };
  const { data, error } = await supabase.from("banca").select("saldo").maybeSingle();
  if (error) throw error;
  return data ?? { saldo: 0 };
}

export async function addMovimento({ tipo, valor }: { tipo: "entrada" | "saida"; valor: number }) {
  if (!hasSupabase) return true;
  const { error } = await supabase.rpc("apply_movimento", { p_tipo: tipo, p_valor: valor });
  if (error) throw error;
  return true;
}
