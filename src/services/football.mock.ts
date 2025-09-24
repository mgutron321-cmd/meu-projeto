export type Fixture = {
  fixture: { id: number; date: string; venue?: { name?: string; city?: string }; status?: { short?: string; elapsed?: number | null } };
  league: { id: number; name: string; season: number; round?: string };
  teams: {
    home: { id: number; name: string; logo?: string | null; winner?: boolean | null };
    away: { id: number; name: string; logo?: string | null; winner?: boolean | null };
  };
  goals: { home: number | null; away: number | null };
  odds?: { home?: number; draw?: number; away?: number };
};

type FixturesResponse = { meta: any; response: Fixture[] };

// use require para evitar treta de import de JSON no Metro
// @ts-ignore
const data = require("../mocks/fixtures.sample.json");

export async function getFixturesMock(): Promise<FixturesResponse> {
  await new Promise((r) => setTimeout(r, 300)); // simula rede
  return data as FixturesResponse;
}
