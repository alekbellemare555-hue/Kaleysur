/* ============================================================
   KALEYSUR — Bastions (Dungeon Master's Guide 2024)
   Faits de règles seulement : noms, niveaux, prérequis, espace, employés,
   ordres, tables de coûts et d'événements. Relus sur dnd2024.wikidot.com
   (page « Bastions »), table par table. Ce que fait chaque installation est
   résumé dans js/bastions-regles.js.
============================================================ */

/* Livres : ceux du DMG d'abord, puis les suppléments 2024 et après. */
const BASTION_LIVRE_BASE = "Dungeon Master's Guide";
/* Installations spéciales : [nom, niveau, prérequis, espace, employés, ordre, livre] */
const BASTION_SPECIALES = [
  ['Arcane Study',        5, 'Arcane Focus or tool as a Spellcasting Focus',            'Roomy',   1, 'Craft'],
  ['Armory',              5, '',                                                          'Roomy',   1, 'Trade'],
  ['Barrack',             5, '',                                                          'Roomy',   1, 'Recruit'],
  ['Garden',              5, '',                                                          'Roomy',   1, 'Harvest'],
  ['Library',             5, '',                                                          'Roomy',   1, 'Research'],
  ['Sanctuary',           5, 'Holy Symbol or Druidic Focus as a Spellcasting Focus',     'Roomy',   1, 'Craft'],
  ['Smithy',              5, '',                                                          'Roomy',   2, 'Craft'],
  ['Storehouse',          5, '',                                                          'Roomy',   1, 'Trade'],
  ['Workshop',            5, '',                                                          'Roomy',   3, 'Craft'],
  ['Gaming Hall',         9, '',                                                          'Vast',    4, 'Trade'],
  ['Greenhouse',          9, '',                                                          'Roomy',   1, 'Harvest'],
  ['Laboratory',          9, '',                                                          'Roomy',   1, 'Craft'],
  ['Sacristy',            9, 'Holy Symbol or Druidic Focus as a Spellcasting Focus',     'Roomy',   1, 'Craft'],
  ['Scriptorium',         9, '',                                                          'Roomy',   1, 'Craft'],
  ['Stable',              9, '',                                                          'Roomy',   1, 'Trade'],
  ['Teleportation Circle',9, '',                                                          'Roomy',   1, 'Recruit'],
  ['Theater',             9, '',                                                          'Vast',    4, 'Empower'],
  ['Training Area',       9, '',                                                          'Vast',    4, 'Empower'],
  ['Trophy Room',         9, '',                                                          'Roomy',   1, 'Research'],
  ['Archive',            13, '',                                                          'Roomy',   1, 'Research'],
  ['Meditation Chamber', 13, '',                                                          'Cramped', 1, 'Empower'],
  ['Menagerie',          13, '',                                                          'Vast',    2, 'Recruit'],
  ['Observatory',        13, 'Spellcasting Focus',                                        'Roomy',   1, 'Empower'],
  ['Pub',                13, '',                                                          'Roomy',   1, 'Research'],
  ['Reliquary',          13, 'Holy Symbol or Druidic Focus as a Spellcasting Focus',     'Cramped', 1, 'Harvest'],
  ['Demiplane',          17, 'Arcane Focus or tool as a Spellcasting Focus',            'Vast',    1, 'Empower'],
  ['Guildhall',          17, 'Expertise in a skill',                                      'Vast',    1, 'Recruit'],
  ['Sanctum',            17, 'Holy Symbol or Druidic Focus as a Spellcasting Focus',     'Roomy',   4, 'Empower'],
  ['War Room',           17, 'Fighting Style or Unarmored Defense feature',              'Vast',    2, 'Recruit'],
  ...[
    ['Amethyst Dragon Den',      5, 'Purple Dragon Knights',                       'Vast',  1, 'Empower'],
    ['Harper Hideout',           5, 'Harpers',                                     'Roomy', 1, 'Empower'],
    ['Red Wizard Necropolis',    5, 'Red Wizards, Spellcasting Focus',             'Roomy', 1, 'Recruit'],
    ['Zhentarim Travel Station', 5, 'Zhentarim',                                   'Vast',  2, 'Research'],
    ['Emerald Enclave Grove',    9, 'Emerald Enclave',                             'Vast',  2, 'Recruit'],
    ["Lords' Alliance Noble Residence", 9, "Lords' Alliance",                      'Vast',  1, 'Recruit'],
    ['Order of the Gauntlet Tournament Field', 9, 'Order of the Gauntlet',         'Vast',  1, 'Empower'],
    ['Cult of the Dragon Archive', 13, 'Cult of the Dragon',                       'Roomy', 1, 'Research'],
  ].map(f => [...f, 'Forgotten Realms: Heroes of Faerûn']),
  ...[
    ['Dragonmark Outpost',   5, 'Renown 10+ with a dragonmarked house',            'Roomy',   1, 'Empower'],
    ['Kundarak Vault',       9, 'Renown 15+ with House Kundarak',                  'Cramped', 1, 'Trade'],
    ["Navigator's Helm",     9, '',                                                'Cramped', 1, 'Empower'],
    ['Orien Helm',           9, 'Renown 15+ with House Orien',                     'Cramped', 1, 'Empower'],
    ["Artificer's Forge",   13, "Artisan's Tools as a Spellcasting Focus",         'Roomy',   2, 'Craft'],
    ["Inquisitive's Agency",13, '',                                                'Roomy',   1, 'Research'],
    ['Lyrandar Helm',       13, 'Renown 25+ with House Lyrandar',                  'Cramped', 1, 'Empower'],
    ['Manifest Zone',       13, 'Spellcasting Focus',                              'Vast',    1, 'Empower'],
    ['Museum',              13, '',                                                'Roomy',   1, 'Research'],
    ['Construct Forge',     17, "Artisan's Tools as a Spellcasting Focus",         'Vast',    2, 'Recruit'],
  ].map(f => [...f, 'Eberron: Forge of the Artificer']),
  ...[
    ['Rookery',                5, '',                         'Cramped', 1, 'Craft'],
    ['Séance Parlor',          5, '',                         'Cramped', 1, 'Research'],
    ['Ancient Altar',          9, '',                         'Cramped', 1, 'Empower'],
    ['Cabinet of Curiosities', 9, '',                         'Cramped', 1, 'Trade'],
    ['Infirmary',              9, 'Proficiency in Medicine',  'Roomy',   2, 'Craft'],
    ['Lightning Generator',   13, '',                         'Roomy',   1, 'Empower'],
    ['Spirit Vault',          13, '',                         'Roomy',   1, 'Research'],
    ['Liminal Space',         17, '',                         'Vast',    1, 'Recruit'],
  ].map(f => [...f, 'Ravenloft: The Horrors Within']),
  ...[
    ['Entertainment Salon',    5, 'Bejeweled Conclave',       'Roomy',   2, 'Research'],
    ['Geothermal Vent',        5, 'Crucible Keepers',         'Roomy',   1, 'Empower'],
    ['Morgue',                 5, 'Covenant of the Grave',    'Cramped', 1, 'Research'],
    ['Soup Kitchen',           5, 'Sheltering Hands',         'Roomy',   1, 'Recruit'],
    ['Transmutation Vat',      5, 'Bringers of Cosmic Dawn',  'Cramped', 1, 'Harvest'],
    ['Circus Tent',            9, 'Phantasmic Circus',        'Vast',    4, 'Trade'],
    ['Heist Planning Chamber', 9, 'Ninth Quill',              'Roomy',   1, 'Research'],
    ['Lighthouse',             9, 'Seers of Sea and Sky',     'Roomy',   1, 'Harvest'],
    ['Planar Gateway',        17, 'Horizon Weavers, Arcane Focus, Holy Symbol or tool as a Spellcasting Focus', 'Roomy', 1, 'Empower'],
  ].map(f => [...f, 'Arcana Unleashed']),
].map(([nom, niveau, prerequis, espace, employes, ordre, livre]) => ({ nom, niveau, prerequis, espace, employes, ordre, livre: livre || BASTION_LIVRE_BASE }));

/* Nombre d'installations spéciales selon le niveau du personnage. */
const BASTION_NB_SPECIALES = [[17, 6], [13, 5], [9, 4], [5, 2]];
function bastionNbSpeciales(niveau) {
  const n = parseInt(niveau) || 0;
  for (const [seuil, nb] of BASTION_NB_SPECIALES) if (n >= seuil) return nb;
  return 0;
}
/** Installations accessibles à ce niveau de personnage. */
function bastionSpecialesPour(niveau) {
  const n = parseInt(niveau) || 0;
  return BASTION_SPECIALES.filter(f => f.niveau <= n);
}
function bastionSpeciale(nom) { return BASTION_SPECIALES.find(f => f.nom === nom) || null; }

const BASTION_BASIQUES = ['Bedroom', 'Dining Room', 'Parlor', 'Courtyard', 'Kitchen', 'Storage'];
/* Espace : surface maximale, coût et délai de construction d'une installation de base. */
const BASTION_ESPACES = {
  Cramped: { cases: 4,  cout: 500,  jours: 20 },
  Roomy:   { cases: 16, cout: 1000, jours: 45 },
  Vast:    { cases: 36, cout: 3000, jours: 125 },
};
const BASTION_AGRANDIR = { Cramped: { vers: 'Roomy', cout: 500, jours: 25 }, Roomy: { vers: 'Vast', cout: 2000, jours: 80 } };
/* Mur défensif : par case de 5 pi. */
const BASTION_MUR = { cout: 250, jours: 10 };
const BASTION_ORDRES = ['Craft', 'Empower', 'Harvest', 'Maintain', 'Recruit', 'Research', 'Trade'];
const BASTION_JOURS_PAR_TOUR = 7;

/* Événements (ordre Maintain) : [d100 max, nom]. */
const BASTION_EVENEMENTS = [
  [50, 'All Is Well'], [55, 'Attack'], [58, 'Criminal Hireling'], [63, 'Extraordinary Opportunity'],
  [72, 'Friendly Visitors'], [76, 'Guest'], [79, 'Lost Hirelings'], [83, 'Magical Discovery'],
  [91, 'Refugees'], [98, 'Request for Aid'], [100, 'Treasure'],
];
/** Nom de l'événement pour un jet de d100 (1-100 ; « 00 » vaut 100). */
function bastionEvenement(d100) {
  const n = Math.max(1, Math.min(100, parseInt(d100) || 100));
  return BASTION_EVENEMENTS.find(([max]) => n <= max)[1];
}

/** Fiche de regles d'une installation (js/bastions-regles.js), jamais null. */
function bastionFiche(nom) {
  return (typeof BASTION_FICHES !== 'undefined' && BASTION_FICHES[nom]) || {};
}
/** Options d'ordre offertes a ce niveau : { nom, jours, cout, texte, min, jet, oui, non, fait }. */
function bastionOptions(nom, niveau) {
  return (bastionFiche(nom).o || [])
    .map(([n, jours, cout, texte, extra]) => ({ nom: n, jours, cout, texte, ...(extra || {}) }))
    .filter(o => !o.min || niveau === undefined || (parseInt(niveau) || 0) >= o.min);
}
/** Espace occupe, agrandissement compris. */
function bastionEspace(s) {
  const f = bastionSpeciale(s.type);
  return s.agrandie && bastionFiche(s.type).a ? bastionFiche(s.type).a[0] : (f ? f.espace : '?');
}
/** Nombre de defenseurs que les Barracks (et la Necropolis) peuvent loger. */
function bastionCapacite(speciales) {
  return (speciales || []).reduce((n, s) => { const c = bastionFiche(s.type).cap; return n + (c ? c[s.agrandie ? 1 : 0] : 0); }, 0);
}
function bastionCompteur(s) {
  const nb = bastionFiche(s.type).nb;
  return nb ? Math.max(0, Math.min(nb.max, Number.isFinite(parseInt(s.nb)) ? parseInt(s.nb) : nb.base)) : 0;
}
/** Une installation est-elle fermee, ou occupee par un long travail, au tour `n` ? */
function bastionFermee(s, n) { return !!s.ferme && parseInt(s.ferme) === n; }
function bastionOccupee(s, n) { return !!s.encours && (parseInt(s.encours.fin) || 0) >= n; }
function bastionHantee(s) { return !!(s.hantee || bastionFiche(s.type).hante); }

/** Ordres d'un tour : par propriétaire, la liste des ordres donnés, ou
    « Maintain » si aucune de ses installations n'en a reçu (l'ordre Maintain
    vaut pour tout son bastion et déclenche un jet d'événement). Une
    installation fermée, ou prise par un travail de plusieurs tours, n'en
    reçoit pas ; le travail en cours continue pendant un Maintain. */
function bastionResumeTour(speciales, proprietaires, numero) {
  return (proprietaires || []).map(p => {
    const siennes = (speciales || []).filter(s => s.proprietaire === p);
    const encours = siennes.filter(s => bastionOccupee(s, numero)).map(s => ({ installation: s.type, option: s.encours.option, fin: s.encours.fin }));
    const ordres = siennes.filter(s => s.ordre && s.ordre !== 'Maintain' && !bastionFermee(s, numero) && !bastionOccupee(s, numero))
      .map(s => ({ id: s.id, installation: s.type, ordre: s.ordre, ...(s.option ? { option: s.option } : {}) }));
    return { proprietaire: p, ordres, encours, maintain: !ordres.length };
  });
}

/* ── Des : tires une seule fois, a la preparation du tour. `alea` rend un
   nombre de 0 a 1, comme Math.random ; les tests en passent un autre. ── */
function bastionDe(faces, alea) { return Math.floor((alea || Math.random)() * faces) + 1; }
function bastionDes(n, faces, alea) { return Array.from({ length: Math.max(0, n) }, () => bastionDe(faces, alea)); }
const bastionSomme = l => l.reduce((a, b) => a + b, 0);
const bastionOr = n => n.toLocaleString('fr-CA') + ' po';

/** Le de que demande une option d'ordre : { texte, reussi } ou null. */
function bastionJetOrdre(o, alea) {
  if (!o || !o.jet) return null;
  if (o.jet === 'pair' || o.jet === 'impair') {
    const d = bastionDe(20, alea), reussi = (d % 2 === 0) === (o.jet === 'pair');
    return { reussi, texte: `dé ${d} : ${reussi ? o.oui : o.non}` };
  }
  if (o.jet === 'jeu') {
    const d = bastionDe(100, alea), nb = d <= 50 ? 1 : d <= 85 ? 2 : d <= 95 ? 4 : 10;
    return { reussi: true, texte: `d100 = ${d} : ${nb}d6 × 10 = ${bastionOr(bastionSomme(bastionDes(nb, 6, alea)) * 10)}` };
  }
  if (o.jet === 'cirque') return { reussi: true, texte: `2d6 × 10 = ${bastionOr(bastionSomme(bastionDes(2, 6, alea)) * 10)}` };
  if (o.jet === 'phare') return { reussi: true, texte: `1d4 × 100 = ${bastionOr(bastionDe(4, alea) * 100)} de trésors` };
  if (o.jet === 'd4') return { reussi: true, texte: `1d4 = ${bastionDe(4, alea)} ${o.texte || ''}`.trim() };
  if (o.jet === 'occulte') {
    const d = bastionDe(6, alea);
    return { reussi: true, texte: d === 1 ? `d6 = 1 : ${bastionSomme(bastionDes(6, 6, alea))} dégâts Psychic au chercheur, ou l'employé meurt` : `d6 = ${d} : la recherche aboutit` };
  }
  if (o.jet === 'plan') {
    const d = bastionDe(100, alea);
    return { reussi: true, texte: `sans diamant, d100 = ${d} : ${BASTION_PLANS[Math.floor((d - 1) / 4)]}` };
  }
  return null;
}

/** Un evenement et ses des. ctx : { bastion, siennes, numero, desAttaque }.
    pertes / gains portent sur les defenseurs ; ferme : l'installation fermee
    au tour suivant ; vide : les armureries dont le stock est epuise. */
function bastionTirerEvenement(ctx, alea, sauf) {
  let d100, nom;
  do { d100 = bastionDe(100, alea); nom = bastionEvenement(d100); } while (sauf && nom === sauf);
  return bastionDetailEvenement(nom, d100, ctx, alea);
}
function bastionDetailEvenement(nom, d100, ctx, alea) {
  const b = ctx.bastion || {}, siennes = ctx.siennes || [];
  const evt = { nom, d100, texte: '', pertes: 0, gains: 0, ferme: '', vide: [] };
  const auHasard = () => siennes.length ? siennes[bastionDe(siennes.length, alea) - 1] : null;
  const cent = () => bastionOr(bastionDe(6, alea) * 100);
  if (nom === 'All Is Well') evt.texte = BASTION_TOUT_VA_BIEN[bastionDe(8, alea) - 1];
  else if (nom === 'Attack') {
    if (b.gardien) { evt.gardien = true; evt.texte = 'Le monstre invité défend le bastion : aucune perte, puis il s’en va.'; return evt; }
    const garnies = siennes.filter(s => s.type === 'Armory' && s.garnie);
    evt.vide = garnies.map(s => s.id);
    const def = parseInt(b.defenseurs) || 0;
    const reduc = siennes.reduce((n, s) => { const r = bastionFiche(s.type).des; return n + (r === 'nb' ? bastionCompteur(s) : r || 0); }, 0);
    const nb = Math.max(0, (ctx.desAttaque || 6) - (b.enceinte ? 2 : 0) - reduc), faces = garnies.length ? 8 : 6;
    if (!def) {
      const s = auHasard();
      evt.ferme = s ? s.id : '';
      evt.texte = s ? `Aucun défenseur : ${s.type} est endommagée et ferme pour le prochain tour.` : 'Aucun défenseur, et aucune installation spéciale à endommager.';
      return evt;
    }
    const des = bastionDes(nb, faces, alea);
    evt.pertes = Math.min(def, des.filter(d => d === 1).length);
    evt.texte = nb ? `${nb}d${faces} : ${des.join(', ')} — ${evt.pertes ? evt.pertes + (evt.pertes > 1 ? ' défenseurs perdus' : ' défenseur perdu') : 'aucune perte'}.` : 'Aucun dé de pertes à lancer : aucune perte.';
    if (garnies.length) evt.texte += ' Le stock de l’armurerie est épuisé.';
  }
  else if (nom === 'Criminal Hireling') evt.texte = `Pot-de-vin pour le garder : ${cent()}. Sinon il est arrêté, et son installation ferme pour le prochain tour si elle n’a plus personne.`;
  else if (nom === 'Extraordinary Opportunity') evt.texte = 'Accepter coûte 500 po et fait tirer un nouvel événement. Refuser ne coûte rien.';
  else if (nom === 'Friendly Visitors') evt.texte = `Ils paient ${cent()} pour utiliser une installation. Les ordres en cours continuent.`;
  else if (nom === 'Guest') {
    const d = bastionDe(4, alea);
    evt.texte = BASTION_INVITES[d - 1].replace('{or} po', cent());
    if (d === 3) evt.gains = 1;
    if (d === 4) evt.invite = true;
  }
  else if (nom === 'Lost Hirelings') {
    const s = auHasard();
    evt.ferme = s ? s.id : '';
    evt.texte = s ? `${s.type} perd ses employés et ferme pour le prochain tour.` : 'Aucune installation spéciale touchée.';
  }
  else if (nom === 'Magical Discovery') evt.texte = BASTION_EVENEMENTS_TEXTE[nom];
  else if (nom === 'Refugees') evt.texte = `${bastionSomme(bastionDes(2, 4, alea))} réfugiés offrent ${cent()} et restent jusqu’à trouver un foyer ou jusqu’à une attaque.`;
  else if (nom === 'Request for Aid') evt.texte = `Récompense : ${cent()}. Envoie des défenseurs et lance 1d6 chacun : à 10 ou plus, tout va bien ; sinon la moitié de la somme et un défenseur mort (à retirer à la main).`;
  else if (nom === 'Treasure') {
    const d = bastionDe(100, alea);
    evt.texte = `d100 = ${d} : ${BASTION_TRESORS.find(([max]) => d <= max)[1]}.`;
  }
  return evt;
}
/** Hantise (option Ravenloft) : 1d6 quand une installation hantee recoit un
    ordre, ou au Maintain d'un bastion qui en compte une ; sur un 1, d100. */
function bastionTirerHantise(ctx, alea) {
  if (bastionDe(6, alea) !== 1) return null;
  const d100 = bastionDe(100, alea), h = BASTION_HANTISES.find(([max]) => d100 <= max);
  const out = { nom: h[1], d100, texte: h[2] };
  if (h[1] === 'Living Dead') out.attaque = bastionDetailEvenement('Attack', 0, { ...ctx, desAttaque: 3 }, alea);
  return out;
}

/** Tout le tour, des compris, sans rien changer au bastion. */
function bastionPreparerTour(bastion, proprietaires, alea) {
  const b = bastion || {}, numero = (parseInt(b.tour) || 0) + 1;
  return bastionResumeTour(b.speciales, proprietaires, numero).map(t => {
    const siennes = (b.speciales || []).filter(s => s.proprietaire === t.proprietaire);
    const ctx = { bastion: b, siennes, numero };
    const ordres = t.ordres.map(o => {
      const opt = bastionOptions(o.installation).find(x => x.nom === o.option) || null;
      const jet = bastionJetOrdre(opt, alea);
      return { ...o, jours: opt ? opt.jours : 0, fait: opt ? opt.fait || '' : '', jet };
    });
    const evenements = t.maintain || ordres.some(o => o.fait === 'evenement') ? [bastionTirerEvenement(ctx, alea)] : [];
    const declenche = b.hantises && siennes.some(s => bastionHantee(s) && (t.maintain || ordres.some(o => o.id === s.id)));
    return { ...t, ordres, evenements, hantise: declenche ? bastionTirerHantise(ctx, alea) : null };
  });
}

/** Applique un tour prepare au bastion (relu juste avant d'ecrire) : ce qu'on
    y a change entre-temps est garde. Rend les lignes du journal, par personne. */
function bastionAppliquerTour(b, tour) {
  b.tour = (parseInt(b.tour) || 0) + 1;
  b.defenseurs = parseInt(b.defenseurs) || 0;
  const trouve = id => (b.speciales || []).find(s => s.id === id);
  const parPersonne = {};
  const attaque = evt => {
    if (evt.gardien) b.gardien = false;
    b.defenseurs = Math.max(0, b.defenseurs - (evt.pertes || 0)) + (evt.gains || 0);
    if (evt.invite) b.gardien = true;
    if (evt.ferme && trouve(evt.ferme)) trouve(evt.ferme).ferme = b.tour + 1;
    (evt.vide || []).forEach(id => { if (trouve(id)) trouve(id).garnie = false; });
  };
  (b.speciales || []).forEach(s => {
    if (s.encours && (parseInt(s.encours.fin) || 0) <= b.tour) delete s.encours;
    if (s.ferme && parseInt(s.ferme) <= b.tour) delete s.ferme;
  });
  (tour || []).forEach(t => {
    const lignes = parPersonne[t.proprietaire] = [];
    (t.encours || []).forEach(e => lignes.push(`${e.installation} : ${e.option} ${e.fin <= b.tour ? 'terminé' : `en cours (fin au tour ${e.fin})`}`));
    t.ordres.forEach(o => {
      const s = trouve(o.id);
      let suite = '';
      if (s) {
        if (o.fait === 'garnir') { s.garnie = true; suite = ' — armurerie garnie'; }
        if (o.fait === 'recruter') {
          const n = Math.max(0, Math.min(4, bastionCapacite(b.speciales) - b.defenseurs));
          b.defenseurs += n;
          suite = n ? ` — ${n} défenseur${n > 1 ? 's' : ''} de plus` : ' — plus de place pour loger des défenseurs';
        }
        if (o.fait === 'compter' && (!o.jet || o.jet.reussi)) s.nb = Math.min(bastionFiche(s.type).nb.max, bastionCompteur(s) + 1);
        const fin = b.tour + Math.ceil((o.jours || 0) / BASTION_JOURS_PAR_TOUR) - 1;
        if (fin > b.tour) { s.encours = { option: o.option, fin }; suite += ` — fin au tour ${fin}`; }
      }
      lignes.push(`${o.installation} → ${o.ordre}${o.option ? ' : ' + o.option : ''}${o.jet ? ' — ' + o.jet.texte : ''}${suite}`);
    });
    if (t.maintain) lignes.push('Maintain');
    (t.evenements || []).forEach(e => { attaque(e); lignes.push(`Événement ${e.nom} (d100 = ${e.d100}) — ${e.texte}`); });
    if (t.hantise) {
      if (t.hantise.attaque) attaque(t.hantise.attaque);
      lignes.push(`Hantise ${t.hantise.nom} (d100 = ${t.hantise.d100}) — ${t.hantise.attaque ? t.hantise.attaque.texte : t.hantise.texte}`);
    }
  });
  (b.speciales || []).forEach(s => { s.ordre = ''; delete s.option; });
  return parPersonne;
}
