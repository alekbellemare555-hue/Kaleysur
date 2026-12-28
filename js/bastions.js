/* ============================================================
   KALEYSUR — Bastions (Dungeon Master's Guide 2024)
   Faits de règles seulement : noms, niveaux, prérequis, espace, employés,
   ordres, tables de coûts et d'événements. Relus sur dnd2024.wikidot.com
   (page « Bastions »), table par table. Les descriptions des installations
   ne sont pas recopiées : chacun note ce que fait la sienne.
============================================================ */

/* Installations spéciales : [nom, niveau, prérequis, espace, employés, ordre] */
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
].map(([nom, niveau, prerequis, espace, employes, ordre]) => ({ nom, niveau, prerequis, espace, employes, ordre }));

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

/** Ordres d'un tour : par propriétaire, la liste des ordres donnés, ou
    « Maintain » si aucune de ses installations n'en a reçu (l'ordre Maintain
    vaut pour tout son bastion et déclenche un jet d'événement). */
function bastionResumeTour(speciales, proprietaires) {
  return (proprietaires || []).map(p => {
    const siennes = (speciales || []).filter(s => s.proprietaire === p);
    const ordres = siennes.filter(s => s.ordre && s.ordre !== 'Maintain').map(s => ({ installation: s.type, ordre: s.ordre }));
    return { proprietaire: p, ordres, maintain: !ordres.length };
  });
}
