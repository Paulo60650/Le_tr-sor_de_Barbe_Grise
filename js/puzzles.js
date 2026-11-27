'use strict';
/* =========================================================
   MINI-JEUX : cadenas, balance, navigation, pochoir, totem,
   pont de la suite, rayon de lune, roue de chiffrement,
   coffre à anneaux, carte à reconstituer, fouille du sable
   ========================================================= */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const K = '#140d08';
  const lookBtn = id => `<button class="btn sm ghost" data-look="${id}">🔍 Voir : ${ITEMS[id].name}</button>`;

  /* ---------- CADENAS à molettes ---------- */
  G.lock = ({ title = 'Cadenas', intro = '', wheels, answer, onOpen }) => {
    const ok = [].concat(answer);
    const vals = wheels.map(() => 0);
    const m = G.modal(`<div class="center"><h2>🔒 ${title}</h2>${intro}
      <div class="lock">${wheels.map((w, i) => `<div class="wheel" data-i="${i}">
        <div class="wlabel">${w.label}</div>
        <button class="wbtn" data-d="1" aria-label="plus">▲</button>
        <div class="wval">0</div>
        <button class="wbtn" data-d="-1" aria-label="moins">▼</button></div>`).join('')}</div>
      <div><button class="btn big" data-open>🔓 Ouvrir</button></div><p class="msg"></p></div>`, { cls: 'lockm' });
    const lockEl = $('.lock', m.body), msg = $('.msg', m.body);
    m.body.addEventListener('click', e => {
      const b = e.target.closest('.wbtn');
      if (b) {
        const w = b.closest('.wheel'), i = +w.dataset.i;
        vals[i] = (vals[i] + (+b.dataset.d) + 10) % 10;
        const v = $('.wval', w); v.textContent = vals[i];
        v.classList.remove('roll'); void v.offsetWidth; v.classList.add('roll');
        msg.textContent = '';
        return;
      }
      if (e.target.closest('[data-open]')) {
        if (ok.includes(vals.join(''))) {
          lockEl.classList.add('opened'); msg.innerHTML = '<b class="good">Clac ! Le cadenas s\'ouvre !</b>';
          setTimeout(() => { m.close(false); onOpen(); }, 1000);
        } else {
          G.shake(lockEl); G.penalty(G.ERROR_COST, 'err');
          msg.innerHTML = 'Ce n\'est pas le bon code…';
        }
      }
    });
  };

  /* ---------- BALANCE DE LA CARGAISON ---------- */
  G.balance = ({ weights, onWin }) => {
    const pos = weights.map(() => 0); // 0 = pont central, 1 = bâbord (gauche), 2 = tribord (droite)
    const m = G.modal(`<div class="center"><h2>⚖ Équilibre le navire</h2>
      <p>Répartis <b>toutes</b> les caisses à bâbord (gauche) et à tribord (droite) pour que les deux côtés pèsent <b>exactement</b> le même poids.</p>
      <div class="bal"><div class="balship">
        <div class="bside" data-s="1"><small>Bâbord</small><div class="bcrates"></div></div>
        <div class="bmast"></div>
        <div class="bside" data-s="2"><small>Tribord</small><div class="bcrates"></div></div>
        <svg class="bhull" viewBox="0 0 300 60" preserveAspectRatio="none"><path d="M4 4 H296 L270 50 Q150 64 30 50Z" fill="#5a3a20" stroke="${K}" stroke-width="3"/><path d="M14 18 H286" stroke="#b08a3a" stroke-width="3"/></svg>
      </div><svg class="bsea" viewBox="0 0 300 20" preserveAspectRatio="none"><path d="M0 10 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V20 H0Z" fill="#1d4555"/></svg></div>
      <p class="muted small">Pont central (à placer) :</p><div class="btray"></div>
      <p class="msg"></p></div>`, { cls: 'wide' });
    const ship = $('.balship', m.body), msg = $('.msg', m.body);
    let won = false;
    const draw = () => {
      const L = weights.reduce((s, w, i) => s + (pos[i] === 1 ? w : 0), 0), R = weights.reduce((s, w, i) => s + (pos[i] === 2 ? w : 0), 0);
      const tilt = Math.max(-12, Math.min(12, (R - L) * .9));
      ship.style.transform = `rotate(${tilt}deg)`;
      const btn = i => `<button class="crate" data-i="${i}">${weights[i]}<small>kg</small></button>`;
      m.body.querySelector('[data-s="1"] .bcrates').innerHTML = weights.map((_, i) => pos[i] === 1 ? btn(i) : '').join('');
      m.body.querySelector('[data-s="2"] .bcrates').innerHTML = weights.map((_, i) => pos[i] === 2 ? btn(i) : '').join('');
      $('.btray', m.body).innerHTML = weights.map((_, i) => pos[i] === 0 ? btn(i) : '').join('') || '<em class="muted">Toutes les caisses sont placées.</em>';
      const all = pos.every(p => p);
      if (all && L === R && !won) {
        won = true; msg.innerHTML = '<b class="good">Le navire est parfaitement droit !</b>';
        setTimeout(() => { m.close(false); onWin(); }, 1300);
      } else if (all) msg.textContent = L > R ? 'Le navire penche encore à bâbord…' : 'Le navire penche encore à tribord…';
      else msg.innerHTML = '<span class="muted">Touche une caisse pour la déplacer : pont → bâbord → tribord → pont.</span>';
    };
    m.body.addEventListener('click', e => {
      const c = e.target.closest('.crate'); if (!c || won) return;
      const i = +c.dataset.i; pos[i] = (pos[i] + 1) % 3; draw();
    });
    draw();
  };

  /* ---------- NAVIGATION DANS LE BROUILLARD ---------- */
  // '.' mer · 'R' rocher · 'T' tourbillon · 'B' départ · 'I' île · '>' '<' '^' 'v' courants
  G.nav = ({ grid, maxCmd = 8, onWin }) => {
    const H = grid.length, W = grid[0].length, C = 46;
    const DIR = { N: [-1, 0, '⬆'], E: [0, 1, '➡'], S: [1, 0, '⬇'], O: [0, -1, '⬅'] };
    const CUR = { '>': [0, 1], '<': [0, -1], '^': [-1, 0], 'v': [1, 0] };
    let start; grid.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === 'B') start = [r, c]; }));
    const cell = (r, c, ch) => {
      const x = c * C, y = r * C, cx = x + C / 2, cy = y + C / 2;
      let s = `<rect x="${x}" y="${y}" width="${C}" height="${C}" fill="${(r + c) % 2 ? '#1d4a5c' : '#21526a'}"/>`;
      if (ch === 'R') s += `<path d="M${x + 7} ${y + 38} Q${x + 5} ${y + 16} ${x + 19} ${y + 10} Q${x + 33} ${y + 5} ${x + 40} ${y + 21} Q${x + 44} ${y + 34} ${x + 38} ${y + 38}Z" fill="#7d7973" stroke="${K}" stroke-width="2"/><path d="M${x + 9} ${y + 36} Q${x + 10} ${y + 22} ${x + 18} ${y + 18} L${x + 22} ${y + 37}Z" fill="url(#hatch)"/>`;
      if (ch === 'T') s += `<g class="spin" style="transform-origin:${cx}px ${cy}px"><path d="M${cx} ${cy} m-16 0 a16 16 0 1 1 16 16 a11 11 0 1 1 -11 -11 a6 6 0 1 1 6 6" fill="none" stroke="#cfe0e8" stroke-width="2.4" opacity=".85"/></g>`;
      if (ch === 'I') s += `<ellipse cx="${cx}" cy="${cy + 8}" rx="19" ry="10" fill="#cdb37a" stroke="${K}" stroke-width="1.5"/><path d="M${cx} ${cy + 6} Q${cx + 2} ${cy - 6} ${cx + 5} ${cy - 13}" stroke="${K}" stroke-width="3" fill="none"/><path d="M${cx + 5} ${cy - 13} q-10 -2 -14 6 M${cx + 5} ${cy - 13} q10 -2 14 6 M${cx + 5} ${cy - 13} q2 -9 -8 -10" stroke="#1e3a2a" stroke-width="4" fill="none" stroke-linecap="round"/><text x="${cx - 8}" y="${cy + 12}" font-size="12" fill="#8a1a1a" font-weight="900">X</text>`;
      if (CUR[ch]) { const a = { '>': 0, 'v': 90, '<': 180, '^': 270 }[ch]; s += `<g transform="rotate(${a} ${cx} ${cy})"><g class="flow"><path d="M${cx - 15} ${cy - 7} l9 7 l-9 7 M${cx - 3} ${cy - 7} l9 7 l-9 7" stroke="#9fd8e8" stroke-width="2.6" fill="none" stroke-linecap="round"/></g></g>`; }
      return s;
    };
    const prog = [];
    let pend = null, running = false;
    const m = G.modal(`<div class="center"><h2>🧭 Trace la route</h2>
      <p class="small">Choisis une <b>direction</b> puis un <b>nombre de cases</b>. Attention : un <b>courant</b> ⟫ t'emporte jusqu'à son bout et ta commande s'arrête là. Les <b>tourbillons</b> te renvoient au départ !</p>
      <svg class="navgrid" viewBox="0 0 ${W * C} ${H * C}">${grid.map((row, r) => [...row].map((ch, c) => cell(r, c, ch)).join('')).join('')}
        <g class="navtrail"></g><g class="navship" transform="translate(${start[1] * C + C / 2} ${start[0] * C + C / 2 + 6})"><g transform="scale(.24)">${A.ship(0, 0, 1)}</g></g></svg>
      <div class="prog"></div>
      <div class="dirs">${['N', 'O', 'E', 'S'].map(d => `<button class="key arr" data-d="${d}">${DIR[d][2]}</button>`).join('')}</div>
      <div class="nums">${[1, 2, 3, 4, 5].map(n => `<button class="key" data-n="${n}">${n}</button>`).join('')}<button class="key" data-x>⌫</button></div>
      <button class="btn big" data-go>⛵ Naviguer !</button><p class="msg"></p></div>`, { cls: 'wide' });
    const progEl = $('.prog', m.body), msg = $('.msg', m.body), shipEl = $('.navship', m.body), trail = $('.navtrail', m.body);
    const draw = () => {
      progEl.innerHTML = (prog.length ? prog.map(p => `<span>${DIR[p.d][2]}${p.n}</span>`).join('') : '<em>Ta route apparaîtra ici…</em>') + (pend ? `<span class="pend">${DIR[pend][2]}?</span>` : '');
      m.body.querySelectorAll('[data-d]').forEach(b => b.classList.toggle('on', b.dataset.d === pend));
    };
    const place = (r, c) => shipEl.setAttribute('transform', `translate(${c * C + C / 2} ${r * C + C / 2 + 6})`);
    const simulate = () => {
      let [r, c] = start; const fr = [];
      const check = () => { if (r < 0 || c < 0 || r >= H || c >= W) return 'out'; const ch = grid[r][c]; return ch === 'R' ? 'rock' : ch === 'T' ? 'whirl' : ch === 'I' ? 'win' : null; };
      for (let ci = 0; ci < prog.length; ci++) {
        const [dr, dc] = DIR[prog[ci].d];
        for (let k = 0; k < prog[ci].n; k++) {
          r += dr; c += dc; let res = check(); fr.push({ r, c, ci });
          if (res) return { fr, res, ci };
          if (CUR[grid[r][c]]) {
            while (CUR[grid[r][c]]) {
              const [sr, sc] = CUR[grid[r][c]]; r += sr; c += sc; res = check(); fr.push({ r, c, ci, slide: 1 });
              if (res) return { fr, res, ci };
            }
            break;
          }
        }
      }
      return { fr, res: 'stop' };
    };
    draw();
    m.body.addEventListener('click', e => {
      if (running) return;
      const d = e.target.closest('[data-d]'), n = e.target.closest('[data-n]'), x = e.target.closest('[data-x]'), go = e.target.closest('[data-go]');
      if (d) { pend = d.dataset.d; msg.textContent = ''; draw(); }
      if (n) {
        if (!pend) { msg.textContent = 'Choisis d\'abord une direction !'; return; }
        if (prog.length >= maxCmd) { msg.textContent = `Pas plus de ${maxCmd} commandes !`; return; }
        prog.push({ d: pend, n: +n.dataset.n }); pend = null; draw();
      }
      if (x) { if (pend) pend = null; else prog.pop(); draw(); }
      if (go) {
        if (!prog.length) { msg.textContent = 'Trace d\'abord ta route !'; return; }
        running = true; trail.innerHTML = ''; msg.textContent = '';
        const { fr, res, ci } = simulate();
        place(start[0], start[1]);
        let k = 0, pr = start[0], pc = start[1];
        const tick = () => {
          if (m.closed) return;
          if (k >= fr.length) return end();
          const f = fr[k++];
          progEl.querySelectorAll('span')[f.ci] && progEl.querySelectorAll('span')[f.ci].classList.add('run');
          trail.insertAdjacentHTML('beforeend', `<circle cx="${pc * C + C / 2}" cy="${pr * C + C / 2}" r="3.5" fill="${f.slide ? '#9fd8e8' : '#e6cf98'}"/>`);
          pr = f.r; pc = f.c;
          if (f.r >= 0 && f.c >= 0 && f.r < H && f.c < W) place(f.r, f.c);
          setTimeout(tick, f.slide ? 230 : 380);
        };
        const end = () => {
          if (res === 'win') { msg.innerHTML = '<b class="good">Terre en vue ! Tu as traversé le brouillard !</b>'; setTimeout(() => { m.close(false); onWin(); }, 1200); return; }
          const t = { rock: 'Badaboum ! Un rocher !', whirl: 'Le tourbillon t\'aspire et te recrache au départ !', out: 'Oups ! Tu sors de la carte !', stop: 'Le navire s\'arrête en pleine mer : il manque des commandes.' }[res];
          G.shake($('.navgrid', m.body)); msg.textContent = t + ' Corrige ta route.';
          if (ci !== undefined) { const s = progEl.querySelectorAll('span')[ci]; s && s.classList.add('bad'); }
          setTimeout(() => { place(start[0], start[1]); progEl.querySelectorAll('span').forEach(s => s.classList.remove('run')); running = false; }, 1300);
        };
        setTimeout(tick, 300);
      }
    });
  };

  /* ---------- POCHOIR : la pièce trouée ---------- */
  G.stencil = ({ letters, holes, target, onWin }) => {
    const C = 50, O = 10, ctr = O + 2.5 * C;
    const rot = ([r, c]) => [c, 4 - r];
    const sets = [holes]; for (let k = 1; k < 4; k++) sets.push(sets[k - 1].map(rot));
    let k = 0, won = false;
    const word = kk => sets[kk].slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([r, c]) => letters[r][c]).join('');
    const m = G.modal(`<div class="center"><h2>La pièce trouée</h2>
      <p class="small">Pose la pièce sur la pierre : les trous laissent voir des lettres. Lis-les de <b>gauche à droite</b> et de <b>haut en bas</b>. Tourne la pièce pour trouver le bon sens !</p>
      <svg class="stencil" viewBox="0 0 270 270">
        <rect x="0" y="0" width="270" height="270" rx="10" fill="#6f6a5e" stroke="${K}" stroke-width="3"/>
        ${letters.map((row, r) => [...row].map((ch, c) => `<text x="${O + c * C + C / 2}" y="${O + r * C + C / 2 + 9}" font-size="26" text-anchor="middle" fill="#efe6c6" font-family="IM Fell English SC, serif">${ch}</text>`).join('')).join('')}
        <g class="coinrot" style="transform-origin:${ctr}px ${ctr}px">
          <defs><mask id="mCoin" maskUnits="userSpaceOnUse" x="0" y="0" width="270" height="270"><circle cx="${ctr}" cy="${ctr}" r="132" fill="#fff"/>${holes.map(([r, c]) => `<circle cx="${O + c * C + C / 2}" cy="${O + r * C + C / 2}" r="18" fill="#000"/>`).join('')}</mask></defs>
          <g mask="url(#mCoin)"><circle cx="${ctr}" cy="${ctr}" r="132" fill="url(#gGoldN)"/><circle cx="${ctr}" cy="${ctr}" r="132" fill="url(#hatch)" opacity=".35"/>
          <circle cx="${ctr}" cy="${ctr}" r="118" fill="none" stroke="#7a5010" stroke-width="3"/><text x="${ctr}" y="${ctr + 10}" font-size="30" text-anchor="middle" fill="#7a5010" font-family="Pirata One, serif">B·G</text></g>
          ${holes.map(([r, c]) => `<circle cx="${O + c * C + C / 2}" cy="${O + r * C + C / 2}" r="18" fill="none" stroke="${K}" stroke-width="2.5"/>`).join('')}
        </g></svg>
      <div class="row"><button class="btn" data-rot>↻ Tourner la pièce</button></div>
      <p class="read"></p><p class="msg"></p></div>`, { cls: 'wide' });
    const g = $('.coinrot', m.body), read = $('.read', m.body), msg = $('.msg', m.body);
    const show = () => {
      g.style.transform = `rotate(${k * 90}deg)`;
      const w = word(k % 4);
      setTimeout(() => {
        read.innerHTML = `Tu lis : <b class="spaced">${w.split('').join(' ')}</b>`;
        if (w === target && !won) { won = true; msg.innerHTML = `<b class="good">${target} ! Voilà le message caché !</b>`; setTimeout(() => { m.close(false); onWin(); }, 1400); }
        else if (w === 'PIEGE') msg.innerHTML = '« PIÈGE » ?! Hmm… sûrement une ruse. Ce n\'est pas le bon sens.';
        else msg.textContent = 'Ça ne veut rien dire… tourne encore.';
      }, 450);
    };
    $('[data-rot]', m.body).onclick = () => { if (!won) { k++; show(); } };
    show();
  };

  /* ---------- LE TOTEM ---------- */
  G.totem = ({ clues, answer, onWin }) => {
    const AN = [['🦜', 'perroquet'], ['🐍', 'serpent'], ['🐒', 'singe'], ['🐢', 'tortue']];
    const st = [2, 0, 1];
    const m = G.modal(`<div class="center"><h2>Le totem aux anneaux</h2>
      <ul class="clues">${clues.map(c => c.known ? `<li>📜 ${c.t}</li>` : `<li class="unk">❓ <i>${c.miss}</i></li>`).join('')}</ul>
      <div class="totem">${['En haut', 'Au milieu', 'En bas'].map((lab, i) => `<div class="tring" data-i="${i}"><button class="key" data-d="-1">◀</button><div class="tan"><span class="emo"></span><small></small></div><button class="key" data-d="1">▶</button><em>${lab}</em></div>`).join('')}</div>
      <button class="btn big" data-ok>🗿 Faire tourner le totem</button><p class="msg"></p></div>`, { cls: 'wide' });
    const msg = $('.msg', m.body);
    const draw = () => m.body.querySelectorAll('.tring').forEach((el, i) => { $('.emo', el).textContent = AN[st[i]][0]; $('small', el).textContent = AN[st[i]][1]; });
    m.body.addEventListener('click', e => {
      const b = e.target.closest('[data-d]');
      if (b) { const i = +b.closest('.tring').dataset.i; st[i] = (st[i] + (+b.dataset.d) + 4) % 4; draw(); const t = b.closest('.tring').querySelector('.tan'); t.classList.remove('roll'); void t.offsetWidth; t.classList.add('roll'); msg.textContent = ''; return; }
      if (e.target.closest('[data-ok]')) {
        if (st.every((v, i) => v === answer[i])) { msg.innerHTML = '<b class="good">Le totem tremble… et s\'ouvre !</b>'; setTimeout(() => { m.close(false); onWin(); }, 1200); }
        else { G.shake($('.totem', m.body)); G.penalty(G.ERROR_COST, 'err'); msg.textContent = 'Les anneaux se bloquent. Relis bien les indices…'; }
      }
    });
    draw();
  };

  /* ---------- LE PONT DE LA SUITE ---------- */
  G.bridge = ({ grid, seq, sign, onWin }) => {
    const H = grid.length, W = grid[0].length;
    let idx = 0, at = null, busy = false;
    const m = G.modal(`<div class="center"><h2>Le pont de la suite</h2>
      <p class="sign">${sign}</p>
      <div class="bank top">Autre rive</div>
      <div class="planks" style="grid-template-columns:repeat(${W},1fr)">${grid.map((row, r) => row.map((n, c) => `<button class="plank" data-r="${r}" data-c="${c}">${n}</button>`).join('')).join('')}</div>
      <div class="bank">☠ Tu pars d'ici (en bas)</div><p class="msg"></p></div>`, { cls: 'wide' });
    const msg = $('.msg', m.body), planks = [...m.body.querySelectorAll('.plank')];
    const reset = () => { idx = 0; at = null; planks.forEach(p => p.classList.remove('ok', 'me', 'crack')); };
    m.body.addEventListener('click', e => {
      const p = e.target.closest('.plank'); if (!p || busy) return;
      const r = +p.dataset.r, c = +p.dataset.c;
      if (p.classList.contains('ok')) return;
      const near = at ? Math.abs(at[0] - r) + Math.abs(at[1] - c) === 1 : r === H - 1;
      if (!near) { msg.textContent = at ? 'Trop loin ! Tu ne peux sauter que sur une planche juste à côté.' : 'Commence par une planche de la rangée du bas !'; G.shake(p); return; }
      if (grid[r][c] !== seq[idx]) {
        busy = true; p.classList.add('crack'); msg.innerHTML = `Craaac… ${grid[r][c]} n'est pas le bon nombre ! PLOUF ! Retour au départ.`;
        setTimeout(() => { reset(); busy = false; }, 1300); return;
      }
      planks.forEach(x => x.classList.remove('me'));
      p.classList.add('ok', 'me'); at = [r, c]; idx++;
      msg.textContent = idx < seq.length ? `Bien ! Et après ${seq[idx - 1]} ?` : '';
      if (idx >= seq.length) { busy = true; msg.innerHTML = '<b class="good">Tu as traversé le pont !</b>'; setTimeout(() => { m.close(false); onWin(); }, 1100); }
    });
  };

  /* ---------- RAYON DE LUNE ET MIROIRS ---------- */
  G.beam = ({ mirrors, rocks, onWin }) => {
    const N = 5, C = 54, O = 30, M = Object.assign({}, mirrors);
    const rk = new Set(rocks.map(([r, c]) => r + ',' + c));
    let won = false;
    const m = G.modal(`<div class="center"><h2>Le rayon de lune</h2>
      <p class="small">Un rayon de lune entre par une fissure. Touche les <b>miroirs</b> pour les faire pivoter et guider la lumière jusqu'au <b>cristal</b> en bas à droite.</p>
      <svg class="beamgrid" viewBox="0 0 ${N * C + O * 2} ${N * C + O * 2 + 30}">
        <rect x="${O}" y="${O}" width="${N * C}" height="${N * C}" fill="#2a2236" stroke="${K}" stroke-width="3"/>
        ${Array.from({ length: N + 1 }, (_, i) => `<line x1="${O + i * C}" y1="${O}" x2="${O + i * C}" y2="${O + N * C}" stroke="#3e3550"/><line x1="${O}" y1="${O + i * C}" x2="${O + N * C}" y2="${O + i * C}" stroke="#3e3550"/>`).join('')}
        ${rocks.map(([r, c]) => `<path d="M${O + c * C + 8} ${O + r * C + 46} Q${O + c * C + 6} ${O + r * C + 18} ${O + c * C + 24} ${O + r * C + 10} Q${O + c * C + 44} ${O + r * C + 8} ${O + c * C + 47} ${O + r * C + 30} L${O + c * C + 46} ${O + r * C + 46}Z" fill="#5d574d" stroke="${K}" stroke-width="2"/>`).join('')}
        <g transform="translate(6 ${O + 1 * C + C / 2})"><circle r="11" fill="#f6efd6"/><path d="M-6 -3 L6 0 L-6 3" fill="#2a2236"/></g>
        <g class="crys" transform="translate(${O + 4 * C + C / 2} ${O + N * C + 22})"><path d="M-14 6 L-8 -14 L0 -22 L8 -14 L14 6Z" fill="#4a6a7a" stroke="${K}" stroke-width="2"/></g>
        <polyline class="ray" fill="none" stroke="#fffbe8" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
        <polyline class="ray2" fill="none" stroke="#f6efd6" stroke-width="12" opacity=".3" stroke-linejoin="round" filter="url(#fBlur)"/>
        <g class="mirrors"></g></svg>
      <p class="msg"></p></div>`, { cls: 'wide' });
    const msg = $('.msg', m.body);
    const trace = () => {
      let r = 1, c = 0, dr = 0, dc = 1; const pts = [[O, O + C * 1.5]];
      for (let i = 0; i < 60; i++) {
        if (r < 0 || c < 0 || r >= N || c >= N) {
          const px = O + (c - dc + .5 + dc * .5) * C, py = O + (r - dr + .5 + dr * .5) * C;
          pts.push([px, py]);
          return { pts, hit: r === N && c === 4 };
        }
        pts.push([O + c * C + C / 2, O + r * C + C / 2]);
        if (rk.has(r + ',' + c)) return { pts, hit: false };
        const mm = M[r + ',' + c];
        if (mm === '/') [dr, dc] = [-dc, -dr]; else if (mm === '\\') [dr, dc] = [dc, dr];
        r += dr; c += dc;
      }
      return { pts, hit: false };
    };
    const draw = () => {
      $('.mirrors', m.body).innerHTML = Object.keys(M).map(k => {
        const [r, c] = k.split(',').map(Number), cx = O + c * C + C / 2, cy = O + r * C + C / 2, a = M[k] === '/' ? -45 : 45;
        return `<g class="mir" data-k="${k}"><circle cx="${cx}" cy="${cy}" r="22" fill="#3a3248" stroke="#8a7a9a" stroke-width="1.5"/><g transform="rotate(${a} ${cx} ${cy})"><rect x="${cx - 20}" y="${cy - 3}" width="40" height="6" rx="2" fill="#cfe2ea" stroke="${K}" stroke-width="1.5"/></g></g>`;
      }).join('');
      const { pts, hit } = trace();
      const p = pts.map(q => q.join(',')).join(' ');
      $('.ray', m.body).setAttribute('points', p); $('.ray2', m.body).setAttribute('points', p);
      if (hit && !won) {
        won = true; $('.crys path', m.body).setAttribute('fill', '#9fe7f2'); $('.crys path', m.body).classList.add('flicker');
        msg.innerHTML = '<b class="good">Le cristal s\'illumine !</b>'; setTimeout(() => { m.close(false); onWin(); }, 1400);
      }
    };
    m.body.addEventListener('click', e => {
      const g = e.target.closest('.mir'); if (!g || won) return;
      M[g.dataset.k] = M[g.dataset.k] === '/' ? '\\' : '/'; draw();
    });
    draw();
  };

  /* ---------- ROUE DE CHIFFREMENT ---------- */
  G.caesar = ({ cipher, answer, onSolve }) => {
    const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', step = 360 / 26;
    let k = 0;
    const ring = (rad, size, col, cls) => `<g class="${cls}">${[...AB].map((l, i) => `<text x="${(Math.sin(i * step * Math.PI / 180) * rad).toFixed(1)}" y="${(-Math.cos(i * step * Math.PI / 180) * rad + size * .36).toFixed(1)}" font-size="${size}" text-anchor="middle" font-weight="800" fill="${col}" font-family="Alegreya Sans, sans-serif" transform="rotate(${(i * step).toFixed(2)} ${(Math.sin(i * step * Math.PI / 180) * rad).toFixed(1)} ${(-Math.cos(i * step * Math.PI / 180) * rad).toFixed(1)})">${l}</text>`).join('')}</g>`;
    const m = G.modal(`<div class="center"><h2>La roue de chiffrement</h2>
      <p class="cipher">${cipher}</p>
      <p class="engrave">Gravé sur le bord de la roue : <b>« Ma clé : A → D »</b></p>
      <p class="small">Tourne la roue intérieure avec ↻ jusqu'à voir le <b>D</b> (cercle intérieur) juste sous le <b>A</b> (cercle extérieur), dans le cadre rouge. Ensuite, cherche chaque lettre du message sur le <b>cercle intérieur</b> et lis la lettre juste au-dessus, sur le <b>cercle extérieur</b>.</p>
      <svg class="wheelsvg" viewBox="-140 -140 280 280">
        <circle r="134" fill="#d9c79c" stroke="${K}" stroke-width="3"/><circle r="134" fill="url(#hatchL)"/>${ring(118, 15, K, 'outer')}
        <g class="innerrot"><circle r="100" fill="#8a6a3a" stroke="${K}" stroke-width="2.5"/>${ring(86, 14, '#efdfb8', 'inner')}<circle r="58" fill="#5a3a20" stroke="${K}" stroke-width="2"/></g>
        <path d="M0 -136 L-7 -150 H7Z" fill="#8a1a1a"/><rect x="-11" y="-134" width="22" height="58" rx="6" fill="none" stroke="#8a1a1a" stroke-width="2.5"/>
        <text y="6" font-size="17" text-anchor="middle" fill="#efdfb8" font-family="IM Fell English SC, serif" class="pairtxt">A → A</text></svg>
      <div class="row"><button class="btn sm ghost" data-r="-1">↺</button><button class="btn sm ghost" data-r="1">↻</button></div>
      <input class="cinput" placeholder="Écris le message déchiffré" autocomplete="off" autocapitalize="characters">
      <div><button class="btn big" data-check>✔ Vérifier</button></div><p class="msg"></p></div>`, { cls: 'wide' });
    const inner = $('.innerrot', m.body), msg = $('.msg', m.body), inp = $('.cinput', m.body);
    const draw = () => { inner.style.transform = `rotate(${-k * step}deg)`; $('.pairtxt', m.body).textContent = `A → ${AB[((k % 26) + 26) % 26]}`; };
    m.body.addEventListener('click', e => {
      const r = e.target.closest('[data-r]'); if (r) { k += +r.dataset.r; draw(); return; }
      if (e.target.closest('[data-check]')) {
        const norm = s => s.toUpperCase().normalize('NFD').replace(/[^A-Z]/g, '');
        const got = norm(inp.value);
        if (got === norm(answer)) { msg.innerHTML = `<b class="good">Déchiffré : ${answer} !</b>`; setTimeout(() => { m.close(false); onSolve(); }, 1300); }
        else if (!got) msg.textContent = 'Écris d\'abord le message !';
        else { G.shake(inp); G.penalty(G.ERROR_COST, 'err'); msg.textContent = 'Ce n\'est pas ça… vérifie chaque lettre.'; }
      }
    });
    draw();
  };

  /* ---------- COFFRE-FORT À ANNEAUX ---------- */
  G.rings = ({ rings, answer, intro = '', onOpen }) => {
    const R = [112, 80, 48], rot = [0, 0, 0];
    const m = G.modal(`<div class="center"><h2>Le coffre-fort du Corbeau</h2>${intro}
      <svg class="ringsvg" viewBox="-130 -140 260 270">
        <path d="M0 -128 L-8 -140 H8Z" fill="#c9a23a" stroke="${K}" stroke-width="1.5"/>
        ${R.map((rad, i) => `<g class="ring" data-i="${i}"><circle r="${rad + 15}" fill="${['#55555c', '#4a4a50', '#3e3e44'][i]}" stroke="${K}" stroke-width="2.5"/>
          <g class="rrot" style="transform:rotate(0deg)">${rings[i].map((sym, j) => `<text x="${(Math.sin(j * Math.PI / 3) * rad).toFixed(1)}" y="${(-Math.cos(j * Math.PI / 3) * rad + 8).toFixed(1)}" font-size="22" text-anchor="middle" fill="#e6cf98" transform="rotate(${j * 60} ${(Math.sin(j * Math.PI / 3) * rad).toFixed(1)} ${(-Math.cos(j * Math.PI / 3) * rad).toFixed(1)})">${sym}</text>`).join('')}</g></g>`).join('')}
        <circle r="30" fill="#2e2e33" stroke="${K}" stroke-width="2"/><circle r="8" fill="#c9a23a" stroke="${K}" stroke-width="1.5"/></svg>
      <div class="row">${['Extérieur', 'Milieu', 'Centre'].map((l, i) => `<button class="btn sm ghost" data-turn="${i}">↻ ${l}</button>`).join('')}</div>
      <div><button class="btn big" data-open>🔓 Ouvrir</button></div><p class="msg"></p></div>`, { cls: 'wide' });
    const msg = $('.msg', m.body);
    const top = i => rings[i][((-rot[i]) % 6 + 6) % 6];
    const turn = i => { rot[i]++; m.body.querySelectorAll('.rrot')[i].style.transform = `rotate(${rot[i] * 60}deg)`; msg.textContent = ''; };
    m.body.addEventListener('click', e => {
      const t = e.target.closest('[data-turn]'); if (t) { turn(+t.dataset.turn); return; }
      const ringEl = e.target.closest('.ring'); if (ringEl) { turn(+ringEl.dataset.i); return; }
      if (e.target.closest('[data-open]')) {
        if ([0, 1, 2].every(i => top(i) === answer[i])) { msg.innerHTML = '<b class="good">Cliquetis… le coffre-fort s\'ouvre !</b>'; setTimeout(() => { m.close(false); onOpen(); }, 1200); }
        else { G.shake($('.ringsvg', m.body)); G.penalty(G.ERROR_COST, 'err'); msg.textContent = 'Clonk. Ce n\'est pas la bonne combinaison.'; }
      }
    });
  };

  /* ---------- CARTE À RECONSTITUER (avec 2 morceaux pièges) ---------- */
  G.mapPuzzle = ({ onWin }) => {
    const map = A.treasureMap(), fake = A.fakeMap();
    const slots = [{ p: 4, r: 1 }, { p: 2, r: 3 }, { p: 0, r: 2 }, { p: 5, r: 0 }, { p: 3, r: 1 }, { p: 1, r: 2 }];
    let pick = null;
    const tile = (p, r) => p < 4
      ? `<svg viewBox="${(p % 2) * 200} ${Math.floor(p / 2) * 200} 200 200" style="transform:rotate(${r * 90}deg)">${map}</svg>`
      : `<svg viewBox="${(p - 4) * 200} 0 200 200" style="transform:rotate(${r * 90}deg)">${fake}</svg>`;
    const m = G.modal(`<div class="center"><h2>Reconstitue la carte</h2>
      <p class="small">Touche ↻ pour <b>tourner</b> un morceau, touche deux morceaux pour les <b>échanger</b>. Attention : le Corbeau a glissé <b>deux faux morceaux</b> parmi les vrais !</p>
      <div class="mapgrid"></div><p class="muted small">Morceaux en trop :</p><div class="maptray"></div><p class="msg"></p></div>`, { cls: 'wide' });
    const grid = $('.mapgrid', m.body), tray = $('.maptray', m.body), msg = $('.msg', m.body);
    const tileHtml = i => `<div class="mtile ${pick === i ? 'pick' : ''}" data-i="${i}">${tile(slots[i].p, slots[i].r)}<button class="rot" data-rot="${i}" aria-label="tourner">↻</button></div>`;
    const draw = () => { grid.innerHTML = [0, 1, 2, 3].map(tileHtml).join(''); tray.innerHTML = [4, 5].map(tileHtml).join(''); };
    const solved = () => [0, 1, 2, 3].every(i => slots[i].p === i && slots[i].r % 4 === 0);
    draw();
    m.body.addEventListener('click', e => {
      if (grid.classList.contains('win')) return;
      const rb = e.target.closest('[data-rot]');
      if (rb) { const i = +rb.dataset.rot; slots[i].r = (slots[i].r + 1) % 4; pick = null; }
      else {
        const t = e.target.closest('.mtile'); if (!t) return;
        const i = +t.dataset.i;
        if (pick === null) pick = i;
        else if (pick === i) pick = null;
        else { [slots[pick], slots[i]] = [slots[i], slots[pick]]; pick = null; }
      }
      draw();
      if (solved()) {
        grid.classList.add('win'); tray.classList.add('gone'); msg.innerHTML = '<b class="good">La vraie carte de Barbe-Grise est complète !</b>';
        setTimeout(() => { m.close(false); onWin(); }, 1600);
      }
    });
  };

  /* ---------- FOUILLE DU SABLE (vue de haut) ---------- */
  G.dig = ({ cols, rows, skull, palms, target, onWin }) => {
    const C = 44, tried = new Set();
    const isP = (r, c) => palms.some(p => p[0] === r && p[1] === c);
    const m = G.modal(`<div class="center"><h2>Où creuser ?</h2>
      <p class="small">L'île vue d'en haut. Chaque case = <b>1 pas</b>. Le nord est en haut. Touche la case où tu veux creuser.</p>
      <svg class="diggrid" viewBox="0 0 ${cols * C} ${rows * C + 4}">
        <rect width="${cols * C}" height="${rows * C}" fill="#9c8762" stroke="${K}" stroke-width="3"/><rect width="${cols * C}" height="${rows * C}" fill="url(#hatchL)"/>
        ${Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => {
      const x = c * C, y = r * C, cx = x + C / 2, cy = y + C / 2;
      let s = `<rect class="dcell" data-r="${r}" data-c="${c}" x="${x}" y="${y}" width="${C}" height="${C}" fill="transparent" stroke="#6d5c40" stroke-width="1" stroke-dasharray="2 4"/>`;
      if (r === skull[0] && c === skull[1]) s += `<g pointer-events="none"><circle cx="${cx}" cy="${cy}" r="19" fill="#8f8a7e" stroke="${K}" stroke-width="2"/><ellipse cx="${cx - 6}" cy="${cy - 3}" rx="4" ry="5" fill="${K}"/><ellipse cx="${cx + 6}" cy="${cy - 3}" rx="4" ry="5" fill="${K}"/><path d="M${cx - 6} ${cy + 9} H${cx + 6}" stroke="${K}" stroke-width="2"/></g>`;
      if (isP(r, c)) s += `<g pointer-events="none" transform="translate(${cx} ${cy})">${[0, 72, 144, 216, 288].map(a => `<path d="M0 0 Q8 -8 18 -2 Q8 -3 0 0Z" fill="#1e3a2a" stroke="${K}" stroke-width="1" transform="rotate(${a})"/>`).join('')}<circle r="4" fill="#4a3322"/></g>`;
      return s;
    }).join('')).join('')}
        <g class="holes" pointer-events="none"></g>
        <g transform="translate(${cols * C - 18} 18)" pointer-events="none"><circle r="13" fill="#efdfb8" stroke="${K}" stroke-width="1.5"/><path d="M0 -10 L4 0 L0 10 L-4 0Z" fill="#8a1a1a"/><text y="-15" font-size="10" text-anchor="middle" fill="#efdfb8" font-weight="800">N</text></g>
      </svg>
      <div class="row">${lookBtn('carte')}</div><p class="msg"></p></div>`, { cls: 'wide' });
    const msg = $('.msg', m.body), holes = $('.holes', m.body);
    m.body.addEventListener('click', e => {
      const cell = e.target.closest('.dcell'); if (!cell) return;
      const r = +cell.dataset.r, c = +cell.dataset.c;
      if ((r === skull[0] && c === skull[1]) || isP(r, c)) { msg.textContent = 'Impossible de creuser ici !'; return; }
      if (r === target[0] && c === target[1]) {
        holes.insertAdjacentHTML('beforeend', `<circle cx="${c * C + C / 2}" cy="${r * C + C / 2}" r="16" fill="#1d160e"/>`);
        msg.innerHTML = '<b class="good">Tchonk ! La pelle heurte du bois !</b>'; setTimeout(() => { m.close(false); onWin(); }, 1100); return;
      }
      if (!tried.has(r + ',' + c)) { tried.add(r + ',' + c); holes.insertAdjacentHTML('beforeend', `<ellipse cx="${c * C + C / 2}" cy="${r * C + C / 2}" rx="12" ry="9" fill="#4f3f2b" opacity=".8"/>`); }
      msg.textContent = tried.size >= 3 ? 'Rien… Relis la carte : pars bien de l\'œil du crâne, compte d\'abord vers l\'Est, puis vers le Nord.' : 'Rien que du sable… et un crabe vexé.';
    });
  };
})();
