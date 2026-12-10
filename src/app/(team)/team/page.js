export const metadata = { title: 'Yali Team Portal' };

const mono = 'var(--font-jetbrains-mono, "JetBrains Mono", monospace)';
const sans = 'var(--font-inter, "Inter", Arial, sans-serif)';

const TILES = [
  { href: '/team/leave', icon: 'leave', title: 'Leave & WFH', text: 'Apply for leave or WFH', access: 'Any Yali account' },
  { href: '/team/travel/', icon: 'travel', title: 'Travel request', text: 'Request and track flight bookings', access: 'Any Yali account' },
  { href: '/team/admin', icon: 'admin', title: 'Admin Dashboard', text: 'Approve requests, check balances', access: 'Any Yali account' },
  // Yali Assets tile hidden for now. The page still works at /team/assets/; add this line back to show it:
  { href: '/team/mis/', icon: 'mis', title: 'Portfolio MIS', text: 'Company runway, revenue and burn', access: 'Any Yali account' },
  // { href: '/team/assets/', icon: 'assets', title: 'Yali Assets', text: 'Latest Yali decks as PDFs', access: 'Any Yali account' },
  { href: '/team/access/', icon: 'access', title: 'Portal access', text: 'Manage LP and data room access', access: 'Pranav, Sunil, Ajay' },
  { href: '/team/portal-usage/', icon: 'usage', title: 'Portal usage', text: 'Who signed in, and when', access: 'Any Yali account' },
  { href: '/team/pitch-invites/', icon: 'pitch', title: 'Pitch invites', text: 'Send founders pitch slot links', access: 'Any Yali account' },
];

export default function TeamPage() {
  return (
    <div style={{ fontFamily: sans, minHeight: '100vh', background: 'linear-gradient(135deg, #f8f7f5 0%, #e4dfd8 50%, #d8d2cb 100%)', color: '#363636' }}>
      <style>{`
        .team-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px; }
        .team-tile { display: flex; flex-direction: column; background: #f7f7f7; border: 1px solid #363636; text-decoration: none; color: inherit; }
        .team-tile:hover { background: #ffffff; }
        .team-tile-top { display: flex; align-items: center; gap: 20px; padding: 24px 24px 0; }
        .team-tile-icon { width: 104px; height: 104px; flex: none; background: #ffffff; border: 1px solid #363636; display: flex; align-items: center; justify-content: center; }
        .team-tile-icon img { width: 88px; height: 88px; display: block; }
        .team-tile-title { margin: 0; font-family: ${mono}; font-weight: 400; font-size: 18px; line-height: 1.3; color: #363636; }
        .team-tile-text { margin: 18px 24px 24px; font-size: 13px; line-height: 1.7; color: #595959; flex: 1; }
        .team-tile-foot { border-top: 1px solid #363636; padding: 14px 24px; display: flex; gap: 14px; align-items: baseline; }
        .team-tile-label { font-family: ${mono}; font-size: 10px; letter-spacing: 0.08em; color: #595959; }
        .team-tile-value { font-family: ${mono}; font-size: 13px; color: #830d35; }
        @media (max-width: 560px) { .team-grid { grid-template-columns: 1fr; } }
      `}</style>

      {/* Nav bar, matches injected nav in leave/admin pages */}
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

      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '44px 28px', boxSizing: 'border-box' }}>
        <div className="team-grid">
          {TILES.map((t) => (
            <a key={t.href} href={t.href} className="team-tile">
              <div className="team-tile-top">
                <div className="team-tile-icon">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/team-icons/${t.icon}.svg`} alt="" />
                </div>
                <h2 className="team-tile-title">{t.title}</h2>
              </div>
              <p className="team-tile-text">{t.text}</p>
              <div className="team-tile-foot">
                <span className="team-tile-label">ACCESS</span>
                <span className="team-tile-value">{t.access}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
