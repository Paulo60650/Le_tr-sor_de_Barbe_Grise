'use strict';
/* =========================================================
   ART : illustrations SVG, style « vieille gravure, de nuit »
   Scènes en viewBox 0 0 400 500. Zones cliquables : data-hs="id".
   ========================================================= */
window.A = (() => {
  const K = '#140d08';                                   // encre
  const ink = (w = 2) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

  const DEFS = `<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true" focusable="false"><defs>
  <linearGradient id="gNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#08111f"/><stop offset=".65" stop-color="#172b40"/><stop offset="1" stop-color="#2b4659"/></linearGradient>
  <linearGradient id="gNightSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d4555"/><stop offset="1" stop-color="#06111a"/></linearGradient>
  <linearGradient id="gSandN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c8762"/><stop offset="1" stop-color="#4f3f2b"/></linearGradient>
  <linearGradient id="gWoodN" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a2414"/><stop offset=".5" stop-color="#6b4728"/><stop offset="1" stop-color="#3a2414"/></linearGradient>
  <linearGradient id="gDeckN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e4d2e"/><stop offset="1" stop-color="#2f1e10"/></linearGradient>
  <linearGradient id="gStoneN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f8a7e"/><stop offset="1" stop-color="#47433c"/></linearGradient>
  <linearGradient id="gJungleN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23452f"/><stop offset="1" stop-color="#0c1d14"/></linearGradient>
  <linearGradient id="gCaveN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4e6e"/><stop offset="1" stop-color="#2a2236"/></linearGradient>
  <linearGradient id="gGoldN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d77e"/><stop offset="1" stop-color="#a8741a"/></linearGradient>
  <linearGradient id="gParchN" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0dfb6"/><stop offset="1" stop-color="#cdab6e"/></linearGradient>
  <linearGradient id="gCabinR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4c1f1b"/><stop offset="1" stop-color="#1f0d0b"/></linearGradient>
  <linearGradient id="gBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6efd6" stop-opacity=".75"/><stop offset="1" stop-color="#f6efd6" stop-opacity="0"/></linearGradient>
  <radialGradient id="gMoon"><stop offset="0" stop-color="#f6efd6" stop-opacity=".55"/><stop offset=".35" stop-color="#cfe0e8" stop-opacity=".18"/><stop offset="1" stop-color="#cfe0e8" stop-opacity="0"/></radialGradient>
  <radialGradient id="gWarm"><stop offset="0" stop-color="#ffd27a" stop-opacity=".8"/><stop offset="1" stop-color="#ff9a2a" stop-opacity="0"/></radialGradient>
  <radialGradient id="gFog"><stop offset="0" stop-color="#c3d2da" stop-opacity=".42"/><stop offset="1" stop-color="#c3d2da" stop-opacity="0"/></radialGradient>
  <radialGradient id="gGlowN"><stop offset="0" stop-color="#fff3c0" stop-opacity=".95"/><stop offset="1" stop-color="#ffcf3f" stop-opacity="0"/></radialGradient>
  <radialGradient id="gCrystal"><stop offset="0" stop-color="#d9fbff" stop-opacity=".95"/><stop offset="1" stop-color="#5fd0e8" stop-opacity="0"/></radialGradient>
  <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="${K}" stroke-width="1.3" opacity=".6"/></pattern>
  <pattern id="hatchL" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1="0" y1="0" x2="0" y2="6" stroke="#e9dcb8" stroke-width="1" opacity=".22"/></pattern>
  <pattern id="xhatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6 M0 0 H6" stroke="${K}" stroke-width="1.1" opacity=".55"/></pattern>
  <filter id="fSh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#000" flood-opacity=".45"/></filter>
  <filter id="fBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
  </defs></svg>`;

  /* ---------- outils ---------- */
  const svg = (inner, par = 'xMidYMid meet', bands = []) =>
    `<svg viewBox="0 0 400 500" preserveAspectRatio="${par}" xmlns="http://www.w3.org/2000/svg">${bands.map(([y, h, f]) => `<rect x="-800" y="${y}" width="2000" height="${h}" fill="${f}"/>`).join('')}${inner}</svg>`;
  const hs = (id, inner) => `<g class="hs" data-hs="${id}">${inner}</g>`;
  const touch = (cx, cy, r = 28) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent"/>`;
  const area = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`;
  const T = (x, y, s = 1) => `transform="translate(${x} ${y}) scale(${s})"`;
  const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

  const stars = (n, seed, h = 230) => {
    const r = rnd(seed); let o = '';
    for (let i = 0; i < n; i++) {
      const x = (r() * 1100 - 350).toFixed(1), y = (r() * h).toFixed(1), rad = (r() * 1.2 + .4).toFixed(2), op = (.35 + r() * .65).toFixed(2);
      const tw = r() < .35;
      o += `<circle cx="${x}" cy="${y}" r="${rad}" fill="#f4ecd4" opacity="${op}"${tw ? ` class="twinkle" style="animation-delay:${(r() * 4).toFixed(2)}s"` : ''}/>`;
    }
    return o;
  };
  const moon = (x, y, r = 28) => `<circle cx="${x}" cy="${y}" r="${r * 3.4}" fill="url(#gMoon)"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="#efe6c6" ${ink(1.5)}/>
    <path d="M${x - r * .15} ${y - r * .99} A${r} ${r} 0 0 0 ${x - r * .15} ${y + r * .99} A${r * .7} ${r} 0 0 1 ${x - r * .15} ${y - r * .99}Z" fill="url(#hatch)" opacity=".5"/>
    <circle cx="${x + r * .3}" cy="${y - r * .25}" r="${r * .17}" fill="#d6c99f"/><circle cx="${x - r * .05}" cy="${y + r * .38}" r="${r * .12}" fill="#d6c99f"/><circle cx="${x + r * .5}" cy="${y + r * .28}" r="${r * .08}" fill="#d6c99f"/>`;
  const cloudN = (x, y, s = 1) => `<g ${T(x, y, s)}><g class="cloud"><path d="M-70 0 Q-48 -16 -16 -9 Q8 -24 42 -9 Q66 -8 76 2 Q20 10 -70 0Z" fill="#1d3247" stroke="#6f8ea0" stroke-width="1.2" opacity=".9"/></g></g>`;
  const waves = (y, op = .3, len = 26, amp = 4, off = 0) => {
    let d = `M${-300 + off} ${y}`;
    for (let x = -300 + off; x < 720; x += len) d += ` q ${len / 2} ${-amp} ${len} 0`;
    return `<path d="${d}" stroke="#a9c7d4" stroke-opacity="${op}" stroke-width="1.6" fill="none" stroke-linecap="round" class="wave"/>`;
  };
  const shimmer = (x, y0, y1) => {
    let o = '<g class="shimmer">';
    for (let i = 0, y = y0; y < y1; y += 8, i++) { const w = Math.max(6, 26 - i * 1.4 + (i % 2) * 8); o += `<line x1="${x - w}" y1="${y}" x2="${x + w}" y2="${y}" stroke="#f3ecd0" stroke-width="2" opacity="${Math.max(.1, .7 - i * .05).toFixed(2)}" stroke-linecap="round"/>`; }
    return o + '</g>';
  };
  const fog = (y, seed = 3, op = 1) => {
    const r = rnd(seed); let o = `<g opacity="${op}" pointer-events="none"><g class="fog">`;
    for (let i = 0; i < 6; i++) o += `<ellipse cx="${(r() * 900 - 250).toFixed(0)}" cy="${(y + r() * 40 - 20).toFixed(0)}" rx="${(120 + r() * 120).toFixed(0)}" ry="${(16 + r() * 18).toFixed(0)}" fill="url(#gFog)"/>`;
    return o + '</g></g>';
  };
  const fireflies = (n, seed, x0, y0, w, h) => {
    const r = rnd(seed); let o = '<g pointer-events="none">';
    for (let i = 0; i < n; i++) o += `<circle cx="${(x0 + r() * w).toFixed(0)}" cy="${(y0 + r() * h).toFixed(0)}" r="2" fill="#f3f08a" class="firefly" style="animation-delay:${(r() * 5).toFixed(2)}s;animation-duration:${(4 + r() * 4).toFixed(1)}s"/>`;
    return o + '</g>';
  };

  const palm = (x, y, s = 1, lean = 20, nuts = true) => {
    const leaf = (a, m) => `<g transform="${m ? 'scale(-1 1) ' : ''}rotate(${a})"><path d="M0 0 Q34 -26 80 8 Q60 -2 40 -2 Q20 -4 0 0Z" fill="#1e3a2a" ${ink(1.4)}/><path d="M4 -2 Q38 -18 74 6" stroke="#416d50" stroke-width="1.2" fill="none"/></g>`;
    const crown = [-72, -38, -4, 26].map(a => leaf(a, 0) + leaf(a, 1)).join('');
    const coco = nuts ? `<circle cx="-6" cy="7" r="6" fill="#2b1c10" ${ink(1.2)}/><circle cx="6" cy="8" r="6" fill="#2b1c10" ${ink(1.2)}/>` : '';
    const d = `M0 0 Q${lean * .1} -75 ${lean} -130`;
    return `<g ${T(x, y, s)}>
      <path d="${d}" stroke="${K}" stroke-width="16" fill="none" stroke-linecap="round"/>
      <path d="${d}" stroke="#4a3322" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="${d}" stroke="#22160d" stroke-width="11" stroke-dasharray="2 8" fill="none"/>
      <g transform="translate(${lean} -130)"><g class="sway">${crown}${coco}</g></g></g>`;
  };
  const rock = (x, y, s = 1) => `<g ${T(x, y, s)}>
    <path d="M-42 12 Q-46 -14 -24 -26 Q-6 -42 18 -30 Q42 -26 44 0 Q46 12 32 14Z" fill="url(#gStoneN)" ${ink(2)}/>
    <path d="M-40 10 Q-38 -6 -26 -14 Q-18 2 -2 13Z" fill="url(#hatch)"/>
    <path d="M-20 -21 Q-4 -33 14 -25" stroke="#c7d2d4" stroke-width="2" fill="none" opacity=".6"/></g>`;
  const lantern = (x, y, lit = true, s = 1) => `<g ${T(x, y, s)}>
    ${lit ? '<circle r="48" cy="-8" fill="url(#gWarm)" class="flicker"/>' : ''}
    <path d="M-6 -30 Q0 -40 6 -30" fill="none" ${ink(2)}/>
    <path d="M-10 -26 H10 L8 -20 H-8Z" fill="#3a2a1c" ${ink(1.5)}/>
    <rect x="-9" y="-20" width="18" height="24" fill="${lit ? '#ffd27a' : '#3c3a34'}" ${ink(1.5)}/>
    <path d="M-3 -20 V4 M3 -20 V4" stroke="${K}" stroke-width="1.5"/>
    ${lit ? '<path d="M0 -14 Q4 -7 0 -3 Q-4 -7 0 -14Z" fill="#fff6d0" class="flicker"/>' : ''}
    <path d="M-11 4 H11 L9 9 H-9Z" fill="#3a2a1c" ${ink(1.5)}/></g>`;
  const crate = (x, y, w = 40, h = 34, label = '') => `<g transform="translate(${x} ${y})">
    <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="url(#gWoodN)" ${ink(2)}/>
    <path d="M${-w / 2 + 3} ${-h + 3} L${w / 2 - 3} -3 M${-w / 2} ${-h / 2} H${w / 2}" stroke="${K}" stroke-width="1.5" opacity=".7"/>
    ${label ? `<rect x="-15" y="${-h / 2 - 9}" width="30" height="17" rx="2" fill="#d9c79c" ${ink(1)}/><text y="${-h / 2 + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${K}" font-family="Alegreya Sans, sans-serif">${label}</text>` : ''}</g>`;
  const barrel = (x, y, s = 1) => `<g ${T(x, y, s)}>
    <path d="M-15 -20 Q-20 0 -15 20 L15 20 Q20 0 15 -20Z" fill="url(#gWoodN)" ${ink(2)}/>
    <path d="M-17.5 -9 H17.5 M-17.5 9 H17.5" stroke="#1c1c20" stroke-width="3.5"/>
    <ellipse cx="0" cy="-20" rx="15" ry="4" fill="#4a3018" ${ink(1.5)}/></g>`;
  const parrot = (x, y, s = 1, body = '#a83228', wing = '#2c5aa0', flip = false, asleep = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <path d="M-2 18 L-12 64 L-5 65 L4 22Z" fill="${wing}" ${ink(1.3)}/><path d="M2 18 L3 62 L9 60 L7 20Z" fill="#c9a23a" ${ink(1.3)}/>
    <path d="M4 -26 Q17 -22 16 -4 Q15 16 4 26 Q-6 22 -10 6 Q-12 -14 4 -26Z" fill="${body}" ${ink(1.6)}/>
    <path d="M-8 -6 Q-2 -13 7 -4 Q9 12 0 27 Q-11 14 -8 -6Z" fill="${wing}" ${ink(1.4)}/>
    <path d="M-5 2 Q0 8 2 18 M-2 -2 Q4 6 5 14" stroke="${K}" stroke-width="1" fill="none" opacity=".6"/>
    <path d="M2 -40 Q16 -43 18 -29 Q16 -20 6 -20 Q-4 -22 -4 -32 Q-2 -39 2 -40Z" fill="${body}" ${ink(1.6)}/>
    <ellipse cx="9" cy="-31" rx="5.5" ry="4.5" fill="#ece3cc" ${ink(1)}/>
    ${asleep ? `<path d="M6 -31 Q9 -29 12 -31" stroke="${K}" stroke-width="1.5" fill="none"/>` : `<circle cx="10" cy="-31" r="2" fill="${K}"/><circle cx="10.6" cy="-31.6" r=".7" fill="#fff"/>`}
    <path d="M16 -35 Q27 -33 23 -20 Q21 -25 16 -25Z" fill="#2b2b2b" ${ink(1.2)}/>
    <path d="M-4 26 l-3 7 M4 26 l3 7" stroke="#555" stroke-width="2.5" stroke-linecap="round"/></g>`;
  const skull = (x, y, s = 1) => `<g ${T(x, y, s)}>
    <path d="M-16 4 Q-18 -20 0 -20 Q18 -20 16 4 L12 8 L12 16 L-12 16 L-12 8Z" fill="#e8e0cc" ${ink(1.8)}/>
    <ellipse cx="-7" cy="-3" rx="5" ry="6" fill="${K}"/><ellipse cx="7" cy="-3" rx="5" ry="6" fill="${K}"/>
    <path d="M0 4 L-3 9 L3 9Z" fill="${K}"/><path d="M-7 12 V16 M-2.5 12 V16 M2.5 12 V16 M7 12 V16" stroke="${K}" stroke-width="1.3"/></g>`;
  const chest = (x, y, s = 1, state = 'closed') => {
    const body = `<rect x="-34" y="-14" width="68" height="38" rx="3" fill="url(#gWoodN)" ${ink(2.2)}/><path d="M-34 6 H34" stroke="#b08a3a" stroke-width="4"/><rect x="-18" y="-14" width="6" height="38" fill="#b08a3a" ${ink(1)}/><rect x="12" y="-14" width="6" height="38" fill="#b08a3a" ${ink(1)}/>`;
    if (state === 'closed') return `<g ${T(x, y, s)}><path d="M-34 -14 Q-34 -40 0 -40 Q34 -40 34 -14Z" fill="#4f321a" ${ink(2.2)}/><path d="M-34 -14 H34" stroke="#b08a3a" stroke-width="4"/><rect x="-18" y="-40" width="6" height="26" fill="#b08a3a"/><rect x="12" y="-40" width="6" height="26" fill="#b08a3a"/>${body}<rect x="-7" y="-20" width="14" height="16" rx="2" fill="#c9a23a" ${ink(1.5)}/><circle cy="-13" r="2.2" fill="${K}"/></g>`;
    const inside = state === 'treasure'
      ? `<circle cy="-16" r="70" fill="url(#gGlowN)" class="flicker"/><ellipse cy="-14" rx="31" ry="9" fill="url(#gGoldN)" ${ink(1.2)}/><circle cx="-14" cy="-20" r="6" fill="#f2cf5f" ${ink(1.2)}/><circle cx="6" cy="-24" r="6" fill="#f2cf5f" ${ink(1.2)}/><circle cx="18" cy="-17" r="5" fill="#f2cf5f" ${ink(1.2)}/><path d="M-4 -30 l6 -8 l6 8 l-6 6Z" fill="#b3203f" ${ink(1)}/>`
      : state === 'empty' ? `<ellipse cy="-14" rx="31" ry="9" fill="#120c08" ${ink(1.2)}/>`
        : `<ellipse cy="-14" rx="31" ry="9" fill="#5d574d" ${ink(1.2)}/><circle cx="-12" cy="-18" r="7" fill="#7d776c" ${ink(1.2)}/><circle cx="8" cy="-20" r="8" fill="#6d675c" ${ink(1.2)}/><circle cx="20" cy="-15" r="5" fill="#857e72" ${ink(1.2)}/>`;
    return `<g ${T(x, y, s)}><g class="lid"><path d="M-34 -18 L-30 -58 Q0 -70 30 -58 L34 -18Z" fill="#4f321a" ${ink(2.2)}/><path d="M-28 -50 Q0 -60 28 -50" stroke="#b08a3a" stroke-width="4" fill="none"/></g>${inside}${body}</g>`;
  };
  const ship = (x, y, s = 1, black = false, flip = false) => {
    const sail = black ? '#17171d' : '#d8cfb3', sst = black ? '#3a3a46' : '#8d8467';
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <rect x="-3" y="-96" width="6" height="96" fill="#2a1a0e" ${ink(1.2)}/>
    <path d="M-3 -86 Q-48 -64 -44 -18 L-3 -18Z" fill="${sail}" stroke="${sst}" stroke-width="1.5"/><path d="M-3 -86 Q-48 -64 -44 -18 L-3 -18Z" fill="url(#hatch)" opacity=".35"/>
    <path d="M3 -82 Q42 -60 38 -20 L3 -20Z" fill="${sail}" stroke="${sst}" stroke-width="1.5"/>
    <path d="M3 -96 L30 -90 L3 -84Z" fill="${black ? '#7a1a1a' : K}"/>
    <path d="M-66 -4 L66 -4 L52 24 Q0 32 -52 24Z" fill="url(#gWoodN)" ${ink(2.2)}/>
    <path d="M-62 5 H62" stroke="${black ? '#7a1a1a' : '#b08a3a'}" stroke-width="2.5"/>
    ${lantern(56, -6, true, .45)}</g>`;
  };
  const bat = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="batfly" d="M0 0 Q-6 -8 -16 -4 Q-12 0 -14 6 Q-6 2 0 6 Q6 2 14 6 Q12 0 16 -4 Q6 -8 0 0Z" fill="#0b0810" stroke="#3a3248" stroke-width=".8"/></g>`;
  const feather = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0 Q8 -24 2 -48 Q-8 -24 0 0Z" fill="#101014" stroke="#4a4a58" stroke-width="1"/><path d="M0 2 Q2 -24 2 -46" stroke="#5a5a68" stroke-width="1" fill="none"/></g>`;
  const clockFace = (cx, cy, r, h, m) => {
    const ma = m * 6, ha = (h % 12) * 30 + m * .5;
    const ticks = Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="${-r + 3}" x2="0" y2="${-r + (i % 3 ? 7 : 10)}" stroke="${K}" stroke-width="${i % 3 ? 1.5 : 2.5}" transform="rotate(${i * 30})"/>`).join('');
    const nums = [12, 3, 6, 9].map((n, i) => `<text x="${(Math.sin(i * Math.PI / 2) * (r - 17)).toFixed(1)}" y="${(-Math.cos(i * Math.PI / 2) * (r - 17) + r * .14).toFixed(1)}" font-size="${(r * .38).toFixed(1)}" text-anchor="middle" font-weight="800" fill="${K}" font-family="IM Fell English SC, serif">${n}</text>`).join('');
    return `<g transform="translate(${cx} ${cy})"><circle r="${r * 2}" fill="url(#gWarm)" opacity=".6"/><circle r="${r}" fill="#ecdcae" ${ink(2.5)}/>${ticks}${nums}
      <line x1="0" y1="4" x2="0" y2="${-r * .5}" stroke="${K}" stroke-width="${r > 40 ? 6 : 3.5}" stroke-linecap="round" transform="rotate(${ha})"/>
      <line x1="0" y1="5" x2="0" y2="${-r * .78}" stroke="${K}" stroke-width="${r > 40 ? 3.5 : 2.2}" stroke-linecap="round" transform="rotate(${ma})"/><circle r="${r > 40 ? 5 : 2.5}" fill="${K}"/></g>`;
  };
  const house = (x, y, w, h, lit = [1, 0]) => `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2b2a30" ${ink(2)}/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#hatchL)"/>
    <path d="M${x} ${y + h * .45} H${x + w} M${x + w * .5} ${y} V${y + h}" stroke="#18171b" stroke-width="5"/>
    <path d="M${x - 8} ${y} L${x + w / 2} ${y - 38} L${x + w + 8} ${y}Z" fill="#1a1d24" ${ink(2)}/>
    ${[0, 1].map(i => `<rect x="${x + (i ? w - 28 : 10)}" y="${y + 14}" width="18" height="20" fill="${lit[i] ? '#f0b85a' : '#1a1a22'}" ${ink(1.5)}/>${lit[i] ? `<rect x="${x + (i ? w - 38 : 0)}" y="${y + 4}" width="38" height="40" fill="url(#gWarm)" opacity=".5" class="flicker"/>` : ''}`).join('')}</g>`;
  function corbeauSil(x, y, s = 1) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 0 Q-12 -30 0 -34 Q12 -30 10 0 L14 30 H-14Z" fill="#050507"/><path d="M-22 -32 Q0 -40 22 -32 Q14 -48 0 -50 Q-14 -48 -22 -32Z" fill="#050507"/><circle cx="-3" cy="-26" r="1.5" fill="#d33"/><circle cx="3" cy="-26" r="1.5" fill="#d33"/></g>`; }
  function rowboat() { return `<g transform="translate(150 226)"><path d="M-34 0 Q0 16 34 0 L28 -6 H-28Z" fill="#1a1414" ${ink(1.5)}/>${corbeauSil(-6, -6, .45)}<rect x="6" y="-14" width="20" height="10" fill="#4f321a" ${ink(1)}/></g>`; }

  /* ---------- portraits ---------- */
  const bgFace = (x, y, s = 1) => `<g ${T(x, y, s)}>
    <path d="M-46 14 Q-50 70 -20 100 L0 112 L20 100 Q50 70 46 14 Z" fill="#cfcabd" ${ink(2)}/>
    <path d="M-30 30 Q-34 70 -14 96 M-14 36 Q-16 76 -4 104 M0 40 V108 M14 36 Q16 76 4 104 M30 30 Q34 70 14 96" stroke="#7d786c" stroke-width="1.4" fill="none"/>
    <path d="M-34 -16 Q-36 30 -20 34 Q0 44 20 34 Q36 30 34 -16 Q30 -40 0 -40 Q-30 -40 -34 -16Z" fill="#d9b48c" ${ink(2)}/>
    <path d="M-34 -10 Q-30 20 -18 30 L-26 -6Z" fill="url(#hatch)"/>
    <path d="M-26 24 Q-12 12 0 20 Q12 12 26 24 Q12 34 0 26 Q-12 34 -26 24Z" fill="#b9b4a6" ${ink(1.5)}/>
    <path d="M-2 0 Q-6 14 2 16" stroke="${K}" stroke-width="2" fill="none"/>
    <ellipse cx="-14" cy="-6" rx="10" ry="8" fill="${K}"/><path d="M-36 -20 L32 -24" stroke="${K}" stroke-width="2.5"/>
    <path d="M8 -6 Q14 -10 20 -6" stroke="${K}" stroke-width="2" fill="none"/><circle cx="14" cy="-5" r="2.6" fill="${K}"/>
    <path d="M6 -16 L22 -18" stroke="${K}" stroke-width="2.5"/>
    <path d="M-62 -22 Q0 -42 62 -22 Q44 -86 0 -84 Q-44 -86 -62 -22Z" fill="#1b1a20" ${ink(2)}/>
    <path d="M-62 -22 Q0 -42 62 -22 Q44 -86 0 -84 Q-44 -86 -62 -22Z" fill="url(#hatchL)"/>
    <path d="M-62 -22 Q0 -38 62 -22" stroke="#b08a3a" stroke-width="3" fill="none"/>
    ${skull(0, -56, .55)}</g>`;
  const corbeauFace = (x, y, s = 1) => `<g ${T(x, y, s)}>
    <path d="M-40 60 Q-30 30 0 26 Q30 30 40 60 L40 110 H-40Z" fill="#141418" ${ink(2)}/>
    <path d="M-12 30 L0 60 L12 30" fill="#7a1a1a" ${ink(1.5)}/>
    <path d="M-26 -14 Q-28 24 -10 34 Q0 40 10 34 Q28 24 26 -14 Q22 -36 0 -36 Q-22 -36 -26 -14Z" fill="#cfae92" ${ink(2)}/>
    <path d="M-26 -10 Q-22 18 -12 28 L-20 -4Z" fill="url(#hatch)"/>
    <path d="M-2 -6 L-12 14 L2 14" fill="#bd9a7e" ${ink(1.8)}/>
    <path d="M-16 -12 L-4 -8 M6 -8 L18 -12" stroke="${K}" stroke-width="3"/>
    <path d="M-13 -4 Q-9 -7 -5 -4 M5 -4 Q9 -7 13 -4" stroke="${K}" stroke-width="2" fill="none"/><circle cx="-9" cy="-4" r="1.8" fill="#8a1a1a"/><circle cx="9" cy="-4" r="1.8" fill="#8a1a1a"/>
    <path d="M-14 22 Q0 16 14 22 M-14 22 Q-20 20 -22 14 M14 22 Q20 20 22 14" stroke="${K}" stroke-width="2.2" fill="none"/>
    <path d="M-6 26 Q0 30 8 25" stroke="${K}" stroke-width="1.5" fill="none"/>
    <path d="M12 -2 L20 18" stroke="#9a6a5a" stroke-width="1.5"/>
    <path d="M-58 -16 Q0 -30 58 -16 Q50 -40 30 -44 Q0 -76 -30 -44 Q-50 -40 -58 -16Z" fill="#0d0d11" ${ink(2)}/>
    <path d="M-58 -16 Q0 -28 58 -16" stroke="#7a1a1a" stroke-width="3" fill="none"/>
    ${feather(30, -40, 30, .9)}</g>`;

  const avatar = who => {
    const box = c => `<svg viewBox="-40 -40 80 80" xmlns="http://www.w3.org/2000/svg"><circle r="38" fill="#efdfb8" stroke="${K}" stroke-width="2.5"/><circle r="38" fill="url(#hatchL)"/><g clip-path="circle(37px)">${c}</g><circle r="34" fill="none" stroke="#8a6a3a" stroke-width="1"/></svg>`;
    if (who === 'bg') return box(`<g transform="translate(0 10) scale(.42)">${bgFace(0, 0, 1)}</g>`);
    if (who === 'corbeau') return box(`<g transform="translate(0 6) scale(.55)">${corbeauFace(0, 0, 1)}</g>`);
    if (who === 'plume') return box(parrot(-4, 8, .95, '#2f7a4a', '#c9a23a'));
    if (who === 'pico') return box(parrot(-4, 8, .95, '#2c5aa0', '#a83228'));
    if (who === 'vieux') return box(parrot(-4, 8, .95, '#7d7a72', '#4a4a52'));
    if (who === 'narr') return box(`<g><circle r="24" fill="none" stroke="${K}" stroke-width="2.5"/><path d="M0 -22 L6 0 L0 22 L-6 0Z" fill="#7a1a1a" ${ink(1)}/><path d="M-22 0 L0 -5 L22 0 L0 5Z" fill="#3a2a1a"/><circle r="3" fill="#efdfb8"/></g>`);
    return box(parrot(-4, 8, .95));
  };

  /* ---------- objets (cartes) : viewBox 0 0 64 64 ---------- */
  const I = {
    pelle: `<path d="M44 6 L58 20" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M44 6 L58 20" stroke="#6b4728" stroke-width="4" stroke-linecap="round"/><path d="M49 15 L31 33" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M49 15 L31 33" stroke="#6b4728" stroke-width="4" stroke-linecap="round"/><path d="M34 30 L12 52 Q5 46 8 37 L26 22Z" fill="#8f979e" ${ink(2)}/><path d="M24 30 L14 40" stroke="#d7dde0" stroke-width="2"/>`,
    hamecon: `<path d="M34 6 V40 Q34 55 21 55 Q10 55 10 44" stroke="${K}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M34 6 V40 Q34 55 21 55 Q10 55 10 44" stroke="#aeb6bc" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 44 L4 50 M10 44 L15 36" stroke="#aeb6bc" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="6" r="4" fill="none" ${ink(2)}/>`,
    bouteille: `<g transform="rotate(-25 32 32)"><rect x="26" y="3" width="12" height="9" rx="2" fill="#6b4728" ${ink(1.5)}/><path d="M27 12 H37 V20 Q48 26 48 38 V54 Q48 60 42 60 H22 Q16 60 16 54 V38 Q16 26 27 20Z" fill="#3f7a64" fill-opacity=".8" ${ink(2)}/><rect x="24" y="30" width="16" height="20" rx="2" fill="#efdfb8" transform="rotate(8 32 40)" ${ink(1)}/><path d="M21 34 Q19 44 21 52" stroke="#cfe7dc" stroke-width="2" fill="none" opacity=".7"/></g>`,
    papier: `<path d="M12 8 H46 L52 14 V56 H12Z" fill="#f3e8cc" ${ink(2)}/><path d="M46 8 V14 H52" fill="#d9c79c" ${ink(1.5)}/><text x="32" y="38" font-size="16" text-anchor="middle" fill="#b8a77e" font-family="serif">?</text>`,
    message: `<path d="M12 8 H46 L52 14 V56 H12Z" fill="#e6cf98" ${ink(2)}/><path d="M18 20 H44 M18 27 H44 M18 34 H40 M18 41 H44 M18 48 H32" stroke="#5a3a1a" stroke-width="2" stroke-linecap="round"/><path d="M12 30 Q24 40 52 26" stroke="#a8741a" stroke-width="8" opacity=".25" fill="none"/>`,
    lanterne: `<circle cx="32" cy="36" r="22" fill="url(#gWarm)"/><path d="M26 10 Q32 2 38 10" fill="none" ${ink(2.5)}/><path d="M20 14 H44 L41 20 H23Z" fill="#3a2a1c" ${ink(2)}/><rect x="22" y="20" width="20" height="28" fill="#ffd27a" ${ink(2)}/><path d="M28 20 V48 M36 20 V48" stroke="${K}" stroke-width="2"/><path d="M19 48 H45 L42 55 H22Z" fill="#3a2a1c" ${ink(2)}/>`,
    miroir: `<path d="M14 10 L44 6 L54 30 L40 56 L12 50 L8 28Z" fill="#a9c2cc" ${ink(2)}/><path d="M18 16 L38 12 M14 30 L30 20 M22 44 L44 26" stroke="#eef6f8" stroke-width="2.5" stroke-linecap="round"/><path d="M30 6 L28 30 L44 56" stroke="${K}" stroke-width="1.2" opacity=".6" fill="none"/>`,
    note: `<path d="M10 10 H54 V54 H10Z" fill="#efdfb8" ${ink(2)}/><g transform="translate(64 0) scale(-1 1)"><path d="M16 20 H48 M16 27 H44 M16 34 H48 M16 41 H38" stroke="#3a2a1a" stroke-width="2.2" stroke-linecap="round"/></g><circle cx="32" cy="12" r="3" fill="#7a1a1a" ${ink(1)}/>`,
    note2: `<path d="M10 10 H54 V54 H10Z" fill="#efdfb8" ${ink(2)}/><path d="M16 20 H48 M16 27 H44 M16 34 H48 M16 41 H38" stroke="#3a2a1a" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="12" r="3" fill="#7a1a1a" ${ink(1)}/><circle cx="46" cy="47" r="7" fill="none" stroke="#a8741a" stroke-width="2"/><path d="M46 43 V47 L49 49" stroke="#a8741a" stroke-width="2" fill="none"/>`,
    huile: `<path d="M16 22 H48 V56 H16Z" fill="#5b6a3a" ${ink(2)}/><path d="M22 22 V14 H34 V22" fill="#3a3a2a" ${ink(2)}/><path d="M34 16 L50 8" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M34 16 L50 8" stroke="#8d8d6a" stroke-width="2.5" stroke-linecap="round"/><rect x="22" y="32" width="20" height="14" fill="#d9c79c" ${ink(1)}/><path d="M28 36 Q32 30 36 36 Q36 42 32 42 Q28 42 28 36Z" fill="#a8741a"/>`,
    piece: `<circle cx="32" cy="32" r="26" fill="url(#gGoldN)" ${ink(2.5)}/><circle cx="32" cy="32" r="20" fill="none" stroke="#8a5a10" stroke-width="1.5"/>${[[22, 22], [40, 24], [26, 40], [42, 42], [33, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#1a120a"/>`).join('')}`,
    longuevue: `<g transform="rotate(-30 32 32)"><rect x="4" y="26" width="18" height="12" fill="#6b4728" ${ink(2)}/><rect x="20" y="24" width="18" height="16" fill="#b08a3a" ${ink(2)}/><rect x="36" y="22" width="24" height="20" fill="#6b4728" ${ink(2)}/><ellipse cx="60" cy="32" rx="3" ry="10" fill="#a9c2cc" ${ink(1.5)}/><path d="M22 28 H36" stroke="#f2dc94" stroke-width="2"/></g>`,
    torche: `<path d="M28 60 L24 26 H40 L36 60Z" fill="#5a3a20" ${ink(2)}/><path d="M21 26 H43 L40 15 H24Z" fill="#4a4a4a" ${ink(2)}/><path d="M24 15 Q32 7 40 15" fill="#2a2018" ${ink(1.5)}/>`,
    torche_h: `<path d="M28 60 L24 26 H40 L36 60Z" fill="#5a3a20" ${ink(2)}/><path d="M21 26 H43 L40 15 H24Z" fill="#4a4a4a" ${ink(2)}/><path d="M24 15 Q32 7 40 15" fill="#7a6a2a" ${ink(1.5)}/><path d="M26 30 Q27 38 25 44 M38 30 Q37 36 39 42" stroke="#c9b24a" stroke-width="2.5" fill="none"/>`,
    torche2: `<circle cx="32" cy="16" r="18" fill="url(#gWarm)"/><path d="M28 60 L24 30 H40 L36 60Z" fill="#5a3a20" ${ink(2)}/><path d="M21 30 H43 L40 21 H24Z" fill="#4a4a4a" ${ink(2)}/><path d="M32 0 Q46 13 40 21 Q32 27 24 21 Q18 13 32 0Z" fill="#ff8d1a" ${ink(1.2)}/><path d="M32 8 Q39 15 36 20 Q32 23 28 20 Q25 15 32 8Z" fill="#ffe14d"/>`,
    cle: `<circle cx="18" cy="21" r="12" fill="none" stroke="${K}" stroke-width="8"/><circle cx="18" cy="21" r="12" fill="none" stroke="#8a6a3a" stroke-width="5"/><path d="M27 30 L55 57 M45 47 L51 41 M51 53 L57 47" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M27 30 L55 57 M45 47 L51 41 M51 53 L57 47" stroke="#8a6a3a" stroke-width="5" stroke-linecap="round"/>`,
    roue: `<circle cx="32" cy="32" r="27" fill="#d9c79c" ${ink(2.2)}/><circle cx="32" cy="32" r="17" fill="#b08a3a" ${ink(2)}/><circle cx="32" cy="32" r="4" fill="${K}"/>${'ABCDEFGH'.split('').map((l, i) => `<text x="${(32 + Math.sin(i * Math.PI / 4) * 22).toFixed(1)}" y="${(32 - Math.cos(i * Math.PI / 4) * 22 + 3).toFixed(1)}" font-size="7" font-weight="800" text-anchor="middle" fill="${K}">${l}</text>`).join('')}${'DEFGHIJK'.split('').map((l, i) => `<text x="${(32 + Math.sin(i * Math.PI / 4) * 11.5).toFixed(1)}" y="${(32 - Math.cos(i * Math.PI / 4) * 11.5 + 2.5).toFixed(1)}" font-size="6" font-weight="800" text-anchor="middle" fill="#efdfb8">${l}</text>`).join('')}`,
    lettre: `<path d="M10 12 H54 V54 H10Z" fill="#e8dcc0" ${ink(2)}/><path d="M16 22 H46 M16 29 H40 M16 36 H48 M16 43 H34" stroke="#7a1a1a" stroke-width="2.2" stroke-linecap="round"/><circle cx="46" cy="46" r="7" fill="#7a1a1a" ${ink(1.5)}/>${feather(52, 30, 20, .55)}`,
    carte: `<path d="M6 12 L22 6 L42 12 L58 6 V52 L42 58 L22 52 L6 58Z" fill="#e6cf98" ${ink(2)}/><path d="M22 6 V52 M42 12 V58" stroke="#8a6a3a" stroke-width="1.2"/><path d="M12 46 Q22 34 30 38 T46 22" stroke="${K}" stroke-width="1.6" stroke-dasharray="3 3" fill="none"/><path d="M44 16 L52 24 M52 16 L44 24" stroke="#8a1a1a" stroke-width="3.5" stroke-linecap="round"/>`,
    morceau: `<path d="M10 10 H50 L54 22 L48 30 L54 40 L50 54 H10 Z" fill="#e6cf98" ${ink(2)}/><path d="M16 44 Q26 30 34 34 T48 20" stroke="${K}" stroke-width="1.6" stroke-dasharray="3 3" fill="none"/><path d="M40 16 L46 22 M46 16 L40 22" stroke="#8a1a1a" stroke-width="2.5"/>`
  };
  const itemSvg = id => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${I[id] || I.morceau}</svg>`;
  const coin = `<svg viewBox="0 0 24 24" class="ico"><circle cx="12" cy="12" r="10" fill="url(#gGoldN)" stroke="${K}" stroke-width="1.6"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#7a5010" stroke-width="1.2"/></svg>`;
  const mapIco = `<svg viewBox="0 0 24 24" class="ico"><path d="M2 5 L8 3 L16 5 L22 3 V19 L16 21 L8 19 L2 21Z" fill="#e6cf98" stroke="${K}" stroke-width="1.4"/><path d="M15 8 L19 12 M19 8 L15 12" stroke="#8a1a1a" stroke-width="2"/></svg>`;

  /* =========================================================
     SCÈNES
     ========================================================= */
  const BANDS = {
    crique: [[0, 260, 'url(#gNight)'], [228, 92, 'url(#gNightSea)'], [312, 188, 'url(#gSandN)']],
    port: [[0, 300, 'url(#gNight)'], [232, 90, 'url(#gNightSea)'], [320, 180, 'url(#gDeckN)']],
    pont: [[0, 240, 'url(#gNight)'], [200, 60, 'url(#gNightSea)'], [250, 250, 'url(#gDeckN)']],
    brouillard: [[0, 210, 'url(#gNight)'], [180, 320, 'url(#gNightSea)']],
    perroquets: [[0, 250, 'url(#gNight)'], [140, 170, '#0f2418'], [300, 200, 'url(#gSandN)']],
    jungle: [[0, 500, '#0e2016'], [0, 120, '#08140d']],
    grotte: [[0, 500, '#020104']],
    temple: [[0, 500, 'url(#gJungleN)'], [0, 92, '#08140d'], [420, 80, '#18301f']],
    corbeau: [[0, 300, '#2a110e'], [300, 200, '#1a0b09']],
    crane: [[0, 260, 'url(#gNight)'], [196, 100, 'url(#gNightSea)'], [276, 224, 'url(#gSandN)']]
  };
  const sv = (k, inner) => svg(inner, 'xMidYMid meet', BANDS[k]);
  const S = {};

  // 1. LA CRIQUE AU CLAIR DE LUNE
  S.crique = f => sv('crique', `
    <rect width="400" height="260" fill="url(#gNight)"/>${stars(90, 7)}${moon(305, 76, 27)}${cloudN(120, 70, .9)}${cloudN(250, 140, .6)}
    <path d="M250 232 Q300 214 360 226 L420 232Z" fill="#101c26"/>
    <rect y="228" width="400" height="92" fill="url(#gNightSea)"/>${shimmer(305, 236, 312)}
    ${waves(244, .3)}${waves(268, .25, 30, 5, 10)}${waves(292, .2, 22, 3, 4)}
    ${fog(250, 11, .8)}
    <path d="M-30 330 L-30 100 Q10 84 44 112 L76 104 Q108 134 100 196 Q128 238 116 300 L140 334Z" fill="url(#gStoneN)" ${ink(2.2)}/>
    <path d="M-30 330 L-30 140 Q20 150 40 200 Q60 260 110 300 L140 334Z" fill="url(#hatch)"/>
    <path d="M10 104 Q30 98 44 112 M70 112 Q90 128 96 160" stroke="#b9c8cc" stroke-width="2" fill="none" opacity=".6"/>
    <path d="M-20 318 Q120 298 220 310 T420 304 V520 H-20Z" fill="url(#gSandN)"/>
    <path d="M-20 318 Q120 298 220 310 T420 304" stroke="#c9d8de" stroke-width="3" fill="none" opacity=".5"/>
    <rect x="-20" y="430" width="440" height="80" fill="url(#hatch)" opacity=".35"/>
    ${hs('plage', area(0, 318, 400, 182))}
    ${hs('bois', `${touch(318, 404, 26)}<path d="M290 410 Q318 396 350 404 L352 412 Q320 404 292 418Z" fill="#5b4a3a" ${ink(1.8)}/><path d="M340 402 L356 388" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`)}
    ${hs('traces', `${touch(210, 455, 38)}<g fill="#3a2e20" opacity=".75">${[[150, 488], [166, 478], [180, 470], [198, 462], [212, 452], [230, 446], [244, 438], [262, 432]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y + (i % 2) * 6}" rx="4" ry="6.5" transform="rotate(-60 ${x} ${y})"/>`).join('')}</g>`)}
    ${hs('trou', f.creuse
      ? `${touch(282, 424, 26)}<ellipse cx="282" cy="426" rx="26" ry="9" fill="#2a2016" ${ink(1.5)}/><path d="M252 428 q10 -12 20 -4 M296 422 q10 -10 18 2" fill="#7d6a4a"/>`
      : `${touch(282, 424, 26)}<g fill="#6d5c40" opacity=".8"><circle cx="276" cy="424" r="1.6"/><circle cx="286" cy="420" r="1.3"/><circle cx="290" cy="428" r="1.6"/></g>`)}
    ${hs('barque', f.barque
      ? `${touch(110, 392, 46)}<g transform="translate(110 400) rotate(-14)"><path d="M-60 0 Q0 30 60 0 L52 -8 Q0 14 -52 -8Z" fill="url(#gWoodN)" ${ink(2)}/><path d="M-56 -4 Q0 22 56 -4" stroke="${K}" stroke-width="1.2" fill="none"/></g>`
      : `${touch(110, 392, 46)}<path d="M50 404 Q110 344 170 404Z" fill="url(#gWoodN)" ${ink(2.2)}/><path d="M60 398 Q110 356 160 398 M72 404 Q110 370 148 404" stroke="${K}" stroke-width="1.3" fill="none" opacity=".7"/><path d="M50 404 Q110 344 170 404Z" fill="url(#hatch)" opacity=".5"/>`)}
    ${f.barque && !f.pelle ? hs('pelle', `${touch(108, 424, 24)}<g transform="translate(90 406) scale(.55)"><g class="appear">${I.pelle}</g></g>`) : ''}
    ${hs('filet', `${touch(44, 432, 34)}<path d="M30 470 V380" stroke="${K}" stroke-width="6"/><path d="M30 470 V380" stroke="#5a3a20" stroke-width="3"/>
      <path d="M30 384 Q50 400 62 450 Q44 456 30 460 M30 400 L58 420 M30 420 L60 440 M40 390 L36 458 M50 396 L46 456" stroke="#8a7a5a" stroke-width="1.2" fill="none"/>
      ${f.hamecon ? '' : '<path d="M52 426 V436 Q52 441 47 441 Q43 441 43 437" stroke="#e6edf0" stroke-width="2" fill="none" class="glint"/>'}`)}
    ${hs('lanterne', f.lanterne ? `${touch(344, 352, 30)}${rock(344, 362, .9)}` : `${touch(344, 340, 34)}${rock(344, 362, .9)}${lantern(344, 334)}`)}
    ${hs('crabe', `${touch(214, 482, 20)}<g transform="translate(214 484) scale(.8)"><ellipse rx="14" ry="9" fill="#7a2a1a" ${ink(1.5)}/><path d="M-12 -4 L-20 -12 M12 -4 L20 -12 M-10 6 L-18 12 M10 6 L18 12" stroke="${K}" stroke-width="2"/><circle cx="-5" cy="-9" r="2" fill="#efe6c6"/><circle cx="5" cy="-9" r="2" fill="#efe6c6"/></g>`)}
    ${f.spy ? `<g class="appear">${corbeauSil(78, 108)}</g>` : ''}
  `);

  // 2. LE PORT ENDORMI
  S.port = f => sv('port', `
    <rect width="400" height="300" fill="url(#gNight)"/>${stars(60, 21, 200)}${moon(52, 56, 18)}${cloudN(80, 64, .7)}
    <rect x="280" y="232" width="140" height="90" fill="url(#gNightSea)"/>${shimmer(350, 240, 300)}${waves(250, .3, 22, 3, 280)}
    ${f.gone ? '' : hs('navire_noir', `${touch(356, 238, 40)}<g class="rock-ship">${ship(358, 252, .55, true)}</g>`)}
    ${house(-12, 156, 100, 164, [1, 1])}
    ${hs('barbier', `<rect x="-10" y="150" width="100" height="170" fill="transparent"/>
      <rect x="2" y="264" width="62" height="44" fill="#f0b85a" ${ink(2)}/><rect x="2" y="264" width="62" height="44" fill="url(#gWarm)" class="flicker"/>
      <ellipse cx="33" cy="284" rx="13" ry="15" fill="#a9c2cc" ${ink(1.5)}/><path d="M26 278 L34 272" stroke="#fff" stroke-width="2"/>
      ${f.miroir ? '' : `<path d="M40 304 L52 300 L50 308Z" fill="#cfe2ea" class="glint" ${ink(1)}/>`}
      <rect x="4" y="232" width="74" height="18" fill="#2a1a10" ${ink(1.5)}/><text x="41" y="245" font-size="11" text-anchor="middle" fill="#e6cf98" font-family="IM Fell English SC, serif">BARBIER</text>
      <rect x="80" y="246" width="9" height="62" fill="#efe6d6" ${ink(1.5)}/><path d="M80 252 L89 260 M80 266 L89 274 M80 280 L89 288 M80 294 L89 302" stroke="#8a1a1a" stroke-width="3.5"/>`)}
    ${hs('horloge', `<rect x="104" y="40" width="70" height="290" fill="transparent"/>
      <path d="M112 330 V92 H166 V330Z" fill="url(#gStoneN)" ${ink(2.2)}/><path d="M112 330 V92 H130 V330Z" fill="url(#hatch)"/>
      <path d="M106 92 L139 30 L172 92Z" fill="#1a1d24" ${ink(2)}/><path d="M139 30 V14" stroke="${K}" stroke-width="2"/>
      ${clockFace(139, 128, 22, 9, 50)}
      <rect x="128" y="230" width="22" height="40" fill="#1a1a22" ${ink(1.5)}/>`)}
    <rect x="176" y="146" width="114" height="174" fill="#33282a" ${ink(2)}/><rect x="176" y="146" width="114" height="174" fill="url(#hatchL)"/>
    <path d="M168 146 L233 104 L298 146Z" fill="#1a1d24" ${ink(2)}/>
    <rect x="186" y="160" width="94" height="22" fill="#2a1a10" ${ink(1.5)}/><text x="233" y="176" font-size="12" text-anchor="middle" fill="#e6cf98" font-family="IM Fell English SC, serif">GASTON · Marchand</text>
    <rect x="190" y="198" width="26" height="30" fill="#1a1a22" ${ink(1.5)}/><rect x="250" y="198" width="26" height="30" fill="#f0b85a" ${ink(1.5)}/>
    ${hs('note', `<rect x="208" y="236" width="50" height="84" fill="#3a2414" ${ink(2)}/><circle cx="250" cy="282" r="2.5" fill="#b08a3a"/>
      ${f.note ? '' : `<g><rect x="218" y="250" width="28" height="24" fill="#efdfb8" ${ink(1.3)} transform="rotate(-4 232 262)"/><path d="M243 256 H223 M241 262 H225 M243 268 H229" stroke="#3a2a1a" stroke-width="1.5" transform="rotate(-4 232 262)"/></g>`}`)}
    <rect y="320" width="400" height="180" fill="url(#gDeckN)"/>
    <path d="M-20 360 H420 M-20 400 H420 M-20 440 H420 M-20 480 H420" stroke="${K}" stroke-width="1.6" opacity=".55"/>
    <path d="M60 320 V360 M190 360 V400 M300 320 V360 M110 400 V440 M250 440 V480 M340 400 V440" stroke="${K}" stroke-width="1.6" opacity=".55"/>
    ${fog(320, 5, .7)}
    ${hs('lampadaire', `<rect x="296" y="230" width="40" height="130" fill="transparent"/><path d="M316 360 V258" stroke="${K}" stroke-width="7"/><path d="M316 360 V258" stroke="#3a3a3e" stroke-width="4"/>${lantern(316, 258, true, 1.05)}`)}
    ${f.bidon ? '' : hs('bidon', `${touch(338, 444, 24)}<g transform="translate(322 424) scale(.55)">${I.huile}</g>`)}
    ${hs('chat', `${touch(226, 432, 26)}${barrel(226, 452, 1)}<g transform="translate(226 426)"><path d="M-14 6 Q-14 -10 0 -10 Q14 -10 14 6Z" fill="#0d0d10"/><circle cx="8" cy="-12" r="7" fill="#0d0d10"/><path d="M3 -17 L5 -24 L9 -18 M10 -18 L14 -24 L14 -15" fill="#0d0d10"/><circle cx="10" cy="-12" r="1.6" fill="#e6d34a" class="blink"/><path d="M-14 4 Q-26 -2 -20 -14" stroke="#0d0d10" stroke-width="3" fill="none"/></g>`)}
    ${hs('coffre', `${touch(104, 424, 46)}${chest(104, 438, 1.15, f.open ? 'empty' : 'closed')}
      ${f.open ? '' : `<g transform="translate(104 452)"><rect x="-30" y="-9" width="60" height="18" rx="3" fill="#2a2a2e" ${ink(1.5)}/><text y="5" font-size="11" text-anchor="middle" fill="#e6cf98" font-weight="800" font-family="Alegreya Sans, sans-serif" letter-spacing="2">? ? ? ?</text></g>`}`)}
  `);

  // 3. LE PONT DE LA SARDINE
  S.pont = f => sv('pont', `
    <rect width="400" height="240" fill="url(#gNight)"/>${stars(70, 33, 200)}${moon(80, 60, 20)}
    <rect y="200" width="400" height="60" fill="url(#gNightSea)"/>${waves(214, .3)}${fog(214, 9, .6)}
    <g transform="rotate(${f.done ? 0 : -5} 200 520)">
    <rect x="188" y="-20" width="22" height="350" fill="#2a1a0e" ${ink(2)}/>
    <path d="M197 16 Q110 60 116 184 L197 184Z" fill="#d8cfb3" ${ink(1.5)}/><path d="M197 16 Q110 60 116 184 L150 184 Q140 90 197 40Z" fill="url(#hatch)" opacity=".5"/>
    <path d="M202 26 Q290 70 282 180 L202 180Z" fill="#cfc6a8" ${ink(1.5)}/>
    <path d="M197 16 L10 236 M208 16 L392 236 M200 60 L60 236 M206 60 L340 236" stroke="#6b5a3a" stroke-width="1.6"/>
    ${lantern(120, 214, true, .9)}${lantern(286, 210, true, .9)}
    <rect x="-20" y="236" width="440" height="20" fill="#2a1a0e" ${ink(1.5)}/>
    <path d="M-20 256 H420 V520 H-20Z" fill="url(#gDeckN)"/>
    <path d="M-20 300 H420 M-20 350 H420 M-20 400 H420 M-20 450 H420" stroke="${K}" stroke-width="1.5" opacity=".55"/>
    <path d="M20 236 V256 M80 236 V256 M140 236 V256 M260 236 V256 M320 236 V256 M380 236 V256" stroke="${K}" stroke-width="5"/>
    ${hs('plume', `${touch(52, 214, 34)}${parrot(52, 214, .95, '#2f7a4a', '#c9a23a')}`)}
    ${hs('barre', `${touch(338, 330, 46)}<g transform="translate(338 330)"><circle r="34" fill="none" ${ink(7)}/><circle r="34" fill="none" stroke="#5a3a20" stroke-width="4"/><circle r="9" fill="#5a3a20" ${ink(2)}/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="0" y1="0" x2="0" y2="-46" stroke="${K}" stroke-width="7" stroke-linecap="round" transform="rotate(${a})"/><line x1="0" y1="0" x2="0" y2="-45" stroke="#5a3a20" stroke-width="4" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}</g><rect x="332" y="364" width="12" height="70" fill="#2a1a0e" ${ink(1.5)}/>`)}
    ${hs('cordage', `${touch(86, 446, 40)}<g transform="translate(86 450)">${[34, 26, 18, 10].map(r => `<ellipse rx="${r}" ry="${(r * .42).toFixed(1)}" fill="none" stroke="${K}" stroke-width="6"/><ellipse rx="${r}" ry="${(r * .42).toFixed(1)}" fill="none" stroke="#a08a5a" stroke-width="3.5"/>`).join('')}
      ${f.lv ? '' : `<g transform="translate(-4 -30) scale(.5)" class="glint">${I.longuevue}</g>`}</g>`)}
    ${hs('caisses', `<rect x="140" y="330" width="150" height="130" fill="transparent"/>
      ${f.done ? `${crate(176, 452, 44, 34, '15')}${crate(222, 452, 44, 34, '12')}${crate(268, 452, 40, 30, '10')}${crate(198, 418, 40, 30, '8')}${crate(244, 418, 38, 28, '6')}${crate(220, 388, 36, 28, '5')}${crate(150, 418, 34, 26, '4')}`
      : `${crate(170, 456, 44, 34, '15')}${crate(222, 448, 40, 30, '12')}<g transform="rotate(16 260 430)">${crate(262, 458, 40, 30, '10')}</g>${crate(196, 420, 40, 30, '8')}<g transform="rotate(-12 240 400)">${crate(242, 412, 38, 28, '6')}</g>${crate(160, 420, 34, 26, '5')}${crate(214, 388, 32, 26, '4')}`}`)}
    </g>
  `);

  // 4. LE BROUILLARD
  S.brouillard = f => sv('brouillard', `
    <rect width="400" height="210" fill="url(#gNight)"/>${stars(30, 44, 150)}${moon(310, 70, 22)}
    <rect y="180" width="400" height="320" fill="url(#gNightSea)"/>
    ${hs('phare', `${touch(44, 176, 30)}<path d="M36 196 L40 150 H50 L54 196Z" fill="#b9b4a6" ${ink(1.5)}/><rect x="38" y="142" width="14" height="10" fill="#ffd27a" ${ink(1.2)}/><g transform="translate(45 147)"><g class="beam"><path d="M0 0 L220 -26 L220 26Z" fill="url(#gBeam)" opacity=".5"/></g></g>`)}
    ${hs('lueur', `${touch(330, 196, 26)}<circle cx="330" cy="196" r="14" fill="#ff5a3a" opacity=".25" class="flicker"/><circle cx="330" cy="196" r="2.5" fill="#ff7a4a"/>`)}
    ${hs('rochers', `${touch(150, 230, 40)}<g opacity=".7">${rock(130, 232, .7)}${rock(176, 240, .45)}</g>`)}
    ${waves(196, .25, 18, 3)}${waves(222, .22, 26, 5, 8)}${waves(256, .2, 30, 6)}${waves(296, .18, 34, 6, 12)}
    ${fog(200, 3)}${fog(240, 8)}${fog(280, 15, f.done ? .4 : 1)}
    <path d="M40 520 Q200 290 360 520Z" fill="url(#gWoodN)" ${ink(2.5)}/><path d="M40 520 Q200 290 360 520Z" fill="url(#hatch)" opacity=".4"/>
    <path d="M76 520 Q200 334 324 520" stroke="#b08a3a" stroke-width="3" fill="none"/>
    ${hs('barre', `${touch(200, 440, 62)}<g transform="translate(200 440)"><g class="${f.done ? '' : 'pulse'}"><circle r="46" fill="none" ${ink(9)}/><circle r="46" fill="none" stroke="#5a3a20" stroke-width="5"/><circle r="12" fill="#5a3a20" ${ink(2)}/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="0" y1="0" x2="0" y2="-62" stroke="${K}" stroke-width="8" stroke-linecap="round" transform="rotate(${a})"/><line x1="0" y1="0" x2="0" y2="-61" stroke="#5a3a20" stroke-width="5" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}</g></g>`)}
    ${fog(470, 21, .6)}
  `);

  // 5. L'ÎLE AUX PERROQUETS
  const LETTERS = ['SRQPA', 'TIOAL', 'VNCET', 'GEUBS', 'ODEMU'];
  S.perroquets = f => sv('perroquets', `
    <rect width="400" height="250" fill="url(#gNight)"/>${stars(70, 55, 200)}${moon(330, 54, 20)}
    <rect y="200" width="400" height="80" fill="url(#gNightSea)"/>${shimmer(330, 206, 250)}
    <path d="M-20 160 Q30 96 80 136 Q130 70 190 120 Q240 84 280 130 Q330 100 420 146 V310 H-20Z" fill="#132a1c" ${ink(1.5)}/>
    <path d="M-20 216 Q60 180 120 210 Q200 186 260 216 Q330 192 420 210 V310 H-20Z" fill="#0f2418" ${ink(1.5)}/>
    <path d="M-20 300 Q120 278 240 296 T420 290 V520 H-20Z" fill="url(#gSandN)"/><rect x="-20" y="440" width="440" height="80" fill="url(#hatch)" opacity=".3"/>
    ${fireflies(16, 71, 0, 150, 400, 180)}
    ${hs('vieux', `${touch(46, 180, 32)}<path d="M-10 214 Q40 200 90 214" stroke="${K}" stroke-width="6" fill="none"/><path d="M-10 214 Q40 200 90 214" stroke="#3a2a1a" stroke-width="3" fill="none"/>${parrot(46, 172, .75, '#7d7a72', '#4a4a52', false, !f.vieux)}${f.vieux ? '' : `<text x="68" y="140" font-size="13" fill="#cfe0e8" class="zzz" font-family="IM Fell English SC, serif">z z</text>`}`)}
    ${hs('pico', `${touch(176, 186, 32)}<path d="M120 222 Q170 208 230 222" stroke="${K}" stroke-width="6" fill="none"/><path d="M120 222 Q170 208 230 222" stroke="#3a2a1a" stroke-width="3" fill="none"/>${parrot(176, 182, .8, '#2c5aa0', '#a83228', true)}`)}
    ${hs('pierre', `${touch(108, 408, 62)}<g transform="translate(108 410)"><path d="M-58 44 L-52 -46 L54 -50 L60 42 Z" fill="url(#gStoneN)" ${ink(2.2)}/><path d="M-58 44 L-52 -46 L-36 -47 L-42 43Z" fill="url(#hatch)"/>
      ${LETTERS.map((row, r) => [...row].map((ch, c) => `<text x="${-36 + c * 18}" y="${-26 + r * 16}" font-size="12" text-anchor="middle" fill="#efe6c6" opacity=".9" font-family="IM Fell English SC, serif">${ch}</text>`).join('')).join('')}</g>`)}
    ${hs('totem', `<rect x="270" y="240" width="70" height="236" fill="transparent"/><g transform="translate(304 470)">
      <rect x="-26" y="-12" width="52" height="16" fill="#3a2a1a" ${ink(2)}/>
      ${[0, 1, 2].map(i => `<g transform="translate(0 ${-40 - i * 56})"><rect x="-24" y="-26" width="48" height="52" rx="6" fill="${['#5a3a20', '#4a2f1a', '#5a3a20'][i]}" ${ink(2)}/><rect x="-24" y="-26" width="48" height="52" rx="6" fill="url(#hatch)" opacity=".45"/>
        <circle cx="-9" cy="-6" r="5" fill="${K}"/><circle cx="9" cy="-6" r="5" fill="${K}"/><path d="M-12 12 Q0 18 12 12" stroke="${K}" stroke-width="3" fill="none"/>${f.open ? '' : `<path d="M-24 ${-20 + i * 6} L24 ${-4 + i * 4}" stroke="#2f5a3a" stroke-width="4" opacity=".9"/>`}</g>`).join('')}
      <path d="M-30 -194 L0 -214 L30 -194Z" fill="#7a1a1a" ${ink(2)}/>
      ${f.open && !f.piece ? `<g class="appear"><circle cy="-96" r="30" fill="url(#gGlowN)"/><path d="M-12 -104 L12 -106 L14 -88 L-10 -86Z" fill="#e6cf98" ${ink(1.5)}/></g>` : ''}</g>`)}
    ${f.plumeNoire ? '' : hs('plume_noire', `${touch(214, 474, 22)}${feather(206, 482, 70, .6)}`)}
  `);

  // 6. LA JUNGLE
  S.jungle = f => sv('jungle', `
    <rect width="400" height="500" fill="#0e2016"/>${stars(30, 66, 90)}
    <path d="M-20 0 H420 V120 Q340 150 300 112 Q250 160 200 120 Q150 160 100 116 Q50 150 -20 124Z" fill="#08140d" ${ink(1.5)}/>
    ${palm(30, 250, .75, 14, false)}${palm(256, 236, .55, -12, false)}
    <rect x="300" y="60" width="40" height="230" fill="#5a8a9a" opacity=".55"/>
    <path d="M304 70 V290 M316 64 V290 M330 70 V290" stroke="#dfeef2" stroke-width="2.5" opacity=".5" stroke-dasharray="14 10" class="fall"/>
    ${fireflies(14, 91, 0, 100, 400, 300)}
    ${f.crossed ? `
      <path d="M-20 252 Q200 232 420 254 V520 H-20Z" fill="#3a2c1c" ${ink(1.5)}/><path d="M-20 252 Q200 232 420 254 V520 H-20Z" fill="url(#hatch)" opacity=".3"/>
      ${hs('grotte', `<path d="M230 252 Q232 150 300 148 Q368 150 370 252Z" fill="#17121e" ${ink(2.5)}/><path d="M250 252 Q256 176 300 172 Q346 176 350 252Z" fill="#050308"/>${fog(240, 4, .5)}`)}
      <g transform="translate(100 330)"><circle r="36" fill="#2a2018" ${ink(1.5)}/>${[0, 50, 100, 150, 200, 250, 300].map(a => `<ellipse rx="10" ry="7" fill="#6d675c" ${ink(1.2)} transform="rotate(${a}) translate(38 0)"/>`).join('')}<path d="M-16 6 L16 -6 M-12 -8 L14 8" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g>
      ${hs('torche', `${touch(204, 268, 32)}<path d="M200 304 L198 270 L210 270 L208 304Z" fill="#3a2a1a" ${ink(1.5)}/>${f.torche ? '' : `<g transform="translate(186 236) scale(.55)">${I.torche}</g>`}`)}
      ${hs('mot', `${touch(64, 214, 28)}<path d="M40 252 V150" stroke="${K}" stroke-width="14"/><path d="M40 252 V150" stroke="#3a2a1a" stroke-width="10"/><rect x="50" y="200" width="30" height="26" fill="#e8dcc0" ${ink(1.2)} transform="rotate(6 65 213)"/><path d="M56 208 H74 M56 214 H72 M56 220 H66" stroke="#7a1a1a" stroke-width="1.5" transform="rotate(6 65 213)"/>${feather(68, 206, 50, .4)}`)}
    ` : `
      <path d="M-20 210 L140 210 L150 520 H-20Z" fill="#3a2c1c" ${ink(2)}/><path d="M420 200 L260 200 L250 520 H420Z" fill="#3a2c1c" ${ink(2)}/>
      <path d="M-20 210 L140 210 L150 520 H-20Z" fill="url(#hatch)" opacity=".35"/>
      <rect x="140" y="200" width="120" height="320" fill="#020604"/>${fog(300, 13, .6)}
      ${hs('pont', `<rect x="140" y="190" width="120" height="250" fill="transparent"/>
        <path d="M140 214 Q200 244 260 204" stroke="#a08a5a" stroke-width="3" fill="none"/>
        ${[0, 1, 2, 3, 4].map(i => `<rect x="${150 + i * 21}" y="${(222 + Math.sin(i / 4 * Math.PI) * 14 - i * 2).toFixed(1)}" width="16" height="8" rx="1.5" fill="#6b4728" ${ink(1.3)} transform="rotate(${i * 4 - 8} ${158 + i * 21} 226)"/>`).join('')}
        <text x="200" y="350" font-size="40" text-anchor="middle" fill="#e6cf98" class="pulse-t" font-family="IM Fell English SC, serif">?</text>`)}
      ${hs('panneau', `${touch(70, 160, 44)}<rect x="66" y="150" width="8" height="62" fill="#3a2a1a" ${ink(1.5)}/><rect x="16" y="116" width="108" height="54" rx="3" fill="#8a6a3a" ${ink(2)}/><rect x="16" y="116" width="108" height="54" rx="3" fill="url(#hatch)" opacity=".3"/>
        <text x="70" y="136" font-size="11" text-anchor="middle" fill="${K}" font-family="IM Fell English SC, serif">LE PONT DE LA SUITE</text><text x="70" y="158" font-size="17" text-anchor="middle" fill="${K}" font-weight="800" font-family="Alegreya Sans, sans-serif">3 · 6 · 12 · …</text>`)}
      ${parrot(350, 182, .55, '#a83228', '#2c5aa0', true)}
    `}
    <path d="M-20 520 Q60 440 20 400 M420 520 Q340 450 380 410" stroke="#08140d" stroke-width="34" fill="none"/>
  `);

  // 7. LA GROTTE
  S.grotte = f => sv('grotte', `
    <defs><radialGradient id="gHoleC"><stop offset="0" stop-color="#000"/><stop offset=".5" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient>
    <mask id="mLight" maskUnits="userSpaceOnUse" x="-800" y="0" width="2000" height="500"><rect x="-800" width="2000" height="500" fill="#fff"/><circle id="lightHole" cx="${f.lx || 200}" cy="${f.ly || 300}" r="95" fill="url(#gHoleC)"/>
    <path d="M40 0 L80 0 L190 330 L120 330Z" fill="#000" opacity=".55"/>${f.lit ? '<circle cx="336" cy="320" r="90" fill="#000" opacity=".7"/>' : ''}</mask></defs>
    <rect width="400" height="500" fill="url(#gCaveN)"/><rect width="400" height="500" fill="url(#hatch)" opacity=".35"/>
    <path d="M-20 0 H420 V40 L380 90 L360 40 L330 110 L300 40 L270 80 L240 40 L210 120 L180 40 L150 90 L120 40 L90 100 L60 40 L30 80 L-20 40Z" fill="#2a2236" ${ink(1.5)}/>
    <path d="M40 0 L80 0 L190 330 L120 330Z" fill="url(#gBeam)" opacity=".35"/>
    <path d="M-20 500 V420 Q100 400 200 420 T420 410 V500Z" fill="#2c2536" ${ink(1.5)}/>
    ${hs('flaque', `${touch(210, 456, 34)}<ellipse cx="210" cy="458" rx="64" ry="11" fill="#3a5a7a" opacity=".7" ${ink(1)}/>`)}
    ${hs('chauvesouris', `${touch(110, 130, 36)}${bat(100, 120)}${bat(128, 140, .9)}${bat(86, 150, .8)}`)}
    ${hs('cristal', `<rect x="280" y="220" width="120" height="200" fill="transparent"/><g transform="translate(336 330)">
      ${f.lit ? '<circle r="80" fill="url(#gCrystal)" class="flicker"/>' : ''}
      ${[[-34, 40, 26, 90], [-6, 40, 30, 120], [24, 40, 22, 80], [-50, 40, 18, 60], [40, 40, 16, 56]].map(([x, y, w, h]) => `<path d="M${x - w / 2} ${y} L${x - w / 4} ${y - h} L${x} ${y - h - 12} L${x + w / 4} ${y - h} L${x + w / 2} ${y}Z" fill="${f.lit ? '#9fe7f2' : '#4a6a7a'}" ${ink(1.5)}/><path d="M${x} ${y - h - 10} V${y}" stroke="#dff" stroke-width="1" opacity=".5"/>`).join('')}
      ${f.lit && !f.piece ? `<g class="appear"><rect x="-14" y="-40" width="28" height="20" fill="#e6cf98" ${ink(1.5)} transform="rotate(-6)"/></g>` : ''}</g>`)}
    ${f.cle ? '' : hs('cle', `${touch(214, 250, 26)}<path d="M200 226 L228 226" stroke="#4a4a4a" stroke-width="4"/><path d="M214 226 V238" stroke="#4a4a4a" stroke-width="3"/><g transform="translate(202 240) scale(.4)">${I.cle}</g>`)}
    ${hs('squelette', `${touch(96, 392, 50)}<g transform="translate(96 404)"><rect x="-30" y="0" width="60" height="22" rx="4" fill="#3a2e22" ${ink(1.5)}/>
      ${skull(0, -66, 1.1)}<path d="M0 -48 V-4" stroke="#d9d1bd" stroke-width="5"/><path d="M-14 -40 H14 M-12 -30 H12 M-10 -20 H10" stroke="#d9d1bd" stroke-width="3"/>
      <path d="M-4 -42 L-26 -20 L-30 -2 M4 -42 L26 -24" stroke="#d9d1bd" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${f.roue ? '' : `<g transform="translate(16 -38) scale(.4)">${I.roue}</g>`}
      <path d="M-6 -4 L-18 20 M6 -4 L18 20" stroke="#d9d1bd" stroke-width="4" stroke-linecap="round"/></g>`)}
    <circle id="lightGlow" cx="${f.lx || 200}" cy="${f.ly || 300}" r="90" fill="url(#gWarm)" opacity=".3" pointer-events="none"/>
    <rect x="-800" width="2000" height="500" fill="#020104" opacity=".985" mask="url(#mLight)" pointer-events="none"/>
  `);

  // 8. LE TEMPLE
  S.temple = f => sv('temple', `
    <rect width="400" height="500" fill="url(#gJungleN)"/>${stars(40, 88, 100)}${moon(70, 50, 16)}
    <path d="M-20 0 H420 V90 Q350 120 300 90 Q250 130 200 92 Q150 130 100 92 Q50 120 -20 90Z" fill="#08140d" opacity=".9"/>
    <path d="M60 140 L200 70 L340 140Z" fill="#6f6a5e" ${ink(2.5)}/>
    <rect x="70" y="140" width="260" height="230" fill="url(#gStoneN)" ${ink(2.5)}/><rect x="70" y="140" width="80" height="230" fill="url(#hatch)"/>
    <path d="M70 190 H330 M70 240 H330 M70 290 H330 M70 340 H330 M120 140 V190 M200 190 V240 M280 140 V190 M150 240 V290 M250 290 V340 M300 240 V290" stroke="${K}" stroke-width="1.5" opacity=".55"/>
    <rect x="40" y="370" width="320" height="26" fill="#5f5a4f" ${ink(2)}/><rect x="20" y="396" width="360" height="26" fill="#4f4a40" ${ink(2)}/>
    <path d="M-20 422 H420 V520 H-20Z" fill="#18301f"/>
    ${hs('statue', `${area(0, 230, 70, 170)}${area(330, 230, 70, 170)}
      <g transform="translate(36 340)"><rect x="-22" y="0" width="44" height="30" fill="#5f5a4f" ${ink(2)}/>${parrot(0, -40, 1.3, '#7d786a', '#6a655a')}</g>
      <g transform="translate(364 340)"><rect x="-22" y="0" width="44" height="30" fill="#5f5a4f" ${ink(2)}/>${parrot(0, -40, 1.3, '#7d786a', '#6a655a', true)}</g>`)}
    ${f.open ? `<path d="M140 370 V250 Q140 200 200 200 Q260 200 260 250 V370Z" fill="#050403" ${ink(2.5)}/>
      ${hs('autel', `${area(150, 290, 100, 80)}<rect x="170" y="320" width="60" height="50" fill="#4f4a40" ${ink(1.5)}/><rect x="164" y="314" width="72" height="10" fill="#6f6a5e" ${ink(1.5)}/><path d="M188 314 L212 314 L208 306 L192 306Z" fill="#1a1612"/>`)}
      ${f.lettre ? '' : hs('lettre', `${touch(200, 262, 30)}<g class="appear"><rect x="184" y="246" width="32" height="26" fill="#e8dcc0" ${ink(1.3)} transform="rotate(-5 200 259)"/><path d="M190 254 H210 M190 260 H206 M190 266 H210" stroke="#7a1a1a" stroke-width="1.5"/>${feather(212, 262, -30, .5)}</g>`)}`
    : hs('porte', `${area(140, 200, 120, 170)}
      <path d="M140 370 V250 Q140 200 200 200 Q260 200 260 250 V370Z" fill="#4f4636" ${ink(3)}/><path d="M140 370 V250 Q140 200 200 200 Q170 230 170 370Z" fill="url(#hatch)" opacity=".6"/>
      <path d="M200 204 V370" stroke="${K}" stroke-width="3"/>
      <text x="200" y="262" font-size="22" text-anchor="middle">🦜 🐚</text><text x="200" y="300" font-size="22" text-anchor="middle">⚓ 💀</text>
      <g transform="translate(200 334)"><rect x="-38" y="-12" width="76" height="26" rx="4" fill="#1d1a14" ${ink(1.5)}/><text y="7" font-size="15" text-anchor="middle" fill="#e6cf98" class="pulse-t" font-weight="800">? ? ? ?</text></g>`)}
    <path d="M70 140 Q60 220 80 300 M330 140 Q342 230 322 320 M120 140 Q110 180 126 210" stroke="#1f4a2a" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${fireflies(10, 99, 20, 100, 360, 300)}${fog(420, 31, .6)}
  `);

  // 9. LA CABINE DU CORBEAU
  S.corbeau = f => sv('corbeau', `
    <rect width="400" height="500" fill="url(#gCabinR)"/><rect width="400" height="300" fill="url(#hatch)" opacity=".25"/>
    <path d="M-20 70 H420 M-20 140 H420 M-20 210 H420 M-20 280 H420" stroke="#120605" stroke-width="3"/>
    ${hs('hublot', `${touch(64, 96, 44)}<circle cx="64" cy="96" r="42" fill="#7a5a2a" ${ink(2.5)}/><circle cx="64" cy="96" r="32" fill="url(#gNight)" ${ink(1.5)}/>${moon(74, 88, 9)}<path d="M34 112 Q64 104 94 112 V124 H34Z" fill="#14303d"/>`)}
    ${hs('portrait', `${touch(200, 104, 56)}<rect x="150" y="34" width="100" height="128" fill="#5a3a1a" ${ink(2.5)}/><rect x="160" y="44" width="80" height="108" fill="#2a1c22"/><g transform="translate(200 104) scale(.62)">${corbeauFace(0, -10, 1)}</g>`)}
    ${hs('coffre', `${touch(330, 110, 50)}<rect x="284" y="64" width="92" height="96" rx="6" fill="#3a3a40" ${ink(2.5)}/><rect x="284" y="64" width="30" height="96" fill="url(#hatchL)"/>
      ${f.open ? `<rect x="292" y="72" width="76" height="80" fill="#0c0c0e" ${ink(1.5)}/>${f.piece ? '' : `<g class="appear"><rect x="314" y="102" width="30" height="22" fill="#e6cf98" ${ink(1.5)}/></g>`}`
      : `<circle cx="330" cy="112" r="34" fill="#55555c" ${ink(2)}/><circle cx="330" cy="112" r="24" fill="#4a4a50" ${ink(1.5)}/><circle cx="330" cy="112" r="13" fill="#404046" ${ink(1.5)}/><path d="M330 74 L325 66 H335Z" fill="#c9a23a"/>`}`)}
    ${hs('bougie', `${touch(120, 270, 28)}<circle cx="120" cy="258" r="40" fill="url(#gWarm)" class="flicker"/><rect x="114" y="262" width="12" height="26" fill="#e6dcc4" ${ink(1.2)}/><path d="M120 248 Q125 256 120 262 Q115 256 120 248Z" fill="#ffd27a" class="flicker"/>`)}
    <rect y="300" width="400" height="200" fill="#1a0b09"/><path d="M-20 340 H420 M-20 390 H420 M-20 440 H420" stroke="#0a0403" stroke-width="2"/>
    ${hs('table', `${area(60, 270, 160, 150)}<rect x="60" y="290" width="200" height="20" fill="#4a2a16" ${ink(2)}/><rect x="74" y="310" width="14" height="110" fill="#2e1a0e" ${ink(1.5)}/><rect x="232" y="310" width="14" height="110" fill="#2e1a0e" ${ink(1.5)}/>
      <path d="M150 286 L210 280 L214 290 L152 292Z" fill="#c9b48a" ${ink(1.2)}/><path d="M160 284 L200 282" stroke="#7a1a1a" stroke-width="1.5"/>
      ${f.done || !f.piece ? '' : `<g class="bob"><path d="M96 286 L128 278 L134 290 L100 292Z" fill="#e6cf98" ${ink(1.5)}/></g>`}`)}
    ${hs('dormeur', `${area(230, 340, 180, 120)}<path d="M220 360 Q320 470 420 360" stroke="#8a7a5a" stroke-width="3" fill="none"/>
      <path d="M232 372 Q320 446 408 372 Q320 420 232 372Z" fill="#5a4a3a" ${ink(1.8)}/>
      <g transform="translate(312 396)"><path d="M-60 0 Q0 26 60 0 Q40 -18 0 -16 Q-40 -18 -60 0Z" fill="#141418" ${ink(1.8)}/>
      <path d="M-74 -6 Q-56 -26 -36 -10 Q-56 -2 -74 -6Z" fill="#0d0d11" ${ink(1.5)}/>${feather(-48, -16, -70, .5)}</g>
      ${f.awake ? '' : `<text x="350" y="350" font-size="18" fill="#e6cf98" class="zzz" font-family="IM Fell English SC, serif">Z z z</text>`}`)}
  `);

  // 10. L'ÎLE DU CRÂNE
  S.crane = f => sv('crane', `
    <rect width="400" height="260" fill="url(#gNight)"/>${stars(80, 101, 200)}${moon(316, 70, 34)}
    <rect y="196" width="400" height="100" fill="url(#gNightSea)"/>${shimmer(316, 204, 280)}${waves(214, .3)}${waves(240, .22, 28, 5, 10)}
    ${f.stolen ? `<g class="row-away">${rowboat()}</g>` : ''}
    <path d="M-20 286 Q100 256 200 270 T420 262 V520 H-20Z" fill="url(#gSandN)"/><rect x="-20" y="430" width="440" height="90" fill="url(#hatch)" opacity=".3"/>
    ${palm(240, 300, .7, 10)}${palm(278, 296, .6, -6)}
    ${hs('plage', area(180, 300, 220, 200))}
    ${f.lit ? '<path d="M316 70 L124 318" stroke="#f6efd6" stroke-width="8" opacity=".55" filter="url(#fBlur)" class="appear"/><path d="M316 70 L124 318" stroke="#fffbe8" stroke-width="2" class="appear"/>' : ''}
    ${hs('crane', `<rect x="10" y="230" width="170" height="170" fill="transparent"/><g transform="translate(96 336)">
      <path d="M-70 52 Q-84 -30 -32 -72 Q20 -98 58 -56 Q90 -18 70 52Z" fill="url(#gStoneN)" ${ink(2.5)}/><path d="M-70 52 Q-84 -30 -32 -72 Q-40 -20 -20 52Z" fill="url(#hatch)"/>
      <ellipse cx="-22" cy="-18" rx="18" ry="21" fill="${K}"/><ellipse cx="28" cy="-18" rx="18" ry="21" fill="${K}"/>
      ${f.lit ? '<circle cx="28" cy="-18" r="44" fill="url(#gGlowN)" class="flicker"/><ellipse cx="28" cy="-18" rx="15" ry="18" fill="#fff3c0"/>' : ''}
      <path d="M4 4 L-6 22 L14 22Z" fill="${K}"/>
      ${f.lit ? `<path d="M-36 30 H46 V60 H-36Z" fill="#050403" ${ink(2)}/><g class="appear">${chest(5, 62, .5, 'treasure')}</g>` : `<path d="M-30 36 H40 M-20 30 V46 M-4 30 V46 M12 30 V46 M28 30 V46" stroke="${K}" stroke-width="3"/>`}</g>`)}
    ${hs('palmier', `${area(320, 260, 80, 190)}${palm(370, 446, 1.2, -66)}`)}
    ${f.dug && !f.stolen ? hs('coffre', `${touch(250, 392, 50)}<ellipse cx="250" cy="412" rx="46" ry="12" fill="#1d160e" ${ink(1.5)}/>${chest(250, 402, 1.05, f.opened ? 'decoy' : 'closed')}
      ${f.unlocked || f.opened ? '' : `<g transform="translate(250 382)"><path d="M-9 -4 V-14 Q-9 -22 0 -22 Q9 -22 9 -14 V-4" stroke="#7d868e" stroke-width="4" fill="none"/><rect x="-13" y="-6" width="26" height="22" rx="3" fill="#7d868e" ${ink(1.5)}/>${skull(0, 5, .4)}</g>`}`) : ''}
    ${f.dug && f.stolen ? `<ellipse cx="250" cy="412" rx="46" ry="12" fill="#1d160e" ${ink(1.5)}/>` : ''}
    ${fog(300, 41, .5)}
  `);

  /* ---------- carte au trésor (400x400) ---------- */
  const treasureMap = () => `
    <rect width="400" height="400" fill="url(#gParchN)"/><rect width="400" height="400" fill="url(#hatchL)"/>
    <g stroke="${K}" stroke-width="1" fill="none" opacity=".45">${[30, 60, 90, 120, 150, 180].map(y => `<path d="M14 ${y} q15 -5 30 0 t30 0 t30 0 t30 0 t30 0"/>`).join('')}</g>
    <g transform="translate(80 140) scale(.7)">${ship(0, 0, 1)}</g>
    <g transform="translate(110 64)" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"><path d="M0 0 q10 -18 20 0 M28 0 q10 -18 20 0"/></g><circle cx="168" cy="58" r="6" fill="${K}"/>
    <text x="40" y="186" font-family="IM Fell English SC, serif" font-size="15" fill="${K}">Mer des Brumes</text>
    <path d="M216 34 Q300 6 372 46 Q400 110 362 172 Q290 192 230 162 Q198 100 216 34Z" fill="#d8c48a" ${ink(2)}/><path d="M216 34 Q230 120 300 170 Q250 176 230 162 Q198 100 216 34Z" fill="url(#hatch)" opacity=".6"/>
    <g transform="translate(250 100) scale(.7)"><path d="M-20 18 Q-26 -10 -8 -22 Q10 -30 20 -14 Q28 0 22 18Z" fill="#8f8a7e" ${ink(1.6)}/><ellipse cx="-6" cy="-6" rx="5" ry="6" fill="${K}"/><ellipse cx="9" cy="-6" rx="5" ry="6" fill="${K}"/></g>
    <g fill="${K}" opacity=".8">${[[262, 96], [276, 96], [290, 96], [304, 96], [318, 96], [318, 82], [318, 68]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.2" ry="3.2"/>`).join('')}</g>
    <path d="M310 46 L326 62 M326 46 L310 62" stroke="#8a1a1a" stroke-width="5" stroke-linecap="round"/>
    <text x="292" y="128" font-family="Alegreya Sans, sans-serif" font-weight="800" font-size="11" text-anchor="middle" fill="${K}">De l'œil droit du crâne :</text>
    <text x="292" y="142" font-family="Alegreya Sans, sans-serif" font-weight="800" font-size="11" text-anchor="middle" fill="${K}">4 pas vers l'Est,</text>
    <text x="292" y="156" font-family="Alegreya Sans, sans-serif" font-weight="800" font-size="11" text-anchor="middle" fill="${K}">puis 2 pas vers le Nord.</text>
    <path d="M40 380 Q110 330 160 340 T230 270 Q250 230 260 200" stroke="${K}" stroke-width="2" stroke-dasharray="6 6" fill="none"/>
    <g transform="translate(100 294)">
      <circle r="58" fill="#efdfb8" ${ink(2)}/><circle r="44" fill="none" stroke="${K}" stroke-width="1" opacity=".6"/>
      <path d="M0 -50 L8 0 L0 50 L-8 0Z" fill="#8a1a1a" ${ink(1)}/><path d="M-50 0 L0 -8 L50 0 L0 8Z" fill="#3a2a1a" ${ink(1)}/><circle r="4" fill="#efdfb8" ${ink(1.5)}/>
      <g font-family="IM Fell English SC, serif" font-weight="800" text-anchor="middle">
      <text x="0" y="-64" font-size="16" fill="${K}">N</text><text x="72" y="-2" font-size="16" fill="${K}">E</text><text x="0" y="80" font-size="16" fill="${K}">S</text><text x="-72" y="-2" font-size="16" fill="${K}">O</text></g>
      <g font-family="Alegreya Sans, sans-serif" font-weight="800" text-anchor="middle" font-size="14" fill="#efdfb8">
      <circle cx="20" cy="-70" r="10" fill="#8a1a1a"/><text x="20" y="-65">7</text>
      <circle cx="72" cy="16" r="10" fill="#8a1a1a"/><text x="72" y="21">8</text>
      <circle cx="20" cy="74" r="10" fill="#8a1a1a"/><text x="20" y="79">5</text>
      <circle cx="-72" cy="16" r="10" fill="#8a1a1a"/><text x="-72" y="21">9</text></g></g>
    <g transform="translate(300 300)">
      <rect x="-84" y="-62" width="168" height="124" rx="6" fill="#efdfb8" ${ink(2)}/><rect x="-78" y="-56" width="156" height="112" rx="4" fill="none" stroke="${K}" stroke-width="1"/>
      ${skull(0, -30, .9)}<path d="M-20 -44 L20 -14 M20 -44 L-20 -14" stroke="${K}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
      <text x="0" y="12" font-family="Pirata One, serif" font-size="24" text-anchor="middle" fill="${K}">Barbe-Grise</text>
      <text x="0" y="34" font-family="Alegreya Sans, sans-serif" font-weight="800" font-size="12" text-anchor="middle" fill="#8a1a1a">Code du coffre :</text>
      <text x="0" y="50" font-family="Alegreya Sans, sans-serif" font-weight="800" font-size="12" text-anchor="middle" fill="#8a1a1a">N × E, puis S + O</text></g>
    <rect x="3" y="3" width="394" height="394" fill="none" stroke="${K}" stroke-width="5"/>`;
  // Fausse carte du Corbeau (2 morceaux pièges) : 400x200
  const fakeMap = () => `
    <rect width="400" height="200" fill="#d9c3a0"/><rect width="400" height="200" fill="url(#hatchL)"/>
    <g stroke="#7a1a1a" stroke-width="1" fill="none" opacity=".5">${[30, 60, 90, 120, 150].map(y => `<path d="M14 ${y} q15 -5 30 0 t30 0 t30 0 t30 0 t30 0"/>`).join('')}</g>
    <path d="M40 60 Q90 30 150 60 Q170 120 120 150 Q60 160 40 60Z" fill="#c9a77a" stroke="#7a1a1a" stroke-width="2"/>
    <path d="M90 90 L106 106 M106 90 L90 106" stroke="#7a1a1a" stroke-width="4"/>
    <text x="100" y="180" font-family="IM Fell English SC, serif" font-size="15" fill="#7a1a1a" text-anchor="middle">Île du Corbeau</text>
    <g transform="translate(300 100)"><circle r="54" fill="none" stroke="#7a1a1a" stroke-width="3"/>${feather(0, 30, 0, 1)}<text y="-24" font-family="Pirata One, serif" font-size="20" fill="#7a1a1a" text-anchor="middle">Corbeau</text></g>
    <rect x="3" y="3" width="394" height="194" fill="none" stroke="#7a1a1a" stroke-width="5"/>`;

  /* ---------- carte de voyage ---------- */
  const voyage = () => `
    <rect width="400" height="500" fill="url(#gParchN)"/><rect width="400" height="500" fill="url(#hatchL)"/>
    <g stroke="${K}" stroke-width="1" fill="none" opacity=".3">${[40, 90, 140, 190, 240, 290, 340, 390, 440, 490].map((y, i) => `<path d="M${-20 + i * 9} ${y} q15 -5 30 0 t30 0 t30 0 M${200 + i * 7} ${y + 24} q15 -5 30 0 t30 0"/>`).join('')}</g>
    <path d="M20 470 Q10 410 70 396 Q130 370 176 404 Q196 440 160 470 Q100 498 20 470Z" fill="#dcc590" ${ink(2)}/><path d="M20 470 Q60 440 130 460 Q100 498 20 470Z" fill="url(#hatch)" opacity=".5"/>
    <path d="M250 270 Q230 200 270 140 Q300 80 360 90 Q400 110 390 170 Q392 240 340 270 Q290 290 250 270Z" fill="#b8b07a" ${ink(2)}/><path d="M250 270 Q260 200 300 160 Q290 250 340 270 Q290 290 250 270Z" fill="url(#hatch)" opacity=".5"/>
    ${[[300, 130], [330, 160], [280, 200], [350, 210], [310, 240]].map(([x, y]) => `<path d="M${x} ${y} l-6 10 h12z" fill="${K}" opacity=".55"/>`).join('')}
    <path d="M40 110 Q30 60 80 46 Q130 40 140 84 Q146 126 96 132 Q50 136 40 110Z" fill="#cfc29a" ${ink(2)}/>
    <g transform="translate(70 80) scale(.5)">${skull(0, 0, 1)}</g>
    <g transform="translate(340 440)"><circle r="34" fill="#efdfb8" ${ink(2)}/><path d="M0 -28 L6 0 L0 28 L-6 0Z" fill="#8a1a1a" ${ink(1)}/><path d="M-28 0 L0 -6 L28 0 L0 6Z" fill="#3a2a1a"/><text y="-38" font-size="13" text-anchor="middle" fill="${K}" font-family="IM Fell English SC, serif">N</text></g>
    <g transform="translate(330 330)" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"><path d="M0 0 q8 -14 16 0 M22 0 q8 -14 16 0"/></g>
    <text x="200" y="488" font-family="IM Fell English SC, serif" font-size="14" text-anchor="middle" fill="${K}" opacity=".7">Mer des Brumes</text>
    <rect x="4" y="4" width="392" height="492" fill="none" stroke="${K}" stroke-width="4"/>`;

  /* ---------- titre et fin ---------- */
  const titleArt = () => svg(`
    <rect width="400" height="330" fill="url(#gNight)"/>${stars(120, 5, 260)}${moon(200, 150, 46)}${cloudN(80, 110, .9)}${cloudN(320, 70, .7)}
    <rect y="290" width="400" height="210" fill="url(#gNightSea)"/>${shimmer(200, 300, 400)}${waves(306, .35)}${waves(334, .25, 30, 6, 10)}${waves(368, .2, 34, 6)}
    <path d="M-20 300 Q30 262 80 300Z M320 300 Q370 252 420 300Z" fill="#0a1620" ${ink(1.5)}/>
    <g class="rock-ship">${ship(200, 304, 1.4)}</g>${fog(310, 61)}
  `, 'xMidYMin meet', [[0, 330, 'url(#gNight)'], [290, 210, 'url(#gNightSea)'], [499, 900, '#06111a']]);
  const endArt = () => svg(`
    <rect width="400" height="260" fill="url(#gNight)"/>${stars(90, 9, 220)}${moon(300, 70, 30)}
    <rect y="200" width="400" height="80" fill="url(#gNightSea)"/>${shimmer(300, 206, 270)}
    <path d="M-20 270 Q200 246 420 270 V520 H-20Z" fill="url(#gSandN)"/>
    ${palm(46, 400, 1, 30)}${palm(366, 410, 1.1, -30)}
    <circle cx="200" cy="330" r="130" fill="url(#gGlowN)" class="flicker"/>
    ${chest(200, 360, 1.9, 'treasure')}
    ${parrot(310, 330, 1.1, '#a83228', '#2c5aa0', true)}
  `, 'xMidYMin meet', [[0, 260, 'url(#gNight)'], [200, 80, 'url(#gNightSea)'], [266, 900, '#5a4a34']]);

  return { DEFS, S, voyage, treasureMap, fakeMap, titleArt, endArt, bgFace, corbeauFace, avatar, itemSvg, I, coin, mapIco, chest, parrot, skull, ship, palm, lantern, clockFace, LETTERS, K };
})();
