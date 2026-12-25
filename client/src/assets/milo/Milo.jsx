const INK = '#3a2116';
const paw = (x, y) => <ellipse cx={x} cy={y} rx="17" ry="15" fill="url(#fur)" />;
const arm = d => <path d={d} fill="none" stroke="url(#coat)" strokeWidth="24" strokeLinecap="round" />;
const down = side => side < 0 ? <>{arm('M92 200Q68 215 68 240')}{paw(68, 250)}</> : <>{arm('M188 200Q212 215 212 240')}{paw(212, 250)}</>;
const up = side => side < 0 ? <>{arm('M92 200Q55 185 48 150')}{paw(46, 140)}</> : <g className="wave">{arm('M188 200Q225 185 232 150')}{paw(234, 140)}</g>;
const board = (children) => <><rect x="178" y="180" width="76" height="86" rx="8" fill="#fff" stroke="#2448d8" strokeWidth="5" />{children}</>;
const ARMS = {
  welcome: <>{down(-1)}{up(1)}</>,
  feedback: <>{down(-1)}{board(<path d="M190 204h50M190 222h50M190 240h30" stroke="#9aa7d0" strokeWidth="5" />)}{arm('M188 200Q205 240 190 248')}{paw(188, 250)}<path d="M62 262l24-52" stroke="#ff6f61" strokeWidth="8" />{paw(68, 248)}</>,
  happy: <>{up(-1)}{up(1)}<path d="M30 60l12 12M250 56l-12 14M140 8v16" stroke="#ffcc33" strokeWidth="8" strokeLinecap="round" /></>,
  thinking: <>{down(-1)}{arm('M188 205Q215 245 165 190')}{paw(160, 180)}<g fill="#2448d8"><circle cx="232" cy="70" r="6"/><circle cx="248" cy="48" r="10"/></g></>,
  empty: <>{down(-1)}{down(1)}<rect x="212" y="200" width="64" height="70" rx="8" fill="#fff" stroke="#9aa7d0" strokeWidth="4" strokeDasharray="8 6" /></>,
  analytics: <>{board(<g fill="#35c99a"><rect x="190" y="230" width="12" height="24"/><rect x="210" y="214" width="12" height="40" fill="#2448d8"/><rect x="230" y="196" width="12" height="58" fill="#ff6f61"/></g>)}{down(-1)}{arm('M188 200Q205 225 184 232')}{paw(182, 232)}</>,
  error: <>{down(-1)}{arm('M188 200Q225 210 232 180')}<rect x="206" y="100" width="60" height="68" rx="10" fill="#ffcc33"/><text x="236" y="150" textAnchor="middle" fontSize="48" fontWeight="800" fill={INK}>?</text>{paw(234, 175)}</>,
  thanks: <>{down(-1)}{arm('M188 200Q220 215 230 185')}{paw(232, 178)}<path d="M232 168V146" stroke="#b9783f" strokeWidth="14" strokeLinecap="round" /></>
};
const LABEL = { welcome: 'waving', feedback: 'holding a clipboard', happy: 'celebrating', thinking: 'thinking', empty: 'sitting by an empty board', analytics: 'holding a chart', error: 'looking confused', thanks: 'giving a thumbs-up' };

export default function Milo({ pose = 'welcome', size = 260 }) {
  const joy = pose === 'happy' || pose === 'thanks';
  return (
    <svg className={`milo ${pose === 'happy' ? 'bounce' : 'float'}`} width={size} viewBox="0 0 280 310" role="img" aria-label={`Milo the capybara ${LABEL[pose]}`}>
      <defs>
        <radialGradient id="fur" cx=".35" cy=".3" r=".8"><stop stopColor="#e3ab6c"/><stop offset=".65" stopColor="#bd7c42"/><stop offset="1" stopColor="#8d5529"/></radialGradient>
        <linearGradient id="coat" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#3f66f0"/><stop offset="1" stopColor="#1b318f"/></linearGradient>
      </defs>
      <ellipse cx="140" cy="294" rx="85" ry="10" fill="#14205c" opacity=".12" />
      <rect x="68" y="180" width="144" height="80" rx="30" fill="#ff6f61" />
      {pose === 'empty'
        ? <g fill="url(#fur)"><ellipse cx="96" cy="278" rx="36" ry="17"/><ellipse cx="184" cy="278" rx="36" ry="17"/></g>
        : <g fill="url(#fur)"><ellipse cx="111" cy="282" rx="25" ry="15"/><ellipse cx="169" cy="282" rx="25" ry="15"/></g>}
      <path d="M90 190Q140 165 190 190L201 270Q140 290 79 270Z" fill="#2f55df" />
      <path d="M118 180L140 225L162 180Z" fill="#fff" />
      <path d="M140 225V278M86 263Q140 281 194 263" stroke="#ffcc33" strokeWidth="7" fill="none" />
      <path d="M100 185L116 262M180 185L164 262" stroke="#c94b42" strokeWidth="7" />
      <g fill="url(#fur)" stroke="#8d5529" strokeWidth="2"><circle cx="82" cy="55" r="20"/><circle cx="198" cy="55" r="20"/></g>
      <g fill="#6d3d22"><circle cx="82" cy="56" r="9"/><circle cx="198" cy="56" r="9"/></g>
      <rect x="62" y="44" width="156" height="150" rx="70" fill="url(#fur)" />
      <ellipse cx="140" cy="148" rx="54" ry="39" fill="#d39a62" />
      <ellipse cx="140" cy="132" rx="23" ry="14" fill="#70452c" />
      <g fill={INK}><circle cx="131" cy="132" r="3.5"/><circle cx="149" cy="132" r="3.5"/></g>
      {joy
        ? <path d="M86 108q14-18 28 0M166 108q14-18 28 0" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />
        : <g className="blink">{[100, 180].map(x => <g key={x}><ellipse cx={x} cy="105" rx="14" ry="16" fill={INK}/><circle cx={x + 5} cy="98" r="5" fill="#fff"/><circle cx={x - 5} cy="112" r="2.5" fill="#fff"/></g>)}</g>}
      {(pose === 'error' || pose === 'thinking') && <path d="M86 86l26-8M168 74l26 12" stroke={INK} strokeWidth="5" strokeLinecap="round" />}
      <path d={pose === 'error' ? 'M122 170q18-12 36 0' : joy ? 'M118 159q22 36 44 0z' : 'M118 160q11 14 22 0q11 14 22 0'} stroke={INK} strokeWidth="4" fill={joy ? '#a23b3b' : 'none'} strokeLinecap="round" />
      <g fill="#ff6f61" opacity=".35"><ellipse cx="82" cy="138" rx="13" ry="8"/><ellipse cx="198" cy="138" rx="13" ry="8"/></g>
      {ARMS[pose]}
    </svg>
  );
}
