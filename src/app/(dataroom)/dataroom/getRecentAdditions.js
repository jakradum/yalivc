import { fetchFundIPortfolio } from '@/decks/data/queries';

// Companies we have invested in whose round has no close date yet in the report data: they are not
// in any quarterly figures, but are shown by name and logo as recent additions.
export async function getRecentAdditions() {
  try {
    const all = await fetchFundIPortfolio();
    return all
      .filter((c) => c.rounds?.length && !c.rounds.some((r) => r.investmentDate))
      .map((c) => ({ name: c.name, logoUrl: c.logoUrl || null, sector: c.sector || null, slug: c.slug }));
  } catch {
    return [];
  }
}
