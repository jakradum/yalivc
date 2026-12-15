// The welcome email sent once, the first time a person is given access to the LP portal
// or the data room. No sign-in link: it names the address and says how signing in works.
// Shares the look of the sign-in emails (page() in ./emails.js).
import { page } from './emails.js';

const PLACES = {
  dataroom: {
    place: 'Data Room',
    url: 'https://dataroom.yali.vc',
    subject: 'You now have access to the Yali Capital Data Room',
    title: 'Yali Capital &#8212; Welcome to the Data Room',
    heroTitle: 'Welcome to the <span>Data Room</span>',
    intro: 'You have been given access to the Yali Capital Data Room: a secure place for prospective and existing limited partners to read about our funds, our team and our track record.',
    items: [
      'Fund II: the presentation and an overview of our investment theses',
      'Fund I: the presentation and the latest quarterly report',
      'The investment team: profiles and backgrounds',
      'The investment manager track record before Yali',
      'Recommendation letters and third-party references',
    ],
    cta: 'Open the Data Room',
  },
  portal: {
    place: 'LP Portal',
    url: 'https://partners.yali.vc',
    subject: 'You now have access to the Yali Capital LP Portal',
    title: 'Yali Capital &#8212; Welcome to the LP Portal',
    heroTitle: 'Welcome to the <span>LP Portal</span>',
    intro: 'You have been given access to the Yali Capital LP Portal: where limited partners read our quarterly reports and follow the portfolio.',
    items: [
      'Each quarter’s report: fund summary, performance and portfolio highlights',
      'A page for every portfolio company, with its rounds and latest figures',
      'Quarterly updates from the companies',
      'Downloads of the full reports as PDFs',
    ],
    cta: 'Open the LP Portal',
  },
};

// kind: 'dataroom' | 'portal'.  name is optional.
export function welcomeEmail(kind, { name } = {}) {
  const p = PLACES[kind];
  if (!p) throw new Error(`unknown portal ${kind}`);
  const hello = name ? `Hello ${String(name).split(' ')[0]},` : 'Hello,';
  const li = (t, i) => `<li style="font-family:'Inter',sans-serif;font-size:14px;color:#363636;padding:12px 0 12px 14px;border-bottom:1px solid #d8d8d8;${i === 0 ? 'border-top:1px solid #d8d8d8;' : ''}line-height:1.5;border-left:6px solid #830d35;">${t}</li>`;
  return {
    subject: p.subject,
    html: page(p.place, p.title, 'Welcome', p.heroTitle, `
    <p class="greeting">${hello}<br><br>${p.intro}</p>
    <div style="font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#830d35;margin-bottom:16px;">What you will find</div>
    <ul style="list-style:none;margin:0 0 36px;padding:0;">${p.items.map(li).join('')}</ul>
    <div style="background:#363636;padding:32px 40px;text-align:center;margin:0 -40px;">
      <div style="font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#ebde84;margin-bottom:14px;">Where to go</div>
      <div style="font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:700;color:#efefef;margin-bottom:22px;">${p.url.replace('https://', '')}</div>
      <a href="${p.url}" style="display:inline-block;border:2px solid #ebde84;color:#ebde84;font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;text-decoration:none;padding:14px 32px;">${p.cta}</a>
    </div>
    <div class="note">
      <p><strong>How to sign in.</strong> Enter this email address on the sign-in page. We send a one-time code to it, valid for 24 hours. There is no password to remember.</p>
      <p>This is a one-time welcome. You will not receive it again, even if your access changes later.</p>
    </div>`),
  };
}
