/* ══ Page Compendium — tous les compendiums du site, en lecture ══

   Une page pour parcourir ce que la fiche et le DM screen ouvrent chacun dans
   leur coin : sorts, objets, bestiaire, dons, et les règles 2024 de
   js/rules-2024.js (classes et sous-classes, espèces, historiques, options de
   classe). Chaque entrée garde son livre : le filtre « Livre » passe d'un
   compendium à l'autre.

   Mêmes sources que le reste du site, rien de recopié :
   - sorts : spells-2024.json ;
   - objets : Open5e (SRD 2024) et les fichiers items-*.json ;
   - bestiaire : Bestiaire.charger() (js/monsters.js) ;
   - dons : CompendiumPerso.donsDepuisRegles() sur les tables de règles ;
   - entrées maison des MJ : CompendiumPerso (js/compendium-perso.js), comme
     le compendium de la fiche. Un MJ connecté voit aussi ses entrées cachées.

   Lecture seule : on ajoute à une fiche depuis la fiche, on édite le
   compendium maison depuis le DM screen.
   ═══════════════════════════════════════════════════════════════════════ */
const CP_SB_URL = 'https://hevwgdsvgepiieuvhclg.supabase.co';
const CP_SB_KEY = 'sb_publishable_TDTCogCSFP-Lvus2x3rAAg_60l036tq';
const CP_PHB = "Player's Handbook (2024)";
const CP_UA = 'Unearthed Arcana';
const CP_SRD = 'SRD 2024';
/* livreSource() de js/rules-2024.js renvoie '' pour le Manuel des joueurs ; il
   ne connaît pas le livre de l'Artificer, que ses commentaires rangent dans
   Eberron: Forge of the Artificer. */
const CP_EBERRON = 'Eberron: Forge of the Artificer';
function cpLivreRegle(R, nom, classe) {
  /* La sous-classe « House Agent » (playtest) partage son nom avec un historique. */
  if (classe && R.estUA && R.estUA(nom)) return CP_UA;
  const l = R.livreSource && R.livreSource(nom);
  if (l) return l;
  if (R.estUA && R.estUA(nom)) return CP_UA;
  if (nom === 'Artificer' || classe === 'Artificer') return CP_EBERRON;
  return CP_PHB;
}
/* Un même livre est écrit de plusieurs façons selon le fichier (« World of
   Warcraft » dans les sorts, « D&D: World of Warcraft (2026) » ailleurs) : le
   filtre « Livre » les réunit sous le nom le plus répandu dans les données. */
const CP_LIVRES_ALIAS = {
  'World of Warcraft': 'D&D: World of Warcraft (2026)',
  'Arcana Unleashed (2026)': 'Arcana Unleashed',
  'Eberron': 'Eberron: Forge of the Artificer',
  'Eberron: Forge of the Artificer (2025)': 'Eberron: Forge of the Artificer',
};
const CP_MOIS = { jan: 'January', feb: 'February', mar: 'March', apr: 'April', may: 'May', jun: 'June', jul: 'July', aug: 'August', sep: 'September', oct: 'October', nov: 'November', dec: 'December' };
function cpLivre(l) {
  const t = String(l || '').trim();
  /* « D&D Beyond Drops (Sept. 2026) » et « D&D Beyond Drops: September 2026 » */
  const d = t.match(/^D&D Beyond Drops\s*[:(]\s*([A-Za-z]+)\.?\s+(\d{4})\)?$/);
  if (d) return 'D&D Beyond Drops: ' + (CP_MOIS[d[1].slice(0, 3).toLowerCase()] || d[1]) + ' ' + d[2];
  return CP_LIVRES_ALIAS[t] || t;
}
/** « Action or R » : le fichier des sorts note le rituel ainsi ; on l'affiche à part. */
function cpIncantation(s) { return String(s.castingTime || '').replace(/ or R$/, ''); }

function cpLire(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
const cpMoiJoueur = cpLire('kaleysur_user');
const cpMoiMJ = cpLire('kaleysur_dm_user');

const CP_ONGLETS = [
  { id: 'sorts',       titre: 'Spells',           icone: 'sparkle' },
  { id: 'objets',      titre: 'Items',            icone: 'gem' },
  { id: 'bestiaire',   titre: 'Bestiary',         icone: 'beast' },
  { id: 'dons',        titre: 'Feats',            icone: 'star' },
  { id: 'classes',     titre: 'Classes',          icone: 'shield' },
  { id: 'especes',     titre: 'Species',          icone: 'people' },
  { id: 'historiques', titre: 'Backgrounds',      icone: 'scroll' },
  { id: 'options',     titre: 'Class Options',    icone: 'book' },
];
/* Onglet du compendium maison (CompendiumPerso) correspondant. */
const CP_PERSO = { sorts: 'spells', objets: 'equipment', bestiaire: 'monsters', dons: 'feats' };

/* Fichiers d'objets hors SRD, et le livre à afficher quand l'entrée n'en dit rien. */
const CP_FICHIERS_OBJETS = [
  ['items-arcana-unleashed.json', 'Arcana Unleashed'],
  ['items-eberron.json', 'Eberron: Forge of the Artificer'],
  ['items-faerun-heroes.json', 'Forgotten Realms: Heroes of Faerûn'],
  ['items-faerun-adventures.json', 'Forgotten Realms: Adventures in Faerûn'],
  ['items-hors-srd-2024.json', "Dungeon Master's Guide (2024)"],
];

const CP_CARAC = { for: 'STR', dex: 'DEX', con: 'CON', int: 'INT', sag: 'WIS', cha: 'CHA' };
const CP_COMPETENCES = {
  acrobaties: 'Acrobatics', animaux: 'Animal Handling', arcanes: 'Arcana', athletisme: 'Athletics',
  duperie: 'Deception', histoire: 'History', perspicacite: 'Insight', intimidation: 'Intimidation',
  investigation: 'Investigation', medecine: 'Medicine', nature: 'Nature', perception: 'Perception',
  performance: 'Performance', persuasion: 'Persuasion', religion: 'Religion', prestidig: 'Sleight of Hand',
  discret: 'Stealth', survie: 'Survival',
};
const CP_ECOLES = ['Abjuration', 'Conjuration', 'Divination', 'Enchantment', 'Evocation', 'Illusion', 'Necromancy', 'Transmutation'];
const CP_RARETES = ['Common', 'Uncommon', 'Rare', 'Very Rare', 'Legendary', 'Artifact'];

/* ── Outils ─────────────────────────────────────────────────────────── */
function cpEsc(t) {
  return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
/** Identifiant d'URL : « Melf's Acid Arrow » → « melf-s-acid-arrow ». */
function cpSlug(nom) {
  return String(nom || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
}
/** Texte de recherche : sans accents ni casse. */
function cpPlier(t) {
  return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
function cpTexte(d) { return (Array.isArray(d) ? d.join('\n') : String(d || '')).trim(); }
function cpCarac(k) { return CP_CARAC[k] || String(k || '').toUpperCase(); }
function cpCompetence(k) { return CP_COMPETENCES[k] || k; }

/** Libellé de l'entrée maison (comme sur la fiche, en français ici). */
function cpSourcePerso(e) {
  const mj = e._mj ? ' (' + e._mj + ')' : '';
  return (e._perso === 'correction' ? 'Revu par le MJ' : 'Maison') + mj;
}
/** Une entrée maison et une officielle de même nom : la maison gagne (CompendiumPerso.fusionner). */
function cpFusionner(officielles, perso) {
  if (!perso || !perso.length) return officielles;
  if (typeof CompendiumPerso !== 'undefined') return CompendiumPerso.fusionner(officielles, perso);
  return officielles;
}

/* ── Objets magiques du SRD : une ligne par objet, pas par arme de base ──
   Même regroupement que js/compendium.js (un smoke test vérifie que les deux
   restent identiques) : Open5e livre « Flame Tongue Battleaxe »,
   « Defender (Glaive) »… en lignes séparées. */
const NOMS_FAMILLES = {
  'Berserker': 'Berserker Axe', 'Dancing': 'Dancing Sword', 'Demon': 'Demon Armor',
  'Elven': 'Elven Chain', 'Dwarven': 'Dwarven Plate', 'Vicious': 'Vicious Weapon', 'Vorpal': 'Vorpal Sword',
  'of Life Stealing': 'Sword of Life Stealing', 'of Sharpness': 'Sword of Sharpness',
  'of Wounding': 'Sword of Wounding', 'of Etherealness': 'Plate Armor of Etherealness',
};
function _famille(it) {
  const base = it.weapon?.name || it.armor?.name;
  if (!base) return null;
  const court = base.replace(/ Armor$/, '');
  const n = it.name;
  const m = n.match(/^(.*) \(([^)]+)\)$/);
  /* « Battleaxe (+1) », « Breastplate (+1) » : armes et armures a part. */
  if (m && /^\+\d$/.test(m[2])) return { cle: (it.armor ? 'Armor' : 'Weapon') + ', ' + m[2], variante: base };
  if (m && (m[2] === base || m[2] === court || base.startsWith(m[2]))) return { cle: m[1], variante: m[2] };
  for (const b of [base, court]) {
    if (n.includes(b)) {
      const cle = n.replace(b, '').replace(/\s+/g, ' ').trim();
      if (cle && cle !== n) return { cle, variante: b };
    }
  }
  return null;
}
function cpRegrouperVariantes(liste) {
  const familles = new Map(), seuls = [];
  liste.forEach(it => {
    const f = _famille(it);
    if (!f) { seuls.push(it); return; }
    if (!familles.has(f.cle)) familles.set(f.cle, []);
    familles.get(f.cle).push({ ...it, _variante: f.variante });
  });
  const out = seuls.filter(it => !familles.has(it.name) || familles.get(it.name).length < 2);
  familles.forEach((membres, cle) => {
    if (membres.length === 1) { const { _variante, ...seul } = membres[0]; out.push(seul); return; }
    membres.sort((a, b) => a._variante.localeCompare(b._variante));
    const p = membres[0];
    out.push({ name: NOMS_FAMILLES[cle] || cle, category: p.category, rarity: p.rarity,
      requires_attunement: p.requires_attunement, desc: p.desc, variantes: membres.map(v => v._variante) });
  });
  return out;
}

/* ══ Fiches : chaque onglet ramène ses données à une même forme ══════════
   { id, nom, livre, ligne (sous-titre de la liste), badge, filtres:{…},
     texte (recherche), perso, cache (entrée maison cachée aux joueurs),
     src (l'entrée d'origine, pour le détail) } */
function cpFiche(onglet, nom, livre, reste) {
  return Object.assign({ onglet, id: cpSlug(nom), nom, livre: cpLivre(livre) || CP_PHB, ligne: '', badge: '', filtres: {}, texte: '' }, reste);
}
function cpMarquerPerso(f, e) {
  if (!e || !e._perso) return f;
  f.perso = true; f.livre = cpSourcePerso(e); f.cache = e._joueurs === false;
  return f;
}
/** Les identifiants d'un onglet restent uniques (deux « Shield », sort et objet, sont dans deux onglets). */
function cpIdsUniques(fiches) {
  const vus = new Map();
  fiches.forEach(f => {
    const n = (vus.get(f.id) || 0) + 1; vus.set(f.id, n);
    if (n > 1) f.id += '-' + n;
  });
  return fiches;
}

function cpLanceurs(s) {
  const classes = (s.classes || []).join(', ');
  const sous = s.sousClasse ? ` (${s.sousClasse} only)` : '';
  const especes = (s.especes || []).length ? (classes ? ', ' : '') + s.especes.join(', ') : '';
  return classes + sous + especes;
}
function cpNiveauSort(s) {
  const n = parseInt(s.level) || 0;
  return n === 0 ? (s.school || '') + ' cantrip' : 'Level ' + n + ' ' + (s.school || '');
}
function fichesSorts(liste) {
  return cpIdsUniques((liste || []).filter(s => s && s.name).map(s => {
    const rituel = s.ritual || / or R$/.test(s.castingTime || '');
    const f = cpFiche('sorts', s.name, s.source || (s.ua ? CP_UA : CP_PHB), {
      badge: (parseInt(s.level) || 0) === 0 ? 'C' : String(parseInt(s.level)),
      ligne: [cpNiveauSort(s) + (rituel ? ' (ritual)' : ''), cpIncantation(s), s.range, s.concentration ? 'Concentration' : ''].filter(Boolean).join(' · '),
      filtres: { niveau: String(parseInt(s.level) || 0), ecole: s.school || '', classe: [...(s.classes || []), ...(s.especes || [])] },
      texte: cpPlier([s.name, s.school, (s.classes || []).join(' ')].join(' ')),
      src: s,
    });
    return cpMarquerPerso(f, s);
  }).sort((a, b) => a.nom.localeCompare(b.nom)));
}

function cpObjetPlat(it) {
  if (typeof CompendiumPerso !== 'undefined' && CompendiumPerso.objetPlat) return CompendiumPerso.objetPlat(it);
  return Object.assign({}, it, { desc: cpTexte(it.desc) });
}
function fichesObjets(liste) {
  return cpIdsUniques((liste || []).filter(o => o && o.name).map(brut => {
    const o = Object.assign(cpObjetPlat(brut) || {}, { variantes: brut.variantes, _livre: brut._livre });
    const cat = o.category || 'Item';
    const f = cpFiche('objets', brut.name, brut.source || brut._livre || CP_SRD, {
      ligne: [cat, o.rarity, o.requires_attunement ? 'Attunement' : '', o.cost, o.weight ? o.weight + ' lb' : ''].filter(Boolean).join(' · '),
      filtres: { categorie: cat, rarete: o.rarity || '' },
      texte: cpPlier([brut.name, cat, o.rarity, (brut.variantes || []).join(' ')].join(' ')),
      src: o,
    });
    return cpMarquerPerso(f, brut);
  }).sort((a, b) => a.nom.localeCompare(b.nom)));
}

function fichesBestiaire(liste) {
  const B = typeof Bestiaire !== 'undefined' ? Bestiaire : null;
  return cpIdsUniques((liste || []).filter(m => m && m.name).map(m => {
    const cr = B ? B.crLabel(m.cr) : String(m.cr);
    const f = cpFiche('bestiaire', m.name, m.source === 'Local' ? 'Maison' : m.source, {
      badge: cr,
      ligne: ['CR ' + cr, m.hp ? m.hp + ' HP' : '', [m.size, m.type].filter(Boolean).join(' '), m.partielle ? 'fiche abrégée' : ''].filter(Boolean).join(' · '),
      filtres: { fp: m.cr, type: m.type || '' },
      texte: cpPlier([m.name, m.type, m.subtype].join(' ')),
      src: m,
    });
    return cpMarquerPerso(f, m);
  }));
}

function fichesDons(liste) {
  const ordre = ['Origin', 'Dragonmark', 'Dark Gift', 'Planar Pact', 'General', 'Fighting Style', 'Epic Boon'];
  return cpIdsUniques((liste || []).filter(d => d && d.name).map(d => {
    const cat = d.cat || 'General';
    const f = cpFiche('dons', d.name, d.source || CP_PHB, {
      badge: { Origin: 'O', General: 'G', 'Fighting Style': 'FS', 'Epic Boon': 'E', Dragonmark: 'DM', 'Dark Gift': 'DG', 'Planar Pact': 'PP' }[cat] || '·',
      ligne: [cat === 'Fighting Style' ? 'Fighting Style feat' : cat === 'Epic Boon' ? 'Epic Boon' : cat + ' feat', d.prereq ? 'Prerequisite: ' + d.prereq : ''].filter(Boolean).join(' · '),
      filtres: { categorie: cat },
      texte: cpPlier([d.name, cat, d.prereq].join(' ')),
      src: d,
    });
    return cpMarquerPerso(f, d);
  }).sort((a, b) => ordre.indexOf(a.filtres.categorie) - ordre.indexOf(b.filtres.categorie) || a.nom.localeCompare(b.nom)));
}

/** R : les tables de js/rules-2024.js (CLASS_DATA, SUBCLASS_DATA, DND_CLASSES, livreSource, estUA). */
function fichesClasses(R) {
  const out = [];
  Object.keys(R.CLASS_DATA || {}).sort().forEach(classe => {
    const cd = R.CLASS_DATA[classe], dc = (R.DND_CLASSES || {})[classe] || {};
    out.push(cpFiche('classes', classe, cd.ua ? CP_UA : cpLivreRegle(R, classe), {
      badge: (dc.de || '').replace(/^1/, ''),
      ligne: ['Class', dc.de ? 'Hit die ' + dc.de : '', dc.sort ? 'Spellcasting ' + cpCarac(dc.sort.toLowerCase()) : '', 'Saves ' + (cd.saves || []).map(cpCarac).join(', ')].filter(Boolean).join(' · '),
      filtres: { type: 'Classe', classe },
      texte: cpPlier(classe),
      src: { classe },
    }));
    Object.keys((R.SUBCLASS_DATA || {})[classe] || {}).sort().forEach(sous => {
      out.push(cpFiche('classes', sous, cpLivreRegle(R, sous, classe), {
        sousClasse: true,
        ligne: classe + ' subclass',
        filtres: { type: 'Sous-classe', classe },
        texte: cpPlier(sous + ' ' + classe),
        src: { classe, sous },
      }));
    });
  });
  return cpIdsUniques(out);
}

function fichesEspeces(R) {
  return cpIdsUniques(Object.keys(R.SPECIES_DATA || {}).sort().map(nom => {
    const s = R.SPECIES_DATA[nom];
    return cpFiche('especes', nom, s.ua ? CP_UA : cpLivreRegle(R, nom), {
      ligne: [s.type, s.size, s.speed ? s.speed + ' ft.' : ''].filter(Boolean).join(' · '),
      filtres: { taille: s.size || '' },
      texte: cpPlier(nom + ' ' + Object.values(s.traits || {}).flat().map(t => t.name).join(' ')),
      src: { nom, s },
    });
  }));
}

function fichesHistoriques(R) {
  return cpIdsUniques(Object.keys(R.BACKGROUND_DATA || {}).sort().map(nom => {
    const b = R.BACKGROUND_DATA[nom];
    return cpFiche('historiques', nom, cpLivreRegle(R, nom), {
      ligne: [(b.abilities || []).map(cpCarac).join(', '), b.feat, b.skills].filter(Boolean).join(' · '),
      filtres: { don: b.feat || '' },
      texte: cpPlier([nom, b.feat, b.skills, b.tool].join(' ')),
      src: { nom, b, equip: (R.BACKGROUND_EQUIP || {})[nom] },
    });
  }));
}

/** Invocations, manœuvres et métamagie. */
function fichesOptions(R) {
  const out = [];
  Object.entries(R.INVOCATIONS || {}).forEach(([nom, o]) => out.push(cpFiche('options', nom, o.source || CP_PHB, {
    badge: 'EI',
    ligne: ['Eldritch Invocation', o.niveau > 1 ? 'Warlock level ' + o.niveau + '+' : '', o.pacte || '', o.cantrip ? 'needs a cantrip' : '', o.repeat ? 'repeatable' : ''].filter(Boolean).join(' · '),
    filtres: { type: 'Eldritch Invocation' }, texte: cpPlier(nom + ' invocation ' + (o.pacte || '')), src: { nom, desc: o.desc, type: 'Eldritch Invocation (Warlock)' },
  })));
  Object.entries(R.MANOEUVRES || {}).forEach(([nom, o]) => out.push(cpFiche('options', nom, o.source || CP_PHB, {
    badge: 'M', ligne: 'Maneuver (Battle Master)',
    filtres: { type: 'Maneuver' }, texte: cpPlier(nom + ' maneuver'), src: { nom, desc: o.desc, type: 'Maneuver (Fighter: Battle Master)' },
  })));
  const mm = (R.FEATURE_CHOICES || {}).Metamagic;
  if (mm) (mm.options || []).forEach(nom => out.push(cpFiche('options', nom + ' Spell', CP_PHB, {
    badge: 'MM', ligne: 'Metamagic (Sorcerer)',
    filtres: { type: 'Metamagic' }, texte: cpPlier(nom + ' metamagic'), src: { nom: nom + ' Spell', desc: (mm.desc || {})[nom] || '', type: 'Metamagic (Sorcerer)' },
  })));
  return cpIdsUniques(out.sort((a, b) => a.filtres.type.localeCompare(b.filtres.type) || a.nom.localeCompare(b.nom)));
}

/* ── Filtres de chaque onglet ──
   valeurs(fiches) : les choix (avec leur nombre) ; garde(fiche, v) : passe ou non. */
const CP_FILTRES = {
  sorts: [
    { id: 'niveau', titre: 'Niveau', valeurs: () => ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map(v => [v, v === '0' ? 'Cantrips' : 'Niveau ' + v]) },
    { id: 'classe', titre: 'Classe' },
    { id: 'ecole', titre: 'École', valeurs: () => CP_ECOLES.map(v => [v, v]) },
  ],
  objets: [
    { id: 'categorie', titre: 'Catégorie' },
    { id: 'rarete', titre: 'Rareté', valeurs: fs => CP_RARETES.filter(r => fs.some(f => cpPlier(f.filtres.rarete) === cpPlier(r))).map(v => [v, v]),
      garde: (f, v) => cpPlier(f.filtres.rarete) === cpPlier(v) },
  ],
  bestiaire: [
    { id: 'fp', titre: 'FP', valeurs: () => [['0', 'FP < 1'], ['5', 'FP 1–5'], ['10', 'FP 6–10'], ['20', 'FP 11–20'], ['21', 'FP 21+']],
      garde: (f, v) => typeof Bestiaire === 'undefined' || Bestiaire.dansTrancheCr(f.filtres.fp, v) },
    { id: 'type', titre: 'Type', garde: (f, v) => cpPlier(f.filtres.type) === cpPlier(v) },
  ],
  dons: [{ id: 'categorie', titre: 'Catégorie', valeurs: () => [['Origin', 'Origin'], ['Dragonmark', 'Dragonmark'], ['Dark Gift', 'Dark Gift'], ['Planar Pact', 'Planar Pact'], ['General', 'General'], ['Fighting Style', 'Fighting Style'], ['Epic Boon', 'Epic Boon']] }],
  classes: [
    { id: 'type', titre: 'Type', valeurs: () => [['Classe', 'Classes'], ['Sous-classe', 'Sous-classes']] },
    { id: 'classe', titre: 'Classe' },
  ],
  especes: [],
  historiques: [],
  options: [{ id: 'type', titre: 'Type' }],
};

/** Valeurs d'un filtre : celles déclarées, sinon celles présentes dans les fiches. */
function cpValeursFiltre(onglet, filtre, fiches) {
  if (filtre.valeurs) return filtre.valeurs(fiches);
  const vus = new Set();
  fiches.forEach(f => { const v = f.filtres[filtre.id]; (Array.isArray(v) ? v : [v]).forEach(x => { if (x) vus.add(x); }); });
  return [...vus].sort((a, b) => String(a).localeCompare(String(b))).map(v => [v, v]);
}
/** Les livres d'un onglet, du plus fourni au moins fourni (maison en dernier). */
function cpLivres(fiches) {
  const n = new Map();
  fiches.forEach(f => n.set(f.livre, (n.get(f.livre) || 0) + 1));
  return [...n.entries()].sort((a, b) => (/^(Maison|Revu)/.test(a[0]) - /^(Maison|Revu)/.test(b[0])) || b[1] - a[1] || a[0].localeCompare(b[0]));
}
/** Fiches qui passent la recherche, le livre et les filtres de l'onglet. */
function cpFiltrer(fiches, onglet, choix) {
  const q = cpPlier(choix && choix.q).trim();
  const mots = q ? q.split(/\s+/) : [];
  const defs = CP_FILTRES[onglet] || [];
  return fiches.filter(f => {
    if (mots.length && !mots.every(m => f.texte.includes(m))) return false;
    if (choix && choix.livre && f.livre !== choix.livre) return false;
    return defs.every(d => {
      const v = choix && choix[d.id];
      if (!v) return true;
      if (d.garde) return d.garde(f, v);
      const x = f.filtres[d.id];
      return Array.isArray(x) ? x.includes(v) : x === v;
    });
  });
}
/** Recherche dans tous les onglets chargés : { onglet: nombre }. */
function cpComptes(donnees, q) {
  const out = {};
  Object.keys(donnees).forEach(o => { if (donnees[o]) out[o] = cpFiltrer(donnees[o], o, { q }).length; });
  return out;
}
/** « #sorts/fireball » → { onglet, id } ; un onglet inconnu retombe sur les sorts. */
function cpLireAncre(hash) {
  const [o, id] = String(hash || '').replace(/^#/, '').split('/');
  const onglet = CP_ONGLETS.some(x => x.id === o) ? o : 'sorts';
  return { onglet, id: id ? decodeURIComponent(id) : '' };
}

/* ══ Détail d'une fiche ═════════════════════════════════════════════ */
function cpLignes(paires) {
  return '<dl class="cp-lignes">' + paires.filter(p => p[1] !== '' && p[1] != null && p[1] !== false)
    .map(([k, v]) => `<dt>${cpEsc(k)}</dt><dd>${v}</dd>`).join('') + '</dl>';
}
function cpParagraphes(t) {
  const txt = cpTexte(t);
  return txt ? '<div class="cp-texte">' + txt.split(/\n+/).map(p => '<p>' + cpEsc(p) + '</p>').join('') + '</div>' : '';
}
function cpLien(onglet, nom, libelle) {
  return `<a href="#${onglet}/${encodeURIComponent(cpSlug(nom))}" class="cp-lien">${cpEsc(libelle || nom)}</a>`;
}

function detailSort(s) {
  const comp = cpEsc(s.components || '') + (s.material ? ' (' + cpEsc(s.material) + ')' : '');
  const duree = (s.concentration && !/^Concentration/i.test(s.duration || '') ? 'Concentration, ' : '') + (s.duration || '');
  return `<div class="cp-sous">${cpEsc(cpNiveauSort(s))}${s.ritual || / or R$/.test(s.castingTime || '') ? ' (ritual)' : ''}</div>`
    + cpLignes([['Casting Time', cpEsc(cpIncantation(s) + (/ or R$/.test(s.castingTime || '') ? ' or Ritual' : ''))], ['Range', cpEsc(s.range)], ['Components', comp], ['Duration', cpEsc(duree)], ['Spell list', cpEsc(cpLanceurs(s))]])
    + cpParagraphes(s.desc);
}
function detailObjet(o) {
  const deg = o.damage_dice ? cpEsc(o.damage_dice + (o.damage_type ? ' ' + o.damage_type : '')) : '';
  const portee = o.range_normal ? cpEsc(o.range_normal + (o.range_long ? '/' + o.range_long : '') + ' ft.') : '';
  const ca = o.armor_class != null ? cpEsc(o.armor_class + (o.armor_dex_bonus ? ' + Dex' + (o.armor_max_dex != null ? ' (max ' + o.armor_max_dex + ')' : '') : '')) : '';
  return `<div class="cp-sous">${cpEsc([o.category, o.rarity, o.requires_attunement ? 'requires attunement' : ''].filter(Boolean).join(', '))}</div>`
    + cpLignes([['Cost', cpEsc(o.cost || '')], ['Weight', o.weight ? cpEsc(o.weight + ' lb') : ''], ['Damage', deg], ['Range', portee],
      ['Properties', cpEsc((o.properties || []).join(', '))], ['Mastery', cpEsc(o.weapon_mastery || '')], ['Armor Class', ca],
      ['Variants', cpEsc((o.variantes || []).join(', '))]])
    + cpParagraphes(o.desc);
}
function detailMonstre(m) {
  return typeof Bestiaire !== 'undefined' ? Bestiaire.ficheHtml(m) : '';
}
function detailDon(d) {
  return `<div class="cp-sous">${cpEsc(d.cat === 'Epic Boon' ? 'Epic Boon feat' : (d.cat || 'General') + ' feat')}</div>`
    + cpLignes([['Prerequisite', cpEsc(d.prereq || '')], ['Ability Score', d.abil ? cpEsc('+1 ' + d.abil) : '']])
    + cpParagraphes(d.desc);
}
/** Classe, ou sous-classe : sa table avec ses capacités, puis les capacités détaillées par niveau. */
function detailClasse(src, R) {
  const { classe, sous } = src;
  const cd = R.CLASS_DATA[classe], dc = (R.DND_CLASSES || {})[classe] || {};
  if (!cd) return '';
  const sousListe = Object.keys((R.SUBCLASS_DATA || {})[classe] || {}).sort();
  let html = '';
  if (sous) html += `<div class="cp-sous">${cpEsc(classe)} subclass · ${cpLien('classes', classe, 'voir la classe')}</div>`;
  else html += `<div class="cp-sous">Class</div>` + cpLignes([
    ['Hit Die', cpEsc(dc.de || '')], ['Spellcasting', dc.sort ? cpEsc(cpCarac(dc.sort.toLowerCase())) : ''],
    ['Saving Throws', cpEsc((cd.saves || []).map(cpCarac).join(', '))],
    ['Skills', cpEsc(`Choose ${cd.skillChoices || 2}: ` + (cd.skillList || []).map(cpCompetence).join(', '))],
    ['Armor', cpEsc(cd.armorProf || 'None')], ['Weapons', cpEsc(cd.weaponProf || '')],
    ['Subclasses', sousListe.map(n => cpLien('classes', n)).join(', ')]]);
  const t = typeof R.tableClasse === 'function' ? R.tableClasse(classe, sous || '') : null;
  if (t) {
    const nbSorts = t.cols.findIndex(h => h === 'Cantrips' || h === 'Prepared Spells' || h === '1st' || h === 'Spell Slots');
    const classeCol = j => j === 2 ? 'cp-ct-feats' : (nbSorts > 2 && j >= nbSorts ? 'cp-ct-sort' : '');
    const cellule = (v, j) => j === 2
      ? `<td class="cp-ct-feats">${v.length ? v.map(f => `<span class="cp-ct-feat${f.sous ? ' sous' : ''}">${cpEsc(f.name)}</span>`).join('') : '—'}</td>`
      : `<td class="${classeCol(j)}">${cpEsc(String(v))}</td>`;
    html += `<h3 class="cp-h3">Table — ${cpEsc(sous || classe)}</h3>
      <div class="cp-ct-scroll"><table class="cp-ct"><thead><tr>${t.cols.map((h, j) => `<th class="${classeCol(j)}">${cpEsc(h === 'Proficiency Bonus' ? 'PB' : h)}</th>`).join('')}</tr></thead>
      <tbody>${t.rows.map(r => `<tr>${r.map(cellule).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  const niveaux = sous ? ((R.SUBCLASS_DATA[classe] || {})[sous] || {}) : cd.features;
  html += `<h3 class="cp-h3">${sous ? 'Subclass features' : 'Class features'}</h3>`;
  Object.keys(niveaux || {}).map(Number).sort((a, b) => a - b).forEach(n => {
    (niveaux[n] || []).forEach(f => {
      html += `<div class="cp-capa"><div class="cp-capa-t"><span class="cp-niv">Lv ${n}</span> ${cpEsc(f.name)}</div>${cpParagraphes(String(f.desc || '').replace(/<[^>]+>/g, ''))}</div>`;
    });
  });
  return html;
}
function detailEspece(src) {
  const { s } = src;
  let html = `<div class="cp-sous">${cpEsc(s.type || 'Humanoid')}</div>` + cpLignes([['Size', cpEsc(s.size || '')], ['Speed', s.speed ? cpEsc(s.speed + ' ft.') : '']]);
  Object.keys(s.traits || {}).map(Number).sort((a, b) => a - b).forEach(n => {
    html += `<h3 class="cp-h3">${n === 1 ? 'Traits' : 'From character level ' + n}</h3>`;
    (s.traits[n] || []).forEach(t => { html += `<div class="cp-capa"><div class="cp-capa-t">${cpEsc(t.name)}</div>${cpParagraphes(t.desc)}</div>`; });
  });
  return html;
}
function detailHistorique(src, R) {
  const { b, equip } = src;
  const objets = equip ? (equip.items || []).map(i => (i.qty > 1 ? i.qty + ' × ' : '') + i.name).join(', ') + (equip.gold ? `, ${equip.gold} GP` : '') : '';
  const donConnu = b.feat && [R.ORIGIN_FEATS, R.AUTRES_DONS].some(t => t && Object.keys(t).includes(b.feat));
  return '<div class="cp-sous">Background</div>' + cpLignes([
    ['Ability Scores', cpEsc((b.abilities || []).map(cpCarac).join(', '))],
    ['Feat', b.feat ? (donConnu ? cpLien('dons', b.feat) : cpEsc(b.feat)) + cpEsc((b.featListe ? ' (' + b.featListe + ')' : '') + (b.featCat ? (((R.AUTRES_DONS || {})[b.feat] || {}).cat === b.featCat ? ', or another ' : ', or a ') + b.featCat + ' feat' : '')) : ''],
    ['Skill Proficiencies', cpEsc(b.skills || '')], ['Tool Proficiency', cpEsc(b.tool || '')],
    ['Equipment', objets ? cpEsc('Choose A or B: (A) ' + objets + '; or (B) 50 GP') : '']]);
}
function detailOption(src) {
  return `<div class="cp-sous">${cpEsc(src.type)}</div>` + cpParagraphes(src.desc);
}
function cpDetail(f, R) {
  if (!f) return '';
  const corps = {
    sorts: () => detailSort(f.src), objets: () => detailObjet(f.src), bestiaire: () => detailMonstre(f.src),
    dons: () => detailDon(f.src), classes: () => detailClasse(f.src, R), especes: () => detailEspece(f.src),
    historiques: () => detailHistorique(f.src, R), options: () => detailOption(f.src),
  }[f.onglet];
  return `<article class="cp-fiche">
    <div class="cp-fiche-tete"><h2>${cpEsc(f.nom)}</h2><span class="cp-livre${f.perso ? ' perso' : ''}">${cpEsc(f.livre)}</span>${f.cache ? '<span class="cp-livre cache">caché aux joueurs</span>' : ''}</div>
    ${corps ? corps() : ''}
  </article>`;
}

/* ══ Chargement ═════════════════════════════════════════════════════ */
/* Les const de js/rules-2024.js ne sont pas sur window : on les nomme une à une. */
function cpRegles() {
  return {
    CLASS_DATA: typeof CLASS_DATA !== 'undefined' ? CLASS_DATA : {},
    SUBCLASS_DATA: typeof SUBCLASS_DATA !== 'undefined' ? SUBCLASS_DATA : {},
    DND_CLASSES: typeof DND_CLASSES !== 'undefined' ? DND_CLASSES : {},
    SPECIES_DATA: typeof SPECIES_DATA !== 'undefined' ? SPECIES_DATA : {},
    BACKGROUND_DATA: typeof BACKGROUND_DATA !== 'undefined' ? BACKGROUND_DATA : {},
    BACKGROUND_EQUIP: typeof BACKGROUND_EQUIP !== 'undefined' ? BACKGROUND_EQUIP : {},
    INVOCATIONS: typeof INVOCATIONS !== 'undefined' ? INVOCATIONS : {},
    MANOEUVRES: typeof MANOEUVRES !== 'undefined' ? MANOEUVRES : {},
    FEATURE_CHOICES: typeof FEATURE_CHOICES !== 'undefined' ? FEATURE_CHOICES : {},
    ORIGIN_FEATS: typeof ORIGIN_FEATS !== 'undefined' ? ORIGIN_FEATS : {},
    AUTRES_DONS: typeof AUTRES_DONS !== 'undefined' ? AUTRES_DONS : {},
    GENERAL_FEATS: typeof GENERAL_FEATS !== 'undefined' ? GENERAL_FEATS : {},
    livreSource: typeof livreSource === 'function' ? livreSource : null,
    estUA: typeof estUA === 'function' ? estUA : null,
    tableClasse: typeof tableClasse === 'function' ? tableClasse : null,
  };
}
async function cpJson(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const t = await r.text();
  return JSON.parse(t.replace(/^\uFEFF/, ''));
}
async function cpPagine(url) {
  let out = [], next = url, garde = 0;
  while (next && garde++ < 20) {
    const d = await cpJson(next);
    out = out.concat(d.results || []);
    next = d.next;
  }
  return out;
}
/* Open5e met du temps : sa liste d'objets est gardée 24 h (Cache API). */
const CP_CACHE = 'kaleysur-compendium-v1', CP_TTL = 24 * 3600 * 1000;
/* Sans réseau, la dernière liste reçue sert encore, quel que soit son âge
   (renvoyée avec sa date : la page le signale). */
async function cpObjetsOpen5e() {
  const cle = '__page__objets-srd';
  let vieux = null;
  try {
    const c = await caches.open(CP_CACHE), r = await c.match(cle);
    if (r) {
      const { ts, items } = await r.json();
      if (Array.isArray(items)) { if (Date.now() - ts < CP_TTL) return { items }; vieux = { items, ts }; }
    }
  } catch (e) {}
  const O5E = 'https://api.open5e.com';
  let a, b;
  try {
    [a, b] = await Promise.all([
      cpPagine(O5E + '/v2/items/?document__key__in=srd-2024&limit=1000&ordering=name'),
      cpPagine(O5E + '/v2/magicitems/?document__key__in=srd-2024&limit=1000&ordering=name'),
    ]);
  } catch (e) {
    if (vieux) return vieux;
    throw e;
  }
  const items = [...a, ...cpRegrouperVariantes(b)];
  try { const c = await caches.open(CP_CACHE); await c.put(cle, new Response(JSON.stringify({ ts: Date.now(), items }), { headers: { 'Content-Type': 'application/json' } })); } catch (e) {}
  return { items };
}

/* Entrées maison : celles du MJ connecté (toutes), sinon celles que voit le joueur. */
async function cpChargerPerso() {
  if (typeof CompendiumPerso === 'undefined') return null;
  const sbFetch = chemin => fetch(CP_SB_URL + chemin, { headers: { apikey: CP_SB_KEY, Authorization: 'Bearer ' + CP_SB_KEY } });
  if (cpMoiMJ) {
    const r = await sbFetch(`/rest/v1/players?username=eq.${encodeURIComponent(cpMoiMJ)}&select=perso:data->compendiumPerso`);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const cp = CompendiumPerso.stock(((await r.json())[0] || {}).perso);
    const out = {};
    CompendiumPerso.ONGLETS.forEach(t => { out[t] = CompendiumPerso.entrees(cp, t).map(e => Object.assign({}, e, { _mj: cpMoiMJ })); });
    return out;
  }
  if (cpMoiJoueur) {
    const cp = await CompendiumPerso.chargerPourJoueur(cpMoiJoueur, sbFetch);
    const out = {};
    CompendiumPerso.ONGLETS.forEach(t => { out[t] = Object.values(cp[t] || {}); });
    return out;
  }
  return null;
}

const cpEtat = {
  onglet: 'sorts', id: '', choix: {}, donnees: {}, erreurs: {}, perso: null, nbVisibles: 150,
};
function cpPersoDe(onglet) { return (cpEtat.perso && cpEtat.perso[CP_PERSO[onglet]]) || []; }

/** Charge un onglet (une seule fois). */
const _cpEnCours = {};
function cpCharger(onglet) {
  if (cpEtat.donnees[onglet] || _cpEnCours[onglet]) return _cpEnCours[onglet] || Promise.resolve();
  const R = cpRegles();
  const p = (async () => {
    let fiches;
    if (onglet === 'sorts') fiches = fichesSorts(cpFusionner(await cpJson('spells-2024.json'), cpPersoDe('sorts')));
    else if (onglet === 'objets') {
      const locaux = [];
      for (const [f, livre] of CP_FICHIERS_OBJETS) {
        try { (await cpJson(f)).forEach(o => locaux.push(Object.assign({}, o, { _livre: o.source || livre }))); } catch (e) {}
      }
      let srd = [];
      try {
        const r = await cpObjetsOpen5e();
        srd = r.items;
        if (r.ts) cpEtat.erreurs.objets = 'Open5e injoignable : objets du SRD tels que reçus le ' + new Date(r.ts).toLocaleDateString('fr-CA') + '.';
      } catch (e) { cpEtat.erreurs.objets = 'Open5e injoignable : seuls les objets hors SRD sont listés.'; }
      /* Un objet d'un livre remplace son homonyme du SRD. */
      const parNom = new Map();
      [...srd, ...locaux].forEach(o => { if (o && o.name) parNom.set(cpPlier(o.name), o); });
      fiches = fichesObjets(cpFusionner([...parNom.values()], cpPersoDe('objets')));
    } else if (onglet === 'bestiaire') {
      const officiels = typeof Bestiaire !== 'undefined' ? await Bestiaire.charger() : [];
      /* Les entrées maison sont au schéma des fichiers locaux : normalisées après la fusion. */
      const fusion = cpFusionner(officiels, cpPersoDe('bestiaire'));
      fiches = fichesBestiaire(fusion.map(m => m && m._perso
        ? Object.assign(Bestiaire.normaliser(m, cpSourcePerso(m)) || { name: m.name }, { _perso: m._perso, _mj: m._mj, _joueurs: m._joueurs })
        : m));
    } else if (onglet === 'dons') fiches = fichesDons(cpFusionner(typeof CompendiumPerso !== 'undefined' ? CompendiumPerso.donsDepuisRegles(R) : [], cpPersoDe('dons')));
    else if (onglet === 'classes') fiches = fichesClasses(R);
    else if (onglet === 'especes') fiches = fichesEspeces(R);
    else if (onglet === 'historiques') fiches = fichesHistoriques(R);
    else fiches = fichesOptions(R);
    cpEtat.donnees[onglet] = fiches;
  })().catch(e => { cpEtat.erreurs[onglet] = 'Chargement impossible (' + e.message + ').'; cpEtat.donnees[onglet] = []; })
    .finally(() => { delete _cpEnCours[onglet]; cpRendre(); });
  _cpEnCours[onglet] = p;
  return p;
}

/* ══ Rendu ══════════════════════════════════════════════════════════ */
const cp$ = id => document.getElementById(id);
const cpIcone = n => (typeof ic === 'function' ? ic(n) : '');

function cpRendre() {
  const o = cpEtat.onglet, q = cpEtat.choix.q || '';
  const comptes = q ? cpComptes(cpEtat.donnees, q) : {};
  cp$('cp-onglets').innerHTML = CP_ONGLETS.map(x => {
    const n = q ? comptes[x.id] : (cpEtat.donnees[x.id] || []).length;
    const nb = cpEtat.donnees[x.id] ? `<span class="nb${q && !n ? ' zero' : ''}">${n}</span>` : '';
    return `<button type="button" role="tab" class="cp-onglet${x.id === o ? ' active' : ''}" data-onglet="${x.id}" aria-selected="${x.id === o}">${cpIcone(x.icone)} ${cpEsc(x.titre)} ${nb}</button>`;
  }).join('');

  const fiches = cpEtat.donnees[o];
  if (!fiches) { cp$('cp-filtres').innerHTML = ''; cp$('cp-liste').innerHTML = '<div class="cp-vide">Chargement…</div>'; cp$('cp-detail').innerHTML = ''; return; }

  /* Filtres : recréés seulement quand l'onglet change, pour ne pas perdre le focus. */
  const filtresBox = cp$('cp-filtres');
  if (filtresBox.dataset.onglet !== o) {
    filtresBox.dataset.onglet = o;
    const selects = (CP_FILTRES[o] || []).map(d => {
      const vals = cpValeursFiltre(o, d, fiches);
      if (!vals.length) return '';
      return `<label class="cp-filtre"><span>${cpEsc(d.titre)}</span><select data-filtre="${d.id}"><option value="">Tous</option>${vals.map(([v, l]) => `<option value="${cpEsc(v)}"${cpEtat.choix[d.id] === v ? ' selected' : ''}>${cpEsc(l)}</option>`).join('')}</select></label>`;
    }).join('');
    const livres = cpLivres(fiches);
    const livre = livres.length > 1 ? `<label class="cp-filtre"><span>Livre</span><select data-filtre="livre"><option value="">Tous les livres</option>${livres.map(([l, n]) => `<option value="${cpEsc(l)}"${cpEtat.choix.livre === l ? ' selected' : ''}>${cpEsc(l)} (${n})</option>`).join('')}</select></label>` : '';
    filtresBox.innerHTML = livre + selects;
  }

  const res = cpFiltrer(fiches, o, cpEtat.choix);
  const actif = cpEtat.id && fiches.find(f => f.id === cpEtat.id);
  const visibles = res.slice(0, cpEtat.nbVisibles);
  const erreur = cpEtat.erreurs[o] ? `<div class="cp-avis">${cpEsc(cpEtat.erreurs[o])}</div>` : '';
  cp$('cp-liste').innerHTML = erreur + `<div class="cp-compte">${res.length} ${res.length > 1 ? 'entrées' : 'entrée'}</div>`
    + (res.length ? visibles.map(f => `<a class="cp-ligne${actif && f.id === actif.id ? ' active' : ''}${f.perso ? ' perso' : ''}${f.sousClasse ? ' sous' : ''}" href="#${o}/${encodeURIComponent(f.id)}">
        ${f.badge ? `<span class="cp-badge">${cpEsc(f.badge)}</span>` : ''}
        <span class="cp-ligne-corps"><span class="cp-ligne-nom">${cpEsc(f.nom)}</span><span class="cp-ligne-meta">${cpEsc(f.ligne)}</span>
        <span class="cp-ligne-livre">${cpEsc(f.livre)}${f.cache ? ' · caché aux joueurs' : ''}</span></span></a>`).join('')
      : '<div class="cp-vide">Aucun résultat.' + (q && Object.values(comptes).some(Boolean) ? ' Les nombres sur les onglets montrent où chercher.' : '') + '</div>')
    + (res.length > visibles.length ? `<button type="button" class="cp-plus" data-action="plus">Afficher ${Math.min(150, res.length - visibles.length)} de plus (${res.length - visibles.length} restantes)</button>` : '');

  cp$('cp-app').classList.toggle('avec-detail', !!actif);
  cp$('cp-detail').innerHTML = actif
    ? `<button type="button" class="cp-retour" data-action="retour">← Liste</button>` + cpDetail(actif, cpRegles())
    : `<div class="cp-vide cp-accueil">Choisis une entrée dans la liste.</div>`;
  if (actif) document.title = actif.nom + ' — Compendium — Kaleysur Wiki';
}

function cpAllerAncre() {
  const a = cpLireAncre(location.hash);
  if (a.onglet !== cpEtat.onglet) { cpEtat.onglet = a.onglet; cpEtat.nbVisibles = 150; ['livre', ...Object.keys(cpEtat.choix)].forEach(k => { if (k !== 'q') delete cpEtat.choix[k]; }); }
  cpEtat.id = a.id;
  if (!a.id) document.title = 'Compendium — Kaleysur Wiki';
  cpCharger(a.onglet);
  cpRendre();
  if (a.id && window.matchMedia && window.matchMedia('(max-width: 900px)').matches) cp$('cp-detail')?.scrollIntoView({ block: 'start' });
}

function demarrerCompendium() {
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-onglet], [data-action]');
    if (!t) return;
    if (t.dataset.onglet) { location.hash = t.dataset.onglet; return; }
    if (t.dataset.action === 'plus') { cpEtat.nbVisibles += 150; cpRendre(); }
    if (t.dataset.action === 'retour') { location.hash = cpEtat.onglet; }
  });
  document.addEventListener('change', e => {
    const s = e.target.closest('[data-filtre]');
    if (!s) return;
    if (s.value) cpEtat.choix[s.dataset.filtre] = s.value; else delete cpEtat.choix[s.dataset.filtre];
    cpEtat.nbVisibles = 150; cpRendre();
  });
  let minuterie = null;
  cp$('cp-recherche').addEventListener('input', e => {
    clearTimeout(minuterie);
    minuterie = setTimeout(() => {
      cpEtat.choix.q = e.target.value; cpEtat.nbVisibles = 150;
      /* Chercher partout : les onglets pas encore ouverts se chargent pour leur compte. */
      if (e.target.value.trim()) CP_ONGLETS.forEach(x => cpCharger(x.id));
      cpRendre();
    }, 150);
  });
  window.addEventListener('hashchange', cpAllerAncre);
  cpAllerAncre();
  /* Entrées maison : elles arrivent après les listes officielles déjà chargées. */
  cpChargerPerso().then(p => {
    if (!p) return;
    cpEtat.perso = p;
    const avant = Object.keys(cpEtat.donnees).filter(o => CP_PERSO[o]);
    avant.forEach(o => { delete cpEtat.donnees[o]; cp$('cp-filtres').dataset.onglet = ''; });
    avant.forEach(cpCharger);
    const n = Object.values(p).reduce((s, l) => s + l.length, 0);
    if (n && cp$('cp-session')) cp$('cp-session').textContent = n + ' entrée' + (n > 1 ? 's' : '') + ' maison ' + (cpMoiMJ ? 'de ton compendium' : 'de ton MJ') + ' incluse' + (n > 1 ? 's' : '') + '.';
  }).catch(() => {});
  if (cp$('cp-session')) cp$('cp-session').textContent = cpMoiMJ ? 'Connecté comme MJ : ton compendium maison est inclus, même les entrées cachées.'
    : cpMoiJoueur ? 'Connecté : les entrées maison de ton MJ sont incluses.' : 'Connecte-toi sur la page Joueurs pour voir aussi les entrées maison de ton MJ.';
}

demarrerCompendium();
