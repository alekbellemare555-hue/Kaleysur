/* ══ Compendium maison — entrées ajoutées ou corrigées par un MJ ══

   Un MJ ajoute des monstres, objets, sorts et dons, ou corrige une entrée
   officielle (même nom = sa version remplace l'officielle pour sa table).
   Tout vit sur la fiche du MJ, dans data.compendiumPerso :

     { monsters:  { <id>: entrée }, equipment: {…}, spells: {…}, feats: {…} }

   Un objet par identifiant plutôt qu'un tableau : la fusion à trois versions
   du DM screen (cheminsAFusionner) traite alors chaque entrée à part, et deux
   onglets ouverts ne s'écrasent pas.

   Chaque entrée garde le schéma « local » déjà lu par le site (celui des
   fichiers monsters-*.json, items-*.json, spells-2024.json, et des dons de
   compendium.js), plus trois champs à elle : _id, _joueurs (visible par les
   joueurs) et _maj (date). Rien d'autre n'a donc à apprendre un format.

   Les joueurs voient les entrées des MJ dont une campagne contient un de
   leurs personnages — ou de tout MJ qui n'a pas encore de campagne, comme le
   DM screen qui montre tout tant qu'aucune campagne n'existe.
   ═══════════════════════════════════════════════════════════════════════ */
(function (global) {

  const ADMIN = 'dm';
  const ONGLETS = ['monsters', 'equipment', 'spells', 'feats'];
  const LIBELLES = { monsters: 'Monstres', equipment: 'Objets', spells: 'Sorts', feats: 'Dons' };

  /* ── Stock ─────────────────────────────────────────────────────────── */

  function cleNom(n) { return String(n == null ? '' : n).trim().toLowerCase(); }

  /** Le stock d'un MJ, toujours avec ses quatre onglets (objets, jamais tableaux). */
  function stock(cp) {
    const o = {};
    ONGLETS.forEach(t => {
      const v = cp && cp[t];
      o[t] = (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
    });
    return o;
  }

  /** Les entrées d'un onglet, triées par nom. `joueur` : seulement les visibles. */
  function entrees(cp, onglet, opts) {
    const joueur = !!(opts && opts.joueur);
    return Object.values(stock(cp)[onglet] || {})
      .filter(e => e && typeof e === 'object' && cleNom(e.name) && (!joueur || e._joueurs !== false))
      .sort((a, b) => String(a.name).localeCompare(String(b.name)));
  }

  function nouvelId(maintenant, alea) {
    const t = (maintenant != null ? maintenant : Date.now()).toString(36);
    const r = (alea != null ? alea : Math.random()).toString(36).slice(2, 7);
    return 'e' + t + r;
  }

  /* Visible par défaut, sauf les monstres : une créature maison est souvent
     une surprise que le MJ ne veut pas montrer avant la rencontre. */
  function visibleParDefaut(onglet) { return onglet !== 'monsters'; }

  /** Pose (ou remplace) une entrée ; renvoie son identifiant. */
  function poser(cp, onglet, entree, maintenant) {
    if (!ONGLETS.includes(onglet)) throw new Error('Onglet inconnu : ' + onglet);
    if (!cleNom(entree && entree.name)) throw new Error('Il faut un nom');
    cp[onglet] = (cp[onglet] && typeof cp[onglet] === 'object' && !Array.isArray(cp[onglet])) ? cp[onglet] : {};
    const id = entree._id || nouvelId(maintenant);
    cp[onglet][id] = Object.assign({}, entree, {
      _id: id,
      _joueurs: entree._joueurs != null ? !!entree._joueurs : visibleParDefaut(onglet),
      _maj: new Date(maintenant != null ? maintenant : Date.now()).toISOString()
    });
    return id;
  }

  function retirer(cp, onglet, id) {
    if (cp && cp[onglet] && cp[onglet][id]) { delete cp[onglet][id]; return true; }
    return false;
  }

  /** Une autre entrée de l'onglet porte-t-elle déjà ce nom ? */
  function doublon(cp, onglet, nom, sauf) {
    const k = cleNom(nom);
    return entrees(cp, onglet).some(e => cleNom(e.name) === k && e._id !== sauf);
  }

  /* ── Fusion avec les listes officielles ────────────────────────────── */

  /** Les entrées maison d'abord (ajouts), puis la liste officielle où chaque
      homonyme est remplacé par la version du MJ. Marque `_perso`. */
  function fusionner(officielles, perso) {
    const parNom = new Map();
    (perso || []).forEach(e => { if (cleNom(e.name)) parNom.set(cleNom(e.name), e); });
    const places = new Set();
    const liste = [];
    (officielles || []).forEach(o => {
      const k = cleNom(o && o.name);
      const e = parNom.get(k);
      if (!e) { liste.push(o); return; }
      if (places.has(k)) return;              // un seul remplaçant par nom
      places.add(k);
      liste.push(Object.assign({}, e, { _perso: 'correction' }));
    });
    const ajouts = [...parNom.entries()]
      .filter(([k]) => !places.has(k))
      .map(([, e]) => Object.assign({}, e, { _perso: 'ajout' }));
    return [...ajouts, ...liste];
  }

  /* ── Côté joueur : quels MJ, quelles entrées ───────────────────────── */

  /** Ce MJ partage-t-il son compendium avec ce joueur ? */
  function mjVisible(campagnes, moi) {
    const liste = campagnes && campagnes.liste && typeof campagnes.liste === 'object'
      ? Object.values(campagnes.liste) : [];
    if (!liste.length) return true;
    const pref = moi + '::';
    return liste.some(c => (c && c.membres || []).some(m => String(m).startsWith(pref)));
  }

  /** Lignes { username, campagnes, perso } → un stock unique pour le joueur.
      Les entrées gardent le nom du MJ (_mj) ; à nom égal, le dernier MJ gagne
      (« dm » passe en premier, les autres par ordre alphabétique). */
  function pourJoueur(lignes, moi) {
    const out = stock({});
    const triees = (lignes || []).slice().sort((a, b) =>
      (a.username === ADMIN ? -1 : b.username === ADMIN ? 1 : String(a.username).localeCompare(String(b.username))));
    triees.forEach(l => {
      if (!l || !l.perso) return;
      if (l.username !== moi && !mjVisible(l.campagnes, moi)) return;
      ONGLETS.forEach(t => entrees(l.perso, t, { joueur: true }).forEach(e => {
        out[t][l.username + ':' + e._id] = Object.assign({}, e, { _mj: l.username });
      }));
    });
    return out;
  }

  /** Lit sur le serveur les compendiums des MJ visibles par ce joueur. */
  async function chargerPourJoueur(moi, sbFetch) {
    const r1 = await sbFetch(`/rest/v1/players?username=eq.${ADMIN}&select=comptes:data->comptesMJ`);
    if (!r1.ok) throw new Error('HTTP ' + r1.status);
    const comptes = ((await r1.json())[0] || {}).comptes;
    const mjs = [ADMIN, ...(Array.isArray(comptes) ? comptes : [])]
      .filter((u, i, a) => typeof u === 'string' && u && a.indexOf(u) === i);
    const filtre = 'in.(' + mjs.map(u => '"' + u.replace(/["\\]/g, '') + '"').join(',') + ')';
    const r2 = await sbFetch('/rest/v1/players?username=' + encodeURIComponent(filtre)
      + '&select=username,campagnes:data->campagnes,perso:data->compendiumPerso');
    if (!r2.ok) throw new Error('HTTP ' + r2.status);
    return pourJoueur(await r2.json(), moi);
  }

  /** Libellé de source montré aux joueurs. */
  function sourcePour(e) {
    if (!e || !e._perso) return e && e.source || '';
    const mj = e._mj ? ' (' + e._mj + ')' : '';
    return e._perso === 'correction' ? 'Revised by the DM' + mj : 'Homebrew' + mj;
  }

  /* ── Dons : la liste du compendium, à partir des tables de règles ── */
  const CATS_DONS = ['Origin', 'Dragonmark', 'Dark Gift', 'Planar Pact', 'General', 'Fighting Style', 'Epic Boon'];
  /** R = { ORIGIN_FEATS, GENERAL_FEATS, FEATURE_CHOICES, livreSource } */
  function donsDepuisRegles(R) {
    const out = [];
    const livre = n => (typeof R.livreSource === 'function' && R.livreSource(n)) || "Player's Handbook (2024)";
    if (R.ORIGIN_FEATS)
      Object.entries(R.ORIGIN_FEATS).forEach(([name, desc]) =>
        out.push({ name, cat: 'Origin', prereq: '', abil: '', desc: desc || '', source: livre(name) }));
    if (R.AUTRES_DONS)
      Object.entries(R.AUTRES_DONS).forEach(([name, f]) =>
        out.push({ name, cat: f.cat, prereq: f.prereq || '', abil: '', desc: f.desc || '', source: livre(name) }));
    if (R.GENERAL_FEATS)
      Object.entries(R.GENERAL_FEATS).forEach(([name, f]) => {
        const niv = f.epic ? 'Level 19+' : 'Level 4+';
        const prereq = /Level/.test(f.prereq || '') ? f.prereq : [niv, f.prereq].filter(Boolean).join(', ');
        out.push({ name, cat: f.epic ? 'Epic Boon' : 'General', prereq,
          abil: f.asi ? (f.abil === 'choice' ? 'any' : String(f.abil || '').replace(/\bFOR\b/g, 'STR').replace(/\bSAG\b/g, 'WIS')) : '',
          desc: f.desc || '', source: livre(name) });
      });
    const st = R.FEATURE_CHOICES && R.FEATURE_CHOICES['Fighting Style'];
    if (st) {
      const parClasse = {};
      Object.entries(st.perClassExtra || {}).forEach(([cl, l]) => l.forEach(n => (parClasse[n] = parClasse[n] || []).push(cl)));
      [...(st.options || []), ...Object.keys(parClasse)].forEach(name => out.push({
        name, cat: 'Fighting Style',
        prereq: 'Fighting Style feature' + (parClasse[name] ? ' (' + parClasse[name].join(', ') + ')' : ''),
        abil: '', desc: (st.desc || {})[name] || '', source: livre(name),
      }));
    }
    return out.sort((a, b) => CATS_DONS.indexOf(a.cat) - CATS_DONS.indexOf(b.cat) || a.name.localeCompare(b.name));
  }

  /* ── Listes officielles, pour l'éditeur du MJ ──────────────────────
     Les mêmes sources que le compendium des joueurs (js/compendium.js) :
     un smoke test vérifie que les deux listes de fichiers restent égales. */
  const O5E = 'https://api.open5e.com';
  const FICHIERS_OBJETS = ['items-arcana-unleashed.json', 'items-eberron.json',
                           'items-faerun-heroes.json', 'items-faerun-adventures.json',
                           'items-hors-srd-2024.json'];
  const _officiels = {};

  async function _pagine(url) {
    let out = [], next = url, garde = 0;
    while (next && garde++ < 20) {
      const r = await fetch(next);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const d = await r.json();
      out = out.concat(d.results || []);
      next = d.next;
    }
    return out;
  }
  async function _json(f) {
    try { const r = await fetch(f); return r.ok ? await r.json() : []; } catch (e) { return []; }
  }

  /* Le DM screen ne charge pas js/rules-2024.js (des centaines de constantes
     globales) : on l'évalue à part, dans sa propre portée, pour ses dons. */
  async function _donsDepuisFichier() {
    const r = await fetch('js/rules-2024.js');
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const R = new Function(await r.text() + '\n;return {'
      + ['ORIGIN_FEATS', 'AUTRES_DONS', 'GENERAL_FEATS', 'FEATURE_CHOICES', 'livreSource']
          .map(n => n + ': typeof ' + n + " !== 'undefined' ? " + n + ' : null').join(', ')
      + '};')();
    return donsDepuisRegles(R);
  }

  /** Liste officielle d'un onglet, au schéma local (sans les entrées maison). */
  function officiels(onglet, Bestiaire) {
    if (_officiels[onglet]) return _officiels[onglet];
    const p = (async () => {
      if (onglet === 'monsters') return (await Bestiaire.charger()).map(monstrePlat);
      if (onglet === 'spells') return _json('spells-2024.json');
      if (onglet === 'feats') return _donsDepuisFichier();
      const locaux = [];
      for (const f of FICHIERS_OBJETS) { const d = await _json(f); if (Array.isArray(d)) locaux.push(...d); }
      let api = [];
      try {
        const [a, b] = await Promise.all([
          _pagine(O5E + '/v2/items/?document__key__in=srd-2024&limit=1000&ordering=name'),
          _pagine(O5E + '/v2/magicitems/?document__key__in=srd-2024&limit=1000&ordering=name')
        ]);
        api = [...a, ...b];
      } catch (e) { /* hors ligne : les fichiers locaux suffisent */ }
      const parNom = new Map();
      [...api, ...locaux].forEach(it => { if (it && it.name) parNom.set(cleNom(it.name), it); });
      return [...parNom.values()].map(objetPlat).sort((a, b) => a.name.localeCompare(b.name));
    })();
    _officiels[onglet] = p;
    p.catch(() => { delete _officiels[onglet]; });
    return p;
  }

  /* ── Conversions texte ↔ schéma ────────────────────────────────────── */

  const CARACS = [
    ['strength', ['str', 'for', 'strength', 'force']],
    ['dexterity', ['dex', 'dexterity', 'dextérité', 'dexterite']],
    ['constitution', ['con', 'constitution']],
    ['intelligence', ['int', 'intelligence']],
    ['wisdom', ['wis', 'sag', 'wisdom', 'sagesse']],
    ['charisma', ['cha', 'charisma', 'charisme']]
  ];
  const ABREV = { strength: 'STR', dexterity: 'DEX', constitution: 'CON', intelligence: 'INT', wisdom: 'WIS', charisma: 'CHA' };
  const COURT = { for: 'strength', dex: 'dexterity', con: 'constitution', int: 'intelligence', sag: 'wisdom', cha: 'charisma' };

  function caracDe(mot) {
    const m = cleNom(mot);
    const c = CARACS.find(([, alias]) => alias.includes(m));
    return c ? c[0] : null;
  }
  function signeTexte(v) {
    const n = parseInt(String(v).replace('+', ''), 10);
    return isNaN(n) ? null : (n >= 0 ? '+' + n : String(n));
  }

  /** « DEX +5, WIS +3 » → { dexterity: '+5', wisdom: '+3' } */
  function lireSauvegardes(txt) {
    const o = {};
    String(txt || '').split(/[,;]/).forEach(b => {
      const m = b.trim().match(/^([A-Za-zÀ-ÿ]+)\.?\s*([+\-−]?\s*\d+)$/);
      if (!m) return;
      const c = caracDe(m[1]); const v = signeTexte(m[2].replace(/[−\s]/g, s => s === '−' ? '-' : ''));
      if (c && v) o[c] = v;
    });
    return o;
  }
  function ecrireSauvegardes(o) {
    return Object.entries(o || {}).map(([k, v]) => {
      const champ = COURT[k] || k;
      return (ABREV[champ] || k.toUpperCase()) + ' ' + (signeTexte(v) || v);
    }).join(', ');
  }

  /** « Perception +5, Sleight of Hand +4 » → { perception: '+5', sleight_of_hand: '+4' } */
  function lireCompetences(txt) {
    const o = {};
    String(txt || '').split(/[,;]/).forEach(b => {
      const m = b.trim().match(/^(.+?)\s*([+\-−]\s*\d+)$/);
      if (!m) return;
      const v = signeTexte(m[2].replace(/[−\s]/g, s => s === '−' ? '-' : ''));
      if (v) o[cleNom(m[1]).replace(/\s+/g, '_')] = v;
    });
    return o;
  }
  function ecrireCompetences(o) {
    return Object.entries(o || {}).map(([k, v]) =>
      k.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) + ' ' + (signeTexte(v) || v)).join(', ');
  }

  /** « 30 ft., fly 60 ft. (hover), swim 30 ft. » → { walk:'30 ft.', fly:'60 ft.', hover:true, swim:'30 ft.' } */
  function lireVitesse(txt) {
    const o = {};
    String(txt || '').split(',').forEach(b => {
      const s = b.trim().toLowerCase();
      if (!s) return;
      if (/hover|stationnaire/.test(s)) o.hover = true;
      const n = (s.match(/\d+/) || [])[0];
      if (!n) return;
      const mode = (s.match(/\b(fly|swim|climb|burrow|vol|nage|escalade|fouissement)\b/) || [])[1];
      const k = { vol: 'fly', nage: 'swim', escalade: 'climb', fouissement: 'burrow' }[mode] || mode || 'walk';
      o[k] = n + ' ft.';
    });
    return o;
  }
  function ecrireVitesse(o) {
    const v = o || {};
    const n = x => (typeof x === 'number' ? x : parseInt(x, 10));
    const bouts = [];
    if (v.walk) bouts.push(n(v.walk) + ' ft.');
    ['fly', 'swim', 'climb', 'burrow'].forEach(k => {
      if (v[k]) bouts.push(k + ' ' + n(v[k]) + ' ft.' + (k === 'fly' && v.hover ? ' (hover)' : ''));
    });
    return bouts.join(', ');
  }

  /** Blocs séparés par une ligne vide ; « Nom. Description » dans chaque bloc. */
  function lireBlocs(txt) {
    return String(txt || '').split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map(b => {
      const m = b.match(/^([^.\n]{1,80}?)\.\s+([\s\S]*)$/);
      return m ? { name: m[1].trim(), desc: m[2].trim() } : { name: '', desc: b };
    });
  }
  function ecrireBlocs(arr) {
    return (arr || []).map(a => (a.name ? a.name + '. ' : '') + (a.desc || '')).join('\n\n');
  }

  function liste(txt) { return String(txt || '').split(',').map(s => s.trim()).filter(Boolean); }
  function texteListe(a) { return Array.isArray(a) ? a.join(', ') : (a || ''); }
  function entier(v) { const n = parseInt(v, 10); return isNaN(n) ? null : n; }
  function nombre(v) { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? null : n; }

  /* ── Monstres : fiche normalisée (Bestiaire) → schéma local ────────── */
  function monstrePlat(m) {
    if (!m) return null;
    if (!m.scores) return Object.assign({}, m);          // déjà au schéma local
    const champ = { for: 'strength', dex: 'dexterity', con: 'constitution', int: 'intelligence', sag: 'wisdom', cha: 'charisma' };
    const p = {
      name: m.name, size: m.size || '', type: m.type || '', subtype: m.subtype || '', alignment: m.alignment || '',
      armor_class: m.ac, armor_desc: m.acDesc || '', hit_points: m.hp, hit_dice: m.hitDice || '',
      speed: {}, saving_throws: {}, skills: {},
      damage_vulnerabilities: (m.vulnerabilites || []).slice(), damage_resistances: (m.resistances || []).slice(),
      damage_immunities: (m.immunites || []).slice(), condition_immunities: (m.immunitesEtat || []).slice(),
      senses: (m.sens && m.sens.texte) || '', languages: m.langues || '',
      challenge_rating: crTexte(m.cr), cr: crNombre(m.cr), initiative_bonus: m.initiative != null ? m.initiative : null,
      special_abilities: (m.traits || []).map(a => ({ name: a.name, desc: a.desc })),
      actions: (m.actions || []).map(a => ({ name: a.name, desc: a.desc })),
      bonus_actions: (m.bonusActions || []).map(a => ({ name: a.name, desc: a.desc })),
      reactions: (m.reactions || []).map(a => ({ name: a.name, desc: a.desc })),
      legendary_actions: (m.legendaires || []).map(a => ({ name: a.name, desc: a.desc }))
    };
    Object.entries(m.speed || {}).forEach(([k, v]) => { p.speed[k] = k === 'hover' ? !!v : v + ' ft.'; });
    if (!m.partielle) Object.entries(champ).forEach(([c, ch]) => { p[ch] = m.scores[c]; });
    Object.entries(m.saves || {}).forEach(([c, v]) => { p.saving_throws[champ[c]] = signeTexte(v); });
    Object.entries(m.skills || {}).forEach(([k, v]) => { p.skills[k] = signeTexte(v); });
    if (m.partielle) { p.partielle = true; if (m.page) p.page = m.page; }
    return p;
  }

  function crNombre(cr) {
    if (typeof cr === 'number') return cr;
    const s = String(cr == null ? '' : cr).trim();
    if (s.includes('/')) { const [a, b] = s.split('/').map(Number); return b ? a / b : 0; }
    const n = parseFloat(s); return isNaN(n) ? 0 : n;
  }
  function crTexte(cr) {
    const n = crNombre(cr);
    return n === 0.125 ? '1/8' : n === 0.25 ? '1/4' : n === 0.5 ? '1/2' : String(n);
  }

  /* ── Formulaires ──────────────────────────────────────────────────── */
  /* Chaque champ : [clé, libellé, genre, options]. Genres : t (texte), n
     (nombre), l (long), c (case), s (liste déroulante). `lire` et `ecrire`
     passent du schéma local aux valeurs du formulaire. */
  const TAILLES = ['', 'Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan'];
  const ECOLES = ['Abjuration', 'Conjuration', 'Divination', 'Enchantment', 'Evocation', 'Illusion', 'Necromancy', 'Transmutation'];
  const CATS_OBJETS = ['Wondrous Items', 'Weapon', 'Armor', 'Potion', 'Scroll', 'Ring', 'Rod', 'Staff', 'Wand',
                       'Adventuring Gear', 'Tools', 'Trade Goods', 'Mounts and Vehicles'];
  const RARETES = ['', 'Common', 'Uncommon', 'Rare', 'Very Rare', 'Legendary', 'Artifact'];

  const FORMES = {
    monsters: [
      ['name', 'Nom', 't'], ['size', 'Taille', 's', TAILLES], ['type', 'Type (Beast, Undead…)', 't'],
      ['subtype', 'Sous-type', 't'], ['alignment', 'Alignement', 't'],
      ['armor_class', 'CA', 'n'], ['armor_desc', 'Détail de la CA', 't'],
      ['hit_points', 'PV', 'n'], ['hit_dice', 'Dés de vie (ex. 8d8+16)', 't'],
      ['initiative_bonus', 'Initiative (bonus)', 'n'], ['challenge_rating', 'FP (ex. 1/2, 5)', 't'],
      ['_vitesse', 'Vitesse (ex. 30 ft., fly 60 ft.)', 't'],
      ['strength', 'FOR', 'n'], ['dexterity', 'DEX', 'n'], ['constitution', 'CON', 'n'],
      ['intelligence', 'INT', 'n'], ['wisdom', 'SAG', 'n'], ['charisma', 'CHA', 'n'],
      ['_sauvegardes', 'Sauvegardes (ex. DEX +5, WIS +3)', 't'], ['_competences', 'Compétences (ex. Perception +5)', 't'],
      ['_vulnerabilites', 'Vulnérabilités', 't'], ['_resistances', 'Résistances', 't'],
      ['_immunites', 'Immunités (dégâts)', 't'], ['_immunitesEtat', 'Immunités (états)', 't'],
      ['senses', 'Sens', 't'], ['languages', 'Langues', 't'],
      ['_traits', 'Traits — « Nom. Description », une ligne vide entre deux', 'l'],
      ['_actions', 'Actions', 'l'], ['_bonus', 'Actions bonus', 'l'],
      ['_reactions', 'Réactions', 'l'], ['_legendaires', 'Actions légendaires', 'l']
    ],
    equipment: [
      ['name', 'Nom', 't'], ['category', 'Catégorie', 's', CATS_OBJETS], ['rarity', 'Rareté', 's', RARETES],
      ['requires_attunement', 'Harmonisation requise', 'c'], ['cost', 'Prix (ex. 50 gp)', 't'], ['weight', 'Poids (lb)', 'n'],
      ['damage_dice', 'Dégâts (arme, ex. 1d8)', 't'], ['damage_type', 'Type de dégâts', 't'],
      ['_proprietes', 'Propriétés (ex. Finesse, Light)', 't'], ['weapon_mastery', 'Botte (Mastery)', 't'],
      ['range_normal', 'Portée normale (ft)', 'n'], ['range_long', 'Portée longue (ft)', 'n'],
      ['armor_class', 'CA de base (armure)', 'n'], ['armor_dex_bonus', 'Ajoute la DEX', 'c'], ['armor_max_dex', 'DEX max', 'n'],
      ['desc', 'Description', 'l']
    ],
    spells: [
      ['name', 'Nom', 't'], ['level', 'Niveau (0 = tour de magie)', 'n'], ['school', 'École', 's', ECOLES],
      ['_classes', 'Classes (ex. Wizard, Sorcerer)', 't'], ['castingTime', 'Temps d’incantation', 't'],
      ['range', 'Portée', 't'], ['components', 'Composantes (ex. V, S, M)', 't'], ['material', 'Matériel', 't'],
      ['duration', 'Durée', 't'], ['concentration', 'Concentration', 'c'], ['ritual', 'Rituel', 'c'],
      ['desc', 'Description', 'l']
    ],
    feats: [
      ['name', 'Nom', 't'], ['cat', 'Catégorie', 's', CATS_DONS], ['prereq', 'Prérequis', 't'],
      ['abil', '+1 à (ex. STR, any)', 't'], ['desc', 'Description', 'l']
    ]
  };

  /** Schéma local → valeurs du formulaire. */
  function versFormulaire(onglet, e) {
    const v = Object.assign({}, e || {});
    if (onglet === 'monsters') {
      v._vitesse = ecrireVitesse(v.speed);
      v._sauvegardes = ecrireSauvegardes(v.saving_throws);
      v._competences = ecrireCompetences(v.skills);
      v._vulnerabilites = texteListe(v.damage_vulnerabilities);
      v._resistances = texteListe(v.damage_resistances);
      v._immunites = texteListe(v.damage_immunities);
      v._immunitesEtat = texteListe(v.condition_immunities);
      v._traits = ecrireBlocs(v.special_abilities);
      v._actions = ecrireBlocs(v.actions);
      v._bonus = ecrireBlocs(v.bonus_actions);
      v._reactions = ecrireBlocs(v.reactions);
      v._legendaires = ecrireBlocs(v.legendary_actions);
      if (v.challenge_rating == null && v.cr != null) v.challenge_rating = crTexte(v.cr);
    } else if (onglet === 'equipment') {
      v._proprietes = texteListe(v.properties);
      if (Array.isArray(v.desc)) v.desc = v.desc.join('\n');
    } else if (onglet === 'spells') {
      v._classes = texteListe(v.classes);
    }
    return v;
  }

  /** Valeurs du formulaire → schéma local (les champs vides disparaissent). */
  function depuisFormulaire(onglet, f) {
    const e = {};
    const t = k => String(f[k] == null ? '' : f[k]).trim();
    FORMES[onglet].forEach(([k, , genre]) => {
      if (k.startsWith('_')) return;
      if (genre === 'c') { if (f[k]) e[k] = true; return; }
      if (genre === 'n') { const n = nombre(f[k]); if (n != null) e[k] = n; return; }
      if (t(k)) e[k] = t(k);
    });
    if (onglet === 'monsters') {
      e.speed = lireVitesse(f._vitesse);
      e.saving_throws = lireSauvegardes(f._sauvegardes);
      e.skills = lireCompetences(f._competences);
      e.damage_vulnerabilities = liste(f._vulnerabilites);
      e.damage_resistances = liste(f._resistances);
      e.damage_immunities = liste(f._immunites);
      e.condition_immunities = liste(f._immunitesEtat);
      e.special_abilities = lireBlocs(f._traits);
      e.actions = lireBlocs(f._actions);
      e.bonus_actions = lireBlocs(f._bonus);
      e.reactions = lireBlocs(f._reactions);
      e.legendary_actions = lireBlocs(f._legendaires);
      if (e.challenge_rating) e.cr = crNombre(e.challenge_rating);
      ['armor_class', 'hit_points', 'initiative_bonus'].forEach(k => { if (e[k] != null) e[k] = Math.round(e[k]); });
      /* Sans aucune caractéristique, la fiche reste abrégée plutôt que
         d'afficher des 10 partout. */
      const caracs = CARACS.map(([c]) => c);
      if (!caracs.some(c => e[c] != null)) { e.partielle = true; if (f.page) e.page = f.page; }
    } else if (onglet === 'equipment') {
      const p = liste(f._proprietes); if (p.length) e.properties = p;
    } else if (onglet === 'spells') {
      e.level = Math.max(0, Math.min(9, Math.round(e.level || 0)));
      e.classes = liste(f._classes);
      e.concentration = !!f.concentration; e.ritual = !!f.ritual;
      ['castingTime', 'range', 'components', 'material', 'duration', 'desc', 'school']
        .forEach(k => { if (e[k] == null) e[k] = ''; });
    } else if (onglet === 'feats') {
      ['prereq', 'abil', 'desc'].forEach(k => { if (e[k] == null) e[k] = ''; });
      if (!e.cat) e.cat = 'General';
    }
    return e;
  }

  /* ── Objets officiels (Open5e v2 ou fichier local) → schéma local ──── */
  function objetPlat(it) {
    if (!it) return null;
    const cat = typeof it.category === 'string' ? it.category : (it.category && it.category.name) || (it.equipment_category && it.equipment_category.name) || '';
    const w = it.weapon || {}, a = it.armor || {};
    const typeDeg = w.damage_type || it.damage_type || '';
    const props = (w.properties && w.properties.length ? w.properties : (it.properties || []))
      .map(p => typeof p === 'string' ? p : ((p.property && p.property.name) || p.name || '')).filter(Boolean);
    const rar = typeof it.rarity === 'string' ? it.rarity : (it.rarity && it.rarity.name) || '';
    const cost = typeof it.cost === 'string'
      ? (/^\d/.test(it.cost) ? (parseFloat(it.cost) > 0 ? parseFloat(it.cost) + ' gp' : '') : it.cost)
      : it.cost && it.cost.quantity ? it.cost.quantity + ' ' + it.cost.unit : '';
    const o = {
      name: it.name, category: cat, rarity: rar, requires_attunement: it.requires_attunement === true,
      cost: cost === '—' ? '' : cost, weight: parseFloat(it.weight) > 0 ? parseFloat(it.weight) : null,
      damage_dice: w.damage_dice || it.damage_dice || '',
      damage_type: typeof typeDeg === 'object' ? (typeDeg.name || '') : typeDeg,
      properties: props, weapon_mastery: it.weapon_mastery || '',
      range_normal: w.range_normal || it.range_normal || null, range_long: w.range_long || it.range_long || null,
      armor_class: a.ac_base != null ? a.ac_base : (typeof it.armor_class === 'number' ? it.armor_class : null),
      armor_dex_bonus: !!(a.ac_add_dexmod != null ? a.ac_add_dexmod : it.armor_dex_bonus),
      armor_max_dex: a.ac_cap_dexmod != null ? a.ac_cap_dexmod : (it.armor_max_dex != null ? it.armor_max_dex : null),
      desc: Array.isArray(it.desc) ? it.desc.join('\n') : (it.desc || '')
    };
    Object.keys(o).forEach(k => { if (o[k] == null || o[k] === '' || (Array.isArray(o[k]) && !o[k].length)) delete o[k]; });
    return o;
  }

  /* ── Rendu du formulaire (HTML) ────────────────────────────────────── */
  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function formulaireHtml(onglet, valeurs) {
    const v = valeurs || {};
    return FORMES[onglet].map(([k, lib, genre, opts]) => {
      const id = 'cpf-' + k;
      if (genre === 'c') return `<label class="cpf-c"><input type="checkbox" data-cpf="${k}"${v[k] ? ' checked' : ''}> ${esc(lib)}</label>`;
      let champ;
      if (genre === 'l') champ = `<textarea id="${id}" data-cpf="${k}" rows="${k === 'desc' ? 7 : 3}">${esc(v[k])}</textarea>`;
      else if (genre === 's') {
        const liste = (opts || []).slice();
        if (v[k] && !liste.includes(v[k])) liste.push(v[k]);
        champ = `<select id="${id}" data-cpf="${k}">${liste.map(o => `<option value="${esc(o)}"${o === (v[k] || '') ? ' selected' : ''}>${esc(o || '—')}</option>`).join('')}</select>`;
      } else champ = `<input id="${id}" data-cpf="${k}" type="${genre === 'n' ? 'number' : 'text'}"${genre === 'n' ? ' step="any"' : ''} value="${esc(v[k])}" autocomplete="off">`;
      return `<div class="cpf-f${genre === 'l' ? ' cpf-long' : ''}"><label for="${id}">${esc(lib)}</label>${champ}</div>`;
    }).join('');
  }
  /** Lit les champs [data-cpf] d'un conteneur. */
  function lireFormulaire(racine) {
    const f = {};
    racine.querySelectorAll('[data-cpf]').forEach(el => {
      f[el.dataset.cpf] = el.type === 'checkbox' ? el.checked : el.value;
    });
    return f;
  }

  global.CompendiumPerso = {
    ADMIN, ONGLETS, LIBELLES, FORMES, CATS_DONS,
    cleNom, stock, entrees, nouvelId, poser, retirer, doublon, visibleParDefaut,
    fusionner, mjVisible, pourJoueur, chargerPourJoueur, sourcePour, donsDepuisRegles,
    FICHIERS_OBJETS, officiels,
    lireSauvegardes, ecrireSauvegardes, lireCompetences, ecrireCompetences,
    lireVitesse, ecrireVitesse, lireBlocs, ecrireBlocs, crNombre, crTexte,
    monstrePlat, objetPlat, versFormulaire, depuisFormulaire, formulaireHtml, lireFormulaire
  };

})(window);
