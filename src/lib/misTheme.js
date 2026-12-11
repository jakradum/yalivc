// Yali styling for the MIS dashboard. The page comes from the data pipeline with its
// own look; this is applied when it is served, so a rebuilt page keeps our styles:
// square corners, solid #efefef / crimson / #ebde84, Inter with JetBrains Mono.
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap">';

const CSS = `
:root,:root[data-theme]{color-scheme:light;--bg:#efefef;--panel:#fff;--ink:#363636;--mute:#6b6b6b;--line:#d4d4d4;--mar:#830d35;--m1:#830d35;--gold:#ebde84;--slate:#8a8a8a;--rose:#c4718a;--grey:#bdbdbd}
*,*::before,*::after{border-radius:0!important}
svg rect{rx:0;ry:0}
svg path,svg circle,svg line{stroke-linecap:butt;stroke-linejoin:miter}
body,svg text,.cell,.pbtn,.mchip,.logo{font-family:Inter,'Segoe UI',Arial,sans-serif!important}
h1,h2,h3,.brand b,.tile .v,.rv b{font-family:'JetBrains Mono',monospace;font-weight:700;letter-spacing:-.02em}
a{color:#830d35}
.tabs{position:relative;flex-wrap:wrap}
.brand,.tab{color:#fff}.brand b{color:#ebde84}
.tab:hover{background:#6d0b2c}
.tab[aria-current=page]{background:#efefef;color:#363636}
.tab.ex{opacity:1}
.logo{background:#363636!important}.tab[aria-current=page] .logo{background:#830d35!important}
.tile,.card,.ku a{border:1px solid #363636;background:#fff}
.ku a{border-left:6px solid var(--c)}.ku a:hover{background:#efefef}
.rw-row:hover{background:#efefef}
.trk{background:#efefef}
.trk .mis{border-color:#363636}
.legend i[style*="gold"],.hb i[style*="gold"],.trk .mis{outline:1px solid #363636}
.pbtn,.mchip{border-color:#363636;background:#fff}
.pbtn[aria-pressed=true],.mchip[aria-pressed=true]{background:#830d35;border-color:#830d35}
.ck.pass,.ck.fail,.ck.unclear{background:#fff;border:1px solid #363636;border-top:5px solid var(--ok)}
.ck.fail{border-top-color:var(--crit)}.ck.unclear{border-top-color:var(--watch)}
.ck.not_applicable,.ck.na{background:#efefef}
.banner{background:#fff;border:1px solid #363636;border-left:6px solid var(--crit)}
.banner.c{background:#ebde84;border-color:#363636}
table.std th:first-child,table.std td:first-child{background:#fff}

/* Sidebar, boxes and logo tiles as in the partners portal (partners.module.css) */
.logo{background:#fff!important;border:1px solid #363636;color:#363636!important}
.tab[aria-current=page] .logo{background:#fff!important}
.logo img{inset:3px;width:calc(100% - 6px);height:calc(100% - 6px)}
.logo.big{width:56px;height:56px}
.card{padding:24px}.card>h2{margin:0 -24px 12px;padding:0 24px 12px;border-bottom:1px solid #363636;font-size:18px;font-weight:600;color:#1a1a1a}
.yp-box{background:#fff;border:1px solid #363636;padding:24px;margin-bottom:16px}
.yp-box h2{font-size:18px;font-weight:600;color:#1a1a1a;margin:0 -24px 16px;padding:0 24px 12px;border-bottom:1px solid #363636}
.yp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1rem}
.yp-tile{background:#f8f8f8;border:1px solid #363636;padding:1.25rem;text-decoration:none;color:inherit;display:block}
.yp-tile:hover{border-color:#830d35}
.yp-head{display:flex;align-items:center;gap:1rem;margin-bottom:.75rem}
.yp-head .logo{width:48px;height:48px}
.yp-name{font:600 .9375rem 'JetBrains Mono',monospace;color:#1a1a1a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.yp-sector{font:600 .625rem 'JetBrains Mono',monospace;color:#830d35;text-transform:uppercase;letter-spacing:.05em}
.yp-one{font-size:.8125rem;color:#666;line-height:1.4;margin:0 0 1rem;min-height:2.8em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.yp-metrics{display:flex;gap:1.5rem;margin:0 -1.25rem;padding:.75rem 1.25rem 0;border-top:1px solid #363636}
.yp-metrics span{display:block;font:600 .5625rem 'JetBrains Mono',monospace;color:#666;text-transform:uppercase;letter-spacing:.03em}
.yp-metrics b{font:600 .875rem 'JetBrains Mono',monospace;color:#830d35}

/* Same page chrome as the other team pages */
body{background:linear-gradient(135deg,#f8f7f5 0%,#e4dfd8 50%,#d8d2cb 100%) fixed;min-height:100vh}
.tm-bar{background:#830d35;height:52px;display:flex;align-items:center;padding:0 28px;gap:14px;border-bottom:1px solid #363636}
.tm-bar a{display:flex;align-items:center;height:100%}
.tm-bar img{height:22px;width:auto;filter:brightness(0) invert(1);display:block}
.tm-bar i{width:1px;height:16px;background:rgba(239,239,239,.25)}
.tm-title{font:400 13px 'JetBrains Mono',monospace;color:#efefef}
.tm-email{margin-left:auto;font:400 12px 'JetBrains Mono',monospace;color:rgba(239,239,239,.8);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tm-out{font:400 11px 'JetBrains Mono',monospace;background:none;color:rgba(255,255,255,.75);border:1px solid rgba(255,255,255,.35);padding:4px 10px;cursor:pointer;white-space:nowrap}
.tm-out:hover{color:#fff;border-color:#fff}
.yali-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:11px 28px;font:400 12px/1.4 'JetBrains Mono',monospace;color:#595959;background:#efefef}
.yali-crumbs.top{border-bottom:1px solid #363636}.yali-crumbs.bottom{border-top:1px solid #363636;margin-top:48px}
.yali-crumbs a{color:#363636;text-decoration:none}.yali-crumbs a:hover{color:#830d35;text-decoration:underline}
.yali-crumbs .sep{color:#9a9590}.yali-crumbs .here{color:#830d35;font-weight:700}
.wrap{max-width:1200px;padding:0 16px}
main .wrap{padding-top:28px;padding-bottom:16px}
h1{font-size:22px;font-weight:400}
h2,.card>h2,.yp-box h2{font-size:15px;font-weight:400;color:#363636}
.tile,.card,.yp-box,.ku a{background:rgba(255,255,255,.88);border:1px solid #363636;border-top:3px solid #830d35}
.ku a{border-top:1px solid #363636;border-left:6px solid var(--c)}
.mis-nav{padding-top:24px}
.mis-nav .tabs{display:flex;flex-wrap:wrap;gap:8px;margin:0;overflow:visible}
.mis-nav .tab,.mis-nav .tab:hover{color:#363636;background:#fff;border:1px solid #c9c3bb;min-height:40px;padding:6px 12px;font-size:13px;font-weight:500}
.mis-nav .tab:hover{border-color:#830d35}
.mis-nav .tab[aria-current=page]{background:#830d35;border-color:#830d35;color:#fff}
.mis-nav .tab .logo{width:24px;height:22px}
#asof{display:block;margin-top:10px;font-size:12px;color:#6b6b6b}
@media(max-width:600px){.tm-email{display:none}.tm-out{margin-left:auto}.yali-crumbs,.tm-bar{padding-left:16px;padding-right:16px}}
/* Overview and company switcher, design "C" (11 Dec 2026) */
.mis-nav .tabs{gap:0;flex-wrap:nowrap;overflow-x:auto;border:1px solid #363636;background:#fff}
.mis-nav .tab,.mis-nav .tab:hover{flex:1 0 auto;justify-content:center;gap:10px;min-height:72px;padding:10px 14px;border:0;border-right:1px solid #363636;font-weight:600;font-size:14px}
.mis-nav .tab:last-child{border-right:0}
.mis-nav .tab:hover{background:#efefef}
.mis-nav .tab[aria-current=page],.mis-nav .tab[aria-current=page]:hover{background:#830d35;color:#fff}
.mis-nav .tab[href^="#co-"][aria-current=page],.mis-nav .tab[href^="#co-"][aria-current=page]:hover{background:#ebde84;color:#363636}
.logo img{mix-blend-mode:multiply}
.logo,.mis-nav .tab .logo,.yp-head .logo,.tab[aria-current=page] .logo{background:none!important;border:0;width:58px;height:44px;display:inline-grid;place-items:center;flex:none;position:static}
.logo.big{width:76px;height:58px}
.logo img{position:static;display:block;object-fit:contain}
.logo b{font:700 13px 'JetBrains Mono',monospace;color:#363636}
#asof{display:none}
.tile,.card,.yp-box{background:#fff;border:1px solid #363636}
.tiles .tile{padding:20px}
.tiles .k{font:600 13px Inter,Arial,sans-serif;color:#830d35;text-transform:none;letter-spacing:0}
.tiles .hb,.tiles .viz,.tiles .tile [data-tip]{display:none!important}
.mis-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;margin-bottom:16px}
.mis-two .yp-box{padding:0;margin:0}
.mis-two h2{margin:0;padding:14px 24px;font-size:16px;font-weight:700}
.mis-rw,.mis-ku{display:grid;align-items:center;text-decoration:none;color:inherit;border-bottom:1px solid #d4d4d4}
.mis-rw:last-child,.mis-ku:last-child{border-bottom:0}
.mis-rw:hover,.mis-ku:hover{background:#efefef}
.mis-rw{grid-template-columns:58px 110px minmax(0,1fr) 70px;gap:12px;padding:14px 24px}
.mis-rw>b,.mis-rw em{font:700 13px 'JetBrains Mono',monospace;font-style:normal}
.mis-rw em{text-align:right}
.mis-rw .bar{height:12px;background:#efefef}.mis-rw:hover .bar{background:#fff}.mis-rw .bar i{display:block;height:100%;background:#830d35}
.mis-ku{grid-template-columns:9px minmax(0,1fr);column-gap:12px;row-gap:6px;padding:14px 24px;line-height:1.35}
.mis-ku i{width:9px;height:9px}.mis-ku b{font-size:14px}.mis-ku span{grid-column:2;color:#666;font-size:13px}
@media(max-width:800px){.mis-two{grid-template-columns:1fr}.mis-rw{grid-template-columns:58px minmax(0,1fr) 60px}.mis-rw .bar{display:none}}
`;

const escHtml = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Top bar, breadcrumb and company switcher in place of the page's own masthead.
// The ids (tabs, asof) are the ones the page's script fills in.
const header = (email) => `<header>
<div class="tm-bar"><a href="/team/"><img src="/favicon.svg" alt="Yali"></a><i></i><span class="tm-title">Portfolio MIS</span><span class="tm-email">${escHtml(email)}</span>
<button class="tm-out" type="button" onclick="fetch('/api/team-auth/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'logout'})}).then(()=>location.href='/sign-in')">Sign out</button></div>
<nav class="yali-crumbs top" aria-label="Breadcrumb"></nav>
<div class="wrap mis-nav"><nav class="tabs" id="tabs" aria-label="Companies"></nav><span id="asof">Loading…</span></div>
</header>`;

// Company tiles on the overview, built like the portal's, from the page's own data
// (D, rs, mo, logo and friends). The page wraps its script in a block, so this goes inside it.
const TILES = String.raw`
(() => {
  const view = document.getElementById('view');
  // The top of the overview: summary tiles, then runway beside the key updates.
  const top = (tiles) => {
    const cos = active();
    const months = [...new Set(cos.flatMap((s) => per(s).filter(isM)))].sort();
    const long = (p) => new Date(p + '-01').toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    const sub = view.querySelector('.head .sub');
    if (sub && months.length) sub.textContent = long(months.at(-1)) + ', ₹ Crore';
    const text = [['Cash across portfolio', cos.length + ' companies'], ['Monthly net burn', 'Latest month'], ['Revenue this year'], ['Under 3 months of cash'], ['Months failing checks', months.length ? long(months[0]).split(' ')[0] + ' to ' + long(months.at(-1)).split(' ')[0] : '']];
    tiles.querySelectorAll('.tile').forEach((tile, i) => {
      const [k, s] = text[i] || [];
      if (k) tile.querySelector('.k').textContent = k;
      if (s === undefined) return;
      let line = tile.querySelector('.s');
      if (!line) { line = document.createElement('span'); line.className = 's'; tile.append(line); }
      line.textContent = s;
    });
    const runway = (s) => rw(latest(s)).yali_base?.months;
    const rows = cos.slice().sort((a, b) => (runway(a) ?? 99) - (runway(b) ?? 99)).map((s) => {
      const r = rw(latest(s));
      const b = runway(s);
      const tip = D.co[s].name + '\nYali base: ' + mo(b) + ' months\nYali downside: ' + mo(r.yali_downside?.months) + ' months\nAs per MIS: ' + mo(r.reported?.months) + ' months';
      const label = b != null ? mo(b) + ' mo' : r.status_band === 'cash_generative' ? 'Cash positive' : 'n/a';
      return '<a class="mis-rw" href="#co-' + esc(s) + '" data-tip="' + esc(tip) + '">' + logo(s) + '<b>' + esc(D.co[s].name) + '</b><span class="bar">' + (b != null ? '<i style="width:' + Math.max(0, Math.min(100, b / 18 * 100)) + '%"></i>' : '') + '</span><em>' + label + '</em></a>';
    }).join('');
    const ku = view.querySelector('.ku');
    const updates = [...(ku?.querySelectorAll('a') || [])].map((a) => '<a class="mis-ku" href="' + esc(a.getAttribute('href')) + '"><i style="background:' + esc(a.style.getPropertyValue('--c')) + '"></i><b>' + esc(a.querySelector('b')?.textContent) + '</b><span>' + esc(a.querySelector('.t')?.textContent || '') + '</span></a>').join('');
    ku?.closest('section').remove();
    const two = document.createElement('div');
    two.className = 'mis-two';
    two.innerHTML = '<section class="yp-box"><h2>Runway</h2>' + rows + '</section><section class="yp-box"><h2>Key updates</h2>' + updates + '</section>';
    tiles.after(two);
    // The old runway chart is replaced; the card beside it takes the full width.
    const old = view.querySelector('.g2');
    if (old && old.children.length === 2) { old.firstElementChild.remove(); old.classList.remove('g2'); }
    return two;
  };
  const add = () => {
    if (!D.man || /^#co-/.test(location.hash) || view.querySelector('.yp-box') || !view.querySelector('.tiles')) return;
    const tile = (s) => {
      const info = (D.man.portal || {})[s] || {};
      const cash = lastWith(s, 'cash_available');
      const burn = val(latest(s), 'net_burn');
      const run = rw(latest(s)).yali_base?.months;
      return '<a class="yp-tile" href="#co-' + esc(s) + '"><div class="yp-head">' + logo(s) + '<div style="overflow:hidden"><div class="yp-name">' + esc(D.co[s].name) + '</div><div class="yp-sector">' + esc(info.sector || '') + '</div></div></div>'
        + '<p class="yp-one">' + esc(info.oneLiner || '') + '</p><div class="yp-metrics">'
        + '<div><span>Cash</span><b>' + rs(cash?.v) + '</b></div><div><span>Net burn</span><b>' + (burn < 0 ? 'Cash positive' : rs(burn)) + '</b></div><div><span>Months left</span><b>' + mo(run) + '</b></div></div></a>';
    };
    const box = document.createElement('section');
    box.className = 'yp-box';
    box.innerHTML = '<h2>Portfolio companies</h2><div class="yp-grid">' + active().map(tile).join('') + '</div>';
    top(view.querySelector('.tiles')).after(box);
  };
  const crumbs = () => {
    const slug = (location.hash.match(/^#co-([a-z0-9]+)/) || [])[1];
    const name = slug && D.co[slug]?.name;
    const sep = '<span class="sep" aria-hidden="true">/</span>';
    const html = '<a href="/team/">Team</a>' + sep + (name
      ? '<a href="#overview">Portfolio MIS</a>' + sep + '<span class="here" aria-current="page">' + esc(name) + '</span>'
      : '<span class="here" aria-current="page">Portfolio MIS</span>');
    document.querySelectorAll('.yali-crumbs').forEach((n) => { n.innerHTML = html; });
  };
  crumbs();
  addEventListener('hashchange', crumbs);
  new MutationObserver(() => { add(); crumbs(); }).observe(view, { childList: true });
})();
`;

// Logos come ready-sized from the portal's records (misPortal.js).
const LOGO = "const logo=(slug,big)=>{const p=(D.man.portal||{})[slug]||{},k=big?1.3:1;return '<span class=\"logo'+(big?' big':'')+'\">'+(p.logo?'<img src=\"'+esc(p.logo)+'\" alt=\"\" style=\"width:'+Math.round(p.w*k)+'px;height:'+Math.round(p.h*k)+'px\">':'<b>'+esc(((D.co[slug]||{}).name||slug).slice(0,2).toUpperCase())+'</b>')+'</span>'};\n";

export function applyYaliStyle(html, email = '') {
  return html
    // Chart bars carry their own corner radius and round line ends as SVG attributes.
    .replace(/ r([xy])="\d+"/g, ' r$1="0"')
    .replace(/ stroke-line(cap|join)="round"/g, '')
    .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/css2\?family=Manrope[^>]*>/, FONTS)
    .replace(/<header class="mast">[\s\S]*?<\/header>/, () => header(email))
    .replace('<div id="tip" role="tooltip"></div>', '<nav class="yali-crumbs bottom" aria-label="Breadcrumb"></nav>\n<div id="tip" role="tooltip"></div>')
    .replace('<h1>Yali MIS</h1>', '<h1>Portfolio MIS</h1>')
    // No arrow glyphs.
    .replace(/(['"`])↓\1/g, '$1−$1')
    .replace(/(['"`])↑\1/g, '$1+$1')
    .replace(/(['"`])→\1/g, '$1×$1')
    .replace(/const logo=\(slug,big\)=>\{.*\};\n/, () => LOGO)
    .replace('</head>', `<style>${CSS}</style>\n</head>`)
    .replace(/\}\s*<\/script>/, (end) => `${TILES}${end}`);
}
