// Fund I dealflow Sankey, in the legacy deck's style. Counts come from Airtable
// (Yali Dealflow), counted 11 Dec 2026, and are hardcoded on purpose; the ribbons
// are scaled to them, so changing one means redrawing (a developer task).
// Portfolio, in progress, watch / park and passed add up to the number evaluated.
const ribbon = (x1, a, b, x2, c, d) => {
  const m = (x1 + x2) / 2;
  return `M${x1},${a} C${m},${a} ${m},${c} ${x2},${c} L${x2},${d} C${m},${d} ${m},${b} ${x1},${b} Z`;
};

const Label = ({ x, y, name, value }) => (
  <>
    <text x={x} y={y - 7} fontSize="8" fill="#830d35" dominantBaseline="middle">{name}</text>
    <text x={x} y={y + 7} fontSize="10" fill="#830d35" fontWeight="700" dominantBaseline="middle">{value}</text>
  </>
);

export function SankeyDiagram() {
  return (
    <svg viewBox="0 0 680 400" width="680" height="400" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', fontFamily: 'var(--deck-font-mono)', overflow: 'visible' }}>
      <text x="0"   y="16" fontSize="7" letterSpacing="1.2" fill="#830d35">INBOUND</text>
      <text x="200" y="16" fontSize="7" letterSpacing="1.2" fill="#830d35">EVALUATED</text>
      <text x="390" y="16" fontSize="7" letterSpacing="1.2" fill="#830d35">PIPELINE</text>
      <text x="568" y="16" fontSize="7" letterSpacing="1.2" fill="#830d35">PORTFOLIO</text>
      <path d={ribbon(12, 30, 131, 200, 30, 131)} fill="#f4c0d4" fillOpacity="0.55" />
      <path d={ribbon(12, 141, 372, 200, 143, 374)} fill="#cccccc" fillOpacity="0.35" />
      <path d={ribbon(212, 30, 34, 568, 30, 34)} fill="#830d35" fillOpacity="0.6" />
      <path d={ribbon(212, 34, 42, 390, 60, 68)} fill="#bb3e68" fillOpacity="0.55" />
      <path d={ribbon(212, 42, 65, 390, 100, 123)} fill="#db90a9" fillOpacity="0.55" />
      <path d={ribbon(212, 65, 131, 390, 158, 224)} fill="#cccccc" fillOpacity="0.35" />
      <rect x="0"   y="30"  width="12" height="342" fill="#fae3ec" />
      <rect x="200" y="30"  width="12" height="101" fill="#f4c0d4" />
      <rect x="200" y="143" width="12" height="231" fill="#cccccc" />
      <rect x="390" y="60"  width="12" height="8"   fill="#bb3e68" />
      <rect x="390" y="100" width="12" height="23"  fill="#db90a9" />
      <rect x="390" y="158" width="12" height="66"  fill="#cccccc" />
      <rect x="568" y="30"  width="12" height="4"   fill="#830d35" />
      <text x="18" y="188" fontSize="8"  fill="#830d35" dominantBaseline="middle">Inbound</text>
      <text x="18" y="203" fontSize="11" fill="#830d35" fontWeight="700" dominantBaseline="middle">1,800+</text>
      <text x="218" y="72"  fontSize="8"  fill="#830d35" dominantBaseline="middle">Evaluated</text>
      <text x="218" y="87"  fontSize="11" fill="#830d35" fontWeight="700" dominantBaseline="middle">542</text>
      <Label x={218} y={258} name="Not pursued" value="1,260" />
      <Label x={408} y={64} name="In progress" value="46" />
      <Label x={408} y={112} name="Watch / Park" value="126" />
      <Label x={408} y={191} name="Passed" value="360" />
      <rect x="584" y="22" width="82" height="32" fill="rgba(131,13,53,0.07)" />
      <line x1="584" y1="22" x2="584" y2="54" stroke="#830d35" strokeWidth="1.5" strokeOpacity="0.45" />
      <text x="592" y="34" fontSize="8"  fill="#830d35" dominantBaseline="middle">Portfolio</text>
      <text x="592" y="48" fontSize="11" fill="#830d35" fontWeight="700" dominantBaseline="middle">10</text>
    </svg>
  );
}
