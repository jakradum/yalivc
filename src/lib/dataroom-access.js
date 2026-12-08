import { getDomainPrivilegeForSignIn, getBlockedPortalUser, getActiveUserForSignIn } from '@/lib/lp-data';
import { isYaliStaff } from '@/lib/internal-user';

// May this email use the data room? The same rule as data room sign-in (src/lib/sign-in/handler.js),
// re-checked on every page and file request so removing access takes effect at once.
//
// Data room access and LP portal access are separate, independent permissions: this looks only at the
// data room flags (investorDataRoomAccess, domain dataroomAccess). Having LP portal access does not
// open the data room, and having data room access does not open the portal.
export async function hasDataroomAccess(email) {
  if (!email || typeof email !== 'string') return false;
  const domain = email.split('@')[1];
  const domainPriv = domain ? await getDomainPrivilegeForSignIn('dataroom', domain) : null;
  if (isYaliStaff(email) || (domainPriv && !domainPriv.requireCode)) {
    return !(await getBlockedPortalUser(email));
  }
  return Boolean(await getActiveUserForSignIn('dataroom', email));
}
