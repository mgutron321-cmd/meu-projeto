import { supabase, hasSupabase } from "@/services/supabase";
import { mockJogos, mockJogoDetalhe } from "@/utils/mock";

export async function getJogos({ limit = 50 }: { limit?: number }) {
  if (!hasSupabase) return mockJogos().slice(0, limit);
  const { data, error } = await supabase
    .from("jogos")
    .select("id, data, campeonato, casa, fora, odds_json, status")
    .order("data", { ascending: true })
    .limit(limit);
  if (error) throw error;
  return data as any[];
}

export async function getJogoById(id: number) {
  if (!hasSupabase) return mockJogoDetalhe(id);
  const { data, error } = await supabase
    .from("jogos")
    .select("*, estatisticas:estatisticas(payload_json)")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  const estatisticas = (data as any)?.estatisticas?.map((e: any) => e.payload_json) || [];
  return { ...data, estatisticas } as any;
}
