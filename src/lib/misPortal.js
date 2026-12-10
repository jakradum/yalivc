import 'server-only';
import { getLPInvestments } from './sanity-queries';
import { logoSrc } from './logo-image';

// Logos, sectors and one-liners come from the partners portal's company records,
// matched to the MIS pipeline's slugs by name.
const ALIAS = { uv: 'ultraviolette' };
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');

async function companies() {
  const list = await getLPInvestments();
  return (slug) => list.find((c) => {
    const want = ALIAS[slug] || norm(slug);
    return [c.slug, c.name, c.entityName].some((v) => norm(v).startsWith(want));
  });
}

// manifest.json plus `logos` and `portal` for the page.
export async function withPortalCompanies(json) {
  const manifest = JSON.parse(json);
  const find = await companies();
  manifest.logos = [];
  manifest.portal = {};
  for (const { slug } of manifest.companies) {
    const c = find(slug);
    if (!c) continue;
    if (c.logo) manifest.logos.push(slug);
    manifest.portal[slug] = { sector: c.sector || '', oneLiner: c.oneLiner || '' };
  }
  return JSON.stringify(manifest);
}

export async function logoUrl(slug) {
  const c = (await companies())(slug);
  return c?.logo ? logoSrc(c.logo, 128) : null;
}
