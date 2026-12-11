import 'server-only';
import { getLPInvestments } from './sanity-queries';
import { logoSrc, logoBox, croppedLogoUrl } from './logo-image';

// Logos, sectors and one-liners come from the partners portal's company records,
// matched to the MIS pipeline's slugs by name.
const ALIAS = { uv: 'ultraviolette' };
// MIS shows the mark without the name under it (source pixels of the logo file).
const MARK_ONLY = { deeplase: { x: 684, y: 44, w: 508, h: 788 } };
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');

async function companies() {
  const list = await getLPInvestments();
  return (slug) => list.find((c) => {
    const want = ALIAS[slug] || norm(slug);
    return [c.slug, c.name, c.entityName].some((v) => norm(v).startsWith(want));
  });
}

// manifest.json plus `portal` for the page: sector, one-liner and the logo, sized
// to the same visual area as in the partners portal (logoBox).
export async function withPortalCompanies(json) {
  const manifest = JSON.parse(json);
  const find = await companies();
  manifest.portal = {};
  for (const { slug } of manifest.companies) {
    const c = find(slug);
    if (!c) continue;
    const crop = MARK_ONLY[slug];
    const url = crop && c.logo ? croppedLogoUrl(c.logo.split('?')[0], crop) : c.logo;
    const { width: w, height: h } = logoBox(url, 34);
    manifest.portal[slug] = { sector: c.sector || '', oneLiner: c.oneLiner || '', ...(url && { logo: logoSrc(url, 160), w, h }) };
  }
  return JSON.stringify(manifest);
}
