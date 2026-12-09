// Who may sign in to the LP portal and to the data room: the `portalUser` records in
// Supabase `sanity_docs`. Managed from team.yali.vc/access by a short allow-list
// (ACCESS.access in teamSession.js). The two permissions are independent: a person has
// LP portal access, data room access, both or neither. Server-side only.
import { listDocs, patchDoc, createDoc } from './private-docs.js';
import { supa, enc } from './lp-data/rest.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const cleanEmail = (e) => String(e || '').trim().toLowerCase();
export const isEmail = (e) => EMAIL_RE.test(e) && e.length < 200;

// Same rules as sign-in (supabase-reads.js lpPortalActive / dataroomActive).
const lpOn = (u) => u.noAccess !== true && (u.lpPortalAccess === true || (u.lpPortalAccess === undefined && u.isActive === true));
const drOn = (u) => u.noAccess !== true && (u.investorDataRoomAccess === true || (u.dataRoomAccess === true && u.investorDataRoomAccess === undefined));

// Who added someone to each area, and when: set the moment an area goes from off to on
// (or when a person is created with it on). Shown on the access page as "Added by ...".
const added = (by, at) => (by && at ? { by, at } : null);
const personOf = (d) => ({
  id: d._id, email: cleanEmail(d.email), name: d.name || '', lp: lpOn(d), dr: drOn(d), blocked: d.noAccess === true, updated: d._updatedAt || '',
  lpAdded: added(d.lpAddedBy, d.lpAddedAt), drAdded: added(d.drAddedBy, d.drAddedAt),
});

export async function listAccessUsers() {
  const docs = await listDocs('portalUser');
  const byEmail = new Map();
  for (const d of docs) {
    const email = cleanEmail(d.email);
    if (!email) continue;
    byEmail.set(email, personOf(d));
  }
  return [...byEmail.values()].sort((a, b) => (a.name || a.email).toLowerCase().localeCompare((b.name || b.email).toLowerCase()));
}

// Set LP portal and data room access for one email: updates the record if there is one,
// creates it if not. Returns the person as listAccessUsers would.
export async function setAccess({ email, name, lp, dr, by }) {
  email = cleanEmail(email);
  if (!isEmail(email)) throw new Error('Enter a valid email address');
  const { rows } = await supa(`/rest/v1/sanity_docs?select=id,doc&type=eq.portalUser&doc-%3E%3Eemail=ilike.${enc(email)}`);
  const found = (rows || []).filter((r) => cleanEmail(r.doc?.email) === email);
  const now = new Date().toISOString();
  const stamp = { accessUpdatedBy: by, accessUpdatedAt: now };
  const flags = { lpPortalAccess: !!lp, investorDataRoomAccess: !!dr };
  // Only an off-to-on change counts as "added"; turning off or re-saving leaves the earlier stamp.
  const addStamp = (wasLp, wasDr) => ({
    ...(lp && !wasLp ? { lpAddedBy: by, lpAddedAt: now } : {}),
    ...(dr && !wasDr ? { drAddedBy: by, drAddedAt: now } : {}),
  });
  let doc;
  if (found.length) {
    // Duplicate records for one email would make sign-in ambiguous: change them all.
    for (const r of found) doc = await patchDoc(r.id, (d) => ({ ...d, ...flags, ...stamp, ...addStamp(lpOn(d), drOn(d)), ...(name && !d.name ? { name: String(name).trim().slice(0, 120) } : {}) }));
  } else {
    doc = await createDoc('portalUser', { email, name: String(name || '').trim().slice(0, 120) || undefined, source: 'portal', noAccess: false, isGiftCityLP: false, ...flags, ...stamp, ...addStamp(false, false) });
  }
  return personOf(doc);
}
