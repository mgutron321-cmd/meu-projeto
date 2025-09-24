export function mockJogos() {
  const now = Date.now();
  return Array.from({ length: 30 }).map((_, i) => ({
    id: i + 1,
    data: new Date(now + i * 3600_000).toISOString(),
    campeonato: i % 2 ? "Brasileirão" : "La Liga",
    casa: i % 3 ? "Time A" : "Time B",
    fora: i % 3 ? "Time C" : "Time D",
    odds_json: { casa: 1.9 + (i % 5) * 0.1, empate: 3.1, fora: 2.5 },
    status: "agendado"
  }));
}

export function mockJogoDetalhe(id: number) {
  const jogo = mockJogos().find(j => j.id === id) || mockJogos()[0];
  return {
    ...jogo,
    estatisticas: [
      { k: "Finalizações (casa)", v: 12 },
      { k: "Finalizações (fora)", v: 9 },
      { k: "Posse de bola", v: "57%" },
      { k: "Escanteios", v: 6 },
      { k: "Cartões", v: 3 },
      { k: "xG combinado", v: 2.1 }
    ]
  };
}
