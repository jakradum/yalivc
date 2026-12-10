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
`;

export function applyYaliStyle(html) {
  return html
    .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/css2\?family=Manrope[^>]*>/, FONTS)
    // Monogram-only rule: no "Yali Capital" wordmark in the masthead. No arrow glyphs.
    .replace('<b>Yali Capital</b>Portfolio MIS · ', '<b>Portfolio MIS</b>')
    .replace(/(['"`])↓\1/g, '$1−$1')
    .replace(/(['"`])↑\1/g, '$1+$1')
    .replace(/(['"`])→\1/g, '$1×$1')
    .replace('</head>', `<style>${CSS}</style>\n</head>`);
}
