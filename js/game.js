'use strict';
/* =========================================================
   MOTEUR : état, sauvegarde, écrans, inventaire, indices,
   retour dans les lieux déjà visités, animations
   ========================================================= */
window.G = (() => {
  const KEY = 'barbegrise-v2';
  const START_COINS = 100, HINT_COST = 10, ERROR_COST = 5;
  const G = { HINT_COST, ERROR_COST };
  let S = null;            // état de la partie
  let sel = [];            // objets sélectionnés dans le sac
  let dlgQueue = [], dlgOn = false;

  const $ = (s, r = document) => r.querySelector(s);
  const app = () => $('#app');
  const layer = () => $('#layer');
  G.h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  G.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  G.fill = t => String(t).replace(/ ([!?:;»])/g, ' $1').replace(/« /g, '« ')
    .replace(/\{name\}/g, `<b class="nm">${G.esc(S ? S.name : 'moussaillon')}</b>`);
  G.state = () => S;

  /* ---------- sauvegarde ---------- */
  G.save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const wipe = () => { try { localStorage.removeItem(KEY); } catch (e) { } };
  const fresh = name => ({ v: 2, name, step: 0, at: 0, coins: START_COINS, inv: [], pieces: 0, flags: {}, hints: {}, hintsUsed: 0, errors: 0, elapsed: 0, phase: 'intro' });

  setInterval(() => {
    if (S && S.phase !== 'end' && !document.hidden) { S.elapsed += 1000; if (S.elapsed % 10000 === 0) G.save(); }
  }, 1000);

  const here = () => STEPS[S.at];        // lieu affiché
  const quest = () => STEPS[S.step];     // étape à réussir
  const flagsOf = id => (S.flags[id] = S.flags[id] || {});
  const fl = () => flagsOf(here().id);

  /* ---------- couches : modales, dialogues, toasts ---------- */
  G.modal = (content, { cls = '', close = true, onClose } = {}) => {
    const ov = G.h(`<div class="ov ${cls}"><div class="mbox">${close ? '<button class="mclose" aria-label="Fermer">✕</button>' : ''}<div class="mbody"></div></div></div>`);
    const body = $('.mbody', ov);
    if (typeof content === 'string') body.innerHTML = content; else body.appendChild(content);
    const m = {
      el: ov, body, closed: false,
      close(run = true) { if (m.closed) return; m.closed = true; ov.classList.add('out'); setTimeout(() => ov.remove(), 220); if (run && onClose) onClose(); }
    };
    if (close) $('.mclose', ov).onclick = () => m.close();
    ov.addEventListener('click', e => { const l = e.target.closest('[data-look]'); if (l) G.look(l.dataset.look); });
    layer().appendChild(ov);
    return m;
  };

  const WHO = { coco: 'Coco', bg: 'Barbe-Grise', plume: 'Plume', pico: 'Pico', vieux: 'Le vieux perroquet', corbeau: 'Capitaine Corbeau', narr: '' };
  G.say = (lines, cb) => {
    if (!Array.isArray(lines)) lines = [lines];
    lines = lines.map(l => typeof l === 'string' ? { who: 'coco', t: l } : l);
    dlgQueue.push({ lines, cb });
    if (!dlgOn) nextDlg();
  };
  function nextDlg() {
    const job = dlgQueue.shift();
    if (!job) { dlgOn = false; return; }
    dlgOn = true;
    let i = 0;
    const d = G.h(`<div class="dlg"><div class="dbox"><div class="dav"></div><div class="dtx"></div><div class="dnext">▶</div></div></div>`);
    const show = () => {
      const l = job.lines[i];
      d.dataset.who = l.who || 'coco';
      $('.dav', d).innerHTML = A.avatar(l.who || 'coco');
      $('.dtx', d).innerHTML = (WHO[l.who] ? `<span class="who">${WHO[l.who]}</span>` : '') + G.fill(l.t);
      d.classList.remove('pop'); void d.offsetWidth; d.classList.add('pop');
    };
    d.onclick = () => {
      i++;
      if (i >= job.lines.length) { d.remove(); dlgOn = false; job.cb && job.cb(); nextDlg(); }
      else show();
    };
    show();
    layer().appendChild(d);
  }

  G.toast = (txt, cls = '') => {
    const t = G.h(`<div class="toast ${cls}">${txt}</div>`);
    layer().appendChild(t);
    setTimeout(() => t.remove(), 1900);
  };

  G.confirm = (txt, yes, no = 'Annuler', onYes) => {
    const m = G.modal(`<div class="center"><p class="big">${txt}</p><div class="row"><button class="btn ghost" data-a="no">${no}</button><button class="btn" data-a="yes">${yes}</button></div></div>`);
    m.body.onclick = e => { const a = e.target.closest('[data-a]'); if (!a) return; m.close(false); if (a.dataset.a === 'yes') onYes(); };
  };

  /* ---------- doublons ---------- */
  G.penalty = (n, why) => {
    const before = S.coins;
    S.coins = Math.max(0, S.coins - n);
    if (why === 'err') S.errors++;
    G.save(); hud();
    if (before > 0) G.toast(`−${n} ${A.coin}`, 'bad');
  };

  /* ---------- cartes objets ---------- */
  G.card = (id, cls = '') => {
    const it = ITEMS[id];
    return `<div class="card ${cls}" data-item="${id}"><span class="num">${it.num}</span>${A.itemSvg(it.art || id)}<span class="cname">${it.name}</span></div>`;
  };
  G.cardPop = (title, inner, cb, btn = 'Dans mon sac !') => {
    const m = G.modal(`<div class="center"><h2>${title}</h2><div class="popcard">${inner}</div><button class="btn" data-ok>${btn}</button></div>`, { cls: 'reward', close: false });
    $('[data-ok]', m.body).onclick = () => { m.close(false); cb && cb(); };
  };
  function flyToInv(id) {
    const inv = $('.inv'), target = inv && inv.querySelector(`[data-item="${id}"]`);
    if (!target) return;
    target.scrollIntoView({ inline: 'center', block: 'nearest' });
    const r = target.getBoundingClientRect();
    const fly = G.h(G.card(id, 'fly'));
    const sx = innerWidth / 2 - r.width / 2, sy = innerHeight / 2 - r.height / 2;
    fly.style.left = sx + 'px'; fly.style.top = sy + 'px';
    document.body.appendChild(fly);
    target.style.visibility = 'hidden';
    const anim = fly.animate([
      { transform: 'scale(1.8) rotate(-8deg)', opacity: 1 },
      { transform: `translate(${(r.left - sx) * .5}px, ${(r.top - sy) * .5 - 60}px) scale(1.3) rotate(6deg)`, opacity: 1, offset: .5 },
      { transform: `translate(${r.left - sx}px, ${r.top - sy}px) scale(1)`, opacity: 1 }
    ], { duration: 750, easing: 'cubic-bezier(.45,0,.3,1)' });
    anim.onfinish = () => { fly.remove(); target.style.visibility = ''; target.classList.add('land'); };
  }

  G.look = id => {
    const it = ITEMS[id];
    const body = typeof it.look === 'function' ? it.look(S, api) : `<p class="big">${G.fill(it.look)}</p>`;
    const m = G.modal(`<div class="center look"><h2>${it.name} <span class="badge">${it.num}</span></h2>${body}</div>`, { cls: it.wide ? 'wide' : '' });
    if (it.onLook) it.onLook(m, api);
  };

  /* ---------- API passée aux étapes ---------- */
  const api = {
    get f() { return fl(); },
    get g() { return flagsOf('_g'); },
    flagsOf,
    get name() { return S.name; },
    get isQuest() { return S.at === S.step; },
    get step() { return S.step; },
    say: (l, cb) => G.say(l, cb),
    has: id => S.inv.includes(id),
    sel: () => sel.length === 1 ? sel[0] : null,
    unsel: () => { sel = []; renderInv(); },
    render: () => { renderStage(); renderInv(); hud(); G.save(); },
    give(id, cb) {
      if (!S.inv.includes(id)) S.inv.push(id);
      G.save();
      G.cardPop('Nouvel objet !', G.card(id, 'big'), () => {
        renderInv(); hud(); flyToInv(id);
        const st = here();
        setTimeout(() => { if (st.onGain) st.onGain(id, api); cb && cb(); }, 450);
      });
    },
    take(id) { S.inv = S.inv.filter(x => x !== id); sel = sel.filter(x => x !== id); G.save(); renderInv(); },
    piece(cb) {
      S.pieces++; G.save(); hud();
      G.cardPop(`Morceau de carte ${S.pieces}/4 !`, `<div class="piecepop">${A.itemSvg('morceau')}<div class="pcount">${[1, 2, 3, 4].map(i => `<span class="${i <= S.pieces ? 'on' : ''}"></span>`).join('')}</div></div>`, cb, 'Génial !');
    },
    penalty: (n, why) => G.penalty(n, why),
    complete: msg => stepDone(msg),
    modal: G.modal,
    shakeStage: () => { const s = $('.stage'); if (s) G.shake(s); }
  };
  G.api = api;

  /* ---------- HUD ---------- */
  function hud() {
    const c = $('.hud .coins b'); if (c) c.textContent = S.coins;
    const p = $('.hud .pieces b'); if (p) p.textContent = `${S.pieces}/4`;
  }

  /* ---------- inventaire ---------- */
  function renderInv() {
    const inv = $('.inv'); if (!inv) return;
    sel = sel.filter(x => S.inv.includes(x));
    inv.innerHTML = S.inv.length
      ? S.inv.map(id => G.card(id, sel.includes(id) ? 'sel' : '')).join('')
      : '<div class="invempty">Ton sac est vide. Touche la scène pour fouiller !</div>';
    const bar = $('.actbar');
    if (sel.length === 1) {
      bar.innerHTML = `<button class="btn sm" data-a="look">🔍 Regarder</button><span class="tip">Touche la scène pour utiliser : <b>${ITEMS[sel[0]].name}</b></span><button class="btn sm ghost" data-a="none">✕</button>`;
    } else if (sel.length === 2) {
      bar.innerHTML = `<button class="btn sm gold" data-a="combine">🔗 Combiner ${ITEMS[sel[0]].name} + ${ITEMS[sel[1]].name}</button><button class="btn sm ghost" data-a="none">✕</button>`;
    } else bar.innerHTML = S.inv.length ? '<span class="tip">Touche un objet pour le choisir. Choisis-en deux pour les combiner.</span>' : '';
  }
  function onInvClick(e) {
    const c = e.target.closest('[data-item]'); if (!c) return;
    const id = c.dataset.item;
    if (sel.includes(id)) sel = sel.filter(x => x !== id);
    else { sel.push(id); if (sel.length > 2) sel.shift(); }
    renderInv();
  }
  function onBarClick(e) {
    const a = e.target.closest('[data-a]'); if (!a) return;
    if (a.dataset.a === 'look') G.look(sel[0]);
    if (a.dataset.a === 'none') { sel = []; renderInv(); }
    if (a.dataset.a === 'combine') combineAsk(sel[0], sel[1]);
  }

  /* ---------- combinaison façon Unlock : additionner les numéros ---------- */
  function combineAsk(a, b) {
    const A1 = ITEMS[a], B1 = ITEMS[b], sum = A1.num + B1.num;
    let val = '';
    const m = G.modal(`<div class="center"><h2>Combiner deux cartes</h2>
      <div class="combo">${G.card(a)}<span class="op">+</span>${G.card(b)}</div>
      <p>Additionne les numéros des cartes :</p>
      <div class="sumline"><b>${A1.num} + ${B1.num} =</b> <span class="sumval">?</span></div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, 'OK'].map(k => `<button class="key ${k === 'OK' ? 'ok' : ''}" data-k="${k}">${k}</button>`).join('')}</div>
      <p class="msg"></p></div>`);
    const out = $('.sumval', m.body), msg = $('.msg', m.body);
    m.body.onclick = e => {
      const k = e.target.closest('[data-k]'); if (!k) return;
      const v = k.dataset.k;
      if (v === '⌫') val = val.slice(0, -1);
      else if (v === 'OK') {
        if (val === '') return;
        if (+val !== sum) { msg.innerHTML = 'Hmm… recompte bien !'; G.shake(m.body); val = ''; }
        else {
          const key = [a, b].sort().join('+');
          const c = COMBOS[key];
          if (!c) { msg.innerHTML = `Bien calculé ! Mais il n'existe pas de carte <b>${sum}</b>… ces deux objets ne vont pas ensemble.`; return; }
          m.close(false);
          [a, b].forEach(x => { if (!(c.keep || []).includes(x)) api.take(x); });
          sel = []; renderInv();
          const go = () => api.give(c.res);
          c.txt ? G.say(c.txt, go) : go();
          return;
        }
      } else if (val.length < 3) val += v;
      out.textContent = val || '?';
    };
  }

  G.shake = el => { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };

  /* ---------- scène ---------- */
  function goalText() {
    if (S.at !== S.step) return `↩ Lieu déjà visité. Ta quête continue : <b>${quest().title}</b>`;
    return '🎯 ' + G.fill(here().goal(fl(), S));
  }
  function renderStage() {
    const st = here(), stage = $('.stage');
    if (!stage) return;
    stage.innerHTML = st.art(fl(), S);
    const g = $('.goal'); if (g) g.innerHTML = goalText();
    if (st.after) st.after(stage, api);
  }
  function onStageClick(e) {
    const stage = $('.stage');
    const r = stage.getBoundingClientRect();
    const rip = G.h(`<span class="ripple" style="left:${e.clientX - r.left}px;top:${e.clientY - r.top}px"></span>`);
    stage.appendChild(rip); setTimeout(() => rip.remove(), 600);
    const hsEl = e.target.closest('[data-hs]'); if (!hsEl) return;
    const id = hsEl.dataset.hs, st = here(), s1 = api.sel();
    const done = st.tap && st.tap(id, api, s1);
    if (done) return;
    if (s1) { G.say(`Hmm… ${ITEMS[s1].name.toLowerCase()} ne sert à rien ici.`); return; }
    if (sel.length === 2) { G.say('Tu as choisi deux objets : appuie sur « Combiner » en bas !'); return; }
    const rem = st.remarks && st.remarks[id];
    if (rem) G.say(typeof rem === 'function' ? rem(fl(), S, api) : rem);
  }

  G.showScene = (idx = S.step) => {
    S.at = idx; S.phase = 'scene'; G.save();
    const st = here(), f = fl();
    sel = [];
    app().innerHTML = `<div class="screen scene">
      <header class="hud">
        <button class="hbtn" data-h="menu" aria-label="Menu">☰</button>
        <div class="htitle"><small>${S.at === S.step ? `Étape ${S.step + 1}/${STEPS.length}` : 'Lieu déjà visité'}</small>${st.title}</div>
        <button class="pieces" data-h="map" aria-label="Carte du voyage">${A.mapIco}<b>${S.pieces}/4</b></button>
        <div class="coins">${A.coin}<b>${S.coins}</b></div>
        <button class="hbtn hint" data-h="hint" aria-label="Indice">💡</button>
      </header>
      <div class="goal"></div>
      <div class="stage enter" style="background:${st.bg}"></div>
      <div class="actbar"></div>
      <div class="inv"></div>
    </div>`;
    $('.hud').onclick = e => {
      const b = e.target.closest('[data-h]'); if (!b) return;
      if (b.dataset.h === 'hint') showHints(); else if (b.dataset.h === 'map') G.showVoyage({ choose: true }); else showMenu();
    };
    $('.stage').addEventListener('click', onStageClick);
    $('.inv').onclick = onInvClick;
    $('.actbar').onclick = onBarClick;
    renderStage(); renderInv(); hud();
    setTimeout(() => { const s = $('.stage'); if (s) s.classList.remove('enter'); }, 900);
    if (!f._intro) {
      f._intro = 1; G.save();
      setTimeout(() => G.say(st.intro(f, S), () => st.enter && st.enter(api)), 450);
    } else if (st.enter) st.enter(api);
  };

  /* ---------- indices (toujours pour l'étape en cours) ---------- */
  function showHints() {
    const st = quest(), H = st.hints(flagsOf(st.id), S, api), key = st.id + ':' + H.k, n = S.hints[key] || 0;
    const list = H.list.slice(0, n).map((h, i) => `<li><b>Indice ${i + 1}</b> ${G.fill(h)}</li>`).join('');
    const more = n < H.list.length
      ? `<button class="btn gold" data-more>Voir l'indice ${n + 1} <span class="cost">−${HINT_COST} ${A.coin}</span></button>`
      : '<p class="muted">Tu as vu tous les indices pour ce moment de l\'aventure.</p>';
    const m = G.modal(`<div><h2>💡 Indices</h2><p class="muted">Pour : <b>${st.title}</b></p>${list ? `<ol class="hints">${list}</ol>` : '<p>Coco peut t\'aider, mais chaque indice coûte <b>10 doublons</b>. Cherche d\'abord par toi-même !</p>'}<div class="center">${more}</div></div>`);
    const b = $('[data-more]', m.body);
    if (b) b.onclick = () => { S.hints[key] = n + 1; S.hintsUsed++; G.penalty(HINT_COST, 'hint'); m.close(false); showHints(); };
  }

  /* ---------- menu ---------- */
  function showMenu() {
    const m = G.modal(`<div class="center menu"><h2>⚓ Menu</h2>
      <button class="btn" data-m="resume">Reprendre</button>
      <button class="btn ghost" data-m="voyage">🗺 Carte du voyage</button>
      <button class="btn ghost" data-m="help">Comment jouer ?</button>
      <button class="btn danger" data-m="reset">Recommencer l'aventure</button></div>`);
    m.body.onclick = e => {
      const b = e.target.closest('[data-m]'); if (!b) return;
      m.close(false);
      const a = b.dataset.m;
      if (a === 'help') showHelp();
      if (a === 'voyage') G.showVoyage({ choose: true });
      if (a === 'reset') G.confirm('Tout recommencer depuis le début ? Ta progression sera effacée.', 'Oui, recommencer', 'Non', () => { wipe(); S = null; G.showTitle(); });
    };
  }
  const HELP = `<div class="help">
    <p>👆 <b>Touche la scène</b> pour fouiller. Les objets trouvés vont dans ton <b>sac</b>, en bas.</p>
    <p>🃏 Chaque objet a un <b>numéro</b>. Pour <b>combiner</b> deux objets, choisis-les puis additionne leurs numéros.</p>
    <p>🔑 Pour <b>utiliser</b> un objet, choisis-le dans ton sac puis touche l'endroit de la scène.</p>
    <p>🗺 Touche la <b>carte</b> en haut pour <b>revenir</b> dans un lieu déjà visité : un détail oublié peut servir plus tard !</p>
    <p>${A.coin} Tu as <b>100 doublons</b>. Un indice 💡 coûte 10 doublons, une erreur de code 5. Garde-en le plus possible !</p></div>`;
  function showHelp(cb) {
    const m = G.modal(`<div><h2>Comment jouer ?</h2>${HELP}<div class="center"><button class="btn" data-ok>Compris !</button></div></div>`, { close: !cb });
    $('[data-ok]', m.body).onclick = () => { m.close(false); cb && cb(); };
  }

  /* ---------- fin d'étape ---------- */
  function stepDone(msg) {
    if (S.at !== S.step) return;
    fl().done = 1;
    S.step++;
    const last = S.step >= STEPS.length;
    S.phase = last ? 'end' : 'voyage';
    if (!last) S.at = S.step;
    G.save();
    if (last) { setTimeout(G.showEnd, 300); return; }
    const nx = STEPS[S.step];
    const m = G.modal(`<div class="center"><div class="seal">✦</div><h2>Étape réussie !</h2>
      <p class="big">${G.fill(msg || 'Bravo Capitaine {name} !')}</p>
      <p class="muted">Prochaine escale : <b>${nx.title}</b></p>
      <button class="btn" data-ok>⛵ En route !</button></div>`, { cls: 'reward', close: false });
    $('[data-ok]', m.body).onclick = () => { m.close(false); G.showVoyage({ animate: true }); };
  }

  /* ---------- carte du voyage ---------- */
  G.showVoyage = ({ animate = false, choose = false } = {}) => {
    if (!choose) { S.phase = 'voyage'; G.save(); }
    const cur = S.step, from = animate && cur > 0 ? cur - 1 : (choose ? S.at : cur);
    const pts = STEPS.map(s => s.pos);
    const path = 'M' + pts.map(p => p.join(' ')).join(' L');
    const donePath = 'M' + pts.slice(0, cur + 1).map(p => p.join(' ')).join(' L');
    const markers = STEPS.map((s, i) => {
      const [x, y] = s.pos;
      const cls = i < cur ? 'done' : i === cur ? 'now' : 'todo';
      return `<g class="mk ${cls}" ${i <= cur ? `data-go="${i}"` : ''} transform="translate(${x} ${y})"><circle r="16" class="hit"/><circle r="${i === cur ? 12 : 10}" class="dot"/>
        <text y="4.5" text-anchor="middle">${i < cur ? '✓' : i + 1}</text>
        ${i <= cur ? `<text class="lbl" y="${s.lblUp ? -18 : 27}" text-anchor="middle">${s.short}</text>` : ''}</g>`;
    }).join('');
    const showRaven = cur >= 1 && cur < 8;
    const rv = showRaven ? STEPS[Math.min(cur + 1, 8)].pos : null;
    app().innerHTML = `<div class="screen voyage">
      <div class="vhead"><h2>Carte du voyage</h2><div class="vpieces">${[1, 2, 3, 4].map(i => `<span class="${i <= S.pieces ? 'on' : ''}">${A.itemSvg('morceau')}</span>`).join('')}</div></div>
      <div class="vmap"><svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid meet">${A.voyage()}
        <path d="${path}" stroke="#140d08" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round" fill="none" opacity=".5"/>
        <path d="${donePath}" stroke="#8a1a1a" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round" fill="none"/>
        ${rv ? `<g transform="translate(${rv[0] + 22} ${rv[1] - 30})"><g class="raven"><g transform="scale(.22)">${A.ship(0, 0, 1, true)}</g></g></g>` : ''}
        ${markers}
        <g class="vship" transform="translate(${pts[from][0]} ${pts[from][1] - 24})"><g class="rock-ship"><g transform="scale(.3)">${A.ship(0, 0, 1)}</g></g></g>
      </svg></div>
      <div class="vfoot">
        <p>Ta quête : <b>${quest().title}</b></p>
        ${choose ? '<p class="muted small">Touche un lieu déjà visité pour y retourner.</p>' : ''}
        <div class="row">${choose ? `<button class="btn ghost" data-back>↩ Rester : ${here().short}</button>` : ''}<button class="btn big" data-go-quest>🧭 Explorer</button></div></div></div>`;
    const shipEl = $('.vship');
    if (from !== cur) {
      const [x0, y0] = pts[from], [x1, y1] = pts[cur];
      const t0 = performance.now() + 300, dur = 2000;
      const step = t => {
        const k = Math.min(1, Math.max(0, (t - t0) / dur)), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        shipEl.setAttribute('transform', `translate(${x0 + (x1 - x0) * e} ${y0 - 24 + (y1 - y0) * e})`);
        if (k < 1 && document.body.contains(shipEl)) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    $('[data-go-quest]').onclick = () => G.showScene(S.step);
    const bk = $('[data-back]'); if (bk) bk.onclick = () => G.showScene(S.at);
    $('.vmap').onclick = e => { const g = e.target.closest('[data-go]'); if (g) G.showScene(+g.dataset.go); };
  };

  /* ---------- écran titre ---------- */
  G.showTitle = () => {
    const saved = load();
    const canResume = !!(saved && saved.v === 2 && saved.phase !== 'end');
    app().innerHTML = `<div class="screen title">
      <div class="tart">${A.titleArt()}</div>
      <div class="tbox">
        <h1><small>Le trésor de</small>Barbe-Grise</h1>
        <div class="tform"></div>
      </div></div>`;
    const form = $('.tform');
    const askName = () => {
      form.innerHTML = `<label for="nm">Comment t'appelles-tu, moussaillon&nbsp;?</label>
        <input id="nm" maxlength="14" autocomplete="off" placeholder="Ton prénom" value="">
        <button class="btn big" data-start>☠ À l'abordage !</button>`;
      const inp = $('#nm');
      const go = () => {
        const n = inp.value.trim();
        if (!n) { G.shake(inp); inp.focus(); return; }
        S = fresh(n.charAt(0).toUpperCase() + n.slice(1)); G.save(); showIntro();
      };
      $('[data-start]').onclick = go;
      inp.onkeydown = e => { if (e.key === 'Enter') go(); };
    };
    if (canResume) {
      form.innerHTML = `<p class="resume">Aventure en cours :<br><b>Capitaine ${G.esc(saved.name)}</b> — étape ${Math.min(saved.step + 1, STEPS.length)}/${STEPS.length}</p>
        <button class="btn big" data-c>▶ Continuer</button><button class="btn ghost" data-n>Nouvelle partie</button>`;
      $('[data-c]').onclick = () => { S = saved; resume(); };
      $('[data-n]').onclick = () => G.confirm('Commencer une nouvelle partie ? L\'aventure en cours sera effacée.', 'Oui', 'Non', () => { wipe(); askName(); });
    } else askName();
  };
  function resume() {
    if (S.phase === 'intro') return showIntro();
    if (S.phase === 'end' || S.step >= STEPS.length) return G.showEnd();
    if (S.phase === 'voyage') return G.showVoyage();
    G.showScene(S.at);
  }

  /* ---------- intro ---------- */
  function showIntro() {
    S.phase = 'intro'; G.save();
    let i = 0;
    app().innerHTML = `<div class="screen intro"><div class="iart"></div><div class="ibox"><p class="itx"></p><div class="idots"></div><button class="btn big" data-n>Suivant ▶</button></div></div>`;
    const show = () => {
      const p = INTRO[i];
      $('.iart').innerHTML = `<svg viewBox="-110 -110 220 230"><ellipse cx="0" cy="0" rx="100" ry="106" fill="#efdfb8" stroke="#140d08" stroke-width="3"/><ellipse cx="0" cy="0" rx="100" ry="106" fill="url(#hatchL)"/><g clip-path="ellipse(98px 104px at 0 0)">${p.who === 'corbeau' ? A.corbeauFace(0, 10, 1.15) : A.bgFace(0, 0, 1)}</g><ellipse cx="0" cy="0" rx="92" ry="98" fill="none" stroke="#8a6a3a" stroke-width="1.5"/></svg>`;
      $('.iart').classList.remove('appear'); void $('.iart').offsetWidth; $('.iart').classList.add('appear');
      $('.itx').innerHTML = G.fill(p.t);
      $('.idots').innerHTML = INTRO.map((_, k) => `<span class="${k === i ? 'on' : ''}"></span>`).join('');
      $('[data-n]').textContent = i === INTRO.length - 1 ? 'Comment jouer ? ▶' : 'Suivant ▶';
    };
    $('[data-n]').onclick = () => {
      if (i < INTRO.length - 1) { i++; show(); return; }
      showHelp(() => G.showVoyage());
    };
    show();
  }

  /* ---------- fin ---------- */
  G.showEnd = () => {
    S.phase = 'end'; G.save();
    const stars = S.coins >= 70 ? 3 : S.coins >= 40 ? 2 : 1;
    const mins = Math.max(1, Math.round(S.elapsed / 60000));
    app().innerHTML = `<div class="screen end">
      <div class="eart">${A.endArt()}</div>
      <div class="ebox">
        <div class="diploma">
          <h1>Bravo, Capitaine ${G.esc(S.name)} !</h1>
          <p>Tu as déjoué le Capitaine Corbeau et trouvé<br>le légendaire <b>trésor de Barbe-Grise</b> !</p>
          <div class="stars">${[1, 2, 3].map(k => `<span class="${k <= stars ? 'on' : ''}">★</span>`).join('')}</div>
          <div class="stats"><div>${A.coin}<b>${S.coins}</b><small>doublons</small></div><div>⏱<b>${mins}</b><small>minutes</small></div><div>💡<b>${S.hintsUsed}</b><small>indices</small></div></div>
          <p class="muted">${stars === 3 ? 'Un vrai capitaine ! Barbe-Grise serait fier de toi.' : stars === 2 ? 'Très belle aventure ! Rejoue pour garder encore plus de doublons.' : 'Tu as réussi ! Rejoue pour viser les 3 étoiles.'}</p>
        </div>
        <button class="btn big" data-r>🔁 Rejouer</button></div></div>`;
    const conf = G.h('<div class="confetti"></div>');
    for (let k = 0; k < 40; k++) conf.appendChild(G.h(`<i style="left:${Math.random() * 100}%;animation-delay:${Math.random() * 3}s;background:${['#f6d77e', '#c9a23a', '#efe6c6', '#b08a3a'][k % 4]}"></i>`));
    $('.end').appendChild(conf);
    $('[data-r]').onclick = () => G.confirm('Rejouer une nouvelle aventure ?', 'Oui !', 'Non', () => { wipe(); S = null; G.showTitle(); });
  };

  /* ---------- démarrage ---------- */
  window.addEventListener('load', () => {
    document.body.insertAdjacentHTML('afterbegin', A.DEFS);
    G.showTitle();
  });

  G._dev = { get S() { return S; }, set S(v) { S = v; }, resume: () => resume(), wipe };
  return G;
})();
