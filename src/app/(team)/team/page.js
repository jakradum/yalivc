export const metadata = { title: 'Yali Team Portal' };

const mono = 'var(--font-jetbrains-mono, "JetBrains Mono", monospace)';
const sans = 'var(--font-inter, "Inter", Arial, sans-serif)';

export default function TeamPage() {
  return (
    <div style={{ fontFamily: sans, minHeight: '100vh', background: 'linear-gradient(135deg, #f8f7f5 0%, #e4dfd8 50%, #d8d2cb 100%)', color: '#363636' }}>
      <style>{`
        .team-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        @media (max-width: 560px) { .team-grid { grid-template-columns: 1fr; } }
      `}</style>

      {/* Nav bar — matches injected nav in leave/admin pages */}
      <div style={{
        background: '#830d35', height: 52,
        display: 'flex', alignItems: 'center',
        padding: '0 28px', gap: 14,
        borderBottom: '1px solid #363636',
        boxSizing: 'border-box',
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <a href="/team/" style={{ display: 'flex', alignItems: 'center', height: '100%', textDecoration: 'none', flexShrink: 0 }}>
          <img src="/favicon.svg" alt="Yali" style={{ height: 22, width: 'auto', filter: 'brightness(0) invert(1)', display: 'block' }} />
        </a>
        <span style={{ width: 1, height: 16, background: 'rgba(239,239,239,0.25)', flexShrink: 0 }} />
        <span style={{ fontFamily: mono, fontSize: 13, fontWeight: 400, color: '#efefef' }}>
          Team
        </span>
      </div>

      {/* Centred content */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 52px)',
        padding: '40px 24px',
        boxSizing: 'border-box',
      }}>
        <div style={{ width: '100%', maxWidth: 640 }}>
          <div className="team-grid">

            {/* Leave / WFH card */}
            <a href="/team/leave" style={{ textDecoration: 'none', display: 'block' }}>
              <div style={{
                border: '1px solid #363636',
                borderTop: '3px solid #830d35',
                background: 'rgba(255,255,255,0.88)',
                padding: '28px 24px',
                height: '100%',
                boxSizing: 'border-box',
              }}>
                <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 400, color: '#363636', marginBottom: 12, lineHeight: 1.3 }}>
                  Leave &amp; WFH
                </div>
                <p style={{ fontFamily: sans, fontSize: 13, color: '#595959', lineHeight: 1.7, margin: 0 }}>
                  Apply for paid or sick leave, or log a work-from-home day. Balances shown after selecting your name.
                </p>
              </div>
            </a>

            {/* Travel request card */}
            <a href="/team/travel/" style={{ textDecoration: 'none', display: 'block' }}>
              <div style={{
                border: '1px solid #363636',
                borderTop: '3px solid #830d35',
                background: 'rgba(255,255,255,0.88)',
                padding: '28px 24px',
                height: '100%',
                boxSizing: 'border-box',
              }}>
                <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 400, color: '#363636', marginBottom: 12, lineHeight: 1.3 }}>
                  Travel request
                </div>
                <p style={{ fontFamily: sans, fontSize: 13, color: '#595959', lineHeight: 1.7, margin: 0 }}>
                  Request a flight booking for yourself or colleagues. Gani approves it, then Karthik Sunder books it with the travel desk.
                </p>
              </div>
            </a>

            {/* Admin dashboard card */}
            <a href="/team/admin" style={{ textDecoration: 'none', display: 'block' }}>
              <div style={{
                border: '1px solid #363636',
                borderTop: '3px solid #830d35',
                background: 'rgba(255,255,255,0.88)',
                padding: '28px 24px',
                height: '100%',
                boxSizing: 'border-box',
              }}>
                <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 400, color: '#363636', marginBottom: 12, lineHeight: 1.3 }}>
                  Admin Dashboard
                </div>
                <p style={{ fontFamily: sans, fontSize: 13, color: '#595959', lineHeight: 1.7, margin: 0 }}>
                  Review and approve requests, check balances, export reports. Sign in with your Yali Microsoft account.
                </p>
              </div>
            </a>

            {/* Yali Assets card (replaces the asset builder, now hidden in _asset-builder and _builder) */}
            <a href="/team/assets/" style={{ textDecoration: 'none', display: 'block' }}>
              <div style={{
                border: '1px solid #363636',
                borderTop: '3px solid #830d35',
                background: 'rgba(255,255,255,0.88)',
                padding: '28px 24px',
                height: '100%',
                boxSizing: 'border-box',
              }}>
                <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 400, color: '#363636', marginBottom: 12, lineHeight: 1.3 }}>
                  Yali Assets
                </div>
                <p style={{ fontFamily: sans, fontSize: 13, color: '#595959', lineHeight: 1.7, margin: 0 }}>
                  The latest Yali decks as PDFs, starting with the investment theses. Any Yali Microsoft account.
                </p>
              </div>
            </a>


            {/* Portal access card (Pranav, Sunil, Ajay only; the page itself enforces that) */}
            <a href="/team/access/" style={{ textDecoration: 'none', display: 'block' }}>
              <div style={{
                border: '1px solid #363636',
                borderTop: '3px solid #830d35',
                background: 'rgba(255,255,255,0.88)',
                padding: '28px 24px',
                height: '100%',
                boxSizing: 'border-box',
              }}>
                <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 400, color: '#363636', marginBottom: 12, lineHeight: 1.3 }}>
                  Portal access
                </div>
                <p style={{ fontFamily: sans, fontSize: 13, color: '#595959', lineHeight: 1.7, margin: 0 }}>
                  Add people to the LP report portal and the data room, and turn their access on or off. Pranav, Sunil and Ajay only.
                </p>
              </div>
            </a>

            {/* Portal usage card */}
            <a href="/team/portal-usage/" style={{ textDecoration: 'none', display: 'block' }}>
              <div style={{
                border: '1px solid #363636',
                borderTop: '3px solid #830d35',
                background: 'rgba(255,255,255,0.88)',
                padding: '28px 24px',
                height: '100%',
                boxSizing: 'border-box',
              }}>
                <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 400, color: '#363636', marginBottom: 12, lineHeight: 1.3 }}>
                  Portal usage
                </div>
                <p style={{ fontFamily: sans, fontSize: 13, color: '#595959', lineHeight: 1.7, margin: 0 }}>
                  Which LPs signed in, how long they stayed, and whether they downloaded a report or rated the portal.
                </p>
              </div>
            </a>

            {/* Pitch invites card */}
            <a href="/team/pitch-invites/" style={{ textDecoration: 'none', display: 'block' }}>
              <div style={{
                border: '1px solid #363636',
                borderTop: '3px solid #830d35',
                background: 'rgba(255,255,255,0.88)',
                padding: '28px 24px',
                height: '100%',
                boxSizing: 'border-box',
              }}>
                <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 400, color: '#363636', marginBottom: 12, lineHeight: 1.3 }}>
                  Pitch invites
                </div>
                <p style={{ fontFamily: sans, fontSize: 13, color: '#595959', lineHeight: 1.7, margin: 0 }}>
                  Create a founder&apos;s one-time link and code to pick a pitch slot, and see where each invitation stands.
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
