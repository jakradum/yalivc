// Yali styling for the MIS dashboard. The page comes from the data pipeline with its
// own look; this is applied when it is served, so a rebuilt page keeps our styles:
// square corners, solid #efefef / crimson / #ebde84, Inter with JetBrains Mono.
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap">';

const CSS = `
:root,:root[data-theme]{color-scheme:light;--bg:#efefef;--panel:#fff;--ink:#363636;--mute:#6b6b6b;--line:#d4d4d4;--mar:#830d35;--m1:#830d35;--gold:#ebde84;--slate:#8a8a8a;--rose:#c4718a;--grey:#bdbdbd}
*,*::before,*::after{border-radius:0!important}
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
@media(min-width:900px){
body{padding-left:240px}
.mast{position:fixed;top:0;bottom:0;left:0;width:240px;overflow-y:auto;background:#fff;border-right:1px solid #363636;color:#333}
.mast .wrap{padding:0}
.brand{display:block;background:#830d35;color:#fff;padding:clamp(.75rem,2.67vh,1.5rem) 1.25rem}
.brand b{display:block;font-size:clamp(1.125rem,2.67vh,1.5rem)}
#asof{display:block;margin-top:4px;font-size:.75rem}
.tabs{flex-direction:column;flex-wrap:nowrap;gap:0;margin:0;padding:.5rem 0 1rem}
.tab,.tab:hover{color:#333;min-height:0;padding:clamp(.2rem,.8vh,.45rem) 1.25rem;font-size:.8125rem;font-weight:400;gap:.625rem;background:none}
.tab:hover{background:#efefef}
.tab[aria-current=page],.tab[aria-current=page]:hover{background:#830d35;color:#fff}
.tab .dot,.tab .pill{margin-left:auto}
.tab .logo{width:24px;height:22px}
}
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
`;

// Company tiles on the overview, built like the portal's, from the page's own data
// (D, rs, mo, logo and friends). The page wraps its script in a block, so this goes inside it.
const TILES = `
(() => {
  const view = document.getElementById('view');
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
    view.querySelector('.tiles').after(box);
  };
  new MutationObserver(add).observe(view, { childList: true });
})();
`;

export function applyYaliStyle(html) {
  return html
    .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/css2\?family=Manrope[^>]*>/, FONTS)
    // Monogram-only rule: no "Yali Capital" wordmark in the masthead. No arrow glyphs.
    .replace('<b>Yali Capital</b>Portfolio MIS · ', '<b>Portfolio MIS</b>')
    .replace(/(['"`])↓\1/g, '$1−$1')
    .replace(/(['"`])↑\1/g, '$1+$1')
    .replace(/(['"`])→\1/g, '$1×$1')
    .replace('</head>', `<style>${CSS}</style>\n</head>`)
    .replace(/\}\s*<\/script>/, (end) => `${TILES}${end}`);
}
