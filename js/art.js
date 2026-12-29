/* Illustrations et icônes dessinées pour Proxilait (SVG en ligne). */
window.PX = window.PX || {};
(() => {
const C = { peau:'#6e4128', boeuf:'#a9492b', ombre:'#83361f', corne:'#f4e4c1', noir:'#22140c', indigo:'#2a3770',
  terre:'#c4582f', soleil:'#f5b13b', lait:'#fbfaf4', vert:'#0b5c42', banco:'#d29564', banco2:'#ad7045',
  paille:'#dba84d', paille2:'#b3842f', porte:'#3b2416', sable:'#efd4a1', feuille:'#2f7b4b', feuille2:'#1f5d39', tronc:'#3b2416' };

const P = {
  lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.500"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  bag:'<path d="M5 8.5h14l-1.1 11.2a1.5 1.5 0 0 1-1.5 1.3H7.6a1.5 1.5 0 0 1-1.5-1.3L5 8.5Z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
  heart:'<path d="M12 20.3C7 17.2 3.2 13.7 3.2 9.6 3.2 7 5.1 5 7.6 5c1.8 0 3.4 1 4.4 2.6C13 6 14.6 5 16.4 5c2.5 0 4.4 2 4.4 4.6 0 4.1-3.8 7.6-8.8 10.7Z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.4-3.8 4.2-5.7 7.5-5.7s6.1 1.9 7.5 5.7"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', close:'<path d="M6 6l12 12M18 6 6 18"/>',
  down:'<path d="m6 9 6 6 6-6"/>', left:'<path d="m15 5-7 7 7 7"/>', right:'<path d="m9 5 7 7-7 7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>', check:'<path d="m4.5 12.5 5 5 10-11"/>',
  pin:'<path d="M12 21s7-6.1 7-11.4a7 7 0 0 0-14 0C5 14.9 12 21 12 21Z"/><circle cx="12" cy="9.6" r="2.4"/>',
  clock:'<circle cx="12" cy="12" r="8.6"/><path d="M12 7.5V12l3.2 2"/>',
  call:'<path d="M5 3.8h3.6l1.8 4.4-2.3 1.4a11 11 0 0 0 6.3 6.3l1.4-2.3 4.4 1.8V19a2 2 0 0 1-2 2C10.4 20.6 3.4 13.6 3 5.8a2 2 0 0 1 2-2Z"/>',
  chat:'<path d="M4 20l1.3-4A8.2 8.2 0 1 1 8.5 19L4 20Z"/>',
  mobile:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.8"/><path d="M10.5 18.3h3"/>',
  store:'<path d="M4 9.6 5.6 4h12.8L20 9.6c0 1.4-1.2 2.5-2.7 2.5s-2.6-1.1-2.6-2.5c0 1.4-1.2 2.5-2.7 2.5s-2.7-1.1-2.7-2.5c0 1.4-1.1 2.5-2.6 2.5S4 11 4 9.6Z"/><path d="M5.6 12v8h12.8v-8M10 20v-4.6h4V20"/>',
  cow:'<path d="M7.5 8.5C4.5 8.5 3 6.5 3 3.8 4.6 5.4 6.2 6 8.4 6h7.2c2.2 0 3.8-.6 5.4-2.2 0 2.7-1.5 4.7-4.5 4.7"/><path d="M7.5 8.5v5c0 4.2 1.9 7 4.5 7s4.5-2.8 4.5-7v-5"/><path d="M10 12.5h.01M14 12.5h.01M10.4 17h3.2"/>',
  factory:'<path d="M3.5 20.5v-10l5.5 3.6v-3.6l5.5 3.6V4h6v16.5h-17Z"/><path d="M7.5 17.3h2M13 17.3h2"/>',
  drop:'<path d="M12 3s6.3 6.7 6.3 11.2a6.3 6.3 0 0 1-12.6 0C5.7 9.700 12 3 12 3Z"/>',
  truck:'<path d="M3 6.5h10.5V16H3zM13.5 10h4l3.5 3.2V16h-7.5"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  chart:'<path d="M4 4v16h16"/><path d="M8.5 16v-4M12.5 16V8M16.5 16v-6"/>',
  code:'<path d="m8 7.5-5 4.5 5 4.5M16 7.5l5 4.5-5 4.5M13.8 5 10.2 19"/>',
  bank:'<path d="m3.5 9 8.5-5 8.5 5H3.5ZM5 20h14M4 17.5h16M7 11.5V15M12 11.5V15M17 11.5V15"/>',
  leaf:'<path d="M20 4C10 4 4.5 8.8 4.5 15.2c0 1.6.4 3 1 4.3C7 13.5 10 10.6 15 9c-4.200 2.800-7 6.400-8 10.800C16 21 20 13 20 4Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.3M12 19.2v2.3M2.500 12h2.300M19.200 12h2.300M5.300 5.300l1.600 1.600M17.100 17.100l1.600 1.600M5.300 18.700l1.600-1.600M17.100 6.900l1.600-1.600"/>',
  shield:'<path d="M12 3 4.5 6v5.5c0 4.6 3 8 7.5 9.5 4.500-1.500 7.500-4.900 7.500-9.500V6L12 3Z"/><path d="m8.800 12 2.300 2.300 4.200-4.500"/>',
  snow:'<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500 12 7l2.500-2.500M9.500 19.500 12 17l2.500 2.500"/>',
  wallet:'<path d="M4 7.500A2.500 2.500 0 0 1 6.500 5H17v3"/><rect x="4" y="8" width="16.5" height="12" rx="2.500"/><path d="M16.500 14h.01"/>',
  bell:'<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15L6 16.500ZM10 20.500a2.200 2.200 0 0 0 4 0"/>',
  gift:'<path d="M4 9h16v4H4zM5.500 13v7.500h13V13M12 9v11.500"/><path d="M12 9C9 9 7.500 7.800 7.500 6.300S8.700 4 9.800 4.500C11 5 12 7 12 9Zm0 0c3 0 4.500-1.200 4.500-2.700S15.300 4 14.200 4.500C13 5 12 7 12 9Z"/>',
  users:'<circle cx="9" cy="8.500" r="3.500"/><path d="M2.800 20c1-3.500 3.500-5.200 6.200-5.200s5.200 1.700 6.200 5.200"/><path d="M15.500 5.300a3.400 3.400 0 0 1 0 6.400M17.500 14.900c2 .600 3.300 2.300 3.900 4.600"/>',
  send:'<path d="M21 3 3 10.500l7 2.500 2.500 7L21 3ZM10 13l4.500-4.500"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="m4 7 8 6 8-6"/>',
  filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
  play:'<path d="M8 5.500v13l11-6.500-11-6.500Z"/>', pause:'<path d="M8.500 5.500v13M15.500 5.500v13"/>',
  globe:'<circle cx="12" cy="12" r="8.6"/><path d="M3.500 12h17M12 3.400c2.400 2.300 3.600 5.200 3.600 8.600s-1.200 6.300-3.600 8.600c-2.400-2.300-3.600-5.200-3.600-8.600s1.200-6.300 3.600-8.600Z"/>'
};
const icon = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.drop}</svg>`;

/* ---------- Personnages, animaux, objets ---------- */
const at = (x, y, s, ox, oy, inner, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) translate(${-ox} ${-oy})">${inner}</g>`;

const zebu = (x, y, s = 1, flip = 1, tone = C.boeuf, shade = C.ombre) => at(x, y, s, 90, 108, `
  <path d="M24 53C12 59 14 75 12 89" fill="none" stroke="${tone}" stroke-width="3.500" stroke-linecap="round"/>
  <ellipse cx="12" cy="93" rx="4" ry="8" fill="${C.noir}"/>
  <path d="M46 78h8l-1 30h-6zM94 78h8l-2 28h-5z" fill="${shade}"/>
  <path d="M139 39C130 25 131 10 143 1M147 39C155 26 165 20 172 9" fill="none" stroke="${C.corne}" stroke-width="4.500" stroke-linecap="round"/>
  <path d="M30 44C45 38 62 40 78 42C86 30 96 22 106 28C112 32 112 40 116 44L132 40C138 35 147 36 150 43L159 62C161 69 154 73 148 69L138 61C132 63 129 70 125 76C118 85 108 85 100 80C82 84 60 84 44 80C30 80 22 70 22 58C22 50 25 46 30 44Z" fill="${tone}"/>
  <path d="M28 74c6 9 9 19 8 34h7c4-14 2-23-1-30zM104 76h9l-2 32h-7z" fill="${tone}"/>
  <path d="M36 105h7v3h-7zM104 105h8v3h-8zM47 105h6v3h-6zM95 103h5v3h-5z" fill="${C.noir}"/>
  <path d="M136 43c-9-3-15 2-13 8 5 0 10-2 14-5z" fill="${shade}"/>
  <circle cx="147" cy="48" r="1.900" fill="${C.noir}"/><ellipse cx="155" cy="66" rx="4" ry="3" fill="${C.noir}" opacity=".550"/>`, flip);

const eleveur = (x, y, s = 1) => at(x, y, s, 27, 122, `
  <path d="M46 28 52 122" stroke="#7a4d2b" stroke-width="3" stroke-linecap="round"/>
  <path d="M18 96h6v26h-6zM30 96h6v26h-6z" fill="${C.peau}"/>
  <path d="M15 50c3-10 22-10 25 0l6 50H9z" fill="${C.indigo}"/>
  <path d="M27 46v52" stroke="${C.lait}" stroke-width="2" opacity=".500"/>
  <path d="M36 54c6 2 10 6 12 12" fill="none" stroke="${C.indigo}" stroke-width="8" stroke-linecap="round"/>
  <circle cx="47" cy="66" r="3.500" fill="${C.peau}"/>
  <circle cx="27" cy="34" r="9.500" fill="${C.peau}"/>
  <path d="M7 31 27 9l20 22c-12 4-28 4-40 0z" fill="${C.paille}"/>
  <path d="M15 24c8 3 16 3 24 0" fill="none" stroke="${C.porte}" stroke-width="2"/><circle cx="27" cy="9" r="3" fill="${C.porte}"/>`);

const vendeuse = (x, y, s = 1, calebasse = true) => at(x, y, s, 36, 138, `
  <ellipse cx="29" cy="136" rx="7" ry="3.500" fill="${C.peau}"/><ellipse cx="45" cy="136" rx="7" ry="3.500" fill="${C.peau}"/>
  <path d="M23 80h26l8 55H15z" fill="${C.indigo}"/>
  <path d="M20 100l33 4M18 116l37 4" stroke="${C.soleil}" stroke-width="3" opacity=".850"/>
  <path d="M25 60c4-4 18-4 22 0l3 24H22z" fill="${C.terre}"/>
  ${calebasse ? `<path d="M48 66c14-2 16-14 7-30" fill="none" stroke="${C.peau}" stroke-width="5.500" stroke-linecap="round"/>` : `<path d="M48 66c8 8 14 12 22 12" fill="none" stroke="${C.peau}" stroke-width="5.500" stroke-linecap="round"/>`}
  <path d="M33 56h6v8h-6z" fill="${C.peau}"/><circle cx="36" cy="49" r="10.500" fill="${C.peau}"/>
  <path d="M25 49c-1-16 23-16 22 0-6-6-16-6-22 0z" fill="${C.soleil}"/>
  ${calebasse ? `<ellipse cx="36" cy="37" rx="9" ry="3.500" fill="${C.terre}"/>
  <path d="M10 25c2 17 50 17 52 0z" fill="#d88f2c"/>
  <path d="M12 25c6-17 42-17 48 0z" fill="#eeb75a"/>
  <path d="M19 30l5 4 5-4 5 4 5-4 5 4 5-4 4 3" fill="none" stroke="#8a561b" stroke-width="1.600"/>
  <path d="M20 19c10-5 22-5 32 0" fill="none" stroke="#8a561b" stroke-width="1.400"/>` : ''}`);

const acacia = (x, y, s = 1, f1 = C.feuille, f2 = C.feuille2) => at(x, y, s, 48, 122, `
  <path d="M48 122C46 92 40 72 30 54M47 100C52 82 62 66 76 56M44 82C45 66 47 56 50 46" fill="none" stroke="${C.tronc}" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="28" cy="52" rx="34" ry="11" fill="${f2}"/><ellipse cx="78" cy="55" rx="30" ry="10" fill="${f2}"/>
  <ellipse cx="50" cy="40" rx="42" ry="13" fill="${f1}"/><ellipse cx="26" cy="47" rx="24" ry="8" fill="${f1}"/><ellipse cx="80" cy="50" rx="22" ry="7" fill="${f1}"/>`);

const hutte = (x, y, s = 1) => at(x, y, s, 30, 74, `
  <path d="M1 42v29c10 6 48 6 58 0V42z" fill="${C.banco}"/><path d="M40 44v30c9-1 15-2 19-4V42z" fill="${C.banco2}"/>
  <path d="M23 73V55c0-9 14-9 14 0v18z" fill="${C.porte}"/>
  <path d="M-8 45C9 24 22 8 30 0c8 8 21 24 38 45-20 7-56 7-76 0z" fill="${C.paille}"/>
  <path d="M30 2 6 40M30 2 18 45M30 2v45M30 2l12 43M30 2l24 38" stroke="${C.paille2}" stroke-width="1.500"/>`);

const grenier = (x, y, s = 1) => at(x, y, s, 25, 72, `
  <ellipse cx="14" cy="68" rx="7" ry="4" fill="#7c6a5a"/><ellipse cx="37" cy="68" rx="7" ry="4" fill="#7c6a5a"/>
  <path d="M10 64C-3 36 6 14 25 14s28 22 15 50z" fill="${C.banco}"/><path d="M32 17c14 7 17 27 8 47H31c8-18 9-33 1-47z" fill="${C.banco2}"/>
  <path d="M0 20 25-6l25 26c-13 7-37 7-50 0z" fill="${C.paille}"/><path d="M25-4 12 21M25-4v27M25-4l13 25" stroke="${C.paille2}" stroke-width="1.400"/>`);

const maison = (x, y, s = 1) => at(x, y, s, 40, 70, `
  <path d="M0 70V20l8-7 8 7h16l8-7 8 7h16l8-7 8 7v50z" fill="${C.banco}"/><path d="M58 20h6l8-7 8 7v50H58z" fill="${C.banco2}"/>
  <path d="M10 34h10v11H10zM44 34h10v11H44z" fill="${C.porte}"/><path d="M27 70V50c0-7 12-7 12 0v20z" fill="${C.porte}"/>`);

const tricycle = (s = 1) => `<g transform="scale(${s}) translate(-62 -74)">
  <rect x="0" y="14" width="66" height="40" rx="6" fill="${C.lait}"/><rect x="0" y="38" width="66" height="8" fill="${C.vert}"/>
  <path d="M33 19s8 8.500 8 13.500a8 8 0 0 1-16 0c0-5 8-13.500 8-13.500z" fill="${C.terre}"/>
  <path d="M10 54h78l14 8M94 30l8 32" fill="none" stroke="${C.noir}" stroke-width="4.500" stroke-linecap="round"/>
  <path d="M68 42h18v6H68z" fill="${C.noir}"/>
  <path d="M76 44c1-10 4-17 9-20" fill="none" stroke="${C.indigo}" stroke-width="11" stroke-linecap="round"/>
  <path d="M85 27c6 1 9 3 11 6M76 44l12 3 3 12" fill="none" stroke="${C.indigo}" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="87" cy="15" r="8" fill="${C.peau}"/><path d="M78 15c0-13 19-13 18 0l-4-2H82z" fill="${C.soleil}"/>
  ${[18, 102].map(cx => `<g><circle cx="${cx}" cy="62" r="12" fill="${C.noir}"/><circle cx="${cx}" cy="62" r="5" fill="#cfd8d3"/>
    <path d="M${cx} 52v20M${cx - 10} 62h20" stroke="#cfd8d3" stroke-width="1.500"/>
    <animateTransform attributeName="transform" type="rotate" from="0 ${cx} 62" to="360 ${cx} 62" dur="1.100s" repeatCount="indefinite"/></g>`).join('')}
</g>`;

const boutique = (x, y, s = 1, store = C.terre, enseigne = 'Proxilait') => at(x, y, s, 72, 120, `
  <rect x="2" y="28" width="140" height="92" rx="4" fill="${C.lait}"/>
  <rect x="24" y="4" width="96" height="26" rx="8" fill="${C.vert}"/>
  <text x="72" y="22" text-anchor="middle" font-family="'Bricolage Grotesque','Avenir Next',sans-serif" font-weight="800" font-size="15" fill="${C.lait}">${enseigne}</text>
  <path d="M-6 30h156l-6 16H0z" fill="${store}"/>
  ${Array.from({ length: 8 }, (_, i) => `<path d="M${i * 18} 46h18a9 9 0 0 1-18 0z" fill="${i % 2 ? C.lait : store}"/>`).join('')}
  <rect x="12" y="64" width="76" height="46" rx="4" fill="#d3eae1"/><path d="M12 87h76" stroke="${C.vert}" stroke-width="2"/>
  ${[18, 30, 42].map(bx => `<path d="M${bx} 74h8v12h-8z" fill="#fff"/><path d="M${bx + 2} 70h4v4h-4z" fill="${C.terre}"/>`).join('')}
  ${[56, 68].map(bx => `<path d="M${bx} 74h8v12h-8z" fill="${C.soleil}"/><path d="M${bx + 2} 70h4v4h-4z" fill="${C.terre}"/>`).join('')}
  ${[18, 34, 50, 66].map(bx => `<rect x="${bx}" y="96" width="12" height="11" rx="3" fill="#fff"/><path d="M${bx} 100h12" stroke="${C.terre}" stroke-width="2"/>`).join('')}
  <path d="M100 120V66h30v54z" fill="#0a3d2c"/><circle cx="106" cy="94" r="2" fill="${C.soleil}"/>`);

const bidon = (x, y, s = 1, tone = '#cdd6d2') => at(x, y, s, 15, 66, `
  <path d="M4 26c0-4 6-8 6-14V8h10v4c0 6 6 10 6 14v36c0 6-22 6-22 0z" fill="${tone}"/>
  <path d="M8 4h14v6H8z" fill="#8e9b95"/><path d="M4 36h22M4 52h22" stroke="#9aa8a2" stroke-width="2"/>
  <path d="M10 14c-8 2-8 10-5 12M20 14c8 2 8 10 5 12" fill="none" stroke="#8e9b95" stroke-width="2.500"/>`);

const bol = (x, y, s = 1) => at(x, y, s, 50, 50, `
  <path d="M62 8 78-20M40 10 26-16" stroke="#8a561b" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="80" cy="-23" rx="7" ry="10" fill="#b37a2e" transform="rotate(30 80 -23)"/>
  <ellipse cx="50" cy="14" rx="48" ry="10" fill="${C.lait}"/>
  <path d="M2 14c2 46 94 46 96 0-12 10-84 10-96 0z" fill="#d88f2c"/>
  <path d="M12 28l8 7 8-7 8 7 8-7 8 7 8-7 8 7 8-7 8 7" fill="none" stroke="#8a561b" stroke-width="2"/>`);

const verre = (x, y, s = 1) => at(x, y, s, 14, 46, `
  <path d="M2 0h24l-4 46H6z" fill="#ffffff" opacity=".920"/><path d="M4 12h20l-3 32H7z" fill="#f3eedc"/><path d="M4 12h20" stroke="${C.terre}" stroke-width="2"/>`);

const tchoukouArt = (x, y, s = 1) => at(x, y, s, 40, 30, `
  ${[0, 8, 16].map((d, i) => `<g transform="translate(${d} ${-d * 0.500}) rotate(${-6 + i * 6} 30 20)"><rect x="4" y="8" width="56" height="30" rx="5" fill="${['#f4ddA6', '#f8e6b8', '#fbeec9'][i]}"/><path d="M14 8 8 38M28 8 22 38M42 8 36 38M56 8 50 38M5 18h54M5 28h54" stroke="#d6ab5c" stroke-width="1.200"/></g>`).join('')}`);

/* ---------- Grand paysage d'accueil ---------- */
const paysage = () => `<svg class="paysage" viewBox="0 0 1600 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <g data-depth="6"><circle cx="1110" cy="236" r="196" fill="${C.soleil}" opacity=".070"/><circle cx="1110" cy="236" r="150" fill="${C.soleil}" opacity=".140"/><circle cx="1110" cy="236" r="106" fill="${C.soleil}"/></g>
  <g data-depth="10" fill="none" stroke="${C.lait}" stroke-width="2.500" stroke-linecap="round" opacity=".550"><path d="M760 112q9-9 18 0q9-9 18 0M822 90q7-7 14 0q7-7 14 0M802 136q6-6 12 0q6-6 12 0"/></g>
  <g data-depth="4"><path d="M-40 300C180 248 340 260 520 292c200 34 340-54 540-46s340-20 580 18v256H-40z" fill="#17634c"/></g>
  <g data-depth="8">
    <path d="M-40 372c240-56 420-22 600-2 200 24 340-52 530-38 210 14 360-18 550-2v190H-40z" fill="#0e4c38"/>
    ${acacia(84, 372, 1.150, '#1d6a45', '#14532f')}${acacia(1044, 348, 0.800, '#1d6a45', '#14532f')}${acacia(1548, 340, 1.050, '#1d6a45', '#14532f')}
    ${hutte(800, 376, 0.900)}${maison(878, 374, 0.950)}${grenier(958, 368, 0.900)}
  </g>
  <g data-depth="12">
    <path d="M-40 428c260-38 460 4 680 6 220 3 400-40 600-30 160 8 260-8 400-2v118H-40z" fill="#b8552f"/>
    ${zebu(610, 446, 0.720)}${zebu(890, 440, 0.820, -1, '#8d3d25', '#6d2c19')}${zebu(716, 458, 1.080)}
    ${eleveur(826, 466, 0.920)}${vendeuse(980, 470, 0.920)}
    <path id="route-hero" d="M-90 488c350-38 610 26 910-10 220-26 360 8 556-16" fill="none" stroke="${C.sable}" stroke-width="24" stroke-linecap="round"/>
    <path d="M-90 488c350-38 610 26 910-10 220-26 360 8 556-16" fill="none" stroke="${C.lait}" stroke-width="2.500" stroke-dasharray="2 18" stroke-linecap="round"/>
    ${boutique(1440, 466, 1.020)}
    <g class="livreur"><animateMotion dur="17s" begin="-7s" repeatCount="indefinite" rotate="auto" keyPoints="0;0.860;0.860;1" keyTimes="0;0.780;0.960;1" calcMode="linear"><mpath href="#route-hero"/></animateMotion>${tricycle(0.820)}</g>
  </g>
  <g data-depth="18"><path d="M-40 508c280-30 540 16 900-8 300-20 500 14 780-14v54H-40z" fill="#8c3a1e"/>
    ${[120, 390, 610, 930, 1210, 1520].map(x => `<path d="M${x} 506q-3-14-10-20M${x} 506q0-16 2-24M${x} 506q4-12 11-18" fill="none" stroke="#d88f2c" stroke-width="2.500" stroke-linecap="round"/>`).join('')}
  </g>
</svg>`;

/* ---------- Une scène par étape de la route du lait ---------- */
const sol = (tone, tone2) => `<path d="M0 292c110-18 300 24 480-6v74H0z" fill="${tone}"/><path d="M0 326c150-14 320 20 480-4v38H0z" fill="${tone2}"/>`;
const scenes = {
  elever: () => `<rect width="480" height="360" fill="#e7f1df"/><circle cx="392" cy="76" r="38" fill="${C.soleil}"/>${acacia(400, 300, 1.750)}${sol('#d7a866', '#bd8a4a')}${zebu(150, 310, 1.350)}${zebu(78, 290, 0.850, 1, '#8d3d25', '#6d2c19')}${eleveur(322, 318, 1.400)}`,
  collecter: () => `<rect width="480" height="360" fill="#e2eef5"/><circle cx="72" cy="70" r="32" fill="${C.soleil}"/>${maison(348, 298, 2.050)}
    <rect x="300" y="132" width="100" height="24" rx="6" fill="${C.vert}"/><text x="350" y="149" text-anchor="middle" font-family="'Figtree','Avenir Next',sans-serif" font-weight="700" font-size="13" fill="${C.lait}">Collecte</text>
    ${sol('#cfa06a', '#b7834b')}${bidon(92, 316, 1.500)}${bidon(134, 322, 1.750)}${bidon(180, 314, 1.350)}${vendeuse(252, 322, 1.480)}`,
  transformer: () => `<rect width="480" height="360" fill="#fff0cc"/><path d="M40 40h120v92H40z" fill="#fbe3a0"/><path d="M100 40v92M40 86h120" stroke="#fff0cc" stroke-width="6"/>${sol('#d9b07b', '#c3955c')}
    <g fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity=".900" class="vapeur"><path d="M128 156c-16-18 14-26 0-46"/><path d="M160 152c-16-20 14-30 0-52"/><path d="M192 158c-16-18 14-26 0-44"/></g>
    <rect x="96" y="178" width="128" height="94" rx="14" fill="#c9d3cf"/><rect x="88" y="166" width="144" height="18" rx="9" fill="#8e9b95"/><rect x="110" y="200" width="100" height="8" rx="4" fill="#e9efec"/>
    <path d="M108 272h104v20H108z" fill="#4a3a30"/><path d="M132 292q6-18 12 0q6-18 12 0q6-18 12 0q6-18 12 0z" fill="${C.terre}"/>
    <rect x="262" y="236" width="190" height="14" rx="7" fill="#8a5a33"/><path d="M276 250h10v66h-10zM428 250h10v66h-10z" fill="#8a5a33"/>
    ${tchoukouArt(312, 232, 1.100)}${[388, 418].map(x => `<rect x="${x}" y="186" width="22" height="50" rx="8" fill="#fff"/><rect x="${x + 6}" y="176" width="10" height="10" rx="2" fill="${C.terre}"/><rect x="${x}" y="204" width="22" height="16" fill="${C.vert}"/>`).join('')}
    ${vendeuse(54, 318, 1.400, false)}`,
  vendre: () => `<rect width="480" height="360" fill="#f6e3ca"/><circle cx="414" cy="66" r="30" fill="${C.soleil}"/>${acacia(58, 296, 1.250)}${sol('#cf9a62', '#b47c46')}${boutique(300, 308, 1.900)}<g transform="translate(96 322)">${tricycle(1.050)}</g>`,
  savourer: () => `<rect width="480" height="360" fill="#2a3770"/><circle cx="398" cy="70" r="30" fill="#f8e7b0"/><circle cx="386" cy="62" r="26" fill="#2a3770"/>
    ${[[60, 50], [120, 90], [210, 40], [300, 100], [440, 140], [34, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="#f8e7b0"/>`).join('')}
    ${vendeuse(128, 318, 1.750, false)}
    <circle cx="340" cy="186" r="30" fill="${C.peau}"/><path d="M309 186c-2-44 64-44 62 0-16-16-46-16-62 0z" fill="${C.terre}"/><path d="M298 292c0-70 84-70 84 0z" fill="${C.soleil}"/>
    <path d="M0 262h480v98H0z" fill="#8a4a2a"/><path d="M0 262h480v14H0z" fill="#a85c33"/>
    ${bol(246, 262, 1.350)}${verre(88, 270, 1.250)}${verre(392, 270, 1.250)}${tchoukouArt(146, 284, 0.900)}`
};
/* ---------- Photos réalistes ----------
   Un fichier posé dans assets/photos/ (nom.jpg, .png ou .webp) remplace le dessin du même nom.
   Sans fichier, le dessin reste. La liste des images attendues est dans PHOTOS.md. */
const EXT = ['jpg', 'png', 'webp'], connues = {}; // nom → extension trouvée, '' si aucun fichier
const DECRIT = { accueil: 'Un troupeau de zébus et ses éleveurs dans le Sahel au soleil couchant', elever: 'Un éleveur et ses zébus', collecter: 'La collecte du lait au village', transformer: 'La transformation du lait à la laiterie', vendre: 'Une boutique de quartier', savourer: 'Un repas en famille', entreprise: 'L’équipe au travail à la laiterie' };
const vue = (nom, classe = 'vue') => connues[nom] === '' ? '' : `<img class="${classe}" data-vue="${nom}" src="assets/photos/${nom}.${connues[nom] || EXT[0]}" alt="${DECRIT[nom] || ''}">`;
document.addEventListener('load', e => {
  const im = e.target, nom = im.dataset?.vue;
  if (!nom) return;
  connues[nom] = im.src.split('.').pop();
  im.classList.add('chargee');
  im.closest('.hero')?.classList.add('hero--photo');
}, true);
document.addEventListener('error', e => {
  const im = e.target, nom = im.dataset?.vue;
  if (!nom) return;
  const suivante = EXT[EXT.indexOf(im.src.split('.').pop()) + 1];
  if (suivante) im.src = `assets/photos/${nom}.${suivante}`;
  else { connues[nom] = ''; im.remove(); }
}, true);
const scene = (id, nom = id) => `<svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration">${scenes[id]()}</svg>${vue(nom)}`;

/* ---------- Emballages illustrés (produits sans photo) ---------- */
const mots = (t, max = 11) => t.split(' ').reduce((l, m) => { const d = l[l.length - 1]; if (d && (d + ' ' + m).length <= max) l[l.length - 1] = d + ' ' + m; else l.push(m); return l; }, []).slice(0, 3);
const etiquette = (t, y, fill = '#fff', size = 17) => mots(t).map((l, i, a) => `<text x="100" y="${y + (i - (a.length - 1) / 2) * (size + 2)}" text-anchor="middle" dominant-baseline="middle" font-family="'Bricolage Grotesque','Avenir Next',sans-serif" font-weight="800" font-size="${size}" fill="${fill}">${l}</text>`).join('');
const emballages = {
  bottle: (c, t) => `<path d="M82 14h36v22H82z" fill="${c}"/><path d="M80 36h40c0 18 22 26 22 52v128c0 10-8 18-18 18H76c-10 0-18-8-18-18V88c0-26 22-34 22-52z" fill="#fff"/><path d="M58 112h84v78H58z" fill="${c}"/>${etiquette(t, 150)}<path d="M70 96v10M70 198v20" stroke="#e3e8e4" stroke-width="6" stroke-linecap="round"/>`,
  tub: (c, t) => `<rect x="34" y="62" width="132" height="24" rx="10" fill="#e8ece9"/><path d="M42 86h116l-10 126c-1 9-8 14-17 14H69c-9 0-16-5-17-14z" fill="#fff"/><path d="M46 112h108l-6 74H52z" fill="${c}"/>${etiquette(t, 150)}`,
  pouch: (c, t) => `<path d="M42 28h116l8 196c0 8-6 12-14 12H48c-8 0-14-4-14-12z" fill="#fffdf6"/><path d="M42 28h116l1 20H41z" fill="${c}"/><path d="M52 38h96" stroke="#fff" stroke-width="2" stroke-dasharray="4 5"/><circle cx="100" cy="132" r="54" fill="${c}"/>${etiquette(t, 132, '#fff', 15)}<path d="M62 206h76" stroke="${c}" stroke-width="7" stroke-linecap="round" opacity=".350"/>`,
  jar: (c, t) => `<rect x="62" y="40" width="76" height="28" rx="8" fill="#8a5a33"/><path d="M58 68h84c14 10 22 24 22 44v92c0 16-10 26-26 26H62c-16 0-26-10-26-26v-92c0-20 8-34 22-44z" fill="${c}" opacity=".920"/><rect x="36" y="116" width="128" height="72" fill="#fffdf6"/>${etiquette(t, 152, '#4a2f10', 16)}<path d="M52 90c-4 6-6 12-6 18" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".600"/>`
};
const emballage = (type, color, label) => `<svg viewBox="0 0 200 250" role="img" aria-label="${label} (illustration)">${(emballages[type] || emballages.pouch)(color, label)}</svg>`;

/* ---------- Devantures ---------- */
const devanture = (color, nom, photo) => `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="180" fill="#eef4ea"/><circle cx="272" cy="36" r="18" fill="${C.soleil}"/>${acacia(36, 164, 0.850)}<path d="M0 160h320v20H0z" fill="#d7a866"/>${boutique(168, 164, 1.180, color, nom)}</svg>` + (photo ? vue(photo) : '');

/* ---------- Cartes ---------- */
const FRONTIERE = [[0.17,14.97],[0.66,14.96],[1.35,15.30],[2.00,15.32],[3.01,15.41],[3.60,15.57],[3.85,16.05],[4.20,16.40],[4.25,19.15],[5.75,19.45],[7.00,20.20],[8.00,21.00],[9.40,22.00],[10.50,22.60],[11.99,23.47],[13.50,23.08],[14.23,22.62],[15.00,23.00],[16.00,23.45],[15.90,22.00],[15.50,20.00],[15.60,18.50],[15.50,16.90],[14.40,15.75],[13.45,14.40],[13.60,13.70],[13.30,13.50],[12.50,13.10],[11.40,13.35],[10.20,13.22],[9.60,12.80],[8.70,12.92],[7.80,13.35],[7.00,13.00],[6.40,13.60],[5.40,13.85],[4.14,13.48],[3.95,12.75],[3.65,11.70],[3.30,11.95],[2.85,12.35],[2.40,11.90],[2.05,12.70],[1.40,12.95],[0.98,13.05],[0.99,13.45],[0.45,13.95],[0.38,14.45]];
const FLEUVE = [[-0.10,15.35],[0.35,15.00],[0.72,14.74],[1.02,14.58],[1.45,14.21],[1.74,13.94],[1.90,13.70],[2.11,13.51],[2.30,13.33],[2.45,13.05],[2.62,12.72],[2.85,12.35],[3.12,12.02],[3.45,11.88],[3.65,11.70],[4.10,11.40]];
const chemin = (pts, pr, close) => pts.map((p, i) => (i ? 'L' : 'M') + pr(p).map(v => v.toFixed(1)).join(' ')).join('') + (close ? 'Z' : '');
const lisse = (pts, pr) => { const q = pts.map(pr); let d = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;
  for (let i = 1; i < q.length - 1; i++) { const m = [(q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2]; d += `Q${q[i][0].toFixed(1)} ${q[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; }
  const f = q[q.length - 1]; return d + `L${f[0].toFixed(1)} ${f[1].toFixed(1)}`; };

const carte = () => {
  const pr = ([lon, lat]) => [(lon - 0.15) * 150, (15.45 - lat) * 150];
  const pays = ([lon, lat]) => [455 + lon * 11.500, 24 + (23.600 - lat) * 11.500];
  const villes = [['Niamey', 2.11, 13.51, 16, -12, true], ['Tillabéri', 1.45, 14.21, 14, -10], ['Kollo', 2.33, 13.31, 14, 14], ['Dosso', 3.19, 13.05, 14, 2]];
  const etiq = [['Mali', 1.25, 15.22], ['Burkina Faso', 0.20, 12.55], ['Bénin', 2.55, 11.72], ['Nigeria', 3.85, 12.30]];
  return `<svg class="carte" viewBox="0 0 660 560" role="img" aria-label="Carte schématique du Sud-Ouest du Niger : Niamey, Tillabéri, Kollo et Dosso le long du fleuve Niger">
    <defs><clipPath id="cadre-carte"><rect width="660" height="560" rx="28"/></clipPath></defs>
    <g clip-path="url(#cadre-carte)">
      <rect width="660" height="560" fill="#0a3527"/>
      <path d="${chemin(FRONTIERE, pr, true)}" fill="#14664b" stroke="#a9d23c" stroke-width="2" stroke-dasharray="6 6"/>
      <path d="${lisse(FLEUVE, pr)}" fill="none" stroke="#6fc3d6" stroke-width="9" stroke-linecap="round" class="fleuve"/>
      <path d="${lisse(FLEUVE, pr)}" fill="none" stroke="#e6f7fa" stroke-width="2" stroke-dasharray="2 14" stroke-linecap="round" class="courant"/>
      ${etiq.map(([n, lo, la]) => { const [x, y] = pr([lo, la]); return `<text x="${x}" y="${y}" class="voisin">${n}</text>`; }).join('')}
      <text x="${pr([0.86, 14.52])[0]}" y="${pr([0.86, 14.52])[1]}" class="nom-fleuve" transform="rotate(38 ${pr([0.86, 14.52]).join(' ')})">fleuve Niger</text>
      ${villes.map(([n, lo, la, dx, dy, cap], i) => { const [x, y] = pr([lo, la]); return `<g class="ville" style="--d:${i * 0.350}s"><circle class="onde" cx="${x}" cy="${y}" r="${cap ? 13 : 9}"/><circle cx="${x}" cy="${y}" r="${cap ? 9 : 6}" fill="${cap ? C.soleil : C.lait}"/><text x="${x + dx}" y="${y + dy}" class="${cap ? 'capitale' : ''}">${n}</text></g>`; }).join('')}
      <rect x="443" y="14" width="203" height="168" rx="16" fill="#06261c" opacity=".920"/>
      <path d="${chemin(FRONTIERE, pays, true)}" fill="#14664b" stroke="#a9d23c" stroke-width="1.200"/>
      <rect x="${pays([0.15, 15.45])[0]}" y="${pays([0.15, 15.45])[1]}" width="${4.400 * 11.500}" height="${3.740 * 11.500}" fill="none" stroke="${C.soleil}" stroke-width="2"/>
    </g></svg>`;
};

/* ---------- Schéma technique (page développeurs) ---------- */
const archi = () => {
  const boite = (x, y, w, t1, t2, tone = '#0f4634', txt = C.lait) => `<g><rect x="${x}" y="${y}" width="${w}" height="70" rx="16" fill="${tone}" stroke="#2c6b52"/><text x="${x + w / 2}" y="${y + 30}" text-anchor="middle" class="t1" fill="${txt}">${t1}</text><text x="${x + w / 2}" y="${y + 51}" text-anchor="middle" class="t2" fill="${txt}">${t2}</text></g>`;
  const lien = d => `<path d="${d}" class="lien"/><path d="${d}" class="flux"/>`;
  return `<svg class="archi" viewBox="0 0 900 440" role="img" aria-label="Architecture : application mobile et site, API des comptes, passerelle, services métier, bases de données et paiement mobile">
    ${lien('M165 90V150')}${lien('M525 90V120H165')}${lien('M450 120V150')}
    ${lien('M270 185H330')}${lien('M450 220V260')}${lien('M165 220V330')}${lien('M450 330V352')}
    ${lien('M560 282H605V235H650')}${lien('M560 312H605V355H650')}
    ${boite(60, 20, 210, 'Application mobile', 'Flutter, Android et iOS', '#fbfaf4', '#0f2118')}
    ${boite(420, 20, 210, 'Tableau de bord', 'Angular', '#fbfaf4', '#0f2118')}
    ${boite(60, 150, 210, 'API comptes', 'NestJS')}
    ${boite(330, 150, 240, 'Passerelle', 'Spring Cloud')}
    ${boite(340, 260, 220, 'Services métier', 'Java, Spring Boot', '#0b5c42')}
    ${boite(650, 200, 200, 'Mobile money', 'NITA', '#c4582f')}
    ${boite(650, 320, 200, 'Messagerie', 'RabbitMQ')}
    ${boite(60, 330, 210, 'Comptes', 'MySQL et Redis')}
    ${boite(345, 352, 210, 'Filière', 'PostgreSQL')}
  </svg>`;
};

const avatar = (ico, tone) => `<span class="avatar avatar--${tone}">${icon(ico)}</span>`;
const pastille = () => `<svg class="pastille" viewBox="0 0 160 160" aria-hidden="true"><defs><path id="rond" d="M80 80m-58 0a58 58 0 1 1 116 0a58 58 0 1 1-116 0"/></defs><circle cx="80" cy="80" r="76" fill="${C.soleil}"/><g class="tourne"><text font-family="'Bricolage Grotesque','Avenir Next',sans-serif" font-weight="800" font-size="17" fill="#3b2406"><textPath href="#rond" textLength="358" lengthAdjust="spacing">du lait d’ici • du lait frais • </textPath></text></g><path d="M80 50s20 21 20 35a20 20 0 0 1-40 0c0-14 20-35 20-35z" fill="#fffdf4"/></svg>`;

PX.art = { FRONTIERE, FLEUVE, chemin, lisse, couleurs: C, vue, icon, paysage, scene, emballage, devanture, carte, archi, avatar, pastille, zebu, eleveur, vendeuse, acacia, hutte, grenier, maison, tricycle, boutique, bidon, bol, verre };
})();
