import { getDomainPrivilegeForSignIn, getBlockedPortalUser, getActiveUserForSignIn } from '@/lib/lp-data';
import { isYaliStaff } from '@/lib/internal-user';

// May this email use the LP portal? The same rule as portal sign-in (src/lib/sign-in/handler.js),
// re-checked on every portal page and file request. Only LP portal flags count (lpPortalAccess,
// domain lpPortalAccess): data room access never opens the portal. See also dataroom-access.js.
export async function hasPortalAccess(email) {
  if (!email || typeof email !== 'string') return false;
  const domain = email.split('@')[1];
  const domainPriv = domain ? await getDomainPrivilegeForSignIn('portal', domain) : null;
  if (isYaliStaff(email) || (domainPriv && !domainPriv.requireCode)) {
    return !(await getBlockedPortalUser(email));
  }
  return Boolean(await getActiveUserForSignIn('portal', email));
}
