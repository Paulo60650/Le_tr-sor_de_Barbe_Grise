'use strict';
/* =========================================================
   CONTENU : objets, combinaisons, histoire et 10 étapes
   Niveau CM1-CM2. Certains objets trouvés tôt servent bien plus tard :
   il faut parfois revenir dans un lieu déjà visité (carte 🗺).
   ========================================================= */

const has = id => { const s = G.state(); return !!(s && s.inv.includes(id)); };
const look = id => `<button class="btn sm ghost" data-look="${id}">🔍 Voir : ${ITEMS[id].name}</button>`;

const LETTER = () => G.fill(`<div class="letter">
  <div class="lface"><svg viewBox="-80 -90 160 200">${A.bgFace(0, 0, .8)}</svg></div>
  <p>Si tu lis ceci, c'est que tu sais réveiller l'<b>encre invisible</b>. Bien joué !</p>
  <p>Mon trésor est caché sur l'<b>Île du Crâne</b>. Pour la trouver, il te faudra ma carte… que j'ai <b>déchirée en 4 morceaux</b>.</p>
  <p>Le premier t'attend <b>au port</b>, dans le coffre de <b>Gaston le marchand</b>.</p>
  <p>Et méfie-toi du <b>Capitaine Corbeau</b> : il cherche mon trésor depuis des années !</p>
  <p class="sig">Barbe-Grise ☠</p></div>`);

const ITEMS = {
  pelle: { name: 'Pelle', num: 4, look: 'Une petite pelle de pirate. Garde-la bien : elle resservira peut-être.' },
  hamecon: { name: 'Hameçon', num: 8, look: 'Un hameçon de pêche, pointu et crochu.' },
  bouteille: { name: 'Bouteille', num: 13, look: 'Un papier roulé est coincé tout au fond. Avec tes doigts, impossible de l\'attraper… Il faudrait quelque chose de <b>crochu</b>.' },
  papier: { name: 'Papier blanc', num: 21, look: 'Le papier est complètement blanc… mais il sent le citron. Les pirates écrivaient parfois à l\'<b>encre invisible</b>, qui apparaît à la <b>chaleur</b>.' },
  lanterne: { name: 'Lanterne', num: 17, look: 'Une lanterne allumée. Elle chauffe pas mal ! Attention à ne pas te brûler.' },
  message: { name: 'Message', num: 38, wide: true, look: () => LETTER() },
  note: { name: 'Note de Gaston', num: 10, wide: true, look: () => `<div class="paper mirror"><p>Mémo pour moi-même : le code de mon coffre, c'est l'heure de la grande horloge, plus 2 heures et 15 minutes.</p></div><p class="muted">C'est écrit à l'envers… comme dans un miroir !</p>` },
  note2: { name: 'Note lisible', num: 16, wide: true, look: () => `<div class="paper"><p><b>Mémo de Gaston :</b></p><p>Pour ne pas l'oublier, le code de mon coffre, c'est l'heure de la <b>grande horloge</b>… <b>plus 2 heures et 15 minutes</b> !</p><p class="small">(Écris l'heure avec 4 chiffres. Exemple : 7 h 05 → 0705.)</p></div>` },
  miroir: { name: 'Miroir', num: 6, look: 'Un éclat de miroir. Il renvoie bien la lumière… et il remet à l\'endroit ce qui est écrit à l\'envers.' },
  huile: { name: 'Huile', num: 11, look: 'Un bidon d\'huile à lanterne. Ça brûle très bien !' },
  piece: { name: 'Pièce trouée', num: 25, look: 'Une grosse pièce d\'or percée de 5 trous. Sur une face, on lit : « B·G ». À quoi peut-elle bien servir ?' },
  longuevue: { name: 'Longue-vue', num: 9, look: 'Une longue-vue de capitaine. Avec elle, on voit loin… même dans la brume.' },
  torche: { name: 'Torche sèche', num: 15, look: 'Une vieille torche. Il n\'y a plus une goutte d\'huile dedans : elle ne brûlera pas comme ça.' },
  torche_h: { name: 'Torche huilée', num: 26, look: 'La torche est bien imbibée d\'huile. Il ne manque plus qu\'une flamme !' },
  torche2: { name: 'Torche allumée', num: 43, look: 'Elle brille fort ! Parfait pour explorer les endroits très sombres.' },
  cle: { name: 'Clé au crâne', num: 7, look: 'Une vieille clé rouillée, avec une tête de mort gravée dessus.' },
  roue: { name: 'Roue de chiffrement', num: 12, look: 'Deux cercles de lettres qui tournent l\'un dans l\'autre. Sur le bord, Barbe-Grise a gravé : « Ma clé : A → D ».' },
  lettre: {
    name: 'Lettre du Corbeau', num: 30, wide: true,
    look: s => `<div class="paper red"><p>Ha ha ha ! Trop tard, moussaillon ! Le 4<sup>e</sup> morceau est à moi.</p>
      <p>Il dort dans le coffre-fort de mon navire. Et je n'ai pas peur : la combinaison est écrite juste ici… mais tu ne sauras <b>jamais</b> la lire !</p>
      <p class="cipher">${(s.flags._g || {}).caesar ? 'LUNE · ÉTOILE · CRÂNE' : 'OXQH · HWRLOH · FUDQH'}</p><p class="sig">Capitaine Corbeau</p></div><div class="lact"></div>`,
    onLook(m, api) {
      const box = m.body.querySelector('.lact');
      if (api.g.caesar) { box.innerHTML = '<p class="good"><b>Message déchiffré !</b></p>'; return; }
      if (!api.has('roue')) { box.innerHTML = '<p class="muted">Un code secret… Il te faudrait un outil pour le déchiffrer.</p>'; return; }
      box.innerHTML = '<button class="btn">🔡 Déchiffrer avec la roue</button>';
      box.firstChild.onclick = () => { m.close(false); G.caesar({ cipher: 'OXQH · HWRLOH · FUDQH', answer: 'LUNE ETOILE CRANE', onSolve: () => { api.g.caesar = 1; G.save(); G.look('lettre'); } }); };
    }
  },
  carte: { name: 'Carte au trésor', num: 40, wide: true, look: () => `<div class="fullmap"><svg viewBox="0 0 400 400">${A.treasureMap()}</svg></div>` }
};

// Combinaisons : clés triées par ordre alphabétique. keep = objets qui ne disparaissent pas.
const COMBOS = {
  'bouteille+hamecon': { res: 'papier', txt: 'Avec l\'hameçon, tu crochètes le papier au fond de la bouteille… Ça y est !' },
  'lanterne+papier': { res: 'message', keep: ['lanterne'], txt: 'Tu approches le papier de la lanterne… Des lettres brunes apparaissent une à une ! L\'encre invisible !' },
  'miroir+note': { res: 'note2', keep: ['miroir'], txt: 'Tu places le miroir devant la note… Dans le reflet, on peut la lire !' },
  'huile+torche': { res: 'torche_h', txt: 'Tu verses l\'huile sur la torche…' },
  'lanterne+torche_h': { res: 'torche2', keep: ['lanterne'], txt: 'Tu ouvres la lanterne et tu approches la torche de la flamme…' }
};

const INTRO = [
  { who: 'bg', t: 'Il y a très longtemps vivait le plus rusé des pirates : <b>Barbe-Grise</b>. Avant de disparaître, il cacha son trésor sur une île que personne n\'a jamais retrouvée.' },
  { who: 'bg', t: 'On raconte qu\'il a semé des indices dans toute la <b>Mer des Brumes</b> : des messages, des codes… et des pièges.' },
  { who: 'corbeau', t: 'Mais un autre pirate cherche aussi ce trésor : le redoutable <b>Capitaine Corbeau</b>. Il est malin… et il triche !' },
  { who: 'bg', t: 'Cette nuit, Capitaine {name}, tu débarques dans une crique au clair de lune avec ton perroquet <b>Coco</b>. Trouve le trésor avant le Corbeau !' }
];

const NIGHT = '#08111f';

const STEPS = [
  /* ---------------- 1. LA CRIQUE ---------------- */
  {
    id: 'crique', title: 'La crique au clair de lune', short: 'Crique', pos: [70, 446], bg: NIGHT,
    art: f => A.S.crique(f),
    intro: () => ['Chut… Capitaine {name}, la crique a l\'air déserte. Enfin… presque.', 'Regarde : des traces de pas toutes fraîches dans le sable ! Fouille bien partout.'],
    goal: f => !f.creuse ? 'Découvre où mènent les traces de pas' : 'Lis le message de la bouteille',
    hints: f => !f.creuse
      ? { k: 'a', list: ['Les traces de pas s\'arrêtent près du vieux bois flotté. Quelqu\'un a enterré quelque chose là.', 'Pour creuser, il faut une pelle. As-tu regardé sous la barque retournée ?', 'Choisis la pelle dans ton sac, puis touche le sable au bout des traces, juste à gauche du bois flotté.'] }
      : has('papier') || has('message')
        ? { k: 'c', list: ['Le papier est blanc… Barbe-Grise écrivait à l\'encre invisible, qui apparaît à la chaleur.', 'Qu\'est-ce qui chauffe, dans la crique ? La lanterne posée sur le rocher !', 'Combine le papier (21) et la lanterne (17) : 21 + 17 = 38.'] }
        : { k: 'b', list: ['Le papier est tout au fond de la bouteille. Il faut un objet crochu pour l\'attraper.', 'Un hameçon est accroché dans le filet de pêche, à gauche.', 'Combine la bouteille (13) et l\'hameçon (8) : 13 + 8 = 21.'] },
    remarks: {
      bois: 'Un vieux tronc rejeté par la mer. Les traces de pas s\'arrêtent juste à côté…',
      traces: 'Des traces de bottes ! Quelqu\'un est passé il y a peu. Elles mènent vers le bois flotté.',
      crabe: 'Un crabe grincheux. Clac, clac !',
      plage: 'Du sable froid et humide.',
      lanterne: 'Il ne reste que le rocher.',
      barque: 'La vieille barque. Il n\'y a plus rien dessous.',
      filet: 'Un vieux filet de pêche tout déchiré.'
    },
    tap(id, api, sel) {
      const f = api.f;
      if (id === 'barque' && !f.barque) { f.barque = 1; api.render(); api.say('Tu soulèves la barque… Une pelle était cachée dessous !'); return true; }
      if (id === 'pelle') { f.pelle = 1; api.render(); api.give('pelle'); return true; }
      if (id === 'filet' && !f.hamecon) { f.hamecon = 1; api.render(); api.give('hamecon'); return true; }
      if (id === 'lanterne' && !f.lanterne) { f.lanterne = 1; api.render(); api.give('lanterne'); return true; }
      if (id === 'trou') {
        if (f.creuse) { api.say('Le trou est vide maintenant.'); return true; }
        if (sel === 'pelle') { f.creuse = 1; api.unsel(); api.render(); api.say('Tu creuses au bout des traces… Tchonk ! Une bouteille !', () => api.give('bouteille')); return true; }
        api.say(api.has('pelle') ? 'Le sable est un peu remué ici… Choisis la pelle dans ton sac, puis touche cet endroit.' : 'Le sable est un peu remué ici… mais trop dur pour creuser avec les mains.');
        return true;
      }
      if (id === 'plage' && sel === 'pelle') { api.say('Tu creuses… rien. Les traces de pas mènent ailleurs.'); return true; }
      return false;
    },
    onGain(id, api) {
      if (id === 'papier') api.say('Le papier est… tout blanc ?! Pas un seul mot. Bizarre… il sent le citron.');
      if (id !== 'message') return;
      const f = api.f;
      const m = api.modal(`<div class="center">${LETTER()}<button class="btn big" data-ok>Continuer</button></div>`, { close: false, cls: 'wide' });
      m.body.querySelector('[data-ok]').onclick = () => {
        m.close(false); f.spy = 1; api.render();
        api.say([{ who: 'corbeau', t: 'Ha ha ha ! Merci pour la lecture, moussaillon ! Ce trésor sera à MOI !' }, 'Là-haut, sur la falaise ! C\'est le Capitaine Corbeau, il nous espionnait ! Vite, au port !'],
          () => api.complete('Tu as trouvé le message de Barbe-Grise… mais le Capitaine Corbeau l\'a lu aussi !'));
      };
    }
  },

  /* ---------------- 2. LE PORT ---------------- */
  {
    id: 'port', title: 'Le port endormi', short: 'Port', pos: [142, 404], bg: NIGHT,
    art: f => A.S.port(f),
    intro: () => ['Le port dort. Seules quelques lanternes brillent encore.', 'Voilà le coffre de Gaston… avec un cadenas à 4 chiffres. Il faut trouver le code avant le Corbeau !'],
    goal: f => !has('note2') ? 'Trouve le code du coffre de Gaston' : 'Ouvre le coffre de Gaston',
    hints: () => !has('note2')
      ? { k: 'a', list: ['Un papier est épinglé sur la porte de la boutique de Gaston. Prends-le !', 'La note est écrite à l\'envers, comme dans un miroir. La vitrine du barbier est pleine de miroirs…', 'Combine la note (10) et le miroir (6) : 10 + 6 = 16. Puis regarde la note.'] }
      : { k: 'b', list: ['La note dit : l\'heure de la grande horloge, plus 2 heures et 15 minutes.', 'Touche l\'horloge pour la voir de près : la grande aiguille est sur le 10, la petite presque sur le 10. Il est 9 h 50.', '9 h 50 + 2 h 15 = 12 h 05. Le code est 1 – 2 – 0 – 5.'] },
    remarks: {
      navire_noir: 'Un navire aux voiles noires… c\'est celui du Capitaine Corbeau !',
      lampadaire: 'Un lampadaire à huile. Gaston le remplit tous les soirs.',
      chat: 'Le chat du port te fixe de ses yeux jaunes. Miaou.',
      note: 'La porte de la boutique est fermée à clé.',
      barbier: 'La vitrine du barbier. Il dort à cette heure-ci.'
    },
    tap(id, api) {
      const f = api.f;
      if (id === 'note' && !f.note) { f.note = 1; api.render(); api.give('note'); return true; }
      if (id === 'barbier' && !f.miroir) { f.miroir = 1; api.render(); api.say('Devant la vitrine, un petit éclat de miroir traîne par terre…', () => api.give('miroir')); return true; }
      if (id === 'horloge') { api.modal(`<div class="center"><h2>La grande horloge</h2><svg class="bigclock" viewBox="-80 -80 160 160">${A.clockFace(0, 0, 70, 9, 50)}</svg><p class="muted">Tic… tac… La grande aiguille compte les minutes, la petite les heures.</p></div>`); return true; }
      if (id === 'bidon') { f.bidon = 1; api.render(); api.say('Un bidon d\'huile au pied du lampadaire. Ça peut toujours servir !', () => api.give('huile')); return true; }
      if (id === 'coffre') {
        if (f.open) { api.say('Le coffre est vide.'); return true; }
        G.lock({
          title: 'Le coffre de Gaston', intro: `<p class="small">4 chiffres : les heures, puis les minutes.</p>${api.has('note2') ? look('note2') : ''}`,
          wheels: [{ label: '<small>heures</small>' }, { label: '' }, { label: '<small>minutes</small>' }, { label: '' }],
          answer: ['1205', '0005'],
          onOpen: () => {
            f.open = 1; api.render();
            api.piece(() => api.give('piece', () => api.say([
              'Le premier morceau de la carte ! Et une drôle de pièce percée de trous…',
              { who: 'corbeau', t: 'Garde tes miettes, moussaillon ! Moi, je file vers l\'Île aux Perroquets !' },
              'Le navire noir quitte le port ! Vite, à bord de La Sardine !'
            ], () => { f.gone = 1; api.render(); api.complete('Premier morceau de carte trouvé ! Le Corbeau a pris la mer…'); })));
          }
        });
        return true;
      }
      return false;
    }
  },

  /* ---------------- 3. LE PONT DE LA SARDINE ---------------- */
  {
    id: 'pont', title: 'Le pont de La Sardine', short: 'Sardine', pos: [192, 352], lblUp: true, bg: NIGHT,
    art: f => A.S.pont(f),
    intro: () => [{ who: 'plume', t: 'Croaa ! Capitaine ! Le Corbeau est monté à bord cette nuit… Il a renversé toute la cargaison !' }, { who: 'plume', t: 'Le navire penche ! Impossible de partir sans bien répartir les caisses. Croaa !' }],
    goal: () => 'Remets le navire d\'aplomb',
    hints: () => ({ k: 'a', list: ['Touche les caisses pour les répartir à bâbord (gauche) et à tribord (droite).', 'Additionne tous les poids : 15 + 12 + 10 + 8 + 6 + 5 + 4 = 60 kg. Chaque côté doit donc peser 30 kg.', 'Une solution : 15 + 10 + 5 d\'un côté, 12 + 8 + 6 + 4 de l\'autre.'] }),
    remarks: {
      plume: f => f.done ? { who: 'plume', t: 'Croaa ! En route, capitaine !' } : { who: 'plume', t: 'Croaa ! Les caisses ! Le bateau va chavirer !' },
      barre: f => f.done ? 'La barre est prête.' : 'Impossible de barrer : le navire penche trop !',
      cordage: 'Un gros rouleau de cordage.'
    },
    tap(id, api) {
      const f = api.f;
      if (id === 'cordage' && !f.lv) { f.lv = 1; api.render(); api.say('Dans le rouleau de cordage, quelque chose brille… une longue-vue !', () => api.give('longuevue')); return true; }
      if (id === 'caisses') {
        if (f.done) { api.say('Les caisses sont bien rangées.'); return true; }
        G.balance({
          weights: [15, 12, 10, 8, 6, 5, 4],
          onWin: () => { f.done = 1; api.render(); api.say([{ who: 'plume', t: 'Bravo ! Le navire est droit ! Croaa !' }, 'Larguez les amarres ! Direction l\'Île aux Perroquets… si on arrive à traverser le brouillard.'], () => api.complete('La Sardine est d\'aplomb. Cap sur l\'Île aux Perroquets !')); }
        });
        return true;
      }
      return false;
    }
  },

  /* ---------------- 4. LE BROUILLARD ---------------- */
  {
    id: 'brouillard', title: 'Le brouillard', short: 'Brouillard', pos: [214, 286], bg: NIGHT,
    art: f => A.S.brouillard(f),
    intro: () => ['Brrr… un brouillard épais comme de la soupe ! On n\'y voit pas à trois mètres.', 'Il faut tracer la route jusqu\'à l\'île… mais sans voir les rochers, c\'est bien trop dangereux.'],
    goal: () => has('longuevue') ? 'Prends la barre et trace la route' : 'Trouve un moyen de voir à travers le brouillard',
    hints: () => !has('longuevue')
      ? { k: 'a', list: ['Il te faudrait un objet pour voir loin… Tu en as peut-être aperçu un sur le pont de La Sardine ?', 'Touche la carte 🗺 en haut de l\'écran pour retourner sur le pont, et fouille le rouleau de cordage.', 'Avec la longue-vue, choisis-la dans ton sac puis touche la barre.'] }
      : { k: 'b', list: ['Choisis la longue-vue, puis touche la barre. Le courant ⟫ peut t\'aider : il t\'emporte très vite vers l\'Est !', 'Commence par ⬆1, ➡1, puis ⬆2 : tu entres dans le courant qui t\'emporte.', 'Une route qui marche : ⬆1 ➡1 ⬆2 ➡1 ⬆2 ➡1.'] },
    remarks: {
      phare: 'Un phare, au loin. Sa lumière tourne dans le brouillard.',
      lueur: 'Une lueur rouge… La lanterne du navire du Corbeau ! Il est devant nous.',
      rochers: 'Des rochers ! On les devine à peine dans la brume.'
    },
    tap(id, api, sel) {
      if (id !== 'barre') return false;
      if (sel === 'longuevue') {
        G.nav({ grid: ['..R...I', '..R.R..', '.>>>..T', 'R...R..', '..T....', 'B..R...'], maxCmd: 8, onWin: () => api.say('Le brouillard se déchire… L\'Île aux Perroquets ! On accoste !', () => api.complete('Quelle navigation ! Tu as traversé le brouillard sans une égratignure.')) });
      } else if (api.has('longuevue')) api.say('Choisis la longue-vue dans ton sac, puis touche la barre.');
      else api.say('Le brouillard est trop épais… Sans rien pour voir loin, on va s\'écraser sur les rochers !');
      return true;
    }
  },

  /* ---------------- 5. L'ÎLE AUX PERROQUETS ---------------- */
  {
    id: 'perroquets', title: 'L\'Île aux Perroquets', short: 'Perroquets', pos: [290, 252], bg: NIGHT,
    art: f => A.S.perroquets(f),
    intro: () => ['L\'Île aux Perroquets, la nuit… Des lucioles partout !', { who: 'pico', t: 'Croaa ! Un étranger ! Le méchant capitaine en noir est passé ici, croaa !' }, 'Regarde cette pierre couverte de lettres… et ce grand totem. Barbe-Grise a sûrement laissé un message.'],
    goal: f => !f.read ? 'Trouve le message caché dans la pierre' : !f.open ? 'Règle le totem dans le bon ordre' : 'Prends ce qui brille dans le totem',
    hints: f => !f.read
      ? { k: 'a', list: ['Les lettres de la pierre sont mélangées. Il faudrait un cache avec des trous pour n\'en voir que quelques-unes…', 'La pièce trouée du coffre de Gaston ! Choisis-la, puis touche la pierre.', 'Tourne la pièce deux fois : tu lis TOTEM.'] }
      : !f.open
        ? { k: 'b', list: ['Il y a 4 indices en tout : 2 sont gravés sur le totem, les 2 autres sont connus par des perroquets de l\'île.', 'Parle à Pico, le perroquet bleu, et réveille le vieux perroquet endormi sur la branche de gauche.', 'En haut le perroquet, au milieu le serpent, en bas la tortue.'] }
        : { k: 'c', list: ['Touche le totem ouvert.'] },
    remarks: { tonneau: '' },
    tap(id, api, sel) {
      const f = api.f;
      if (id === 'pierre') {
        if (f.read) { api.say('Grâce à la pièce trouée, on lisait : TOTEM.'); return true; }
        if (sel === 'piece') {
          G.stencil({
            letters: A.LETTERS, holes: [[0, 1], [2, 0], [3, 4], [1, 3], [3, 2]], target: 'TOTEM',
            onWin: () => { f.read = 1; api.take('piece'); api.render(); api.say('TOTEM ! Le message parle du totem… Mais ses anneaux sont bloqués par des lianes. Il faut sûrement les tourner dans un ordre précis.'); }
          });
        } else api.say(api.has('piece') ? 'Des lettres en désordre… Et si tu posais un objet de ton sac dessus ?' : 'Des lettres gravées en désordre. Impossible d\'y lire un mot.');
        return true;
      }
      if (id === 'pico') { f.cluePico = 1; api.say({ who: 'pico', t: 'Croaa ! Tu veux un secret ? Le singe n\'aime pas la tortue : il n\'est JAMAIS à côté d\'elle ! Croaa !' }); return true; }
      if (id === 'vieux') {
        if (!f.vieux) { f.vieux = 1; api.render(); api.say([{ who: 'vieux', t: 'Hmm ? Qui me réveille ?… Ah, un jeune pirate.' }, { who: 'vieux', t: 'Écoute bien : sur le totem, le perroquet est toujours plus haut que le serpent. Toujours. Maintenant, laisse-moi dormir…' }]); }
        else api.say({ who: 'vieux', t: 'Zzz… le perroquet… plus haut que le serpent… zzz' });
        return true;
      }
      if (id === 'plume_noire') { f.plumeNoire = 1; api.render(); api.say('Une plume noire… de corbeau. Le Capitaine Corbeau est passé par ici ! Mais il n\'a pas compris le secret de la pierre.'); return true; }
      if (id === 'totem') {
        if (f.open) {
          if (f.piece) { api.say('La cachette du totem est vide.'); return true; }
          f.piece = 1; api.render();
          api.piece(() => api.say(['Le deuxième morceau ! Au dos, Barbe-Grise a écrit : « Dans la jungle, suis la suite. »', 'Le Corbeau n\'a rien trouvé ici. On a de l\'avance !'], () => api.complete('Deuxième morceau de carte ! Le Corbeau est passé à côté.')));
          return true;
        }
        if (!f.read) { api.say('Un grand totem à trois anneaux sculptés, couverts de lianes. Rien n\'indique comment le faire bouger…'); return true; }
        G.totem({
          clues: [
            { t: 'Jamais deux fois le même animal.', known: 1 },
            { t: 'La tortue porte le totem : elle est tout en bas.', known: 1 },
            { t: 'Le singe n\'est jamais à côté de la tortue.', known: f.cluePico, miss: 'Il manque un indice… Pico, le perroquet bleu, en connaît un.' },
            { t: 'Le perroquet est plus haut que le serpent.', known: f.vieux, miss: 'Il manque un indice… quelqu\'un dort sur une branche.' }
          ],
          answer: [0, 1, 3],
          onWin: () => { f.open = 1; api.render(); api.say('Les lianes se déchirent, les anneaux tournent… CLAC ! Une cachette s\'ouvre dans le totem !'); }
        });
        return true;
      }
      return false;
    }
  },

  /* ---------------- 6. LA JUNGLE ---------------- */
  {
    id: 'jungle', title: 'La jungle', short: 'Jungle', pos: [334, 210], bg: '#0e2016',
    art: f => A.S.jungle(f),
    intro: () => ['La jungle de nuit… ça grouille de bruits bizarres.', 'Un ravin ! Le seul passage, c\'est ce vieux pont. Il y a des nombres sur les planches.'],
    goal: f => !f.crossed ? 'Traverse le pont de la suite' : !has('torche2') ? 'Allume une torche pour entrer dans la grotte' : 'Entre dans la grotte',
    hints: f => !f.crossed
      ? { k: 'a', list: ['Le panneau dit 3, 6, 12… Comment passe-t-on d\'un nombre au suivant ?', 'Chaque nombre est le double du précédent : 3 × 2 = 6, 6 × 2 = 12… Continue !', 'Il faut marcher sur 3, 6, 12, 24, 48, 96 puis 192.'] }
      : !has('torche2')
        ? { k: 'b', list: ['La torche est sèche : il faut de l\'huile, puis une flamme. As-tu vu de l\'huile pendant ton voyage ?', 'Au port, au pied du lampadaire, il y avait un bidon d\'huile. Si tu ne l\'as pas pris, retourne au port avec la carte 🗺 !', 'Torche (15) + huile (11) = 26. Puis torche huilée (26) + lanterne (17) = 43.'] }
        : { k: 'c', list: ['Touche l\'entrée de la grotte.'] },
    remarks: {
      panneau: 'Le panneau dit : « 3 · 6 · 12 · … Suis la suite jusqu\'au bout. Sinon : PLOUF ! »',
      mot: 'Un mot cloué au tronc avec une plume noire : « Trop lent, moussaillon ! Je t\'attends au temple… si tu y arrives ! — C. »',
      torche: 'Il ne reste que le support de la torche.'
    },
    tap(id, api) {
      const f = api.f;
      if (id === 'pont') {
        G.bridge({
          grid: [[64, 192, 98, 144], [72, 96, 90, 36], [42, 48, 46, 18], [30, 24, 12, 15], [9, 21, 6, 8], [5, 1, 3, 4]],
          seq: [3, 6, 12, 24, 48, 96, 192], sign: '« 3 · 6 · 12 · … Suis la suite jusqu\'au bout. Sinon : PLOUF ! »',
          onWin: () => { f.crossed = 1; api.render(); api.say('Ouf ! De l\'autre côté : un vieux camp abandonné… et l\'entrée d\'une grotte toute noire.'); }
        });
        return true;
      }
      if (id === 'torche' && !f.torche) { f.torche = 1; api.render(); api.say('Une vieille torche. Elle est toute sèche : plus une goutte d\'huile !', () => api.give('torche')); return true; }
      if (id === 'grotte') {
        if (api.has('torche2')) api.say('Torche en main, tu entres dans la grotte…', () => api.complete('Tu as traversé le pont et allumé une torche !'));
        else if (api.has('torche') || api.has('torche_h')) api.say('Ta torche n\'est pas allumée… et il fait tout noir là-dedans !');
        else if (api.has('lanterne')) api.say('Ta petite lanterne n\'éclaire pas assez pour une si grande grotte. Il faut une vraie torche.');
        else api.say('Il fait tout noir ! Impossible d\'entrer sans lumière.');
        return true;
      }
      return false;
    },
    onGain(id, api) {
      if (id === 'torche_h') api.say('La torche est bien imbibée d\'huile. Il ne manque plus qu\'une flamme…');
      if (id === 'torche2') api.say('WOUF ! La torche s\'enflamme ! On peut entrer dans la grotte.');
    }
  },

  /* ---------------- 7. LA GROTTE ---------------- */
  {
    id: 'grotte', title: 'La grotte aux cristaux', short: 'Grotte', pos: [298, 160], lblUp: true, bg: '#020104',
    art: f => A.S.grotte(f),
    intro: () => ['Il fait noir comme dans un four… Glisse ton doigt sur l\'écran pour éclairer avec la torche.', 'Regarde ! Un rayon de lune entre par une fissure du plafond…'],
    goal: f => `Explore la grotte (${(f.cle ? 1 : 0) + (f.roue ? 1 : 0) + (f.piece ? 1 : 0)}/3 trouvés)`,
    hints: () => ({ k: 'a', list: ['Il y a trois choses à trouver : une sur un crochet, une entre des mains… et une derrière les cristaux.', 'Le squelette tient une roue. Touche les cristaux à droite pour guider le rayon de lune avec les miroirs.', 'Le rayon doit tourner trois fois : vers le bas, puis vers la droite, puis à nouveau vers le bas.'] }),
    remarks: {
      chauvesouris: 'Des chauves-souris ! Chut… ne les réveille pas.',
      flaque: 'Plic… ploc… Une flaque d\'eau glacée.',
      squelette: 'Le pauvre pirate n\'a plus rien dans les mains.',
      cristal: 'Les cristaux brillent doucement sous la lune.'
    },
    after(stage) {
      const svg = stage.querySelector('svg'), hole = svg.querySelector('#lightHole'), glow = svg.querySelector('#lightGlow');
      svg.style.touchAction = 'none';
      const mv = e => {
        const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        const p = pt.matrixTransform(svg.getScreenCTM().inverse());
        hole.setAttribute('cx', p.x); hole.setAttribute('cy', p.y);
        glow.setAttribute('cx', p.x); glow.setAttribute('cy', p.y);
        const f = G.api.f; f.lx = Math.round(p.x); f.ly = Math.round(p.y);
      };
      svg.addEventListener('pointermove', mv);
      svg.addEventListener('pointerdown', mv);
    },
    tap(id, api) {
      const f = api.f;
      const check = () => { if (f.cle && f.roue && f.piece) api.say(['Tout est trouvé ! Un courant d\'air… par là, c\'est la sortie !', 'Le tunnel mène tout droit à un vieux temple.'], () => { api.take('torche2'); api.complete('Troisième morceau, une clé et une roue de chiffrement !'); }); };
      if (id === 'cle') { f.cle = 1; api.render(); api.give('cle', check); return true; }
      if (id === 'squelette' && !f.roue) { f.roue = 1; api.render(); api.say('Le vieux squelette serre une drôle de roue entre ses doigts…', () => api.give('roue', check)); return true; }
      if (id === 'cristal') {
        if (f.lit) { if (f.piece) return false; f.piece = 1; api.render(); api.piece(check); return true; }
        G.beam({
          mirrors: { '1,2': '/', '3,2': '/', '3,4': '/', '1,4': '/', '2,3': '/', '4,1': '/' }, rocks: [[0, 2], [2, 4]],
          onWin: () => { f.lit = 1; api.render(); api.say('Le rayon de lune frappe le cristal… Toute la paroi s\'illumine ! Une niche s\'ouvre au milieu des cristaux.'); }
        });
        return true;
      }
      return false;
    }
  },

  /* ---------------- 8. LE TEMPLE ---------------- */
  {
    id: 'temple', title: 'Le temple perdu', short: 'Temple', pos: [348, 120], lblUp: true, bg: '#0c1d14',
    art: f => A.S.temple(f),
    intro: () => ['Un temple oublié au cœur de la jungle… La porte est fermée par un cadenas à 4 symboles.', 'Des calculs sont gravés dans la pierre, avec des dessins à la place des nombres.'],
    goal: f => !f.open ? 'Ouvre la porte du temple' : 'Fouille le temple',
    hints: f => !f.open
      ? { k: 'a', list: ['Commence par 🦜 + 🦜 + 🦜 = 18. Combien vaut un perroquet ?', '🦜 = 6. Donc 🐚 × 6 = 24 : 🐚 = 4. Puis ⚓ − 4 = 5…', '🦜 = 6, 🐚 = 4, ⚓ = 9 et 💀 = 3 (car 3 × 3 = 9). Le code est 3 – 6 – 9 – 4.'] }
      : { k: 'b', list: ['Regarde au fond du temple, au-dessus de l\'autel.'] },
    remarks: { statue: 'Une statue de perroquet géant. Il a l\'air de bien savoir compter…', autel: 'L\'autel est vide. Le Corbeau est passé avant toi…' },
    tap(id, api) {
      const f = api.f;
      if (id === 'porte') {
        G.lock({
          title: 'La porte du temple',
          intro: `<div class="equations"><div>🦜 + 🦜 + 🦜 = <b>18</b></div><div>🐚 × 🦜 = <b>24</b></div><div>⚓ − 🐚 = <b>5</b></div><div>💀 × 💀 = <b>⚓</b></div></div><p class="small">Trouve la valeur de chaque dessin :</p>`,
          wheels: [{ label: '<span class="emo">💀</span>' }, { label: '<span class="emo">🦜</span>' }, { label: '<span class="emo">⚓</span>' }, { label: '<span class="emo">🐚</span>' }],
          answer: '3694',
          onOpen: () => { f.open = 1; api.render(); api.say('La lourde porte de pierre glisse… L\'autel est là… mais VIDE ! Il n\'y a qu\'une lettre, plantée avec une plume noire.'); }
        });
        return true;
      }
      if (id === 'lettre') {
        f.lettre = 1; api.render();
        api.give('lettre', () => api.say([
          { who: 'corbeau', t: '« Ha ha ha ! Trop tard ! Le 4e morceau est à moi ! »' },
          'Le Corbeau a volé le dernier morceau ! Lis bien sa lettre dans ton sac…',
          'Il faut aborder son navire cette nuit, pendant qu\'il dort !'
        ], () => api.complete('Le Corbeau a volé le 4e morceau… Il faut aller le reprendre !')));
        return true;
      }
      return false;
    }
  },

  /* ---------------- 9. LE NAVIRE DU CORBEAU ---------------- */
  {
    id: 'corbeau', title: 'Le navire du Corbeau', short: 'Navire noir', pos: [200, 140], lblUp: true, bg: '#1a0b09',
    art: f => A.S.corbeau(f),
    intro: () => ['Chuuut… Tu t\'es glissé à bord du navire noir. Le Capitaine Corbeau ronfle dans son hamac.', 'Le 4e morceau doit être dans ce coffre-fort à anneaux. Pas un bruit !'],
    goal: f => !f.open ? 'Ouvre le coffre-fort du Corbeau' : !f.piece ? 'Prends le morceau de carte' : 'Reconstitue la carte sur la table',
    hints: (f, s, api) => !f.open
      ? (!api.g.caesar
        ? { k: 'a', list: ['La combinaison est écrite dans la lettre du Corbeau, en code secret. Choisis la lettre dans ton sac, touche « Regarder », puis « Déchiffrer avec la roue ».', 'La clé est gravée sur la roue : A → D. Tourne la roue jusqu\'à ce que le D intérieur soit sous le A extérieur.', 'Règle la roue sur A → D. O devient L, X devient U… Le message est LUNE ÉTOILE CRÂNE.'] }
        : { k: 'b', list: ['LUNE, ÉTOILE, CRÂNE : un symbole pour chaque anneau, de l\'extérieur vers le centre.', 'Anneau extérieur : la lune ☾. Milieu : l\'étoile ★. Centre : le crâne ☠.'] })
      : !f.piece
        ? { k: 'c', list: ['Touche le coffre-fort ouvert.'] }
        : { k: 'd', list: ['Touche la table pour assembler la carte.', 'Les deux morceaux à l\'encre rouge, avec une plume noire, sont des faux du Corbeau : laisse-les en bas.', 'En haut à gauche : la mer et le navire. En haut à droite : l\'île avec le X. En bas à gauche : la rose des vents. En bas à droite : le nom de Barbe-Grise.'] },
    remarks: {
      hublot: 'Par le hublot, on voit la lune. Fais vite avant que le Corbeau se réveille !',
      portrait: 'Le portrait du Capitaine Corbeau. Il se trouve très, très beau…',
      bougie: 'Une bougie presque fondue. Le Corbeau a écrit tard cette nuit.'
    },
    tap(id, api) {
      const f = api.f;
      if (id === 'dormeur') {
        f.zz = (f.zz || 0) + 1;
        api.say(f.zz === 1 ? { who: 'corbeau', t: 'Zzz… mon trésor… zzz… la lune… l\'étoile… zzz…' } : 'Chut ! Si tu le touches encore, il va se réveiller !');
        return true;
      }
      if (id === 'coffre') {
        if (f.open) {
          if (f.piece) { api.say('Le coffre-fort est vide.'); return true; }
          f.piece = 1; api.render();
          api.piece(() => api.say('Le 4e morceau ! Vite, assemble la carte sur la table avant qu\'il se réveille !'));
          return true;
        }
        G.rings({
          rings: [['★', '☾', '☀', '⚓', '☠', '🐚'], ['☠', '⚓', '★', '🐚', '☾', '☀'], ['🐚', '☀', '⚓', '☠', '★', '☾']],
          answer: ['☾', '★', '☠'],
          intro: `<p class="small">Trois anneaux, six symboles. Aligne la bonne combinaison sous la flèche dorée, de l'extérieur vers le centre.</p>${api.has('lettre') ? look('lettre') : ''}`,
          onOpen: () => { f.open = 1; api.render(); api.say('Cliquetis… le coffre-fort s\'ouvre en grinçant ! Le Corbeau grogne dans son sommeil…'); }
        });
        return true;
      }
      if (id === 'table') {
        if (!f.piece) { api.say('Une carte du Corbeau… Elle est fausse, évidemment !'); return true; }
        if (f.done) return false;
        G.mapPuzzle({
          onWin: () => {
            f.done = 1; api.render();
            api.give('carte', () => { f.awake = 1; api.render(); api.say([{ who: 'corbeau', t: 'Hein ?! QUI VA LÀ ?! Mon morceau de carte !' }, 'Il s\'est réveillé ! Sauve-toi ! Cap sur l\'Île du Crâne !'], () => api.complete('Tu as repris le 4e morceau et reconstitué la vraie carte ! Mais le Corbeau est à tes trousses…')); });
          }
        });
        return true;
      }
      return false;
    }
  },

  /* ---------------- 10. L'ÎLE DU CRÂNE ---------------- */
  {
    id: 'crane', title: 'L\'Île du Crâne', short: 'Île du Crâne', pos: [92, 92], bg: NIGHT,
    art: f => A.S.crane(f),
    intro: () => ['L\'Île du Crâne, sous la pleine lune… Brrr, ce rocher a vraiment une tête de mort.', 'Le Corbeau ne doit pas être loin. Vite, trouve où creuser grâce à la carte !'],
    goal: f => !f.dug ? 'Trouve où creuser grâce à la carte' : !f.unlocked ? 'Ouvre le gros cadenas du coffre' : !f.opened ? 'Trouve le code du coffre' : 'Trouve le VRAI trésor',
    hints: f => !f.dug
      ? { k: 'a', list: ['Regarde ta carte : « De l\'œil droit du crâne : 4 pas vers l\'Est, puis 2 pas vers le Nord ».', 'Choisis la pelle et touche le sable : tu verras l\'île vue d\'en haut. Pars de la case du crâne.', 'Depuis le crâne, compte 4 cases vers la droite, puis 2 cases vers le haut.'] }
      : !f.unlocked
        ? { k: 'b', list: ['Ce cadenas a une tête de mort… comme une clé trouvée dans la grotte !', 'Choisis la clé au crâne, puis touche le coffre.'] }
        : !f.opened
          ? { k: 'c', list: ['Sur la carte : « Code du coffre : N × E, puis S + O ». Chaque lettre de la rose des vents a un nombre.', 'N = 7, E = 8, S = 5, O = 9.', '7 × 8 = 56 et 5 + 9 = 14 : le code est 5 – 6 – 1 – 4.'] }
          : { k: 'd', list: ['Barbe-Grise parle de la lumière de la lune… et de l\'œil du crâne.', 'Il faut renvoyer la lumière de la lune dans l\'œil. Quel objet renvoie la lumière ?', 'Choisis le miroir du barbier, puis touche le rocher-crâne.'] },
    remarks: {
      palmier: 'Un grand palmier penché par le vent.',
      crane: 'Le rocher-crâne. Ses yeux noirs ont l\'air de te regarder…',
      plage: 'Du sable… beaucoup de sable. Où creuser ?'
    },
    tap(id, api, sel) {
      const f = api.f;
      if (id === 'plage' && !f.dug) {
        if (sel === 'pelle') {
          G.dig({ cols: 7, rows: 5, skull: [3, 1], palms: [[0, 0], [1, 6], [4, 5], [2, 3]], target: [1, 5], onWin: () => { f.dug = 1; api.unsel(); api.render(); api.say('UN COFFRE ! Le coffre de Barbe-Grise !'); } });
          return true;
        }
        if (api.has('pelle')) { api.say('Pour creuser, choisis d\'abord la pelle dans ton sac, puis touche le sable.'); return true; }
        return false;
      }
      if (id === 'coffre') {
        if (f.opened) return true;
        if (!f.unlocked) {
          if (sel === 'cle') { f.unlocked = 1; api.take('cle'); api.render(); api.say(['Clac ! La vieille clé tourne… le gros cadenas tombe !', 'Il reste un cadenas à code. Regarde bien ta carte !']); }
          else api.say('Un gros cadenas avec une tête de mort… Il faut une clé.');
          return true;
        }
        G.lock({
          title: 'Le coffre de Barbe-Grise', intro: `<p class="small">4 chiffres…</p>${look('carte')}`,
          wheels: [{ label: '' }, { label: '' }, { label: '' }, { label: '' }], answer: '5614',
          onOpen: () => {
            f.opened = 1; api.render();
            api.say(['Le couvercle s\'ouvre… Des… CAILLOUX ?!', { who: 'corbeau', t: 'HA HA HA ! Merci, moussaillon ! Ce coffre est à MOI !' }, 'Le Corbeau surgit des palmiers, arrache le coffre et file dans sa barque !'], () => {
              f.stolen = 1; api.render();
              api.say([{ who: 'corbeau', t: 'Adieu, moussaillon !… Hé ?! Mais il n\'y a que des CAILLOUX ! Barbe-Grise, vieux filou !' },
                'Ha ha ! Le coffre était un piège pour les voleurs ! Mais alors… où est le vrai trésor ?',
                { who: 'bg', t: '(gravé dans le fond du trou) « Le vrai trésor ne se trouve pas avec une pelle. Fais briller l\'œil du crâne avec la lumière de la lune. »' }]);
            });
          }
        });
        return true;
      }
      if (id === 'crane' && f.stolen) {
        if (f.lit) return true;
        if (sel === 'miroir') {
          f.lit = 1; api.unsel(); api.render();
          api.say(['Tu tournes le miroir vers la lune… Un rayon d\'argent file droit dans l\'œil du crâne !', 'Grondement… La mâchoire de pierre s\'ouvre lentement… Et là, tout au fond… LE VRAI TRÉSOR !', { who: 'bg', t: 'Bravo, Capitaine {name} ! Tu es bien plus rusé que le Corbeau. Ce trésor est à toi !' }], () => api.complete('Tu as trouvé le vrai trésor !'));
        } else if (sel === 'lanterne') api.say('La lanterne n\'est pas assez forte. Il faut la lumière de la LUNE…');
        else api.say('L\'œil du crâne est tout noir… Comment y faire entrer la lumière de la lune ?');
        return true;
      }
      return false;
    }
  }
];
