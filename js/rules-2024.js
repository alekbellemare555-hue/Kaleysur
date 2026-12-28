/* ════════════════════════════════════════════════════════════
   KALEYSUR — Données de règles D&D 2024 (PHB)
   Extrait de joueurs.html : classes, sous-classes, espèces, backgrounds,
   feats, emplacements de sorts, ressources, équipement de départ.
   Chargé en script classique AVANT le script principal — les const du
   global lexical environment restent visibles par les scripts suivants.
   ════════════════════════════════════════════════════════════ */
/* ── Classes D&D 2024 — hit die + spellcasting ability ── */
const DND_CLASSES = {
  'Artificer': { de: '1d8',  sort: 'INT' },
  'Barbarian': { de: '1d12', sort: '' },
  'Bard':      { de: '1d8',  sort: 'CHA' },
  'Cleric':    { de: '1d8',  sort: 'SAG' },
  'Druid':     { de: '1d8',  sort: 'SAG' },
  'Fighter':   { de: '1d10', sort: '' },
  'Monk':      { de: '1d8',  sort: '' },
  'Paladin':   { de: '1d10', sort: 'CHA' },
  'Psion':     { de: '1d6',  sort: 'INT' },   // Unearthed Arcana 2025 (playtest)
  'Ranger':    { de: '1d10', sort: 'SAG' },
  'Rogue':     { de: '1d8',  sort: '' },
  'Sorcerer':  { de: '1d6',  sort: 'CHA' },
  'Warlock':   { de: '1d8',  sort: 'CHA' },
  'Wizard':    { de: '1d6',  sort: 'INT' },
};

/* ── Sorts préparés par niveau de classe (PHB 2024) ──
   En 2024 ce n'est plus « niveau + modificateur » mais une table fixe par classe.
   Index 0 = niveau 1. Les classes absentes ne préparent pas de sorts. */
const PREPARED_SPELLS = {
  // Lanceurs complets « standard »
  'Bard':      [4,5,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22],
  'Cleric':    [4,5,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22],
  'Druid':     [4,5,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22],
  'Psion':     [4,5,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22], // UA 2025
  'Sorcerer':  [2,4,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22],
  'Wizard':    [4,5,6,7,9,10,11,12,14,15,16,16,17,18,19,21,22,23,24,25],
  // Demi-lanceurs et pacte
  'Warlock':   [2,3,4,5,6,7,8,9,10,10,11,11,12,12,13,13,14,14,15,15],
  'Paladin':   [2,3,4,5,6,6,7,7,9,9,10,10,11,11,12,12,14,14,15,15],
  'Ranger':    [2,3,4,5,6,6,7,7,9,9,10,10,11,11,12,12,14,14,15,15],
  'Artificer': [2,3,4,5,6,6,7,7,9,9,10,10,11,11,12,12,14,14,15,15],
};

/* ── Progression des sorts mineurs ──
   PHB 2024 : les lanceurs complets en gagnent un aux niveaux 4 et 10.
   Paladin et Rodeur n'en ont pas. Le Psion suit la meme cadence depuis la
   mise a jour d'octobre 2025 (2 au niveau 1, 3 au niveau 4, 4 au niveau 10).
   L'Artificier suit la progression Tasha's, faute de table 2024 publiee. */
const CANTRIPS_KNOWN = {
  'Artificer': [2,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,5,5,5],
  'Bard':      [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
  'Cleric':    [3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5],
  'Druid':     [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
  'Paladin':   [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  'Psion':     [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
  'Ranger':    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  'Sorcerer':  [4,4,4,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6],
  'Warlock':   [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
  'Wizard':    [3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5],
};

/* ── Style de préparation des sorts (PHB 2024) ──
   La 2024 a supprimé les « sorts connus » : toutes les classes préparent des sorts.
   Ce qui change, c'est QUAND on peut les échanger — et le Magicien garde un grimoire.
     swap : 'long'  → échange à chaque repos long
            'level' → liste fixe, échange seulement en montant de niveau
     book : true    → les sorts non préparés restent accessibles (grimoire) */
const SPELL_PREP_STYLE = {
  'Artificer': { swap:'long',  book:false },
  'Cleric':    { swap:'long',  book:false },
  'Druid':     { swap:'long',  book:false },
  'Paladin':   { swap:'long',  book:false },
  'Wizard':    { swap:'long',  book:true  },   // grimoire + sorts préparés du jour
  'Bard':      { swap:'level', book:false },
  'Psion':     { swap:'level', book:false },   // UA — Psion Update (oct. 2025)
  'Ranger':    { swap:'level', book:false },
  'Sorcerer':  { swap:'level', book:false },
  'Warlock':   { swap:'level', book:false },
};

/* ── Ce qu'un lanceur doit choisir au niveau 1 ──
   Le nombre de sorts préparés vient de PREPARED_SPELLS[classe][0] ; on ne stocke
   ici que les sorts mineurs et, pour le Magicien, la taille du grimoire de départ.
   La progression complète des sorts mineurs relèvera du monteur de niveau. */
const TIERS_LANCEURS = {
  'Fighter|Eldritch Knight': { liste: 'Wizard', caract: 'INT',
    prepares: [0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13], mineurs: n => n >= 10 ? 3 : n >= 3 ? 2 : 0 },
  'Rogue|Arcane Trickster':  { liste: 'Wizard', caract: 'INT',
    prepares: [0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13], mineurs: n => n >= 10 ? 4 : n >= 3 ? 3 : 0 },
};
function tiersLanceur(classe, sousClasse) {
  return TIERS_LANCEURS[(classe || '') + '|' + (sousClasse || '')] || null;
}

const STARTING_SPELLS = {
  'Artificer': { cantrips: 2 },
  'Bard':      { cantrips: 2 },
  'Cleric':    { cantrips: 3 },
  'Druid':     { cantrips: 2 },
  'Paladin':   { cantrips: 0 },   // demi-lanceur sans sorts mineurs
  'Psion':     { cantrips: 2 },
  'Ranger':    { cantrips: 0 },   // idem — mais lanceur dès le niveau 1 en 2024
  'Sorcerer':  { cantrips: 4 },
  'Warlock':   { cantrips: 2 },
  'Wizard':    { cantrips: 3, spellbook: 6 },
};

/* ── Langues (PHB 2024) ── Commun est automatique, +2 au choix via l'origine. */
const LANGUAGES = {
  standard: ['Common Sign Language','Draconic','Dwarvish','Elvish','Giant','Gnomish','Goblin','Halfling','Orc'],
  rare:     ['Abyssal','Celestial','Deep Speech','Druidic','Infernal','Primordial','Sylvan','Thieves\' Cant','Undercommon'],
};

/* ── Outils laissés au choix par certains backgrounds ──
   La clé correspond au texte « … (choice) » de BACKGROUND_DATA.tool. */
const TOOL_CHOICES = {
  "Artisan's Tools (choice)": ["Alchemist's Supplies","Brewer's Supplies","Calligrapher's Supplies","Carpenter's Tools","Cartographer's Tools","Cobbler's Tools","Cook's Utensils","Glassblower's Tools","Jeweler's Tools","Leatherworker's Tools","Mason's Tools","Painter's Supplies","Potter's Tools","Smith's Tools","Tinker's Tools","Weaver's Tools","Woodcarver's Tools"],
  "Gaming Set (choice)":        ['Dice Set','Dragonchess Set','Playing Card Set','Three-Dragon Ante Set'],
  "Musical Instrument (choice)":['Bagpipes','Drum','Dulcimer','Flute','Horn','Lute','Lyre','Pan Flute','Shawm','Viol'],
};

/* ── Spell Slot Tables ── */
const FULL_CASTER_SLOTS = {
  1:[2,0,0,0,0,0,0,0,0], 2:[3,0,0,0,0,0,0,0,0], 3:[4,2,0,0,0,0,0,0,0],
  4:[4,3,0,0,0,0,0,0,0], 5:[4,3,2,0,0,0,0,0,0], 6:[4,3,3,0,0,0,0,0,0],
  7:[4,3,3,1,0,0,0,0,0], 8:[4,3,3,2,0,0,0,0,0], 9:[4,3,3,3,1,0,0,0,0],
  10:[4,3,3,3,2,0,0,0,0], 11:[4,3,3,3,2,1,0,0,0], 12:[4,3,3,3,2,1,0,0,0],
  13:[4,3,3,3,2,1,1,0,0], 14:[4,3,3,3,2,1,1,0,0], 15:[4,3,3,3,2,1,1,1,0],
  16:[4,3,3,3,2,1,1,1,0], 17:[4,3,3,3,2,1,1,1,1], 18:[4,3,3,3,3,1,1,1,1],
  19:[4,3,3,3,3,2,1,1,1], 20:[4,3,3,3,3,2,2,1,1]
};
/* Paladin et Rodeur. En 2024 ils lancent des sorts des le niveau 1 : c'est le
   seul ecart avec la table 2014, qui commencait au niveau 2. */
const HALF_CASTER_SLOTS = {
  1:[2,0,0,0,0,0,0,0,0], 2:[2,0,0,0,0,0,0,0,0], 3:[3,0,0,0,0,0,0,0,0],
  4:[3,0,0,0,0,0,0,0,0], 5:[4,2,0,0,0,0,0,0,0], 6:[4,2,0,0,0,0,0,0,0],
  7:[4,3,0,0,0,0,0,0,0], 8:[4,3,0,0,0,0,0,0,0], 9:[4,3,2,0,0,0,0,0,0],
  10:[4,3,2,0,0,0,0,0,0], 11:[4,3,3,0,0,0,0,0,0], 12:[4,3,3,0,0,0,0,0,0],
  13:[4,3,3,1,0,0,0,0,0], 14:[4,3,3,1,0,0,0,0,0], 15:[4,3,3,2,0,0,0,0,0],
  16:[4,3,3,2,0,0,0,0,0], 17:[4,3,3,3,1,0,0,0,0], 18:[4,3,3,3,1,0,0,0,0],
  19:[4,3,3,3,2,0,0,0,0], 20:[4,3,3,3,2,0,0,0,0]
};
/* Chevalier Occulte et Filou Arcanique. Identique en 2014 et en 2024.
   A ne pas confondre avec leur apport au multiclassement, qui est le tiers du
   niveau arrondi a l'inferieur : les deux ne donnent pas le meme resultat. */
const THIRD_CASTER_SLOTS = {
  1:[0,0,0,0,0,0,0,0,0], 2:[0,0,0,0,0,0,0,0,0], 3:[2,0,0,0,0,0,0,0,0],
  4:[3,0,0,0,0,0,0,0,0], 5:[3,0,0,0,0,0,0,0,0], 6:[3,0,0,0,0,0,0,0,0],
  7:[4,2,0,0,0,0,0,0,0], 8:[4,2,0,0,0,0,0,0,0], 9:[4,2,0,0,0,0,0,0,0],
  10:[4,3,0,0,0,0,0,0,0], 11:[4,3,0,0,0,0,0,0,0], 12:[4,3,0,0,0,0,0,0,0],
  13:[4,3,2,0,0,0,0,0,0], 14:[4,3,2,0,0,0,0,0,0], 15:[4,3,2,0,0,0,0,0,0],
  16:[4,3,3,0,0,0,0,0,0], 17:[4,3,3,0,0,0,0,0,0], 18:[4,3,3,0,0,0,0,0,0],
  19:[4,3,3,1,0,0,0,0,0], 20:[4,3,3,1,0,0,0,0,0]
};
const WARLOCK_SLOTS = {
  1:[1,0,0,0,0,0,0,0,0], 2:[2,0,0,0,0,0,0,0,0], 3:[0,2,0,0,0,0,0,0,0],
  4:[0,2,0,0,0,0,0,0,0], 5:[0,0,2,0,0,0,0,0,0], 6:[0,0,2,0,0,0,0,0,0],
  7:[0,0,0,2,0,0,0,0,0], 8:[0,0,0,2,0,0,0,0,0], 9:[0,0,0,0,2,0,0,0,0],
  10:[0,0,0,0,2,0,0,0,0], 11:[0,0,0,0,3,0,0,0,0], 12:[0,0,0,0,3,0,0,0,0],
  13:[0,0,0,0,3,0,0,0,0], 14:[0,0,0,0,3,0,0,0,0], 15:[0,0,0,0,3,0,0,0,0],
  16:[0,0,0,0,3,0,0,0,0], 17:[0,0,0,0,4,0,0,0,0], 18:[0,0,0,0,4,0,0,0,0],
  19:[0,0,0,0,4,0,0,0,0], 20:[0,0,0,0,4,0,0,0,0]
};
const ARTIFICER_SLOTS = {
  1:[2,0,0,0,0,0,0,0,0], 2:[2,0,0,0,0,0,0,0,0], 3:[3,0,0,0,0,0,0,0,0],
  4:[3,0,0,0,0,0,0,0,0], 5:[4,2,0,0,0,0,0,0,0], 6:[4,2,0,0,0,0,0,0,0],
  7:[4,3,0,0,0,0,0,0,0], 8:[4,3,0,0,0,0,0,0,0], 9:[4,3,2,0,0,0,0,0,0],
  10:[4,3,2,0,0,0,0,0,0], 11:[4,3,3,0,0,0,0,0,0], 12:[4,3,3,0,0,0,0,0,0],
  13:[4,3,3,1,0,0,0,0,0], 14:[4,3,3,1,0,0,0,0,0], 15:[4,3,3,2,0,0,0,0,0],
  16:[4,3,3,2,0,0,0,0,0], 17:[4,3,3,3,1,0,0,0,0], 18:[4,3,3,3,1,0,0,0,0],
  19:[4,3,3,3,2,0,0,0,0], 20:[4,3,3,3,2,0,0,0,0]
};

/* ════════════════════════════════════════════════════════════
   MULTICLASS SPELL SLOTS  (PHB 5e / 2024 combined table)
   ════════════════════════════════════════════════════════════ */
const MULTICLASS_SLOTS = {
  1:[2,0,0,0,0,0,0,0,0], 2:[3,0,0,0,0,0,0,0,0], 3:[4,2,0,0,0,0,0,0,0],
  4:[4,3,0,0,0,0,0,0,0], 5:[4,3,2,0,0,0,0,0,0], 6:[4,3,3,0,0,0,0,0,0],
  7:[4,3,3,1,0,0,0,0,0], 8:[4,3,3,2,0,0,0,0,0], 9:[4,3,3,3,1,0,0,0,0],
  10:[4,3,3,3,2,0,0,0,0],11:[4,3,3,3,2,1,0,0,0],12:[4,3,3,3,2,1,0,0,0],
  13:[4,3,3,3,2,1,1,0,0],14:[4,3,3,3,2,1,1,0,0],15:[4,3,3,3,2,1,1,1,0],
  16:[4,3,3,3,2,1,1,1,0],17:[4,3,3,3,2,1,1,1,1],18:[4,3,3,3,3,1,1,1,1],
  19:[4,3,3,3,3,2,1,1,1],20:[4,3,3,3,3,2,2,1,1]
};

/* ════════════════════════════════════════════════════════════
   QUI LANCE QUOI — source unique
   Trois ecrans decidaient chacun de leur cote, avec trois listes recopiees, et
   elles avaient divergé sur le Psion. Tout passe par ici desormais.
   ════════════════════════════════════════════════════════════ */

/* Qui lance quoi, en une table. Regroupee en un seul objet plutot qu'en
   plusieurs tableaux : le harnais de smoke-tests extrait les litteraux par
   appariement d'accolades et ne sait pas lire un tableau isole — la table
   serait alors recopiee dans les tests, ce qui ramenerait l'ecart qu'on vient
   de supprimer. */
const LANCEURS = {
  complet:    ['Bard', 'Cleric', 'Druid', 'Psion', 'Sorcerer', 'Wizard'],
  demi:       ['Paladin', 'Ranger'],
  pacte:      ['Warlock'],
  artificier: ['Artificer'],
  /* Ces sous-classes rendent lanceuse une classe qui ne l'est pas. */
  tiers:      { Fighter: ['Eldritch Knight'], Rogue: ['Arcane Trickster'] },
};

/** 'complet' | 'demi' | 'tiers' | 'pacte' | 'artificier' | null */
function typeLanceur(classe, sousClasse) {
  if (!classe) return null;
  for (const type of ['pacte', 'artificier', 'complet', 'demi']) {
    if (LANCEURS[type].includes(classe)) return type;
  }
  if ((LANCEURS.tiers[classe] || []).includes(sousClasse)) return 'tiers';
  return null;
}

/** La table de la classe elle-meme, pour un personnage qui n'a qu'elle. */
function emplacementsClasse(classe, sousClasse, niveau) {
  const n = Math.max(1, Math.min(20, parseInt(niveau, 10) || 1));
  switch (typeLanceur(classe, sousClasse)) {
    case 'complet':    return FULL_CASTER_SLOTS[n];
    case 'demi':       return HALF_CASTER_SLOTS[n];
    case 'tiers':      return THIRD_CASTER_SLOTS[n];
    case 'pacte':      return WARLOCK_SLOTS[n];
    case 'artificier': return ARTIFICER_SLOTS[n];
    default:           return null;
  }
}

/** Niveau de lanceur effectif pour la table multiclasse.
    2024 : Paladin et Rodeur comptent pour la moitie ARRONDIE AU SUPERIEUR. */
function niveauLanceurEffectif(classes) {
  let eff = 0;
  for (const cl of classes || []) {
    const n = parseInt(cl.niveau, 10) || 0;
    if (n <= 0) continue;
    switch (typeLanceur(cl.classe, cl.sousClasse)) {
      case 'complet':    eff += n; break;
      case 'demi':       eff += Math.ceil(n / 2); break;
      case 'artificier': eff += Math.ceil(n / 2); break;
      case 'tiers':      eff += Math.floor(n / 3); break;
      /* La Magie de Pacte ne se combine pas : elle s'affiche a part. */
    }
  }
  return eff;
}

/** Les emplacements d'un personnage, mono ou multiclasse.
    Un seul lanceur non-occultiste utilise SA table de classe, pas la table
    multiclasse : pour un demi-lanceur les deux coincident, mais pour un
    tiers-lanceur elles divergent nettement. */
function emplacementsPersonnage(classes) {
  const lanceurs = (classes || []).filter(cl =>
    (parseInt(cl.niveau, 10) || 0) > 0 && typeLanceur(cl.classe, cl.sousClasse));
  const horsPacte = lanceurs.filter(cl => typeLanceur(cl.classe, cl.sousClasse) !== 'pacte');
  if (!horsPacte.length) return null;
  if (horsPacte.length === 1) {
    const cl = horsPacte[0];
    return emplacementsClasse(cl.classe, cl.sousClasse, cl.niveau);
  }
  const eff = niveauLanceurEffectif(horsPacte);
  return eff > 0 ? (MULTICLASS_SLOTS[Math.min(eff, 20)] || null) : null;
}

/* ════════════════════════════════════════════════════════════
   D&D 2024 CLASS DATA  (PHB, base classes)
   Each feature: { name, desc, type }
   type: 'feature' | 'asi' | 'subclass' | 'epic'
   ════════════════════════════════════════════════════════════ */
/* ── Équipement de départ 2024 (PHB) — utilisé par l'assistant de création et le compendium ── */
/* ── Armes et armures de départ ──
   Sert à dériver la CA et les lignes d'attaque à la création du personnage.
   Les clés correspondent exactement aux `name` de STARTING_EQUIP.
   `mode`/`baseAC` alimentent c.armorConfig (voir calcAndSetAC dans joueurs.html). */
const STARTING_ARMOR = {
  'Leather Armor':          { mode:'light',  baseAC:11, armorName:'Leather' },
  'Studded Leather Armor':  { mode:'light',  baseAC:12, armorName:'Studded Leather' },
  'Chain Shirt':            { mode:'medium', baseAC:13, armorName:'Chain Shirt' },
  'Chain Mail':             { mode:'heavy',  baseAC:16, armorName:'Chain Mail' },
};

/* dmg = dé de base, abil = 'for' | 'dex', finesse = le joueur prend le meilleur des deux */
/* `cat` et `light` ne sont pas decoratifs : depuis que le Roublard et le Moine
   ont une maitrise conditionnelle — « Martial weapons that have the Finesse or
   Light property » — c'est la seule facon de repondre a la question. Sans eux,
   isProficientWith ne saurait pas si l'arme en main est concernee.
   La Serpe n'a pas Finesse en 2024 : elle est Simple, Legere, 1d4 tranchant. */
const STARTING_WEAPONS = {
  'Dagger':         { dmg:'1d4',  type:'piercing',    abil:'for', cat:'simple',  finesse:true, light:true },
  'Flail':          { dmg:'1d8',  type:'bludgeoning', abil:'for', cat:'martial' },
  'Greataxe':       { dmg:'1d12', type:'slashing',    abil:'for', cat:'martial' },
  'Greatsword':     { dmg:'2d6',  type:'slashing',    abil:'for', cat:'martial' },
  'Handaxe':        { dmg:'1d6',  type:'slashing',    abil:'for', cat:'simple',  light:true },
  'Javelin':        { dmg:'1d6',  type:'piercing',    abil:'for', cat:'simple' },
  'Light Crossbow': { dmg:'1d8',  type:'piercing',    abil:'dex', cat:'simple' },
  'Longbow':        { dmg:'1d8',  type:'piercing',    abil:'dex', cat:'martial' },
  'Longsword':      { dmg:'1d8',  type:'slashing',    abil:'for', cat:'martial' },
  'Mace':           { dmg:'1d6',  type:'bludgeoning', abil:'for', cat:'simple' },
  'Quarterstaff':   { dmg:'1d6',  type:'bludgeoning', abil:'for', cat:'simple' },
  'Scimitar':       { dmg:'1d6',  type:'slashing',    abil:'for', cat:'martial', finesse:true, light:true },
  'Shortbow':       { dmg:'1d6',  type:'piercing',    abil:'dex', cat:'simple' },
  'Shortsword':     { dmg:'1d6',  type:'piercing',    abil:'for', cat:'martial', finesse:true, light:true },
  'Sickle':         { dmg:'1d4',  type:'slashing',    abil:'for', cat:'simple',  light:true },
  'Spear':          { dmg:'1d6',  type:'piercing',    abil:'for', cat:'simple' },
};

const STARTING_EQUIP = {
  Artificer: [
    { label:'Option A', gold:8, items:[{qty:1,name:'Studded Leather Armor'},{qty:1,name:'Dagger'},{qty:1,name:'Light Crossbow'},{qty:20,name:'Bolt'},{qty:1,name:"Thieves' Tools"},{qty:1,name:"Artisan's Tools or Instrument"},{qty:1,name:"Dungeoneer's Pack"}] },
    { label:'Option B — Or uniquement', gold:100, items:[] }
  ],
  Barbarian: [
    { label:'Option A', gold:15, items:[{qty:1,name:'Greataxe'},{qty:4,name:'Handaxe'},{qty:1,name:"Explorer's Pack"}] },
    { label:'Option B — Or uniquement', gold:75, items:[] }
  ],
  Bard: [
    { label:'Option A', gold:19, items:[{qty:1,name:'Leather Armor'},{qty:2,name:'Dagger'},{qty:1,name:'Musical Instrument'},{qty:1,name:"Entertainer's Pack"}] },
    { label:'Option B — Or uniquement', gold:90, items:[] }
  ],
  Cleric: [
    { label:'Option A', gold:7, items:[{qty:1,name:'Chain Shirt'},{qty:1,name:'Shield'},{qty:1,name:'Mace'},{qty:1,name:'Holy Symbol'},{qty:1,name:"Priest's Pack"}] },
    { label:'Option B — Or uniquement', gold:110, items:[] }
  ],
  Druid: [
    { label:'Option A', gold:9, items:[{qty:1,name:'Leather Armor'},{qty:1,name:'Shield'},{qty:1,name:'Sickle'},{qty:1,name:'Druidic Focus (Quarterstaff)'},{qty:1,name:"Explorer's Pack"},{qty:1,name:'Herbalism Kit'}] },
    { label:'Option B — Or uniquement', gold:50, items:[] }
  ],
  Fighter: [
    { label:'Option A', gold:4, items:[{qty:1,name:'Chain Mail'},{qty:1,name:'Greatsword'},{qty:1,name:'Flail'},{qty:8,name:'Javelin'},{qty:1,name:"Dungeoneer's Pack"}] },
    { label:'Option B', gold:11, items:[{qty:1,name:'Studded Leather Armor'},{qty:1,name:'Scimitar'},{qty:1,name:'Shortsword'},{qty:1,name:'Longbow'},{qty:20,name:'Arrow'},{qty:1,name:'Quiver'},{qty:1,name:"Dungeoneer's Pack"}] },
    { label:'Option C — Or uniquement', gold:155, items:[] }
  ],
  Monk: [
    { label:'Option A', gold:11, items:[{qty:1,name:'Spear'},{qty:5,name:'Dagger'},{qty:1,name:"Artisan's Tools or Instrument"},{qty:1,name:"Explorer's Pack"}] },
    { label:'Option B — Or uniquement', gold:50, items:[] }
  ],
  Paladin: [
    { label:'Option A', gold:9, items:[{qty:1,name:'Chain Mail'},{qty:1,name:'Shield'},{qty:1,name:'Longsword'},{qty:6,name:'Javelin'},{qty:1,name:'Holy Symbol'},{qty:1,name:"Priest's Pack"}] },
    { label:'Option B — Or uniquement', gold:150, items:[] }
  ],
  Psion: [
    { label:'Option A', gold:6, items:[{qty:1,name:'Spear'},{qty:2,name:'Dagger'},{qty:1,name:'Light Crossbow'},{qty:20,name:'Bolt'},{qty:1,name:'Case'},{qty:1,name:"Dungeoneer's Pack"}] },
    { label:'Option B — Or uniquement', gold:50, items:[] }
  ],
  Ranger: [
    { label:'Option A', gold:7, items:[{qty:1,name:'Studded Leather Armor'},{qty:1,name:'Scimitar'},{qty:1,name:'Shortsword'},{qty:1,name:'Longbow'},{qty:20,name:'Arrow'},{qty:1,name:'Quiver'},{qty:1,name:'Druidic Focus (sprig of mistletoe)'},{qty:1,name:"Explorer's Pack"}] },
    { label:'Option B — Or uniquement', gold:150, items:[] }
  ],
  Rogue: [
    { label:'Option A', gold:8, items:[{qty:1,name:'Leather Armor'},{qty:2,name:'Dagger'},{qty:1,name:'Shortsword'},{qty:1,name:'Shortbow'},{qty:20,name:'Arrow'},{qty:1,name:'Quiver'},{qty:1,name:"Thieves' Tools"},{qty:1,name:"Burglar's Pack"}] },
    { label:'Option B — Or uniquement', gold:100, items:[] }
  ],
  Sorcerer: [
    { label:'Option A', gold:28, items:[{qty:1,name:'Spear'},{qty:2,name:'Dagger'},{qty:1,name:'Arcane Focus (crystal)'},{qty:1,name:"Dungeoneer's Pack"}] },
    { label:'Option B — Or uniquement', gold:50, items:[] }
  ],
  Warlock: [
    { label:'Option A', gold:15, items:[{qty:1,name:'Leather Armor'},{qty:1,name:'Sickle'},{qty:2,name:'Dagger'},{qty:1,name:'Arcane Focus (orb)'},{qty:1,name:'Book (occult lore)'},{qty:1,name:"Scholar's Pack"}] },
    { label:'Option B — Or uniquement', gold:100, items:[] }
  ],
  Wizard: [
    { label:'Option A', gold:5, items:[{qty:2,name:'Dagger'},{qty:1,name:'Arcane Focus (Quarterstaff)'},{qty:1,name:'Robe'},{qty:1,name:'Spellbook'},{qty:1,name:"Scholar's Pack"}] },
    { label:'Option B — Or uniquement', gold:55, items:[] }
  ]
};

/* ════════════════════════════════════════════════════════════
   D&D 2024 GENERAL FEATS (PHB) — disponibles aux niveaux 4/8/12/16
   (et 19 pour certaines classes) en remplacement d'un ASI.
   Un feat marqué asi:true donne aussi +1 dans une caractéristique.
   ════════════════════════════════════════════════════════════ */
const GENERAL_FEATS = {
  'Ability Score Improvement': { asi:false, prereq:'', desc:"Increase one ability score by 2, or two ability scores by 1 each (max 20). Can be taken multiple times." },
  'Actor':              { asi:true, abil:'CHA', prereq:'CHA 13+', desc:"While disguised as a real or fictional person, you have Advantage on CHA (Deception or Performance) checks to pass as that person. You can mimic the sounds of other creatures, speech included; a listener sees through it with a WIS (Insight) check against DC 8 + your CHA modifier + Proficiency Bonus." },
  'Athlete':            { asi:true, abil:'FOR or DEX', prereq:'STR or DEX 13+', desc:"You gain a Climb Speed equal to your Speed. Standing up from Prone costs only 5 ft of movement, and you can make a running Long or High Jump after moving only 5 ft." },
  'Charger':            { asi:true, abil:'FOR or DEX', prereq:'STR or DEX 13+', desc:"When you take the Dash action, your Speed increases by 10 ft for it. Once per turn, if you move 10+ ft straight toward a target right before hitting it with a melee attack of the Attack action, either deal 1d8 more damage or push it up to 10 ft (no more than one size larger than you)." },
  'Chef':               { asi:true, abil:'CON or SAG', prereq:'', desc:"Proficiency with Cook's Utensils. Short Rest: cook for up to 4 + Proficiency Bonus creatures; each one that spends Hit Dice regains 1d8 more HP. With 1 hour of work or on a Long Rest, make treats equal to your Proficiency Bonus (they last 8 hours): a Bonus Action to eat one gives Temporary HP equal to your Proficiency Bonus." },
  'Crossbow Expert':    { asi:true, abil:'DEX', prereq:'DEX 13+', desc:"You ignore the Loading property of crossbows and can load one without a free hand. Being within 5 ft of an enemy doesn't impose Disadvantage on your crossbow attacks. The extra attack of the Light property adds your ability modifier to its damage when made with a Light crossbow." },
  'Crusher':            { asi:true, abil:'FOR or CON', prereq:'', desc:"Once per turn when you hit with an attack that deals Bludgeoning damage, move the target 5 ft (no more than one size larger than you). When you score a Critical Hit that deals Bludgeoning damage, attacks against the target have Advantage until the start of your next turn." },
  'Defensive Duelist':  { asi:true, abil:'DEX', prereq:'DEX 13+', desc:"While holding a Finesse weapon, take a Reaction when a melee attack hits you: add your Proficiency Bonus to your AC against melee attacks, that one included, until the start of your next turn." },
  'Dual Wielder':       { asi:true, abil:'FOR or DEX', prereq:'STR or DEX 13+', desc:"When you take the Attack action and attack with a Light weapon, you can make one extra attack as a Bonus Action with a different Melee weapon that isn't Two-Handed, Light or not. Its damage doesn't include your ability modifier unless negative. You can draw or stow two such weapons when you could handle only one." },
  'Durable':            { asi:true, abil:'CON', prereq:'', desc:"You have Advantage on Death Saving Throws. As a Bonus Action, you can spend one Hit Die, roll it, and regain that many Hit Points." },
  'Elemental Adept':    { asi:true, abil:'INT, SAG or CHA', prereq:'Spellcasting/Pact Magic', desc:"Choose a damage type (Acid, Cold, Fire, Lightning, Thunder). Your spells ignore Resistance to it and treat any 1 on their damage dice of that type as a 2. Can be taken again with another type." },
  'Fey-Touched':        { asi:true, abil:'INT, SAG or CHA', prereq:'', desc:"Learn Misty Step and one level-1 Divination or Enchantment spell. Cast each once per Long Rest without a slot, or with slots." },
  'Grappler':           { asi:true, abil:'FOR or DEX', prereq:'STR or DEX 13+', desc:"Once per turn, when you hit with an Unarmed Strike as part of the Attack action, you can both deal damage and Grapple. You have Advantage on attacks against a creature you're grappling, and moving one of your size or smaller costs no extra movement." },
  'Great Weapon Master':{ asi:true, abil:'FOR', prereq:'STR 13+', desc:"When you hit with a Heavy weapon as part of the Attack action on your turn, add your Proficiency Bonus to the damage. Right after you score a Critical Hit or reduce a creature to 0 HP with a Melee weapon, you can make one attack with the same weapon as a Bonus Action." },
  'Heavily Armored':    { asi:true, abil:'FOR or CON', prereq:'Medium armor training', desc:"You gain training with Heavy armor." },
  'Heavy Armor Master': { asi:true, abil:'FOR or CON', prereq:'Heavy armor training', desc:"When an attack hits you while you're wearing Heavy armor, its Bludgeoning, Piercing and Slashing damage is reduced by your Proficiency Bonus." },
  'Inspiring Leader':   { asi:true, abil:'SAG or CHA', prereq:'WIS or CHA 13+', desc:"When you finish a Short or Long Rest, up to six allies within 30 ft who witness your performance (you can be one of them) gain Temporary HP equal to your character level + the modifier of the ability you increased with this feat." },
  'Keen Mind':          { asi:true, abil:'INT', prereq:'INT 13+', desc:"Choose Arcana, History, Investigation, Nature or Religion: you gain proficiency in it, or Expertise if you were already proficient. You can take the Study action as a Bonus Action." },
  'Lightly Armored':    { asi:true, abil:'FOR or DEX', prereq:'', desc:"You gain training with Light armor and Shields." },
  'Mage Slayer':        { asi:true, abil:'FOR or DEX', prereq:'', desc:"When you damage a creature that is concentrating, it has Disadvantage on the save to maintain Concentration. When you fail an INT, WIS or CHA save, you can succeed instead — once per Short or Long Rest." },
  'Martial Weapon Training': { asi:true, abil:'FOR or DEX', prereq:'', desc:"Gain proficiency with Martial weapons." },
  'Medium Armor Master':{ asi:true, abil:'FOR or DEX', prereq:'Medium armor training', desc:"While wearing Medium armor, you can add up to 3 (instead of 2) to your AC from DEX if your DEX is 16 or higher." },
  'Moderately Armored': { asi:true, abil:'FOR or DEX', prereq:'Light armor training', desc:"You gain training with Medium armor." },
  'Mounted Combatant':  { asi:true, abil:'FOR, DEX or SAG', prereq:'', desc:"While mounted, you have Advantage on attacks against unmounted creatures within 5 ft of your mount that are at least one size smaller than it. While you ride it, your mount takes no damage on a successful DEX save for half damage, and half on a failure. You can make an attack that hits your mount hit you instead. None of this works while Incapacitated." },
  'Observant':          { asi:true, abil:'INT or SAG', prereq:'INT or WIS 13+', desc:"Choose Insight, Investigation or Perception: you gain proficiency in it, or Expertise if you were already proficient. You can take the Search action as a Bonus Action." },
  'Piercer':            { asi:true, abil:'FOR or DEX', prereq:'', desc:"Once per turn when you hit with an attack that deals Piercing damage, you can reroll one of its damage dice and must use the new roll. When you score a Critical Hit that deals Piercing damage, roll one additional damage die." },
  'Poisoner':           { asi:true, abil:'DEX or INT', prereq:'', desc:"Your Poison damage ignores Resistance. Proficiency with the Poisoner's Kit: 1 hour of work and 50 GP make doses equal to your Proficiency Bonus. Bonus Action to coat a weapon or piece of ammunition for 1 minute or until it deals damage: the target makes a CON save (DC 8 + the modifier of the ability this feat increased + Proficiency Bonus) or takes 2d8 Poison damage and is Poisoned until the end of your next turn." },
  'Polearm Master':     { asi:true, abil:'FOR or DEX', prereq:'STR or DEX 13+', desc:"Applies to a Quarterstaff, a Spear, or a weapon with both Heavy and Reach. Right after attacking with one as part of the Attack action, Bonus Action: a melee attack with its other end (1d4 Bludgeoning). While holding one, Reaction: a melee attack against a creature that enters your reach with it." },
  'Resilient':          { asi:true, abil:'choice', prereq:'', desc:"Choose an ability whose saving throws you aren't proficient in: increase it by 1 and gain proficiency in its saving throws." },
  'Ritual Caster':      { asi:true, abil:'INT, SAG or CHA', prereq:'INT, WIS or CHA 13+', desc:"Choose level 1 Ritual spells equal to your Proficiency Bonus (one more each time it goes up): they are always prepared, and you can cast them with your slots. Once per Long Rest, you can cast a prepared Ritual spell with its normal casting time, without a slot." },
  'Sentinel':           { asi:true, abil:'FOR or DEX', prereq:'STR or DEX 13+', desc:"Right after a creature within 5 ft of you takes the Disengage action or hits a target other than you, you can make an Opportunity Attack against it. A creature you hit with an Opportunity Attack has a Speed of 0 for the rest of the turn." },
  'Sharpshooter':       { asi:true, abil:'DEX', prereq:'DEX 13+', desc:"With Ranged weapons: your attacks ignore Half and Three-Quarters Cover, long range doesn't impose Disadvantage, and neither does being within 5 ft of an enemy." },
  'Shield Master':      { asi:true, abil:'FOR', prereq:'Shield training', desc:"Once per turn, when you hit a creature within 5 ft with a Melee weapon as part of the Attack action, you can bash it with your Shield: STR save (DC 8 + your STR modifier + Proficiency Bonus) or it is pushed 5 ft or falls Prone, your choice. While holding a Shield, Reaction: take no damage when you succeed on a DEX save for half damage." },
  'Skulker':            { asi:true, abil:'DEX', prereq:'DEX 13+', desc:"You have Blindsight out to 10 ft. You have Advantage on DEX (Stealth) checks to Hide during combat. Missing with an attack while hidden doesn't reveal your location." },
  'Slasher':            { asi:true, abil:'FOR or DEX', prereq:'', desc:"Once per turn when you hit with an attack that deals Slashing damage, you can reduce the target's Speed by 10 ft until the start of your next turn. When you score a Critical Hit that deals Slashing damage, the target has Disadvantage on attacks until the start of your next turn." },
  'Speedy':             { asi:true, abil:'DEX or CON', prereq:'DEX or CON 13+', desc:"Your Speed increases by 10 ft. When you Dash, Difficult Terrain costs you no extra movement for the rest of the turn. Opportunity Attacks against you have Disadvantage." },
  'Spell Sniper':       { asi:true, abil:'INT, SAG or CHA', prereq:'Spellcasting/Pact Magic', desc:"Your spell attacks ignore Half and Three-Quarters Cover, and being within 5 ft of an enemy doesn't impose Disadvantage on them. Spells that need an attack roll and have a range of 10+ ft gain 60 ft of range." },
  'Shadow-Touched':     { asi:true, abil:'INT, SAG or CHA', prereq:'', desc:"Learn Invisibility and one level-1 Illusion or Necromancy spell. Cast each once per Long Rest without a slot, or with slots." },
  'Telekinetic':        { asi:true, abil:'INT, SAG or CHA', prereq:'', desc:"Learn Mage Hand: cast it without Verbal or Somatic components, make the hand Invisible if you like, and add 30 ft to its range. Bonus Action: shove a creature you can see within 30 ft — STR save (DC 8 + the modifier of the ability this feat increased + Proficiency Bonus) or it moves 5 ft toward or away from you." },
  'Telepathic':         { asi:true, abil:'INT, SAG or CHA', prereq:'', desc:"Speak telepathically to any creature you can see within 60 ft, in a language you know; it understands only if it knows that language, and can't answer this way. You always have Detect Thoughts prepared — cast it once per Long Rest without a slot or components, or with slots." },
  'War Caster':         { asi:true, abil:'INT, SAG or CHA', prereq:'Spellcasting/Pact Magic', desc:"Advantage on CON saves to maintain Concentration. Perform Somatic components with weapons or a Shield in hand. When a creature leaves your reach, you can take a Reaction to cast a spell at it instead of an Opportunity Attack (casting time of one action, targeting only that creature)." },
  'Weapon Master':      { asi:true, abil:'FOR or DEX', prereq:'', desc:"You gain the Mastery property for one kind of weapon you're proficient with; you can change it on a Long Rest." },
  /* ── Arcana Unleashed (2026) ──
     Les huit « Adept » couvrent les huit ecoles de magie : memes sorts
     toujours prepares, effet propre a l'ecole. Les quatre dons de familier
     prolongent Familiar Friend. */
  'Abjuration Adept':   { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Spellcasting/Pact Magic', desc:"Always have Shield, Lesser Restoration, Protection from Energy, Banishment and Mass Cure Wounds prepared as your slots allow. When you cast an Abjuration spell with a slot, you or a creature within 30 ft gains Temp HP equal to twice the slot level." },
  'Conjuration Adept':  { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Spellcasting/Pact Magic', desc:"Always have Entangle, Misty Step, Conjure Animals, Dimension Door and Conjure Elemental prepared as your slots allow. Add the feat's ability modifier to CON saves to maintain Concentration on a Conjuration spell." },
  'Divination Adept':   { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Spellcasting/Pact Magic', desc:"Always have Detect Evil and Good, Mind Spike, Clairvoyance, Divination and Scrying prepared as your slots allow. Reaction: give a creature within 60 ft Advantage or Disadvantage on a D20 Test — once per Long Rest, and regained whenever you cast a Divination spell with a slot." },
  'Enchantment Adept':  { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Spellcasting/Pact Magic', desc:"Always have Dissonant Whispers, Enthrall, Hold Person, Dominate Beast and Modify Memory prepared as your slots allow. You can cast Enchantment spells with no components, except costed or consumed Material components." },
  'Evocation Adept':    { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Spellcasting/Pact Magic', desc:"Always have Chromatic Orb, Shatter, Fireball, Vitriolic Sphere and Wall of Force prepared as your slots allow. Once per turn when an Evocation spell deals damage, expend up to two Hit Point Dice and add the roll to one damage roll." },
  'Illusion Adept':     { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Spellcasting/Pact Magic', desc:"Always have Silent Image, Phantasmal Force, Major Image, Hallucinatory Terrain and Seeming prepared as your slots allow. You can cast Illusion spells with no components (except costed or consumed ones), and creatures have Disadvantage on Investigation checks to see through your illusions." },
  'Necromancy Adept':   { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Spellcasting/Pact Magic', desc:"Always have Inflict Wounds, Ray of Enfeeblement, Vampiric Touch, Blight and Raise Dead prepared as your slots allow. When you cast a Necromancy spell with a slot, expend up to two Hit Point Dice and regain HP equal to the roll plus the slot level." },
  'Transmutation Adept':{ asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Spellcasting/Pact Magic', desc:"Always have Jump, Spider Climb, Slow, Polymorph and Animate Objects prepared as your slots allow. On your turn, casting a Transmutation spell with a slot increases your Speed by 5 ft per slot level until the end of the turn." },
  'Elemental Familiar': { asi:true, abil:'choice', prereq:'Level 4+, Familiar Friend', desc:"Imbue your familiar with Acid, Cold, Fire, Lightning or Thunder: it gains Resistance to that type, and as a Bonus Action it can burst — DEX save in a 5-ft Emanation or 2d4 damage and Prone (Medium or smaller)." },
  'Otherworldly Familiar':{ asi:true, abil:'choice', prereq:'Level 4+, Familiar Friend', desc:"Your familiar gains Resistance to Necrotic, Poison, Psychic, Radiant or Thunder damage (your choice), and can move through creatures and objects as Difficult Terrain." },
  'Soothing Familiar':  { asi:true, abil:'choice', prereq:'Level 4+, Familiar Friend', desc:"While your familiar is within 120 ft, allies in a 5-ft Emanation around it treat a 1 or 2 as a 3 on any die rolled to restore Hit Points." },
  'Warlike Familiar':   { asi:true, abil:'choice', prereq:'Level 4+, Familiar Friend', desc:"You always have Battle Familiar prepared and can cast it once per Long Rest without a slot. Reaction: your battle familiar adds your Proficiency Bonus to the AC of a creature within 5 ft of it against one attack." },
  'Magic Connoisseur':  { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Magic Initiate', desc:"Choose a level-1 and a level-2 spell from your Magic Initiate list: they are always prepared and each can be cast once per Long Rest without a slot. You can swap one of them whenever you gain a level." },
  'Spell Resistant':    { asi:true, abil:'DEX or CON', prereq:'Level 4+', desc:"Resistance to Necrotic, Psychic, Radiant or Thunder damage (your choice). When you would fail a save against a spell or magical effect, add 1d6 to the roll (PB times per Long Rest)." },
  'Spell Subterfuge':   { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Spellcasting/Pact Magic', desc:"After casting a spell with the Magic action using a slot, take both Dash and Hide as one Bonus Action (the feat's ability modifier, times per Long Rest). Casting with a Verbal component or a spell attack doesn't end your Invisible condition if you end your turn with Three-Quarters or Total Cover." },
  'Skill Expert':       { asi:true, abil:'choice', prereq:'Level 4+', desc:"Gain proficiency in one skill, and Expertise in one skill you are proficient in." },

  /* ── Forgotten Realms: Heroes of Faerûn ── */
  'Cold Caster':        { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+', desc:"Learn Ray of Frost (or another Wizard cantrip if you know it). Once per turn when your attack roll deals Cold damage, the target subtracts 1d4 from its next save before the end of your next turn." },
  'Dragonscarred':      { asi:true, abil:'CON or CHA', prereq:'Level 4+, Cult of the Dragon Initiate', desc:"Resistance to Acid, Cold, Fire, Lightning or Poison damage (choose once). When you deal damage with the Attack or Magic action, you can use Dragon's Terror as a Bonus Action that turn." },
  'Enclave Magic':      { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Emerald Enclave Fledgling', desc:"Advantage on Influence checks with Beasts. Beast Sense is always prepared, castable once per Long Rest without a slot or Concentration." },
  'Fairy Trickster':    { asi:true, abil:'DEX or CHA', prereq:'Level 4+', desc:"When you Disengage, Difficult Terrain costs you nothing extra that turn. When you hit (PB times per Long Rest), the target makes a WIS save (DC 8 + the feat's ability + PB) or has Disadvantage on saves until the end of your next turn." },
  'Genie Magic':        { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+', desc:"Magic action, once per Long Rest: cast any level-1 Sorcerer spell that takes an action, as if with a level-2 slot from level 11 and a level-3 slot from level 17." },
  'Harper Teamwork':    { asi:true, abil:'DEX or CHA', prereq:'Level 4+, Harper Agent', desc:"When you Help an ally's attack, the enemy also has Disadvantage on its first save before your next turn. When you save out of being Frightened or Paralyzed, end the same condition on one ally within 30 ft." },
  'Lordly Resolve':     { asi:true, abil:'FOR or CHA', prereq:"Level 4+, Lords' Alliance Agent", desc:"Bonus Action, once per Long Rest: up to three creatures within 60 ft can stand up with a Reaction, and for 1 minute they can't be possessed, Charmed or Frightened (Advantage on new saves if they already are)." },
  'Mythal-Touched':     { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+', desc:"Reaction when a spell attack hits you or you fail a save against a spell (PB times per Long Rest): roll a d20 for a mythal effect — 1–2 Force burst within 15 ft; 3–7 telepathic link with the caster; 8–10 reversed gravity around you; 11–13 you and the caster risk being Stunned; 14–17 +2 AC for 1 minute; 18–19 fires near the caster; 20 the spell fizzles. Saves: DC 8 + the feat's ability + PB." },
  "Order's Resilience": { asi:true, abil:'FOR, SAG or CHA', prereq:'Level 4+, Tyro of the Gauntlet', desc:"Standing up from Prone costs only 5 ft. While neither of you is Incapacitated, you and an ally within 5 ft have Advantage on STR saves." },
  'Purple Dragon Commandant': { asi:true, abil:'FOR or DEX', prereq:'Level 4+, Purple Dragon Rook or Martial weapon proficiency', desc:"Bonus Action (PB times per Long Rest): an ally within 30 ft gains 2d6 + the feat's ability modifier Temp HP. Advantage on attack rolls while you are Bloodied." },
  'Spellfire Adept':    { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Spellfire Spark or Spellcasting/Pact Magic', desc:"Once per turn when your spell deals Radiant damage, spend up to two Hit Dice and add them to one damage roll. Your Radiant damage ignores Resistance." },
  'Street Justice':     { asi:true, abil:'FOR or DEX', prereq:'Level 4+', desc:"Allies have Advantage on attacks against a creature you grapple. Add your Proficiency Bonus to the DC to escape your Chain, Manacles or Rope. A Hostile creature's attitude doesn't hinder your Intimidation checks." },
  'Zhentarim Tactics':  { asi:true, abil:'DEX or CHA', prereq:'Level 4+, Zhentarim Ruffian', desc:"Right after a creature within 5 ft hits you in melee, you can make an Opportunity Attack against it. On a Long Rest, gain Expertise in one of your skills until the next one." },

  /* ── Eberron: Forge of the Artificer ── */
  'Potent Dragonmark':  { asi:true, abil:'CON, INT, SAG or CHA', prereq:'Level 4+, any Dragonmark feat', desc:"The +1 goes to your Dragonmark's spellcasting ability. The spells your mark adds to your list are always prepared, and you gain one slot (half your level rounded up, maximum 5; back on a Short or Long Rest) that only casts your mark's spells." },
  'Greater Aberrant Mark': { asi:true, abil:'CON', prereq:'Level 4+, Aberrant Dragonmark', desc:"Your mark's bonus to CON saves becomes 1d6 and comes back on a Short Rest too. When you cast a cantrip (PB times per Long Rest), spend one or two Hit Dice: gain that roll + CON mod in Temp HP, and a creature within 30 ft takes the roll in Force damage." },
  'Greater Mark of Detection': { asi:true, abil:'choice', prereq:'Level 4+, Mark of Detection', desc:"Your mark's 1d4 becomes 1d6. When you cast See Invisibility with the mark, one creature within 30 ft benefits too." },
  'Greater Mark of Finding': { asi:true, abil:'choice', prereq:'Level 4+, Mark of Finding', desc:"Your mark's 1d4 becomes 1d6. When you cast Hunter's Mark with the mark, its range doubles and the target can't benefit from being Invisible." },
  'Greater Mark of Handling': { asi:true, abil:'choice', prereq:'Level 4+, Mark of Handling', desc:"Your mark's 1d4 becomes 1d6. When you hit a target within 5 ft of your mount, the mount can use its Reaction to move or attack once. Magic action (PB times per Long Rest): a Beast or Monstrosity within 30 ft makes a WIS save (DC 8 + WIS mod + PB) or is Frightened until your next turn." },
  'Greater Mark of Healing': { asi:true, abil:'choice', prereq:'Level 4+, Mark of Healing', desc:"Your mark's 1d4 becomes 1d6. Cast Cure Wounds with the mark PB times per Long Rest, and treat any 1 or 2 on its dice as a 3." },
  'Greater Mark of Hospitality': { asi:true, abil:'choice', prereq:'Level 4+, Mark of Hospitality', desc:"Your mark's 1d4 becomes 1d6. Once per Long Rest, Purify Food and Drink can instead remove 1 Exhaustion level from creatures of your choice within 30 ft and give them PB + your INT, WIS or CHA modifier in Temp HP." },
  'Greater Mark of Making': { asi:true, abil:'choice', prereq:'Level 4+, Mark of Making', desc:"Your mark's 1d4 becomes 1d6. Magic Weapon cast with the mark is its level-3 version." },
  'Greater Mark of Passage': { asi:true, abil:'choice', prereq:'Level 4+, Mark of Passage', desc:"Your mark's 1d4 becomes 1d6. When you cast Misty Step with the mark, up to two willing creatures within 30 ft can use their Reaction to teleport 30 ft as well." },
  'Greater Mark of Scribing': { asi:true, abil:'choice', prereq:'Level 4+, Mark of Scribing', desc:"Your mark's 1d4 becomes 1d6. Once per Long Rest, Comprehend Languages also covers up to three willing creatures within 30 ft, and you can all speak by telepathy within 1 mile of each other." },
  'Greater Mark of Sentinel': { asi:true, abil:'choice', prereq:'Level 4+, Mark of Sentinel', desc:"Your mark's 1d4 becomes 1d6. When you swap places to protect a creature, make one weapon attack or Unarmed Strike in the same Reaction." },
  'Greater Mark of Shadow': { asi:true, abil:'choice', prereq:'Level 4+, Mark of Shadow', desc:"Your mark's 1d4 becomes 1d6. Invisibility cast with the mark is its level-3 version." },
  'Greater Mark of Storm': { asi:true, abil:'choice', prereq:'Level 4+, Mark of Storm', desc:"Your mark's 1d4 becomes 1d6. When you cast Gust of Wind with the mark, you have a Fly Speed of 60 ft while it lasts." },
  'Greater Mark of Warding': { asi:true, abil:'choice', prereq:'Level 4+, Mark of Warding', desc:"Your mark's 1d4 becomes 1d6. Reaction (PB times per Long Rest): impose Disadvantage on an attack against you or a creature within 30 ft." },

  /* ── Astarion's Book of Hungers ── */
  'Bloodlust':          { asi:true, abil:'FOR, DEX or CON', prereq:'Level 4+', desc:"Treat a 1 or 2 on Hit Dice you spend to heal as a 3. Once per turn when you hit a Bloodied creature that isn't a Construct or Undead (PB times per Long Rest), spend a Hit Die and regain it + CON mod." },
  'Bomber':             { asi:true, abil:'DEX', prereq:'Level 4+', desc:"Throw vials and flasks up to 40 ft with the Attack action. Long range doesn't give Disadvantage with Thrown weapons." },
  'Cloying Mists':      { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+', desc:"Fog Cloud is always prepared, castable once per Long Rest without a slot. Your Fog Cloud puts out nonmagical flames and slows creatures other than your allies by 5 ft." },
  'Delicious Pain':     { asi:true, abil:'choice', prereq:'Level 4+', desc:"Reaction right after you take Bludgeoning, Piercing or Slashing damage (once per Short or Long Rest): Resistance to all three until the start of your next turn." },
  'Light Bringer':      { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+', desc:"Learn Light (or another Cleric cantrip if you know it); once per Long Rest its light can be sunlight. Bonus Action in sunlight (once per Short or Long Rest): spend a Hit Die and regain that many HP." },
  'Love Bites':         { asi:true, abil:'choice', prereq:'Level 4+', desc:"Bonus Action right after you damage a creature with a Melee weapon or Unarmed Strike (once per Short or Long Rest): it is Charmed until your next turn, or until you or your allies damage it." },
  'Putrefy':            { asi:true, abil:'choice', prereq:'Level 4+', desc:"When you deal Necrotic damage (once per Short or Long Rest), one creature that takes it is Poisoned until the start of your next turn." },
  'Rebuke':             { asi:true, abil:'choice', prereq:'Level 4+', desc:"When you deal Radiant damage (once per Short or Long Rest), one Huge or smaller creature that takes it falls Prone." },
  'Treacherous Allure': { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+', desc:"Charm Person is always prepared, castable once per Long Rest without a slot. Advantage on attack rolls against Charmed creatures." },
  'Vampire-Touched':    { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+', desc:"Spider Climb and one level-1 Enchantment or Illusion spell are always prepared, each castable once per Long Rest without a slot (Spider Climb on yourself only that way)." },

  /* ── D&D: World of Warcraft ── */
  'Clearcasting':       { asi:true, abil:'INT', prereq:'Level 4+', desc:"Reaction when you score a Critical Hit with a spell attack: cast a cantrip that takes an action. Treat any 1 on your spells' Force damage dice as a 2." },
  'Elusive Brawler':    { asi:true, abil:'DEX or SAG', prereq:'Level 4+, DEX and WIS 13+', desc:"When you take damage, you can use your Reaction to take the Dodge action." },
  'Enveloping Mist':    { asi:true, abil:'DEX or SAG', prereq:'Level 4+, DEX and WIS 13+', desc:"When you heal a creature, note one of the dice you rolled. Before the start of its next turn, your Reaction can reduce the damage of one hit on it by that number; otherwise it gains that many Temp HP at the start of its turn." },
  'Fingers of Frost':   { asi:true, abil:'INT', prereq:'Level 4+', desc:"Your spells ignore Resistance to Cold damage. A Restrained creature takes extra Cold damage from you equal to your Proficiency Bonus in d4s." },
  'Fists of Fury':      { asi:true, abil:'DEX or SAG', prereq:'Level 4+, DEX and WIS 13+', desc:"Treat any 1 on the damage dice of Unarmed Strikes and Light weapons as a 2. Your Unarmed Strikes deal +1 damage for each melee hit you already landed on that creature this turn." },
  'Hot Streak':         { asi:true, abil:'INT', prereq:'Level 4+', desc:"Your spells ignore Resistance to Fire damage and set the creatures they burn on fire. Fire damage on a creature already burning adds 1d4 to its burning damage." },
  'Inscription Adept':  { asi:true, abil:'INT, SAG or CHA', prereq:"Level 4+, Calligrapher's Supplies, Cartographer's Tools or Painter's Supplies", desc:"Illusory Script is always prepared, castable once per Long Rest without a slot. So are Glyph of Warding once your Proficiency Bonus is +3, and Symbol at +5." },
  'Stagger and Sway':   { asi:true, abil:'DEX or SAG', prereq:'Level 4+, DEX and WIS 13+', desc:"When you take damage, reduce it by your DEX modifier (minimum 1) and add a d6 to a pool. At the end of your turn, roll the whole pool and take that much Force damage. Bonus Action: remove as many dice as your WIS modifier." },

  /* ── D&D Beyond Drops (mai à novembre 2026) ── */
  'Fey Sentinel':       { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Fey Pact', desc:"Reaction when an attack misses you (once per Short or Long Rest): be Invisible until your next turn. When you Dash, you can teleport half your Speed instead of the extra movement. Entangle (and Plant Growth from level 5) is always prepared, each castable once per Long Rest without a slot." },
  'Fey Tormentor':      { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Fey Pact', desc:"Bonus Action (PB times per Long Rest): a creature within 60 ft makes a WIS save (DC 8 + the feat's ability + PB) or has −10 ft Speed and −2 AC until your next turn. Hex (and Bestow Curse from level 5) is always prepared, each castable once per Long Rest without a slot." },
  'Infernal Bulwark':   { asi:true, abil:'CON or CHA', prereq:'Level 4+, Infernal Pact', desc:"Without armor or Shield, your base AC is 10 + DEX + the feat's ability modifier. Armor of Agathys is always prepared, castable once per Long Rest without a slot at level 2 with Fire damage. Reaction when you succeed on a save forced by a creature within 60 ft (PB times per Long Rest): deal it 1d10 Fire damage." },
  'Infernal Dragoon':   { asi:true, abil:'CON or CHA', prereq:'Level 4+, Infernal Pact', desc:"Magic action: creatures of your choice within 30 ft make a CHA save (DC 8 + the feat's ability + PB) or are Frightened until the end of their next turn; a success makes them immune for 24 h. Add the feat's ability modifier to a d20 Test (PB times per Long Rest). Magic Weapon is always prepared, castable once per Long Rest without a slot for 8 hours." },
  'Shifting Combatant': { asi:true, abil:'FOR or DEX', prereq:'Level 4+, Weapon Mastery', desc:"When your Push mastery drives a creature into a Large or smaller one, both make a DEX save (DC 8 + the feat's ability + PB) or take 1d10 Bludgeoning. After a Long Jump that lands within 5 ft of two or more enemies, attacks against you have Disadvantage until your next turn." },
  'Tactical Combatant': { asi:true, abil:'FOR or DEX', prereq:'Level 4+, STR or DEX 13+', desc:"When you hit with a weapon, gain Temp HP equal to its damage dice. When you fail an ability check, add 1d6 to it. Each comes back when you roll Initiative or finish a Short or Long Rest." },
  'Shadow Trapper':     { asi:true, abil:'FOR or SAG', prereq:'Level 4+, Shadow Pact', desc:"Advantage on attacks against creatures inside your Shroud of Shadows. A creature you grapple makes a WIS save (DC 8 + the feat's ability + PB) at the start of its turn or takes Psychic damage equal to half your level + the feat's ability modifier." },
  'Shadow Weaver':      { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Shadow Pact', desc:"Darkness is always prepared, castable once per Long Rest without a slot; you and as many creatures as your Proficiency Bonus see through yours. Bonus Action: change its radius by 5 ft (5 to 25) or move it within 60 ft of you." },
  'Elysium Diplomat':   { asi:true, abil:'INT, SAG or CHA', prereq:'Level 4+, Upper Planes Pact', desc:"Learn two languages. A Hostile creature's attitude doesn't hinder your Persuasion checks. Reaction when an enemy ends its turn within 5 ft: move half your Speed without provoking Opportunity Attacks." },
  'Ysgardian Warrior':  { asi:true, abil:'FOR, DEX or CON', prereq:'Level 4+, Upper Planes Pact', desc:"When you become Bloodied (once per Short or Long Rest), you have Advantage on your next attack before the end of your next turn, and it deals extra damage equal to your Proficiency Bonus." },

  /* ── Dons epiques ──
     Reserves au niveau 19, d'ou le drapeau. Tous portent un +1 dont le plafond
     monte a 30 et non 20 : c'est applyLevelUp qui lit ce drapeau pour le savoir.
     Les douze premiers sont ceux du Player's Handbook 2024 ; les trois derniers
     viennent d'Arcana Unleashed et sont signales comme tels par SOURCE_LIVRE. */
  'Boon of Combat Prowess':      { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. Peerless Aim: when you miss with an attack roll, you can hit instead. Once used, not again until the start of your next turn." },
  'Boon of Dimensional Travel':  { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. Blink Steps: immediately after you take the Attack action or the Magic action, you can teleport up to 30 ft to an unoccupied space you can see." },
  'Boon of Energy Resistance':   { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. Energy Resistances: pick two damage types among Acid, Cold, Fire, Lightning, Necrotic, Poison, Psychic, Radiant and Thunder — you have Resistance to both, and can change your picks on a Long Rest. Energy Redirection: Reaction, when you take damage of a chosen type, to send it at a creature you can see within 60 ft that isn't behind Total Cover — DEX save (DC 8 + CON modifier + Proficiency Bonus) or 2d12 + CON modifier damage of that type." },
  'Boon of Fate':                { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. Improve Fate: when you or a creature within 60 ft succeeds on or fails a D20 Test, you can roll 2d4 and apply the total as a bonus or a penalty to that roll. Once used, not again until you roll Initiative or finish a Short or Long Rest." },
  'Boon of Fortitude':           { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. Your Hit Point maximum increases by 40, and whenever you regain Hit Points you regain your CON modifier more — once per turn at most." },
  'Boon of Irresistible Offense':{ epic:true, asi:true, abil:'FOR or DEX', prereq:'Level 19+', desc:"The chosen score can rise to 30. Your Bludgeoning, Piercing and Slashing damage ignores Resistance. On a natural 20 on an attack roll, you can deal extra damage of the attack's type equal to the score this feat increased." },
  'Boon of Recovery':            { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. Last Stand: when you would drop to 0 Hit Points, you drop to 1 instead and regain half your Hit Point maximum — once per Long Rest. Recover Vitality: you have a pool of ten d10; as a Bonus Action, spend any number of them, roll them, and regain that many Hit Points. The pool is restored on a Long Rest." },
  'Boon of Skill':               { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. You gain proficiency in all skills, and Expertise in one skill of your choice in which you don't already have it." },
  'Boon of Speed':               { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. Escape Artist: Bonus Action to take the Disengage action, which also ends the Grappled condition on you. Quickness: your Speed increases by 30 ft." },
  'Boon of Spell Recall':        { epic:true, asi:true, abil:'INT, SAG or CHA', prereq:'Level 19+, Spellcasting/Pact Magic', desc:"The chosen score can rise to 30. Whenever you cast a spell with a level 1–4 spell slot, roll 1d4: if the result equals the slot's level, the slot isn't expended." },
  'Boon of the Night Spirit':    { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. Merge with Shadows: while in Dim Light or Darkness, Bonus Action to become Invisible — it ends as soon as you take an action, a Bonus Action or a Reaction. Shadowy Form: while in Dim Light or Darkness, you have Resistance to every damage type except Psychic and Radiant." },
  'Boon of Truesight':           { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. You have Truesight out to 60 ft." },

  /* Arcana Unleashed (2026) */
  'Boon of Erupting Spellpower':{ epic:true, asi:true, abil:'INT, SAG or CHA', prereq:'Level 19+, Spellcasting/Pact Magic', desc:"The chosen score can rise to 30. When a spell you cast with a slot deals damage, treat any 1 or 2 on its damage dice as a 3, and creatures damaged by it also have the Prone condition. Once per Initiative roll or Rest." },
  'Boon of Magic School Mastery':{ epic:true, asi:true, abil:'INT, SAG or CHA', prereq:'Level 19+, Spellcasting/Pact Magic', desc:"The chosen score can rise to 30. Pick a school of magic: a level-1 spell from it is always prepared and castable with no slot or components, and a level-7-or-lower spell from it is always prepared and castable once per Long Rest without a slot. Repeatable with a different school." },
  'Boon of the Iron Mind':{ epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. You lose Concentration only if you start another Concentration effect, gain the Petrified or Unconscious condition, or die." },

  /* Forgotten Realms: Heroes of Faerûn */
  'Boon of Bloodshed':  { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. When an enemy you see drops to 0 HP, you have Advantage on your next attack before the end of your next turn. Once per turn while you are Bloodied, an attack deals extra damage equal to your Proficiency Bonus." },
  'Boon of Bountiful Health': { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. You gain 5 more Temp HP each time you gain any. Hit Dice you spend to heal give their maximum." },
  'Boon of Communication': { epic:true, asi:true, abil:'INT, SAG or CHA', prereq:'Level 19+', desc:"The chosen score can rise to 30. You understand every spoken, signed or written language, have telepathy 120 ft, and Hostile creatures don't give you Disadvantage on checks to influence them." },
  'Boon of Desperate Resilience': { epic:true, asi:true, abil:'FOR or CON', prereq:'Level 19+', desc:"The chosen score can rise to 30. While Bloodied, you resist every damage type except Force." },
  'Boon of Exquisite Radiance': { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. Creatures you drop to 0 HP can't become Undead. Once per Long Rest, a Radiant damage roll of yours deals its maximum." },
  'Boon of Fluid Forms': { epic:true, asi:true, abil:'INT, SAG or CHA', prereq:'Level 19+', desc:"The chosen score can rise to 30. Magic action, once per Long Rest: become a Beast, Humanoid or Monstrosity of CR 10 or lower for 1 hour, with Temp HP equal to that form's HP; you keep your mind, HP, proficiencies and spellcasting, and turn back when those Temp HP run out. Whenever shape-shifting gives you Temp HP, you gain 20 more." },
  "Boon of Fortune's Favor": { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. When you fail a save, reroll it and use the new roll. Once used, not again until the start of your next turn." },
  'Boon of Poison Mastery': { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. Immunity to Poison damage and the Poisoned condition. Once per turn, Poison damage dice you roll against a creature give their maximum." },
  'Boon of Revelry':    { epic:true, asi:true, abil:'INT, SAG or CHA', prereq:'Level 19+', desc:"The chosen score can rise to 30. Otto's Irresistible Dance is always prepared, castable once per Long Rest without a slot; yours needs no components, damage doesn't break its Concentration, and creatures it charms can't cast spells with Verbal components." },
  'Boon of Terror':     { epic:true, asi:true, abil:'CHA', prereq:'Level 19+', desc:"The score can rise to 30. Immunity to the Frightened condition; proficiency and Expertise in Intimidation. Reaction when a Frightened creature starts its turn within 60 ft (once per Short or Long Rest): WIS save (DC 8 + CHA mod + PB) or it spends its turn fleeing you." },
  'Boon of the Bright Sun': { epic:true, asi:true, abil:'CON, SAG or CHA', prereq:'Level 19+', desc:"The chosen score can rise to 30. Bonus Action: shed sunlight in a 30-ft Emanation that dispels magical Darkness it touches, until you dismiss it or are Incapacitated. At the start of your turns, you and allies you see in it gain 10 Temp HP." },
  'Boon of the Furious Storm': { epic:true, asi:true, abil:'INT, SAG or CHA', prereq:'Level 19+, Spellcasting/Pact Magic', desc:"The chosen score can rise to 30. Resistance to Lightning and Thunder damage, Immunity while Bloodied. Creatures have Disadvantage on saves against your spells that deal either." },
  'Boon of the Soul Drinker': { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. Resistance to Cold and Necrotic damage. Reaction when an enemy within 120 ft drops to 0 HP (once per Short or Long Rest): regain 50 HP." },

  /* Astarion's Book of Hungers */
  'Boon of Blazing Dawn': { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. Immunity to Radiant damage. Your weapon hits can deal Radiant damage instead of their normal type; once per turn, one that does makes you shed sunlight 30 ft (and Dim Light 30 ft more) until your next turn." },
  'Boon of Looming Shadows': { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. When you take the Attack action, your Melee weapons gain 10 ft of reach until the end of your turn. Bonus Action to Dodge." },
  'Boon of Misty Escape': { epic:true, asi:true, abil:'INT, SAG or CHA', prereq:'Level 19+', desc:"The chosen score can rise to 30. When you would drop to 0 HP (once per Long Rest), drop to 1 instead and cast Gaseous Form on yourself without a slot: Fly Speed 20 ft and 10 HP back at the start of each of your turns." },

  /* Eberron: Forge of the Artificer */
  'Boon of Siberys':    { epic:true, asi:true, abil:'choice', prereq:'Level 19+', desc:"The chosen score can rise to 30. One Sorcerer spell of level 8 or lower, or one Siberys spell, is always prepared and castable once per Short or Long Rest without a slot or components. Siberys spells: Animal Shapes, Control Weather, Demiplane, Heroes' Feast, Maze, Mind Blank, Plane Shift, Project Image, Regenerate, Symbol, Teleport, True Seeing." },
};
/** Fiche d'un don, sous une seule forme qu'il soit general, epique ou
    d'origine. Les dons d'origine n'ont ni +1 de caracteristique ni prerequis :
    « another feat of your choice for which you qualify » les rend donc
    disponibles a chaque ASI. */
function ficheDon(nom) {
  if (!nom) return null;
  if (GENERAL_FEATS[nom]) return { ...GENERAL_FEATS[nom], origine: false };
  if (typeof ORIGIN_FEATS !== 'undefined' && ORIGIN_FEATS[nom] !== undefined)
    return { asi: false, abil: '', prereq: '', desc: ORIGIN_FEATS[nom], origine: true };
  if (typeof AUTRES_DONS !== 'undefined' && AUTRES_DONS[nom])
    return { asi: false, abil: '', ...AUTRES_DONS[nom], origine: false };
  /* Dons de style de combat (PHB 2024) : prerequis « Fighting Style feature ». */
  const fs = typeof FEATURE_CHOICES !== 'undefined' && FEATURE_CHOICES['Fighting Style'];
  if (fs && fs.options.includes(nom))
    return { asi: false, abil: '', prereq: 'Fighting Style feature', desc: fs.desc[nom] || '', origine: false, style: true };
  return null;
}

/** Dons de style de combat proposables a un ASI : seulement si le personnage
    a la capacite Fighting Style (Guerrier 1+, Paladin ou Rodeur 2+), et sans
    ceux qu'il a deja (style choisi ou don pris). classes : [{ classe, niveau }]. */
function donsStyleDisponibles(classes, dejaPris) {
  const fs = typeof FEATURE_CHOICES !== 'undefined' && FEATURE_CHOICES['Fighting Style'];
  if (!fs) return [];
  const a = (classes || []).some(cl => {
    const n = parseInt(cl.niveau) || 0;
    return (cl.classe === 'Fighter' && n >= 1) || ((cl.classe === 'Paladin' || cl.classe === 'Ranger') && n >= 2);
  });
  if (!a) return [];
  const pris = new Set(dejaPris || []);
  return fs.options.filter(o => !pris.has(o));
}

/** Dons proposables a ce niveau de personnage.
    Les dons epiques sont reserves au niveau 19 : les lister plus tot revient a
    proposer un choix que la regle refuse. */
function donsDisponibles(niveauTotal) {
  return Object.keys(GENERAL_FEATS)
    .filter(nom => !GENERAL_FEATS[nom].epic || (niveauTotal || 0) >= 19);
}

/* ── Capacites qui demandent un CHOIX (PHB 2024) ──
   Jusqu'ici l'assistant se contentait d'afficher « Fighting Style — Choose a
   fighting style: ... » sans jamais laisser choisir. Le joueur devait le noter
   a la main, ou l'oubliait.

   `pick`    : combien d'options retenir
   `options`       : liste commune a toutes les classes
   `perClassExtra` : ce qu'une classe ajoute EN PLUS de la liste commune
   `inherit` : reutilise les options d'une autre capacite (Champion niv.7)
   `maitrise` : Weapon Mastery, calcule par featureOptions (voir plus bas) */

/* ── Weapon Mastery (PHB 2024) ──
   Proprietes de maitrise et table des armes, relues sur dnd2024.wikidot.com
   (equipment:weapon). cat : simple/martial ; melee : arme de corps a corps. */
const PROPRIETES_MAITRISE = {
  Cleave: 'Hit with a melee attack: make one extra melee attack against a second creature within 5 ft of the first and within your reach; on a hit it takes the weapon\'s damage without your ability modifier (unless negative). Once per turn.',
  Graze:  'If your attack roll misses, the creature still takes damage equal to the ability modifier you used, of the weapon\'s damage type.',
  Nick:   'The extra attack of the Light property can be made as part of the Attack action instead of a Bonus Action, once per turn.',
  Push:   'On a hit, push a Large or smaller creature up to 10 ft straight away from you.',
  Sap:    'On a hit, the creature has Disadvantage on its next attack roll before the start of your next turn.',
  Slow:   'On a hit that deals damage, reduce the creature\'s Speed by 10 ft until the start of your next turn (not cumulative).',
  Topple: 'On a hit, the creature makes a CON save (DC 8 + the attack\'s ability modifier + PB) or has the Prone condition.',
  Vex:    'On a hit that deals damage, you have Advantage on your next attack roll against that creature before the end of your next turn.',
};
const ARMES_MAITRISE = {
  'Club':           { cat:'simple',  melee:true,  light:true,   maitrise:'Slow' },
  'Dagger':         { cat:'simple',  melee:true,  finesse:true, light:true, maitrise:'Nick' },
  'Greatclub':      { cat:'simple',  melee:true,  maitrise:'Push' },
  'Handaxe':        { cat:'simple',  melee:true,  light:true,   maitrise:'Vex' },
  'Javelin':        { cat:'simple',  melee:true,  maitrise:'Slow' },
  'Light Hammer':   { cat:'simple',  melee:true,  light:true,   maitrise:'Nick' },
  'Mace':           { cat:'simple',  melee:true,  maitrise:'Sap' },
  'Quarterstaff':   { cat:'simple',  melee:true,  maitrise:'Topple' },
  'Sickle':         { cat:'simple',  melee:true,  light:true,   maitrise:'Nick' },
  'Spear':          { cat:'simple',  melee:true,  maitrise:'Sap' },
  'Dart':           { cat:'simple',  melee:false, finesse:true, maitrise:'Vex' },
  'Light Crossbow': { cat:'simple',  melee:false, maitrise:'Slow' },
  'Shortbow':       { cat:'simple',  melee:false, maitrise:'Vex' },
  'Sling':          { cat:'simple',  melee:false, maitrise:'Slow' },
  'Battleaxe':      { cat:'martial', melee:true,  maitrise:'Topple' },
  'Flail':          { cat:'martial', melee:true,  maitrise:'Sap' },
  'Glaive':         { cat:'martial', melee:true,  maitrise:'Graze' },
  'Greataxe':       { cat:'martial', melee:true,  maitrise:'Cleave' },
  'Greatsword':     { cat:'martial', melee:true,  maitrise:'Graze' },
  'Halberd':        { cat:'martial', melee:true,  maitrise:'Cleave' },
  'Lance':          { cat:'martial', melee:true,  maitrise:'Topple' },
  'Longsword':      { cat:'martial', melee:true,  maitrise:'Sap' },
  'Maul':           { cat:'martial', melee:true,  maitrise:'Topple' },
  'Morningstar':    { cat:'martial', melee:true,  maitrise:'Sap' },
  'Pike':           { cat:'martial', melee:true,  maitrise:'Push' },
  'Rapier':         { cat:'martial', melee:true,  finesse:true, maitrise:'Vex' },
  'Scimitar':       { cat:'martial', melee:true,  finesse:true, light:true, maitrise:'Nick' },
  'Shortsword':     { cat:'martial', melee:true,  finesse:true, light:true, maitrise:'Vex' },
  'Trident':        { cat:'martial', melee:true,  maitrise:'Topple' },
  'Warhammer':      { cat:'martial', melee:true,  maitrise:'Push' },
  'War Pick':       { cat:'martial', melee:true,  maitrise:'Sap' },
  'Whip':           { cat:'martial', melee:true,  finesse:true, maitrise:'Slow' },
  'Blowgun':        { cat:'martial', melee:false, maitrise:'Vex' },
  'Hand Crossbow':  { cat:'martial', melee:false, light:true,   maitrise:'Vex' },
  'Heavy Crossbow': { cat:'martial', melee:false, maitrise:'Push' },
  'Longbow':        { cat:'martial', melee:false, maitrise:'Slow' },
  'Musket':         { cat:'martial', melee:false, maitrise:'Slow' },
  'Pistol':         { cat:'martial', melee:false, maitrise:'Vex' },
};
/* Nombre de maitrises au niveau 1 ; les paliers suivants viennent des
   capacites « Weapon Mastery (N weapons) » de la table de classe. */
const MAITRISES_BASE = { Barbarian: 2, Fighter: 3, Paladin: 2, Ranger: 2, Rogue: 2 };

/* ── Invocations occultes (PHB 2024 + World of Warcraft) ──
   niveau : niveau d'Occultiste minimum ; pacte : invocation requise ;
   cantrip : demande un sort mineur d'Occultiste qui inflige des degats ;
   repeat : peut se prendre plusieurs fois (une copie par sort mineur ou don). */
const INVOCATIONS = {
  "Agonizing Blast": { niveau: 2, cantrip: true, repeat: true, source: "Player's Handbook (2024)",
    desc: "Pick one of your damaging Warlock cantrips: its damage rolls add your CHA modifier. Can be taken again for another cantrip." },
  "Armor of Shadows": { niveau: 1, source: "Player's Handbook (2024)",
    desc: "Cast Mage Armor on yourself at will, without a slot." },
  "Ascendant Step": { niveau: 5, source: "Player's Handbook (2024)",
    desc: "Cast Levitate on yourself at will, without a slot." },
  "Call of the Void": { niveau: 5, pacte: "Pact of the Legion", source: "D&D: World of Warcraft (2026)",
    desc: "Your Pact of the Legion familiar can be a Fel Imp or a Voidwalker. Bonus Action: it takes the Attack action, using your spell attack bonus. Reaction when your Voidwalker is damaged: it gains Resistance to that damage." },
  "Curse of Corruption": { niveau: 2, source: "D&D: World of Warcraft (2026)",
    desc: "An enemy that begins its turn under one of your Warlock curses (Hex…) makes a CHA save or takes Necrotic damage equal to your CHA modifier." },
  "Devil's Sight": { niveau: 2, source: "Player's Handbook (2024)",
    desc: "Normal vision in Dim Light and Darkness, magical or not, out to 120 ft." },
  "Devouring Blade": { niveau: 12, pacte: "Thirsting Blade", source: "Player's Handbook (2024)",
    desc: "Thirsting Blade's Extra Attack grants two extra attacks instead of one." },
  "Eldritch Mind": { niveau: 1, source: "Player's Handbook (2024)",
    desc: "Advantage on CON saves to keep Concentration." },
  "Eldritch Smite": { niveau: 5, pacte: "Pact of the Blade", source: "Player's Handbook (2024)",
    desc: "Once per turn on a pact weapon hit, spend a Pact Magic slot: +1d8 Force, +1d8 more per slot level, and you may knock a Huge or smaller target Prone." },
  "Eldritch Spear": { niveau: 2, cantrip: true, repeat: true, source: "Player's Handbook (2024)",
    desc: "Pick one of your damaging Warlock cantrips with a range of 10 ft or more: its range grows by 30 ft × your Warlock level. Can be taken again for another cantrip." },
  "Expendable Minions": { niveau: 9, source: "D&D: World of Warcraft (2026)",
    desc: "When your familiar or a creature you summoned and control dies, you or a creature within 60 ft regains HP equal to your Warlock level + CHA modifier." },
  "Fiendish Vigor": { niveau: 2, source: "Player's Handbook (2024)",
    desc: "Cast False Life on yourself at will, without a slot, taking the maximum Temporary HP instead of rolling." },
  "Gaze of Two Minds": { niveau: 5, source: "Player's Handbook (2024)",
    desc: "Bonus Action: touch a willing creature and share its senses (special senses included) until your next turn ends; renew it with a Bonus Action each turn while on the same plane. Within 60 ft of each other, you may cast spells from your space or theirs." },
  "Gift of the Depths": { niveau: 5, source: "Player's Handbook (2024)",
    desc: "You breathe underwater and gain a Swim Speed equal to your Speed. Once per Long Rest, cast Water Breathing without a slot." },
  "Gift of the Protectors": { niveau: 9, pacte: "Pact of the Tome", source: "Player's Handbook (2024)",
    desc: "Your Book of Shadows gains a page where up to CHA modifier creatures (min 1) may sign with an action. The first of them dropped to 0 HP without dying outright stays at 1 HP instead; once per Long Rest. Erase a name with a Magic action." },
  "Health Funnel": { niveau: 2, source: "D&D: World of Warcraft (2026)",
    desc: "Bonus Action: roll as many unused Hit Dice as you like, each + CHA modifier; your familiar or a Fiend you command gains the total as Temporary HP." },
  "Investment of the Chain Master": { niveau: 5, pacte: "Pact of the Chain", source: "Player's Handbook (2024)",
    desc: "Your Find Familiar familiar gains a 40-ft Fly or Swim Speed; Bonus Action to make it Attack; it may turn its Bludgeoning/Piercing/Slashing damage into Necrotic or Radiant; it uses your spell save DC; Reaction to give it Resistance to damage it takes." },
  "Legion Summoning": { niveau: 9, pacte: "Pact of the Legion", source: "D&D: World of Warcraft (2026)",
    desc: "Once per Long Rest, cast Planar Binding without a slot, calling a Felguard, Felhound, Incubus or Succubus as its target." },
  "Lessons of the First Ones": { niveau: 2, repeat: true, source: "Player's Handbook (2024)",
    desc: "Gain an Origin feat of your choice. Can be taken again for a different Origin feat." },
  "Lifedrinker": { niveau: 9, pacte: "Pact of the Blade", source: "Player's Handbook (2024)",
    desc: "Once per turn on a pact weapon hit: +1d6 Necrotic, Psychic or Radiant (your choice), and you may spend a Hit Die to heal its roll + CON modifier (min 1)." },
  "Mask of Many Faces": { niveau: 2, source: "Player's Handbook (2024)",
    desc: "Cast Disguise Self at will, without a slot." },
  "Master Demonologist": { niveau: 5, source: "D&D: World of Warcraft (2026)",
    desc: "Fiends under your command also deal your Hex bonus damage to its target." },
  "Master of Myriad Forms": { niveau: 5, source: "Player's Handbook (2024)",
    desc: "Cast Alter Self at will, without a slot." },
  "Misty Visions": { niveau: 2, source: "Player's Handbook (2024)",
    desc: "Cast Silent Image at will, without a slot." },
  "One with Shadows": { niveau: 5, source: "Player's Handbook (2024)",
    desc: "In Dim Light or Darkness, cast Invisibility on yourself without a slot." },
  "Otherworldly Leap": { niveau: 2, source: "Player's Handbook (2024)",
    desc: "Cast Jump on yourself at will, without a slot." },
  "Pact of the Blade": { niveau: 1, source: "Player's Handbook (2024)",
    desc: "Bonus Action: conjure a Simple or Martial Melee pact weapon, or bond with a magic weapon you touch (not one another creature is attuned to). You're proficient with it, it's a Spellcasting Focus, you may attack and deal damage with CHA, and its damage can be Necrotic, Psychic or Radiant. The bond ends if you use the feature again, stay more than 5 ft from it for 1 minute, or die; a conjured weapon then vanishes." },
  "Pact of the Chain": { niveau: 1, source: "Player's Handbook (2024)",
    desc: "You learn Find Familiar and cast it as a Magic action without a slot; besides the usual forms it can be a Sprite, Imp, Quasit, Pseudodragon, Venomous Snake, Skeleton, Sphinx of Wonder or Slaad Tadpole. When you take the Attack action, give up one attack so the familiar attacks with its Reaction." },
  "Pact of the Legion": { niveau: 1, source: "D&D: World of Warcraft (2026)",
    desc: "You learn Find Familiar and cast it as a Magic action without a slot, summoning a Fel Imp. When you take the Attack action, give up one attack so the familiar attacks with its Reaction." },
  "Pact of the Tome": { niveau: 1, source: "Player's Handbook (2024)",
    desc: "Whenever a Short or Long Rest ends, conjure a Book of Shadows only you can use (a new one replaces it; it vanishes if you die). Pick three cantrips and two level 1 Ritual spells from any class list that you don't already have prepared: while you carry the book they're prepared and count as Warlock spells. It's also a Spellcasting Focus." },
  "Repelling Blast": { niveau: 2, cantrip: true, repeat: true, source: "Player's Handbook (2024)",
    desc: "Pick one of your Warlock cantrips that uses an attack roll: when it hits a Large or smaller creature, you may push it up to 10 ft away. Can be taken again for another cantrip." },
  "Thirsting Blade": { niveau: 5, pacte: "Pact of the Blade", source: "Player's Handbook (2024)",
    desc: "Extra Attack with your pact weapon only: two attacks when you take the Attack action." },
  "Visions of Distant Realms": { niveau: 9, source: "Player's Handbook (2024)",
    desc: "Cast Arcane Eye at will, without a slot." },
  "Whispers of the Grave": { niveau: 7, source: "Player's Handbook (2024)",
    desc: "Cast Speak with Dead at will, without a slot." },
  "Witch Sight": { niveau: 15, source: "Player's Handbook (2024)",
    desc: "Truesight out to 30 ft." },
};
/* Le sort que chaque invocation fait lancer sans emplacement (a volonte, une
   fois par repos long, ou via le familier). Ajoute a la liste de sorts. */
const INVOCATION_SORTS = {
  'Armor of Shadows': 'Mage Armor', 'Ascendant Step': 'Levitate', 'Fiendish Vigor': 'False Life',
  'Gift of the Depths': 'Water Breathing', 'Mask of Many Faces': 'Disguise Self',
  'Master of Myriad Forms': 'Alter Self', 'Misty Visions': 'Silent Image', 'One with Shadows': 'Invisibility',
  'Otherworldly Leap': 'Jump', 'Visions of Distant Realms': 'Arcane Eye', 'Whispers of the Grave': 'Speak with Dead',
  'Pact of the Chain': 'Find Familiar', 'Pact of the Legion': 'Find Familiar', 'Legion Summoning': 'Planar Binding',
};
/* Nombre d'invocations connues par niveau d'Occultiste (table 2024). */
const INVOCATIONS_PAR_NIVEAU = [1,3,3,3,5,5,6,6,7,7,7,8,8,8,9,9,9,10,10,10];

/* ── Manoeuvres du Battle Master (PHB 2024 + World of Warcraft) ──
   3 au niveau 3, puis 2 de plus aux niveaux 7, 10 et 15. */
const MANOEUVRES = {
  "Ambush": { source: "Player's Handbook (2024)",
    desc: "Add a Superiority Die to a DEX (Stealth) check or an Initiative roll (not while Incapacitated)." },
  "Bait and Switch": { source: "Player's Handbook (2024)",
    desc: "On your turn, within 5 ft of a willing, non-Incapacitated creature: spend 5 ft of movement and a die to swap places without provoking. You or it (your choice) adds the die roll to AC until your next turn starts." },
  "Battle Shout": { source: "D&D: World of Warcraft (2026)",
    desc: "Bonus Action: allies within 30 ft who hear you add the die to the damage of their next melee hit before your next turn starts." },
  "Commander's Strike": { source: "Player's Handbook (2024)",
    desc: "Replace one of your attacks in the Attack action: a willing ally who sees or hears you uses its Reaction to make one weapon or Unarmed Strike attack, adding the die to its damage on a hit." },
  "Commanding Presence": { source: "Player's Handbook (2024)",
    desc: "Add the die to a CHA (Intimidation, Performance or Persuasion) check." },
  "Demoralizing Shout": { source: "D&D: World of Warcraft (2026)",
    desc: "Bonus Action: enemies within 30 ft who hear you subtract the die from the damage of their next melee hit against someone other than you, until your next turn ends." },
  "Disarming Attack": { source: "Player's Handbook (2024)",
    desc: "On a hit, add the die to damage; the target makes a STR save or drops an object you choose that it holds." },
  "Distracting Strike": { source: "Player's Handbook (2024)",
    desc: "On a hit, add the die to damage; the next attack against the target by someone else before your next turn starts has Advantage." },
  "Evasive Footwork": { source: "Player's Handbook (2024)",
    desc: "Bonus Action: Disengage and add the die roll to your AC until your next turn starts." },
  "Feinting Attack": { source: "Player's Handbook (2024)",
    desc: "Bonus Action: pick a creature within 5 ft; your next attack against it this turn has Advantage and adds the die to damage on a hit." },
  "Goading Attack": { source: "Player's Handbook (2024)",
    desc: "On a hit, add the die to damage; the target makes a WIS save or has Disadvantage attacking anyone but you until your next turn ends." },
  "Heroic Leap": { source: "D&D: World of Warcraft (2026)",
    desc: "Bonus Action: leap up to your STR score in feet; creatures within 5 ft where you land make a STR save, taking Bludgeoning damage equal to the die roll (half on a success)." },
  "Lunging Attack": { source: "Player's Handbook (2024)",
    desc: "Bonus Action: Dash. If you move 5+ ft in a straight line right before a melee hit with the Attack action this turn, add the die to that damage." },
  "Maneuvering Attack": { source: "Player's Handbook (2024)",
    desc: "On a hit, add the die to damage; a willing ally who sees or hears you may react by moving up to half its Speed, and your target can't make Opportunity Attacks against that move." },
  "Menacing Attack": { source: "Player's Handbook (2024)",
    desc: "On a hit, add the die to damage; the target makes a WIS save or is Frightened until your next turn ends." },
  "Mortal Strike": { source: "D&D: World of Warcraft (2026)",
    desc: "On a hit, add the die to damage; the target can't regain HP until your next turn ends." },
  "Parry": { source: "Player's Handbook (2024)",
    desc: "Reaction when a melee attack roll damages you: reduce the damage by the die roll + your STR or DEX modifier." },
  "Precision Attack": { source: "Player's Handbook (2024)",
    desc: "When you miss with an attack roll, add the die roll to it — it may hit." },
  "Pushing Attack": { source: "Player's Handbook (2024)",
    desc: "On a weapon or Unarmed Strike hit, add the die to damage; a Large or smaller target makes a STR save or is pushed up to 15 ft away." },
  "Rally": { source: "Player's Handbook (2024)",
    desc: "Bonus Action: an ally within 30 ft who sees or hears you gains Temporary HP equal to the die roll + half your Fighter level (rounded down)." },
  "Riposte": { source: "Player's Handbook (2024)",
    desc: "Reaction when a melee attack misses you: strike back with one melee weapon or Unarmed Strike attack, adding the die to damage on a hit." },
  "Sweeping Attack": { source: "Player's Handbook (2024)",
    desc: "On a melee weapon or Unarmed Strike hit, pick another creature within 5 ft of the target and your reach: if the original roll would hit it, it takes the die roll as damage of the same type." },
  "Tactical Assessment": { source: "Player's Handbook (2024)",
    desc: "Add the die to an INT (History or Investigation) or WIS (Insight) check." },
  "Trip Attack": { source: "Player's Handbook (2024)",
    desc: "On a weapon or Unarmed Strike hit, add the die to damage; a Large or smaller target makes a STR save or falls Prone." },
  "Warding Maneuver": { source: "D&D: World of Warcraft (2026)",
    desc: "Reaction when you or a creature within 5 ft is hit, while you wield a melee weapon or Shield: add the die to its AC against that attack; if it still hits, the target resists the damage." },
};

const FEATURE_CHOICES = {
  /* Calcules par featureOptions selon la classe et le niveau. */
  'Eldritch Invocations': { invocations: true },
  'Maneuvers': { manoeuvres: true },
  /* Choix qui decoulent d'une invocation : un don d'origine par Lessons of
     the First Ones, et le Livre des ombres de Pact of the Tome (3 sorts
     mineurs et 2 rituels de niveau 1, de n'importe quelle liste). */
  'Lessons of the First Ones': { donsOrigine: true },
  'Book of Shadows — Cantrips': { grimoire: 'mineurs' },
  'Book of Shadows — Rituals': { grimoire: 'rituels' },
  /* Battle Master : une competence de la liste du Guerrier de niveau 1. */
  'Student of War': { competence: 'Fighter' },
  /* Les armes viennent de ARMES_MAITRISE selon la classe, le nombre selon le
     niveau : featureOptions le calcule (maitrise: true). */
  'Weapon Mastery': { maitrise: true },

  /* Les dix styles du PHB 2024 sont des dons de categorie « Fighting Style
     Feat », ouverts aux trois classes : « You gain a Fighting Style feat of your
     choice » chez le Guerrier comme chez le Paladin et le Rodeur. Seuls Blessed
     Warrior et Druidic Warrior restent des options exclusives de la capacite de
     classe — ce ne sont pas des dons. Arcane Warrior est un don, d'Arcana
     Unleashed, ouvert aux trois aussi. */
  'Fighting Style': {
    pick: 1,
    options: ['Archery','Blind Fighting','Defense','Dueling','Great Weapon Fighting',
              'Interception','Protection','Thrown Weapon Fighting','Two-Weapon Fighting',
              'Unarmed Fighting','Arcane Warrior','Pack Fighting','Prone Fighting'],
    perClassExtra: {
      Paladin: ['Blessed Warrior'],
      Ranger:  ['Druidic Warrior'],
    },
    perSubclassExtra: { 'Demon Hunter': ['Void Warrior'] },
    desc: {
      'Void Warrior':         'Demon Hunter only: learn 2 Warlock cantrips, cast as Ranger spells with WIS. Swap one on each Ranger level gained.',
      'Archery':              '+2 to attack rolls with Ranged weapons.',
      'Blind Fighting':       'You have Blindsight out to 10 ft.',
      'Defense':              '+1 AC while wearing Light, Medium or Heavy armor.',
      'Dueling':              '+2 damage with a Melee weapon held in one hand, with no other weapon.',
      'Great Weapon Fighting':'Treat any 1 or 2 on a damage die as a 3, with a Melee weapon held in two hands (Two-Handed or Versatile).',
      'Interception':         'Reaction when a creature within 5 ft is hit: reduce the damage by 1d10 + your Proficiency Bonus.',
      'Protection':           'Reaction with a Shield: Disadvantage on the triggering attack against a creature within 5 ft, and on all other attacks against it until the start of your next turn while you stay within 5 ft.',
      'Thrown Weapon Fighting':'+2 damage when you hit with a weapon that has the Thrown property.',
      'Two-Weapon Fighting':  'Add your ability modifier to the damage of the extra attack made with a Light weapon.',
      'Unarmed Fighting':     'Your Unarmed Strike deals 1d6 + STR Bludgeoning damage, or 1d8 with both hands free. Once per turn, deal 1d4 Bludgeoning damage to a creature you have Grappled.',
      'Arcane Warrior':       'You learn two Wizard cantrips; INT, WIS or CHA is your spellcasting ability for them.',
      'Pack Fighting':        'Melee damage bonus against a creature that has an ally of yours (not Incapacitated) within 5 ft: half your Proficiency Bonus, or all of it if that ally has this feat too.',
      'Prone Fighting':       'Being Prone gives you no Disadvantage on your attacks and gives attackers no Advantage against you.',
      'Blessed Warrior':      'You learn two Cleric cantrips; Charisma is your spellcasting ability for them. Paladin only — not a feat.',
      'Druidic Warrior':      'You learn two Druid cantrips; Wisdom is your spellcasting ability for them. Ranger only — not a feat.',
    },
  },
  'Additional Fighting Style': { pick: 1, inherit: 'Fighting Style' },

  'Divine Order': {
    pick: 1,
    options: ['Protector','Thaumaturge'],
    desc: {
      'Protector':   'Proficiency with Martial weapons and training with Heavy armor.',
      /* Pas une Expertise : un bonus egal au modificateur de Sagesse. */
      'Thaumaturge': 'One extra Cleric cantrip, and a bonus to your Intelligence (Arcana or Religion) checks equal to your WIS modifier (minimum +1).',
    },
  },

  'Primal Order': {
    pick: 1,
    options: ['Magician','Warden'],
    desc: {
      /* Un sort mineur de DRUIDE, et un bonus aux jets d'Intelligence — pas un
         sort de Nature toujours prepare, qui n'existe pas dans cette option. */
      'Magician': 'One extra Druid cantrip, and a bonus to your Intelligence (Arcana or Nature) checks equal to your WIS modifier (minimum +1).',
      'Warden':   'Proficiency with Martial weapons and training with Medium armor.',
    },
  },

  'Elemental Fury': {
    pick: 1,
    options: ['Primal Strike','Potent Spellcasting'],
    desc: {
      'Primal Strike':       'Once per turn, a weapon or Wild Shape attack hit deals an extra 1d8 Cold, Fire, Lightning or Thunder damage (2d8 at level 15).',
      'Potent Spellcasting': 'Add your WIS modifier to the damage of your Druid cantrips (and +300 ft of range at level 15).',
    },
  },

  /* Clerc niveau 7 : un choix en 2024, pas un cumul. */
  'Blessed Strikes': {
    pick: 1,
    options: ['Divine Strike','Potent Spellcasting'],
    desc: {
      'Divine Strike':       'Once per turn, a weapon hit deals an extra 1d8 Necrotic or Radiant damage (2d8 at level 14).',
      'Potent Spellcasting': 'Add your WIS modifier to the damage of your Cleric cantrips (and Temporary HP at level 14).',
    },
  },

  /* « Deft Explorer » n'est plus un choix : ses deux benefices sont cumules
     en 2024, et l'Expertise passe par expertise:1 sur la capacite elle-meme. */

  /* Les paliers 10 et 17 rejouent la meme liste. Sans ces deux entrees, la
     correspondance par nom exact echouait et aucune option n'etait proposee. */
  'Metamagic (2 more)':  { pick: 2, inherit: 'Metamagic' },
  'Metamagic (2 final)': { pick: 2, inherit: 'Metamagic' },

  /* ── Choix des sous-classes ──
     classe       : seule classe concernee (deux classes ont « Bonus Proficiencies ») ;
     texte        : la capacite donne plus que ce choix, son texte reste affiche ;
     competences  : l'option est une competence, cochee sur la fiche (expertise : doublee) ;
     sorts        : sorts toujours prets selon l'option, « niveau de classe: noms · … » ;
     domaine      : l'option est un domaine de Clerc, dont on prend la table ;
     listeSorts   : l'option est un sort { classes, ecole, min, max }, max 'emplacements' par defaut ;
     paliers      : { niveau de classe: nombre total de choix } ;
     menus        : la capacite demande plusieurs choix separes. */
  "Hunter's Prey": {
    classe: 'Ranger', texte: true,
    options: ['Colossus Slayer', 'Horde Breaker'],
    desc: {
      'Colossus Slayer': 'Once per turn, a weapon hit deals an extra 1d8 damage if the target is missing any HP.',
      'Horde Breaker':   'Once on each of your turns when you attack with a weapon, make another attack with it against a different creature within 5 ft of the first, within range, that you have not attacked this turn.',
    },
  },
  'Defensive Tactics': {
    classe: 'Ranger', texte: true,
    options: ['Escape the Horde', 'Multiattack Defense'],
    desc: {
      'Escape the Horde':    'Opportunity Attacks have Disadvantage against you.',
      'Multiattack Defense': 'A creature that hits you has Disadvantage on its other attack rolls against you this turn.',
    },
  },
  'Aspect of the Wilds': {
    classe: 'Barbarian', texte: true,
    options: ['Owl', 'Panther', 'Salmon'],
    desc: {
      'Owl':     'Darkvision 60 ft, or +60 ft if you already have it.',
      'Panther': 'Climb Speed equal to your Speed.',
      'Salmon':  'Swim Speed equal to your Speed.',
    },
  },
  'Elemental Affinity': {
    classe: 'Sorcerer', texte: true,
    options: ['Acid', 'Cold', 'Fire', 'Lightning', 'Poison'],
    desc: {
      'Acid':      'Resistance to Acid, and + CHA to one damage roll of your Acid spells.',
      'Cold':      'Resistance to Cold, and + CHA to one damage roll of your Cold spells.',
      'Fire':      'Resistance to Fire, and + CHA to one damage roll of your Fire spells.',
      'Lightning': 'Resistance to Lightning, and + CHA to one damage roll of your Lightning spells.',
      'Poison':    'Resistance to Poison, and + CHA to one damage roll of your Poison spells.',
    },
  },
  'Armor Model': {
    classe: 'Artificer', texte: true,
    options: ['Dreadnaught', 'Guardian', 'Infiltrator'],
    desc: {
      'Dreadnaught': 'Force Demolisher: Simple Melee weapon with Reach, 1d10 Force; on a hit, push or pull a smaller creature up to 10 ft. Giant Stature: Bonus Action, 1 minute, reach +5 ft and you become Large if smaller; INT modifier uses (min 1) per Long Rest.',
      'Guardian':    'Thunder Pulse: Simple Melee weapon, 1d8 Thunder; a creature it hits has Disadvantage on attacks against others until your next turn starts. Defensive Field: while Bloodied, Bonus Action to gain Temporary HP equal to your Artificer level.',
      'Infiltrator': 'Lightning Launcher: Simple Ranged weapon (90/300 ft), 1d6 Lightning, +1d6 once on each of your turns. Powered Steps: Speed +5 ft. Dampening Field: Advantage on DEX (Stealth) checks.',
    },
  },
  'Bonus Proficiencies': { classe: 'Bard', texte: true, pick: 3, competences: 'toutes' },
  'Otherworldly Glamour': { classe: 'Ranger',  texte: true, competences: ['Deception', 'Performance', 'Persuasion'] },
  'Knightly Envoy':       { classe: 'Fighter', texte: true, competences: ['Insight', 'Intimidation', 'Performance', 'Persuasion'] },
  'Blessings of Knowledge': { classe: 'Cleric', texte: true, pick: 2, expertise: true, competences: ['Arcana', 'History', 'Nature', 'Religion'] },
  'Combat Theatrics':     { classe: 'Fighter', texte: true, competences: ['Acrobatics', 'Athletics', 'Deception', 'Intimidation', 'Performance'] },
  'Diabolical Gift':      { classe: 'Fighter', texte: true, competences: ['Deception', 'Performance', 'Sleight of Hand'] },
  'Bonus Proficiency':    { classe: 'Fighter', texte: true, competences: ['Animal Handling', 'History', 'Insight', 'Performance', 'Persuasion'],
                            options: ['A language instead'], desc: { 'A language instead': 'No skill: note the language you learn in your languages.' } },
  'Charming Presence':    { classe: 'Rogue',   texte: true, competences: ['Deception', 'Intimidation', 'Performance', 'Persuasion'] },
  "Genie's Splendor":     { classe: 'Paladin', texte: true, competences: ['Acrobatics', 'Intimidation', 'Performance', 'Persuasion'] },
  'Training in War and Song':     { classe: 'Wizard', texte: true, competences: ['Acrobatics', 'Athletics', 'Performance', 'Persuasion'] },
  'Enchanting Conversationalist': { classe: 'Wizard', texte: true, competences: ['Deception', 'Intimidation', 'Persuasion'] },
  "Ancestor's Lore":      { classe: 'Sorcerer', texte: true, competences: ['Arcana', 'History', 'Investigation', 'Nature', 'Religion'] },

  'Primal Lore': { classe: 'Bard', texte: true, menus: ['Primal Lore — Skill', 'Primal Lore — Cantrip'] },
  'Primal Lore — Skill': { classe: 'Bard', competences: ['Animal Handling', 'Insight', 'Medicine', 'Nature', 'Perception', 'Survival'] },
  'Primal Lore — Cantrip': { classe: 'Bard', listeSorts: { classes: ['Druid'], min: 0, max: 0 } },
  'Student of Arcana': { classe: 'Cleric', texte: true, menus: ['Student of Arcana — Skill', 'Student of Arcana — Cantrips'] },
  'Student of Arcana — Skill': { classe: 'Cleric', competences: ['Arcana', 'History', 'Insight', 'Medicine', 'Persuasion', 'Religion'] },
  'Student of Arcana — Cantrips': { classe: 'Cleric', pick: 2, listeSorts: { classes: ['Wizard'], min: 0, max: 0 } },
  'Magical Mastery': { classe: 'Cleric', texte: true, menus: ['Magical Mastery — Level 6', 'Magical Mastery — Level 7', 'Magical Mastery — Level 8', 'Magical Mastery — Level 9'] },
  'Magical Mastery — Level 6': { classe: 'Cleric', listeSorts: { classes: ['Wizard'], min: 6, max: 6 } },
  'Magical Mastery — Level 7': { classe: 'Cleric', listeSorts: { classes: ['Wizard'], min: 7, max: 7 } },
  'Magical Mastery — Level 8': { classe: 'Cleric', listeSorts: { classes: ['Wizard'], min: 8, max: 8 } },
  'Magical Mastery — Level 9': { classe: 'Cleric', listeSorts: { classes: ['Wizard'], min: 9, max: 9 } },
  'Magical Discoveries': { classe: 'Bard', texte: true, pick: 2, listeSorts: { classes: ['Cleric', 'Druid', 'Wizard'], min: 0 } },

  /* Magicien : deux sorts de l'ecole au niveau 3, puis un par nouveau niveau
     d'emplacements. Ils vont au grimoire, pas parmi les sorts toujours prets. */
  ...Object.fromEntries(['Abjuration', 'Conjuration', 'Divination', 'Enchantment', 'Evocation', 'Illusion', 'Necromancy', 'Transmutation']
    .map(ecole => [ecole + ' Savant', {
      classe: 'Wizard', texte: true, pick: 2, paliers: { 3: 2, 5: 3, 7: 4, 9: 5, 11: 6, 13: 7, 15: 8, 17: 9 },
      listeSorts: { classes: ['Wizard'], ecole, min: 1, grimoire: true },
    }])),

  'Arcane Archer Lore': {
    classe: 'Fighter', texte: true,
    options: ['Druidcraft', 'Prestidigitation'],
    desc: { 'Druidcraft': 'You know this cantrip; INT is your spellcasting ability for it.', 'Prestidigitation': 'You know this cantrip; INT is your spellcasting ability for it.' },
    sorts: { 'Druidcraft': '3: Druidcraft', 'Prestidigitation': '3: Prestidigitation' },
  },
  'Arcane Shot': {
    classe: 'Fighter', texte: true, pick: 2, paliers: { 3: 2, 7: 3, 10: 4, 15: 5, 18: 6 },
    options: ['Banishing Shot', 'Beguiling Shot', 'Bursting Shot', 'Enfeebling Shot', 'Grasping Shot', 'Piercing Shot', 'Seeking Shot', 'Shadow Shot'],
    desc: {
      'Banishing Shot':  '+1 die Psychic; CHA save or banished (Incapacitated, Speed 0) until the end of its next turn.',
      'Beguiling Shot':  '+2 dice Psychic; WIS save or Charmed by you or an ally within 30 ft of it until your next turn starts.',
      'Bursting Shot':   'The target and each creature within 10 ft of it take 2 dice Force.',
      'Enfeebling Shot': '+2 dice Necrotic; CON save or Poisoned until the end of its next turn, its hits dealing 1 die less.',
      'Grasping Shot':   '+1 die Slashing; STR save or Restrained for 1 minute (Athletics check against your DC to escape).',
      'Piercing Shot':   'No attack roll: 30-ft Line ignoring cover, DEX save, normal damage + 2 dice Piercing, half on a success.',
      'Seeking Shot':    'No attack roll: a creature seen in the last minute, DEX save, normal damage + 2 dice Force and you learn its location; half damage only on a success.',
      'Shadow Shot':     '+1 die Psychic; WIS save or Blinded until the end of its next turn.',
    },
  },
  'Infernal Equipment': {
    classe: 'Fighter', texte: true,
    options: ['Cold', 'Fire', 'Necrotic'],
    desc: { 'Cold': 'Resistance to Cold in Heavy armor or with a Shield.', 'Fire': 'Resistance to Fire in Heavy armor or with a Shield.', 'Necrotic': 'Resistance to Necrotic in Heavy armor or with a Shield.' },
  },
  'Beast Tattoos': {
    classe: 'Monk', texte: true, pick: 2,
    options: ['Bat', 'Butterfly', 'Crane', 'Horse', 'Tortoise'],
    desc: {
      'Bat':       'Dancing Lights, and Blindsight 10 ft.',
      'Butterfly': 'Light, and DEX instead of STR for the height of a High Jump.',
      'Crane':     'Guidance; a missed Flurry of Blows attack gives Advantage on your next attack against that creature before the end of your next turn.',
      'Horse':     'Message; 1 Focus Point on Step of the Wind gives +10 ft Speed until your next turn.',
      'Tortoise':  'Spare the Dying; 1 Focus Point on Patient Defense gives +1 AC until your next turn.',
    },
    sorts: { 'Bat': '3: Dancing Lights', 'Butterfly': '3: Light', 'Crane': '3: Guidance', 'Horse': '3: Message', 'Tortoise': '3: Spare the Dying' },
  },
  'Celestial Tattoo': {
    classe: 'Monk', texte: true,
    options: ['Comet', 'Eclipse', 'Sunburst'],
    desc: {
      'Comet':    '1 Focus Point: add your Martial Arts die to the WIS check of the Search action.',
      'Eclipse':  '1 Focus Point: add your Martial Arts die to the DEX (Stealth) check of the Hide action.',
      'Sunburst': '1 Focus Point: add your Martial Arts die to the INT check of the Study action.',
    },
  },
  'Nature Tattoo': {
    classe: 'Monk', texte: true,
    options: ['Sea Storm (Cold)', 'Sea Storm (Lightning)', 'Sea Storm (Thunder)', 'Volcano (Acid)', 'Volcano (Fire)', 'Volcano (Poison)'],
    desc: {
      'Sea Storm (Cold)': 'Resistance to Cold damage.', 'Sea Storm (Lightning)': 'Resistance to Lightning damage.', 'Sea Storm (Thunder)': 'Resistance to Thunder damage.',
      'Volcano (Acid)': 'Resistance to Acid damage.', 'Volcano (Fire)': 'Resistance to Fire damage.', 'Volcano (Poison)': 'Resistance to Poison damage.',
    },
  },
  'Monster Tattoo': {
    classe: 'Monk', texte: true,
    options: ['Beholder', 'Chromatic Dragon', 'Displacer Beast', 'Troll'],
    desc: {
      'Beholder':         '1 Focus Point: hovering Fly Speed for 10 minutes. Magic action, 1 Focus Point: four Force rays within 120 ft.',
      'Chromatic Dragon': '1 Focus Point: replace one attack with a 30-ft Cone of Acid, Cold, Fire, Lightning or Poison.',
      'Displacer Beast':  '1 extra Focus Point on Flurry of Blows or Step of the Wind: cast Mirror Image with it.',
      'Troll':            'While Bloodied with at least 1 HP, regain 5 + WIS HP at the start of each of your turns.',
    },
  },
  "Transmuter's Stone": {
    classe: 'Wizard', texte: true,
    options: ['Darkvision', 'Speed', 'Resistance to Acid', 'Resistance to Cold', 'Resistance to Fire', 'Resistance to Lightning', 'Resistance to Poison', 'Resistance to Thunder'],
    desc: {
      'Darkvision': 'The bearer has Darkvision 60 ft, or +60 ft.', 'Speed': "The bearer's Speed increases by 10 ft.",
      'Resistance to Acid': 'For the bearer of the stone.', 'Resistance to Cold': 'For the bearer of the stone.', 'Resistance to Fire': 'For the bearer of the stone.',
      'Resistance to Lightning': 'For the bearer of the stone.', 'Resistance to Poison': 'For the bearer of the stone.', 'Resistance to Thunder': 'For the bearer of the stone.',
    },
  },
  'Fiendish Resilience': {
    classe: 'Warlock', texte: true,
    options: ['Acid', 'Bludgeoning', 'Cold', 'Fire', 'Lightning', 'Necrotic', 'Piercing', 'Poison', 'Psychic', 'Radiant', 'Slashing', 'Thunder'],
    desc: Object.fromEntries(['Acid', 'Bludgeoning', 'Cold', 'Fire', 'Lightning', 'Necrotic', 'Piercing', 'Poison', 'Psychic', 'Radiant', 'Slashing', 'Thunder']
      .map(t => [t, 'Resistance to ' + t + ' until you choose another type.'])),
  },
  'Circle of the Land Spells': {
    classe: 'Druid', texte: true,
    options: ['Arid', 'Polar', 'Temperate', 'Tropical'],
    desc: {
      'Arid':      "Prepares that land's spells. Nature's Ward (level 10): Resistance to Fire.",
      'Polar':     "Prepares that land's spells. Nature's Ward (level 10): Resistance to Cold.",
      'Temperate': "Prepares that land's spells. Nature's Ward (level 10): Resistance to Lightning.",
      'Tropical':  "Prepares that land's spells. Nature's Ward (level 10): Resistance to Poison.",
    },
    sorts: {
      'Arid':      '3: Blur, Burning Hands, Fire Bolt · 5: Fireball · 7: Blight · 9: Wall of Stone',
      'Polar':     '3: Fog Cloud, Hold Person, Ray of Frost · 5: Sleet Storm · 7: Ice Storm · 9: Cone of Cold',
      'Temperate': '3: Misty Step, Shocking Grasp, Sleep · 5: Lightning Bolt · 7: Freedom of Movement · 9: Tree Stride',
      'Tropical':  '3: Acid Splash, Ray of Sickness, Web · 5: Stinking Cloud · 7: Polymorph · 9: Insect Plague',
    },
  },
  'Demon Hunter Spells': {
    classe: 'Ranger', texte: true,
    options: ['Devourer', 'Havoc', 'Vengeance'],
    desc: {
      'Devourer':  'Adds Consume Soul, Misty Step, Soul Reap, Collapsing Star and Steel Wind Strike as you level.',
      'Havoc':     'Adds Fel Rush, Eye Beam, Blink, Fire Shield and Conjure Volley as you level.',
      'Vengeance': 'Adds Infernal Strike, Fiery Brand, Demon Spikes, Banishment and Sigil of Chains as you level.',
    },
    sorts: {
      '*':         '3: Throw Glaive · 5: Sigil of Flame · 9: Metamorphosis · 13: Chaos Nova · 17: Destructive Wave',
      'Devourer':  '3: Consume Soul · 5: Misty Step · 9: Soul Reap · 13: Collapsing Star · 17: Steel Wind Strike',
      'Havoc':     '3: Fel Rush · 5: Eye Beam · 9: Blink · 13: Fire Shield · 17: Conjure Volley',
      'Vengeance': '3: Infernal Strike · 5: Fiery Brand · 9: Demon Spikes · 13: Banishment · 17: Sigil of Chains',
    },
  },
  'Elemental Node': {
    classe: 'Warlock', texte: true,
    options: ['Air', 'Earth', 'Fire', 'Water'],
    desc: {
      'Air':   'Thunder damage. Also sets your Elemental Spells.',
      'Earth': 'Acid damage. Also sets your Elemental Spells.',
      'Fire':  'Fire damage. Also sets your Elemental Spells.',
      'Water': 'Cold damage. Also sets your Elemental Spells.',
    },
    sorts: {
      '*':     '3: Chromatic Orb, Darkvision · 5: Elemental Weapon · 7: Summon Elemental · 9: Commune with Nature',
      'Air':   '3: Feather Fall, Shatter · 5: Fly · 7: Freedom of Movement · 9: Steel Wind Strike',
      'Earth': '3: Entangle, Knock · 5: Plant Growth · 7: Vitriolic Sphere · 9: Wall of Stone',
      'Fire':  '3: Burning Hands, Heat Metal · 5: Fireball · 7: Wall of Fire · 9: Flame Strike',
      'Water': '3: Alter Self, Ice Knife · 5: Water Walk · 7: Control Water · 9: Cone of Cold',
    },
  },
  'Primal Companion': {
    classe: 'Ranger', texte: true,
    options: ['Beast of the Land', 'Beast of the Sea', 'Beast of the Sky'],
    desc: {
      'Beast of the Land': 'Medium, HP 5 + 5 × Ranger level, Speed and Climb 40 ft. Strike: 1d8 + 2 + WIS; after moving 20 ft straight at the target, +1d6 and Prone if Large or smaller.',
      'Beast of the Sea':  'Medium, amphibious, HP 5 + 5 × Ranger level, Speed 5 ft, Swim 60 ft. Strike: 1d6 + 2 + WIS and the target is Grappled (escape DC = your spell save DC).',
      'Beast of the Sky':  'Small, HP 4 + 4 × Ranger level, Speed 10 ft, Fly 60 ft, no Opportunity Attacks when it flies away. Strike: 1d4 + 3 + WIS Slashing.',
    },
  },
  'Dread Allegiance': {
    classe: 'Rogue', texte: true,
    options: ['Bane', 'Bhaal', 'Myrkul'],
    desc: {
      'Bane':   'Resistance to Psychic, and Minor Illusion (INT).',
      'Bhaal':  'Resistance to Poison, and Blade Ward (INT).',
      'Myrkul': 'Resistance to Necrotic, and Chill Touch (INT).',
    },
    sorts: { 'Bane': '3: Minor Illusion', 'Bhaal': '3: Blade Ward', 'Myrkul': '3: Chill Touch' },
  },
  'Vestige Companion': {
    classe: 'Warlock', texte: true,
    options: ['Celestial', 'Fiend', 'Undead'],
    desc: {
      'Celestial': 'Radiant strike and Resistance; Divine Power: Healing Touch.',
      'Fiend':     'Fire strike and Resistance; Divine Power: Fiendish Swap.',
      'Undead':    'Necrotic strike and Resistance; Divine Power: Cursed Invocation.',
    },
  },
  'Vestige Spells': {
    classe: 'Warlock', texte: true, domaine: true,
    options: ['Life', 'Light', 'Trickery', 'War'],
    desc: {
      'Life': 'The Life Domain Spells, always prepared.', 'Light': 'The Light Domain Spells, always prepared.',
      'Trickery': 'The Trickery Domain Spells, always prepared.', 'War': 'The War Domain Spells, always prepared.',
    },
  },

  'Metamagic': {
    pick: 2,
    options: ['Careful','Distant','Empowered','Extended','Heightened','Quickened','Seeking','Subtle','Transmuted','Twinned'],
    desc: {
      'Careful':    'Protect chosen allies from your own spell.',
      'Distant':    'Double the range of a spell.',
      'Empowered':  'Reroll damage dice.',
      'Extended':   'Double the duration.',
      'Heightened': 'One target has Disadvantage on its save.',
      'Quickened':  'Cast with a Bonus Action.',
      'Seeking':    'Reroll a missed spell attack.',
      'Subtle':     'Cast without Verbal or Somatic components.',
      'Transmuted': 'Change the damage type.',
      'Twinned':    'Target a second creature.',
    },
  },
};

/* ── Prérequis de multiclassage (PHB 2024) ──
   Il faut 13 dans chacune des caractéristiques listées, à la fois pour la classe
   qu'on quitte et pour celle qu'on prend. `any: true` = une seule suffit. */
const MULTICLASS_PREREQ = {
  'Artificer':  { abils:['int'] },
  'Barbarian':  { abils:['for'] },
  'Bard':       { abils:['cha'] },
  'Cleric':     { abils:['sag'] },
  'Druid':      { abils:['sag'] },
  'Fighter':    { abils:['for','dex'], any:true },
  'Monk':       { abils:['dex','sag'] },
  'Paladin':    { abils:['for','cha'] },
  'Psion':      { abils:['int'] },
  'Ranger':     { abils:['dex','sag'] },
  'Rogue':      { abils:['dex'] },
  'Sorcerer':   { abils:['cha'] },
  'Warlock':    { abils:['cha'] },
  'Wizard':     { abils:['int'] },
};

/* ════════════════════════════════════════════════════════════
   D&D 2024 BACKGROUNDS (PHB) — chaque background donne :
   +2/+1 (ou +1/+1/+1) réparti sur 3 caractéristiques, un Origin Feat,
   2 compétences, 1 outil et un équipement de départ.
   ════════════════════════════════════════════════════════════ */
const ORIGIN_FEATS = {
  'Alert':            "Add your Proficiency Bonus to Initiative. Right after rolling, you can swap your Initiative with a willing ally's in the same combat, unless one of you is Incapacitated.",
  'Crafter':          "Proficiency with three Artisan's Tools. 20% discount on nonmagical items. On a Long Rest, craft one simple piece of gear tied to tools you're proficient with and have on hand; it falls apart at the end of your next Long Rest.",
  'Healer':           "Utilize action: spend one use of a Healer's Kit on a creature within 5 ft. It can spend one of its Hit Dice; roll it, and it regains that much + your Proficiency Bonus. When a die you roll to restore HP with this or with a spell shows a 1, you can reroll it once.",
  'Lucky':            "You have Luck Points equal to your Proficiency Bonus (regained on Long Rest). Spend one to gain Advantage on a d20 Test, or to impose Disadvantage on an attack against you.",
  'Magic Initiate':   "Learn 2 cantrips and one level-1 spell from a chosen class list (Cleric, Druid or Wizard). Cast the level-1 spell once per Long Rest for free, or with slots.",
  'Musician':         "Proficiency with three Musical Instruments. After a Rest, give Heroic Inspiration to allies equal to your Proficiency Bonus.",
  'Savage Attacker':  "Once per turn when you hit with a weapon, roll its damage dice twice and use either roll.",
  'Skilled':          "Proficiency in any combination of three skills or tools of your choice.",
  'Tavern Brawler':   "Your Unarmed Strike can deal 1d4 + STR modifier Bludgeoning damage, and you can reroll a 1 on its damage dice. Once per turn, when you hit with one as part of the Attack action, you can both deal damage and push the target 5 ft. Proficiency with improvised weapons.",
  'Tough':            "Your Hit Point maximum increases by twice your character level.",
  /* ── Arcana Unleashed (2026) — un don par faction du livre ── */
  'Arcane Artist':    "Learn Minor Illusion. When you cast an Illusion spell, one ally within 30 ft who can see you gains Heroic Inspiration (once per Long Rest).",
  'Arcane Eloquence': "Learn Vicious Mockery. Add 1d4 to your Deception, Intimidation and Persuasion checks.",
  'Arcane Infiltrator':"Learn Friends. You can take the Dodge action as a Bonus Action, a number of times equal to your Proficiency Bonus per Long Rest.",
  'Arcane Omens':     "Learn Guidance. Reaction when you or a creature within 30 ft fails a save: add 1d4 to the roll (PB times per Long Rest).",
  'Arcane Overload':  "Learn Fire Bolt. When an Evocation spell you cast deals damage, add your Proficiency Bonus to one damage roll (once per Long Rest).",
  'Arcane Safeguard': "Learn Resistance, castable as a Bonus Action (PB times per Long Rest). When you take the Help action on an ability check, the ally gains Temp HP equal to your Proficiency Bonus.",
  'Arcane Undertaker':"Learn a Necromancy cantrip from the Cleric or Wizard list. Add 1d4 to History and Medicine checks. Stabilising a creature at 0 HP with the Help action grants you Heroic Inspiration (once per Long Rest).",
  'Familiar Friend':  "You always have Find Familiar prepared and can cast it once per Long Rest without a slot or Material components.",
  'Portal Jumper':    "Resistance to Necrotic, Psychic or Radiant damage (your choice). Spend 15 ft of movement to teleport 15 ft (PB times per Long Rest, once per turn).",
  'Transmuted Anatomy':"+5 ft Speed. Advantage on saves against forced shape-shifting, and a Reaction to add 1d4 to a failed CON save (PB times per Long Rest).",
  /* ── Forgotten Realms: Heroes of Faerûn ── */
  'Cult of the Dragon Initiate': "You know Draconic (or another language if you already did). Magic action: a creature within 30 ft makes a WIS save (DC 8 + WIS mod + PB) or is Frightened until the end of your next turn; then it is immune for 24 h. When you frighten a creature you can gain Heroic Inspiration (once per Short or Long Rest).",
  'Emerald Enclave Fledgling': "You always have Speak with Animals prepared; cast as a Ritual, it lasts 8 hours. When you take the Help action, you can swap places with a willing ally within 5 ft without provoking Opportunity Attacks.",
  'Harper Agent':     "You know Thieves' Cant and are proficient with one Musical Instrument. When you Help an ally's attack, the enemy you distract can be up to 30 ft away if it can see or hear you.",
  "Lords' Alliance Agent": "Once per turn when you score a Critical Hit, an ally within 30 ft without Heroic Inspiration gains it. When an enemy damages an ally within 5 ft of you, you have Advantage on your next attack against it before the end of your next turn.",
  'Purple Dragon Rook': "Proficiency in Insight, Performance or Persuasion. When you roll Initiative (once per Long Rest), give Heroic Inspiration to as many creatures within 30 ft as your Proficiency Bonus.",
  'Spellfire Spark':  "Learn Sacred Flame, castable as a Bonus Action (PB times per Long Rest). Once per turn, reduce the damage you take from a spell or magical effect by 1d4.",
  'Tyro of the Gauntlet': "Reaction: keep an ally within 5 ft from being pushed or pulled. When you take the Ready action, the next attack against you before your next turn has Disadvantage.",
  'Zhentarim Ruffian': "Roll the damage dice of your Opportunity Attacks twice and use either roll. When you roll Initiative, you can spend Heroic Inspiration to give you and your allies Advantage on that roll.",
  /* ── Lorwyn: First Light ── */
  'Child of the Sun': "You and allies within 10 ft have Advantage on saves against the Blinded condition. Learn Faerie Fire: cast it once per Long Rest without a slot (damage can't break that Concentration), or with your slots.",
  'Shadowmoor Hexer': "You always have Hex prepared and can cast it once per Long Rest without a slot. When a creature under your Hex hits you, it takes Psychic damage equal to your Proficiency Bonus (once per turn).",
  /* ── Ravenloft: The Horrors Within ── */
  'Sharp Eye':        "When you take the Search or Study action, give yourself Advantage on its ability check (PB times per Long Rest). A failed check doesn't use it up.",
  'Survivor':         "When your Initiative d20 shows 9 or lower, you can reroll it. Reaction when you fail a save against the Charmed or Frightened condition (once per Long Rest): add your Proficiency Bonus to it.",
  /* ── Astarion's Book of Hungers ── */
  'Tireless Reveler': "When an ally within 60 ft spends Heroic Inspiration, you can gain it if you have none. PB times per Short or Long Rest.",
  'Vampire Hunter':   "Advantage on checks to escape a grapple or nonmagical restraints. Reaction when you take Necrotic damage (once per Short or Long Rest): reduce it by your Proficiency Bonus in d6s.",
  "Vampire's Plaything": "On a Long Rest, fill an empty vial with a Potion of Healing or an Antitoxin that lasts until your next one. Bonus Action to Dash or Disengage (PB times per Long Rest). Your former vampire master can speak to you by telepathy on the same plane.",
  /* ── D&D: World of Warcraft ── */
  'Arathi Heritage':  "Humans only. Advantage on saves against the Charmed condition. When you fail a save against the Unconscious condition, you can succeed instead; comes back after 1d4 Long Rests.",
  'Child of the Sea': "Humans only. You have a Swim Speed equal to your Speed, and you can hold your breath for 2 + your CON modifier minutes (minimum 1).",
  'Will to Survive':  "Humans only. When you are Incapacitated but not Unconscious, you can ignore that condition on your turn by gaining 1 Exhaustion level.",
};
/* ── Dons sans niveau requis, hors catégorie Origine ──
   Dragonmark (Eberron), Dark Gift (Ravenloft) et Planar Pact (D&D Beyond
   Drops). Un historique peut les donner, et un ASI y donne droit ; mais une
   capacité qui parle de « Origin feat » (Versatile, Lessons of the First Ones)
   ne les propose pas : ils ne sont donc pas dans ORIGIN_FEATS. */
const MARQUE = "No other Dragonmark feat";
const PACTE_PLAN = "No other Planar Pact feat";
const AUTRES_DONS = {
  'Aberrant Dragonmark': { cat:'Dragonmark', prereq:MARQUE, desc:"Learn a Sorcerer cantrip and a level-1 Sorcerer spell (CON is the ability): the spell is always prepared and castable once per Short or Long Rest without a slot. When you cast it you can spend a Hit Die: even, gain that many Temp HP; odd, one creature within 30 ft takes that much Force damage (you, if nobody else is there). Reaction when you fail a CON save (once per Long Rest): add 1d4." },
  'Mark of Detection': { cat:'Dragonmark', prereq:MARQUE, desc:"Add 1d4 to Investigation and Insight checks. Detect Magic and Detect Poison and Disease (See Invisibility from level 3) are always prepared, each castable once per Long Rest without a slot. If you cast spells, your list also gains Detect Evil and Good, Identify, Detect Thoughts, Find Traps, Clairvoyance, Nondetection, Arcane Eye, Divination and Legend Lore." },
  'Mark of Finding': { cat:'Dragonmark', prereq:MARQUE, desc:"Add 1d4 to Perception and Survival checks. Hunter's Mark (Locate Object from level 3) is always prepared, castable once per Long Rest without a slot. If you cast spells, your list also gains Faerie Fire, Longstrider, Locate Animals or Plants, Mind Spike, Clairvoyance, Speak with Plants, Divination, Locate Creature and Commune with Nature." },
  'Mark of Handling': { cat:'Dragonmark', prereq:MARQUE, desc:"Add 1d4 to Nature and Animal Handling checks. Animal Friendship and Speak with Animals are always prepared, each castable once per Long Rest without a slot; from level 3 they also work on Monstrosities with an INT of 3 or lower. If you cast spells, your list also gains Command, Find Familiar, Beast Sense, Calm Emotions, Beacon of Hope, Conjure Animals, Aura of Life, Dominate Beast and Awaken." },
  'Mark of Healing': { cat:'Dragonmark', prereq:MARQUE, desc:"Add 1d4 to Medicine checks and checks with a Herbalism Kit. Cure Wounds (Lesser Restoration from level 3) is always prepared, castable once per Long Rest without a slot. If you cast spells, your list also gains False Life, Healing Word, Arcane Vigor, Prayer of Healing, Aura of Vitality, Mass Healing Word, Aura of Life, Aura of Purity and Greater Restoration." },
  'Mark of Hospitality': { cat:'Dragonmark', prereq:MARQUE, desc:"Add 1d4 to Persuasion checks and checks with Brewer's Supplies or Cook's Utensils. Purify Food and Drink and Unseen Servant (Calm Emotions from level 3) are always prepared, each castable once per Long Rest without a slot. If you cast spells, your list also gains Goodberry, Sleep, Aid, Enhance Ability, Create Food and Water, Leomund's Tiny Hut, Aura of Purity, Mordenkainen's Private Sanctum and Hallow." },
  'Mark of Making': { cat:'Dragonmark', prereq:MARQUE, desc:"Add 1d4 to Arcana checks and checks with Artisan's Tools. Learn Mending. Magic Weapon is always prepared, castable once per Long Rest without a slot. If you cast spells, your list also gains Identify, Tenser's Floating Disk, Continual Flame, Spiritual Weapon, Conjure Barrage, Elemental Weapon, Fabricate, Stone Shape and Creation." },
  'Mark of Passage': { cat:'Dragonmark', prereq:MARQUE, desc:"Speed +5 ft. Add 1d4 to Athletics and Acrobatics checks. Misty Step is always prepared, castable once per Long Rest without a slot. If you cast spells, your list also gains Expeditious Retreat, Jump, Find Steed, Pass without Trace, Blink, Phantom Steed, Dimension Door, Freedom of Movement and Teleportation Circle." },
  'Mark of Scribing': { cat:'Dragonmark', prereq:MARQUE, desc:"Add 1d4 to History checks and checks with Calligrapher's Supplies. Learn Message. Comprehend Languages (Magic Mouth from level 3) is always prepared, castable once per Long Rest without a slot. If you cast spells, your list also gains Command, Illusory Script, Animal Messenger, Silence, Sending, Tongues, Arcane Eye, Confusion and Dream." },
  'Mark of Sentinel': { cat:'Dragonmark', prereq:MARQUE, desc:"Add 1d4 to Insight and Perception checks. Shield is always prepared, castable once per Long Rest without a slot. Reaction when a creature within 5 ft is hit (PB times per Long Rest): swap places and take the hit instead. If you cast spells, your list also gains Compelled Duel, Shield of Faith, Warding Bond, Zone of Truth, Counterspell, Protection from Energy, Death Ward, Guardian of Faith and Bigby's Hand." },
  'Mark of Shadow': { cat:'Dragonmark', prereq:MARQUE, desc:"Add 1d4 to Stealth and Performance checks. Learn Minor Illusion. Invisibility is always prepared, castable once per Long Rest without a slot. If you cast spells, your list also gains Disguise Self, Silent Image, Darkness, Pass without Trace, Clairvoyance, Major Image, Greater Invisibility, Hallucinatory Terrain and Mislead." },
  'Mark of Storm': { cat:'Dragonmark', prereq:MARQUE, desc:"Resistance to Lightning damage. Add 1d4 to Acrobatics checks and checks with Navigator's Tools. Learn Thunderclap. From level 3, Gust of Wind is always prepared, castable once per Long Rest without a slot. If you cast spells, your list also gains Feather Fall, Fog Cloud, Levitate, Shatter, Sleet Storm, Wind Wall, Conjure Minor Elementals, Control Water and Conjure Elemental." },
  'Mark of Warding': { cat:'Dragonmark', prereq:MARQUE, desc:"Add 1d4 to Investigation checks and checks with Thieves' Tools. Alarm and Mage Armor (Arcane Lock from level 3) are always prepared, each castable once per Long Rest without a slot. If you cast spells, your list also gains Armor of Agathys, Sanctuary, Knock, Nystul's Magic Aura, Glyph of Warding, Magic Circle, Leomund's Secret Chest, Mordenkainen's Faithful Hound and Antilife Shell." },
  'Aberrant Anatomy': { cat:'Dark Gift', prereq:'', desc:"Hold your breath for 1 hour; proficiency and Expertise in Perception; Blindsight 15 ft. The price: when you roll a 1 on a d20 Test, CON save (DC 13 + PB) or you are Stunned until the end of your next turn." },
  'Echoing Soul': { cat:'Dark Gift', prereq:'', desc:"Proficiency in two skills, Expertise in one skill (changeable on a Long Rest) and one more language. The price: when you roll a 1 on a d20 Test, CON save (DC 13 + PB) or you are Incapacitated with your Speed halved until the end of your next turn." },
  'Gathered Whispers': { cat:'Dark Gift', prereq:'', desc:"Learn Message (no material). Augury is always prepared, castable once per Long Rest without a slot or components. Reaction when you are hit (PB times per Long Rest): add your Proficiency Bonus to your AC against that attack. The price: when you roll a 1 on a d20 Test, WIS save (DC 13 + PB) or you are Deafened, with Disadvantage on checks and attacks, until the end of your next turn." },
  'Living Shadow': { cat:'Dark Gift', prereq:'', desc:"Learn Mage Hand (no components). On your turn, add 10 ft of reach to a melee attack (PB times per Long Rest). The price: when you roll a 1 on a d20 Test, WIS save (DC 13 + PB) or you are Incapacitated and a d8 decides your next turn — 1: random move; 2–6: melee attack on a random creature in reach; 7–8: Prone, turn over." },
  'Mist Walker': { cat:'Dark Gift', prereq:'', desc:"You can travel the Mists to any domain you can name, unless its Darklord has closed the borders. Reaction when you take damage or fail a save against being Grappled or Restrained (PB times per Long Rest): teleport 15 ft. The price: a Short Rest within 10 miles of your last Long Rest needs a CON save (DC 13 + PB) or gives nothing." },
  'Second Skin': { cat:'Dark Gift', prereq:'', desc:"Alter Self is always prepared, castable once per Long Rest without a slot, components or Concentration. The price: a catalyst (rolled or chosen with your DM: a moon phase, a scent, a melody…) forces a CHA save (DC 13 + PB); on a failure you transform at once, or are Stunned until your next turn if you can't." },
  'Symbiotic Being': { cat:'Dark Gift', prereq:'', desc:"Proficiency in one skill (Arcana, Deception, History, Intimidation, Insight, Investigation, Nature, Religion, Perception or Persuasion) and one more language. Reaction when you fail a save (PB times per Long Rest): spend a Hit Die and add it. The price: when you roll a 1 on a d20 Test, CHA save (DC 13 + PB) or you are Charmed by your symbiote for 1d12 hours; damage lets you repeat the save." },
  'Touch of Death': { cat:'Dark Gift', prereq:'', desc:"Learn Chill Touch (no components); its Necrotic damage ignores Resistance. The price: Disadvantage on Death Saving Throws." },
  'Watchers': { cat:'Dark Gift', prereq:'', desc:"Beast Sense and Speak with Animals are always prepared, each castable once per Long Rest without a slot. Add 1d4 to checks made with the Search action. The price: Disadvantage on saves against Scrying, and when you roll a 1 on a d20 Test, WIS save (DC 13 + PB) or Disadvantage on d20 Tests for 1 minute (repeat the save each turn)." },
  'Fey Pact': { cat:'Planar Pact', prereq:PACTE_PLAN, desc:"You know Sylvan (or another language if you already did) and are proficient in Nature. Learn Druidcraft and one Divination or Enchantment cantrip. When you fail a Deception or Persuasion check you can reroll it; a success uses this up until your next Long Rest." },
  'Infernal Pact': { cat:'Planar Pact', prereq:PACTE_PLAN, desc:"Resistance to Fire or Poison damage. Darkvision 30 ft (or +30 ft), which also sees through magical Darkness. Proficiency in Deception." },
  'Shadow Pact': { cat:'Planar Pact', prereq:PACTE_PLAN, desc:"Darkvision 60 ft (or +30 ft). In Dim Light or Darkness, reroll the 1s on dice that give you back HP. Bonus Action (PB times per Long Rest): shed Dim Light in a 5-ft Emanation for 1 minute." },
  'Upper Planes Pact': { cat:'Planar Pact', prereq:PACTE_PLAN, desc:"Proficiency in Religion and Resistance to Radiant damage. Detect Evil and Good is always prepared, castable once per Short or Long Rest without a slot." },
};
/** Ce que fait un don, quelle que soit sa table. */
function descDon(nom) { return (ficheDon(nom) || {}).desc || ''; }
/** Dons de ces catégories, groupés pour une liste de choix. */
function donsParCategorie() {
  const g = {};
  Object.keys(AUTRES_DONS).forEach(n => (g[AUTRES_DONS[n].cat] = g[AUTRES_DONS[n].cat] || []).push(n));
  return g;
}
/** Les <optgroup> de ces catégories ; `opt(nom)` rend l'<option>. */
function optionsAutresDons(opt) {
  return Object.entries(donsParCategorie()).map(([c, l]) => `<optgroup label="${c} feats">${l.map(opt).join('')}</optgroup>`).join('');
}
/** Dons qu'un historique laisse choisir : le sien d'abord, puis ceux des
    catégories ouvertes (« Survivor or a Dark Gift feat of your choice »). */
function donsHistorique(nom) {
  const b = BACKGROUND_DATA[nom];
  if (!b) return [];
  return [...new Set([b.feat, ...(b.featCat ? donsParCategorie()[b.featCat] || [] : [])])];
}
/** Le don retenu : celui du joueur s'il est permis, sinon celui de l'historique. */
function donDeHistorique(nom, choisi) {
  const l = donsHistorique(nom);
  return l.includes(choisi) ? choisi : l[0] || '';
}

/* feat : le don donne ; featCat : categorie ouverte au choix a la place ;
   featListe : liste de sorts imposee pour Magic Initiate. */
const BACKGROUND_DATA = {
  'Acolyte':      { abilities:['int','sag','cha'], feat:'Magic Initiate', featListe:'Cleric',  skills:'Insight, Religion',        skillKeys:['perspicacite','religion'],   tool:"Calligrapher's Supplies" },
  'Artisan':      { abilities:['for','dex','int'], feat:'Crafter',         skills:'Investigation, Persuasion', skillKeys:['investigation','persuasion'], tool:"Artisan's Tools (choice)" },
  'Charlatan':    { abilities:['dex','con','cha'], feat:'Skilled',         skills:'Deception, Sleight of Hand', skillKeys:['duperie','prestidig'],     tool:"Forgery Kit" },
  'Criminal':     { abilities:['dex','con','int'], feat:'Alert',           skills:'Sleight of Hand, Stealth',  skillKeys:['prestidig','discret'],       tool:"Thieves' Tools" },
  'Entertainer':  { abilities:['for','dex','cha'], feat:'Musician',        skills:'Acrobatics, Performance',   skillKeys:['acrobaties','performance'],  tool:"Musical Instrument (choice)" },
  'Farmer':       { abilities:['for','con','sag'], feat:'Tough',           skills:'Animal Handling, Nature',   skillKeys:['animaux','nature'],          tool:"Carpenter's Tools" },
  'Guard':        { abilities:['for','int','sag'], feat:'Alert',           skills:'Athletics, Perception',     skillKeys:['athletisme','perception'],   tool:"Gaming Set (choice)" },
  'Guide':        { abilities:['dex','con','sag'], feat:'Magic Initiate', featListe:'Druid',  skills:'Stealth, Survival',         skillKeys:['discret','survie'],          tool:"Cartographer's Tools" },
  'Hermit':       { abilities:['con','sag','cha'], feat:'Healer',          skills:'Medicine, Religion',        skillKeys:['medecine','religion'],       tool:"Herbalism Kit" },
  'Merchant':     { abilities:['con','int','cha'], feat:'Lucky',           skills:'Animal Handling, Persuasion', skillKeys:['animaux','persuasion'],    tool:"Navigator's Tools" },
  'Noble':        { abilities:['for','int','cha'], feat:'Skilled',         skills:'History, Persuasion',       skillKeys:['histoire','persuasion'],     tool:"Gaming Set (choice)" },
  'Sage':         { abilities:['con','int','sag'], feat:'Magic Initiate', featListe:'Wizard',  skills:'Arcana, History',           skillKeys:['arcanes','histoire'],        tool:"Calligrapher's Supplies" },
  'Sailor':       { abilities:['for','dex','sag'], feat:'Tavern Brawler',  skills:'Acrobatics, Perception',    skillKeys:['acrobaties','perception'],   tool:"Navigator's Tools" },
  'Scribe':       { abilities:['dex','int','sag'], feat:'Skilled',         skills:'Investigation, Perception', skillKeys:['investigation','perception'], tool:"Calligrapher's Supplies" },
  'Soldier':      { abilities:['for','dex','con'], feat:'Savage Attacker', skills:'Athletics, Intimidation',   skillKeys:['athletisme','intimidation'], tool:"Gaming Set (choice)" },
  'Wayfarer':     { abilities:['dex','sag','cha'], feat:'Lucky',           skills:'Insight, Stealth',          skillKeys:['perspicacite','discret'],    tool:"Thieves' Tools" },
  /* ── Arcana Unleashed (2026) — chacun rattache a une faction du livre ── */
  'Agent of the Ninth Quill':     { abilities:['dex','int','cha'], feat:'Arcane Infiltrator',  skills:'Arcana, Sleight of Hand',   skillKeys:['arcanes','prestidig'],        tool:"Thieves' Tools" },
  'Bejeweled Conclave Spy':       { abilities:['dex','sag','cha'], feat:'Arcane Eloquence',    skills:'Deception, Perception',     skillKeys:['duperie','perception'],       tool:'Disguise Kit' },
  'Cosmic Dawn Experiment':       { abilities:['for','dex','con'], feat:'Transmuted Anatomy',  skills:'Athletics, Survival',       skillKeys:['athletisme','survie'],        tool:"Artisan's Tools (choice)" },
  'Covenant of the Grave Recruit':{ abilities:['for','int','sag'], feat:'Arcane Undertaker',   skills:'History, Medicine',         skillKeys:['histoire','medecine'],        tool:'Herbalism Kit' },
  'Crucible Storm Chaser':        { abilities:['for','con','int'], feat:'Arcane Overload',     skills:'Athletics, Nature',         skillKeys:['athletisme','nature'],        tool:"Glassblower's Tools" },
  'Familiar Trainer':             { abilities:['con','int','sag'], feat:'Familiar Friend',     skills:'Animal Handling, Arcana',   skillKeys:['animaux','arcanes'],          tool:'Gaming Set (choice)' },
  'Horizon Weaver Initiate':      { abilities:['dex','con','sag'], feat:'Portal Jumper',       skills:'Acrobatics, Survival',      skillKeys:['acrobaties','survie'],        tool:"Weaver's Tools" },
  'Phantasmic Circus Trouper':    { abilities:['dex','con','cha'], feat:'Arcane Artist',       skills:'Deception, Performance',    skillKeys:['duperie','performance'],      tool:'Disguise Kit' },
  'Seer Apprentice':              { abilities:['int','sag','cha'], feat:'Arcane Omens',        skills:'History, Insight',          skillKeys:['histoire','perspicacite'],    tool:"Navigator's Tools" },
  'Ward of the Sheltering Hands': { abilities:['con','sag','cha'], feat:'Arcane Safeguard',    skills:'Insight, Medicine',         skillKeys:['perspicacite','medecine'],    tool:"Cook's Utensils" },
  /* ── Eberron: Forge of the Artificer (2025) ── */
  "Aberrant Heir":                  { abilities:['for','con','cha'], feat:"Aberrant Dragonmark", skills:"History, Intimidation", skillKeys:['histoire','intimidation'], tool:"Disguise Kit" },
  "Archaeologist":                  { abilities:['dex','int','sag'], feat:"Skilled", skills:"History, Survival", skillKeys:['histoire','survie'], tool:"Cartographer's Tools" },
  "House Agent":                    { abilities:['for','int','cha'], feat:"Lucky", skills:"Investigation, Persuasion", skillKeys:['investigation','persuasion'], tool:"Artisan's Tools (choice)" },
  "House Cannith Heir":             { abilities:['for','dex','int'], feat:"Mark of Making", skills:"Investigation, Sleight of Hand", skillKeys:['investigation','prestidig'], tool:"Artisan's Tools (choice)" },
  "House Deneith Heir":             { abilities:['for','con','sag'], feat:"Mark of Sentinel", skills:"Insight, Perception", skillKeys:['perspicacite','perception'], tool:"Gaming Set (choice)" },
  "House Ghallanda Heir":           { abilities:['dex','sag','cha'], feat:"Mark of Hospitality", skills:"Insight, Persuasion", skillKeys:['perspicacite','persuasion'], tool:"Cook's Utensils" },
  "House Jorasco Heir":             { abilities:['dex','con','sag'], feat:"Mark of Healing", skills:"Medicine, Stealth", skillKeys:['medecine','discret'], tool:"Herbalism Kit" },
  "House Kundarak Heir":            { abilities:['for','con','int'], feat:"Mark of Warding", skills:"Arcana, Investigation", skillKeys:['arcanes','investigation'], tool:"Thieves' Tools" },
  "House Lyrandar Heir":            { abilities:['for','dex','cha'], feat:"Mark of Storm", skills:"Acrobatics, Nature", skillKeys:['acrobaties','nature'], tool:"Navigator's Tools" },
  "House Medani Heir":              { abilities:['dex','int','sag'], feat:"Mark of Detection", skills:"Insight, Investigation", skillKeys:['perspicacite','investigation'], tool:"Disguise Kit" },
  "House Orien Heir":               { abilities:['dex','con','int'], feat:"Mark of Passage", skills:"Acrobatics, Athletics", skillKeys:['acrobaties','athletisme'], tool:"Cartographer's Tools" },
  "House Phiarlan Heir":            { abilities:['dex','sag','cha'], feat:"Mark of Shadow", skills:"Deception, Stealth", skillKeys:['duperie','discret'], tool:"Disguise Kit" },
  "House Sivis Heir":               { abilities:['int','sag','cha'], feat:"Mark of Scribing", skills:"History, Perception", skillKeys:['histoire','perception'], tool:"Calligrapher's Supplies" },
  "House Tharashk Heir":            { abilities:['con','int','sag'], feat:"Mark of Finding", skills:"Perception, Survival", skillKeys:['perception','survie'], tool:"Gaming Set (choice)" },
  "House Thuranni Heir":            { abilities:['dex','int','cha'], feat:"Mark of Shadow", skills:"Performance, Stealth", skillKeys:['performance','discret'], tool:"Musical Instrument (choice)" },
  "House Vadalis Heir":             { abilities:['con','sag','cha'], feat:"Mark of Handling", skills:"Animal Handling, Nature", skillKeys:['animaux','nature'], tool:"Herbalism Kit" },
  "Inquisitive":                    { abilities:['con','int','cha'], feat:"Alert", skills:"Insight, Investigation", skillKeys:['perspicacite','investigation'], tool:"Thieves' Tools" },
  /* ── Astarion's Book of Hungers ── */
  "Carouser":                       { abilities:['dex','int','cha'], feat:"Tireless Reveler", skills:"Deception, Persuasion", skillKeys:['duperie','persuasion'], tool:"Gaming Set (choice)" },
  "Vampire Devotee":                { abilities:['for','con','cha'], feat:"Vampire's Plaything", skills:"Persuasion, Stealth", skillKeys:['persuasion','discret'], tool:"Cook's Utensils" },
  "Vampire Survivor":               { abilities:['dex','con','sag'], feat:"Vampire Hunter", skills:"Insight, Religion", skillKeys:['perspicacite','religion'], tool:"Woodcarver's Tools" },
  /* ── Forgotten Realms: Heroes of Faerûn ── */
  "Chondathan Freebooter":          { abilities:['for','dex','sag'], feat:"Skilled", skills:"Athletics, Sleight of Hand", skillKeys:['athletisme','prestidig'], tool:"Weaver's Tools" },
  "Dead Magic Dweller":             { abilities:['for','con','sag'], feat:"Healer", skills:"Medicine, Survival", skillKeys:['medecine','survie'], tool:"Leatherworker's Tools" },
  "Dragon Cultist":                 { abilities:['dex','con','int'], feat:"Cult of the Dragon Initiate", skills:"Deception, Stealth", skillKeys:['duperie','discret'], tool:"Calligrapher's Supplies" },
  "Emerald Enclave Caretaker":      { abilities:['con','int','sag'], feat:"Emerald Enclave Fledgling", skills:"Nature, Survival", skillKeys:['nature','survie'], tool:"Herbalism Kit" },
  "Flaming Fist Mercenary":         { abilities:['for','con','cha'], feat:"Tough", skills:"Intimidation, Perception", skillKeys:['intimidation','perception'], tool:"Smith's Tools" },
  "Genie Touched":                  { abilities:['dex','sag','cha'], feat:"Magic Initiate", featListe:"Wizard", skills:"Perception, Persuasion", skillKeys:['perception','persuasion'], tool:"Glassblower's Tools" },
  "Harper":                         { abilities:['dex','int','cha'], feat:"Harper Agent", skills:"Performance, Sleight of Hand", skillKeys:['performance','prestidig'], tool:"Disguise Kit" },
  "Ice Fisher":                     { abilities:['for','dex','con'], feat:"Alert", skills:"Animal Handling, Athletics", skillKeys:['animaux','athletisme'], tool:"Woodcarver's Tools" },
  "Knight of the Gauntlet":         { abilities:['for','int','sag'], feat:"Tyro of the Gauntlet", skills:"Athletics, Medicine", skillKeys:['athletisme','medecine'], tool:"Smith's Tools" },
  "Lords' Alliance Vassal":         { abilities:['for','int','cha'], feat:"Lords' Alliance Agent", skills:"Insight, Persuasion", skillKeys:['perspicacite','persuasion'], tool:"Calligrapher's Supplies" },
  "Moonwell Pilgrim":               { abilities:['con','sag','cha'], feat:"Magic Initiate", featListe:"Druid", skills:"Nature, Performance", skillKeys:['nature','performance'], tool:"Painter's Supplies" },
  "Mulhorandi Tomb Raider":         { abilities:['dex','con','int'], feat:"Lucky", skills:"Investigation, Religion", skillKeys:['investigation','religion'], tool:"Mason's Tools" },
  "Mythalkeeper":                   { abilities:['int','sag','cha'], feat:"Crafter", skills:"Arcana, History", skillKeys:['arcanes','histoire'], tool:"Jeweler's Tools" },
  "Purple Dragon Squire":           { abilities:['for','sag','cha'], feat:"Purple Dragon Rook", skills:"Animal Handling, Insight", skillKeys:['animaux','perspicacite'], tool:"Navigator's Tools" },
  "Rashemi Wanderer":               { abilities:['for','con','cha'], feat:"Tough", skills:"Intimidation, Perception", skillKeys:['intimidation','perception'], tool:"Cartographer's Tools" },
  "Shadowmasters Exile":            { abilities:['dex','int','cha'], feat:"Savage Attacker", skills:"Acrobatics, Stealth", skillKeys:['acrobaties','discret'], tool:"Thieves' Tools" },
  "Spellfire Initiate":             { abilities:['con','int','cha'], feat:"Spellfire Spark", skills:"Arcana, Perception", skillKeys:['arcanes','perception'], tool:"Gaming Set (choice)" },
  "Zhentarim Mercenary":            { abilities:['for','dex','cha'], feat:"Zhentarim Ruffian", skills:"Intimidation, Perception", skillKeys:['intimidation','perception'], tool:"Forgery Kit" },
  /* ── Project Lamordia ── */
  "Discredited Neural Tuner":       { abilities:['for','dex','int'], feat:"Gathered Whispers", featCat:"Dark Gift", skills:"Medicine, Nature", skillKeys:['medecine','nature'], tool:"Tinker's Tools" },
  "Fabricated Mind":                { abilities:['dex','int','cha'], feat:"Echoing Soul", featCat:"Dark Gift", skills:"Deception, Insight", skillKeys:['duperie','perspicacite'], tool:"Forgery Kit" },
  "Mutated Commuter":               { abilities:['con','sag','cha'], feat:"Aberrant Anatomy", featCat:"Dark Gift", skills:"Arcana, Investigation", skillKeys:['arcanes','investigation'], tool:"Gaming Set (choice)" },
  "Reconstructed Runaway":          { abilities:['for','con','sag'], feat:"Symbiotic Being", featCat:"Dark Gift", skills:"Athletics, Medicine", skillKeys:['athletisme','medecine'], tool:"Smith's Tools" },
  /* ── D&D Beyond Drops (Dec. 2026) ── */
  "Flaming Fist Outcast":           { abilities:['for','dex','int'], feat:"Savage Attacker", skills:"Athletics, History", skillKeys:['athletisme','histoire'], tool:"Smith's Tools" },
  "Guild Debtor":                   { abilities:['dex','sag','cha'], feat:"Skilled", skills:"Stealth, Survival", skillKeys:['discret','survie'], tool:"Disguise Kit" },
  /* ── Ravenloft: The Horrors Within (2026) ── */
  "Haunted One":                    { abilities:['con','sag','cha'], feat:"Survivor", featCat:"Dark Gift", skills:"Arcana, Survival", skillKeys:['arcanes','survie'], tool:"Gaming Set (choice)" },
  "Investigator":                   { abilities:['int','sag','cha'], feat:"Sharp Eye", featCat:"Dark Gift", skills:"Insight, Investigation", skillKeys:['perspicacite','investigation'], tool:"Disguise Kit" },
  "Mist Wanderer":                  { abilities:['dex','con','sag'], feat:"Mist Walker", featCat:"Dark Gift", skills:"Stealth, Survival", skillKeys:['discret','survie'], tool:"Artisan's Tools (choice)" },
  "Spirit Medium":                  { abilities:['con','int','sag'], feat:"Gathered Whispers", featCat:"Dark Gift", skills:"Insight, Religion", skillKeys:['perspicacite','religion'], tool:"Gaming Set (choice)" },
  /* ── Lorwyn: First Light ── */
  "Lorwyn Expert":                  { abilities:['for','con','sag'], feat:"Child of the Sun", skills:"Athletics, Nature", skillKeys:['athletisme','nature'], tool:"Cartographer's Tools" },
  "Shadowmoor Expert":              { abilities:['dex','int','cha'], feat:"Shadowmoor Hexer", skills:"Acrobatics, Deception", skillKeys:['acrobaties','duperie'], tool:"Glassblower's Tools" },
  /* ── D&D Beyond Drops (May 2026) ── */
  "Pact Seeker":                    { abilities:['con','int','cha'], feat:"Fey Pact", featCat:"Planar Pact", skills:"Arcana, Persuasion", skillKeys:['arcanes','persuasion'], tool:"Calligrapher's Supplies" },
};

/* ── Equipement de depart des historiques (PHB 2024, Arcana Unleashed) ──
   « Choose A or B: (A) … ; or (B) 50 GP ». Relu sur dnd2024.wikidot.com,
   pages background:*. outil:true — « (same as above) » : l'outil choisi
   pour l'historique (Artisan's Tools, Gaming Set, Musical Instrument). */
const BACKGROUND_EQUIP = {
  'Acolyte': { gold:8, items:[{qty:1,name:'Calligrapher\'s Supplies'},{qty:1,name:'Book (prayers)'},{qty:1,name:'Holy Symbol'},{qty:1,name:'Parchment (10 sheets)'},{qty:1,name:'Robe'}] },
  'Artisan': { gold:32, items:[{qty:1,name:'Artisan\'s Tools',outil:true},{qty:2,name:'Pouch'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Charlatan': { gold:15, items:[{qty:1,name:'Forgery Kit'},{qty:1,name:'Costume'},{qty:1,name:'Fine Clothes'}] },
  'Criminal': { gold:16, items:[{qty:2,name:'Dagger'},{qty:1,name:'Thieves\' Tools'},{qty:1,name:'Crowbar'},{qty:2,name:'Pouch'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Entertainer': { gold:11, items:[{qty:1,name:'Musical Instrument',outil:true},{qty:2,name:'Costume'},{qty:1,name:'Mirror'},{qty:1,name:'Perfume'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Farmer': { gold:30, items:[{qty:1,name:'Sickle'},{qty:1,name:'Carpenter\'s Tools'},{qty:1,name:'Healer\'s Kit'},{qty:1,name:'Iron Pot'},{qty:1,name:'Shovel'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Guard': { gold:12, items:[{qty:1,name:'Spear'},{qty:1,name:'Light Crossbow'},{qty:20,name:'Bolt'},{qty:1,name:'Gaming Set',outil:true},{qty:1,name:'Hooded Lantern'},{qty:1,name:'Manacles'},{qty:1,name:'Quiver'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Guide': { gold:3, items:[{qty:1,name:'Shortbow'},{qty:20,name:'Arrow'},{qty:1,name:'Cartographer\'s Tools'},{qty:1,name:'Bedroll'},{qty:1,name:'Quiver'},{qty:1,name:'Tent'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Hermit': { gold:16, items:[{qty:1,name:'Quarterstaff'},{qty:1,name:'Herbalism Kit'},{qty:1,name:'Bedroll'},{qty:1,name:'Book (philosophy)'},{qty:1,name:'Lamp'},{qty:1,name:'Oil (3 flasks)'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Merchant': { gold:22, items:[{qty:1,name:'Navigator\'s Tools'},{qty:2,name:'Pouch'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Noble': { gold:29, items:[{qty:1,name:'Gaming Set',outil:true},{qty:1,name:'Fine Clothes'},{qty:1,name:'Perfume'}] },
  'Sage': { gold:8, items:[{qty:1,name:'Quarterstaff'},{qty:1,name:'Calligrapher\'s Supplies'},{qty:1,name:'Book (history)'},{qty:1,name:'Parchment (8 sheets)'},{qty:1,name:'Robe'}] },
  'Sailor': { gold:20, items:[{qty:1,name:'Dagger'},{qty:1,name:'Navigator\'s Tools'},{qty:1,name:'Rope'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Scribe': { gold:23, items:[{qty:1,name:'Calligrapher\'s Supplies'},{qty:1,name:'Fine Clothes'},{qty:1,name:'Lamp'},{qty:1,name:'Oil (3 flasks)'},{qty:1,name:'Parchment (12 sheets)'}] },
  'Soldier': { gold:14, items:[{qty:1,name:'Spear'},{qty:1,name:'Shortbow'},{qty:20,name:'Arrow'},{qty:1,name:'Gaming Set',outil:true},{qty:1,name:'Healer\'s Kit'},{qty:1,name:'Quiver'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Wayfarer': { gold:16, items:[{qty:2,name:'Dagger'},{qty:1,name:'Thieves\' Tools'},{qty:1,name:'Gaming Set (any)'},{qty:1,name:'Bedroll'},{qty:2,name:'Pouch'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Agent of the Ninth Quill': { gold:17, items:[{qty:1,name:'Dagger'},{qty:1,name:'Light Hammer'},{qty:1,name:'Thieves\' Tools'},{qty:1,name:'Iron Spikes'},{qty:1,name:'Rope'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Bejeweled Conclave Spy': { gold:5, items:[{qty:1,name:'Disguise Kit'},{qty:1,name:'Fine Clothes'},{qty:1,name:'Perfume'}] },
  'Cosmic Dawn Experiment': { gold:30, items:[{qty:1,name:'Artisan\'s Tools',outil:true},{qty:1,name:'Backpack'},{qty:1,name:'Robe'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Covenant of the Grave Recruit': { gold:16, items:[{qty:1,name:'Dagger'},{qty:1,name:'Herbalism Kit'},{qty:1,name:'Book (anatomy)'},{qty:1,name:'Shovel'}] },
  'Crucible Storm Chaser': { gold:15, items:[{qty:1,name:'Glassblower\'s Tools'},{qty:1,name:'Backpack'},{qty:1,name:'Rope'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Familiar Trainer': { gold:44, items:[{qty:1,name:'Quarterstaff'},{qty:1,name:'Gaming Set',outil:true},{qty:1,name:'Bedroll'},{qty:1,name:'Bell'},{qty:1,name:'String'},{qty:1,name:'Tinderbox'},{qty:1,name:'Traveler\'s Clothes'},{qty:1,name:'Waterskin'}] },
  'Horizon Weaver Initiate': { gold:18, items:[{qty:1,name:'Shortbow'},{qty:20,name:'Arrow'},{qty:1,name:'Weaver\'s Tools'},{qty:1,name:'Map'},{qty:1,name:'Quiver'},{qty:1,name:'Rope'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Phantasmic Circus Trouper': { gold:12, items:[{qty:1,name:'Disguise Kit'},{qty:1,name:'Gaming Set (any)'},{qty:1,name:'Costume'},{qty:1,name:'Mirror'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Seer Apprentice': { gold:11, items:[{qty:1,name:'Navigator\'s Tools'},{qty:8,name:'Candle'},{qty:1,name:'Ink'},{qty:1,name:'Ink Pen'},{qty:1,name:'Parchment (9 sheets)'},{qty:1,name:'Pouch'},{qty:1,name:'Tinderbox'},{qty:1,name:'Traveler\'s Clothes'}] },
  'Ward of the Sheltering Hands': { gold:40, items:[{qty:1,name:'Cook\'s Utensils'},{qty:1,name:'Blanket'},{qty:1,name:'Healer\'s Kit'},{qty:1,name:'Lamp'},{qty:1,name:'Oil (3 flasks)'},{qty:1,name:'Tinderbox'},{qty:1,name:'Traveler\'s Clothes'},{qty:1,name:'Waterskin'}] },
  "Aberrant Heir": { gold:16, items:[{qty:1,name:"Dagger"},{qty:1,name:"Disguise Kit"},{qty:1,name:"Costume"},{qty:1,name:"Traveler's Clothes"}] },
  "Archaeologist": { gold:17, items:[{qty:1,name:"Cartographer's Tools"},{qty:1,name:"Bullseye Lantern"},{qty:1,name:"Map"},{qty:1,name:"Map or Scroll Case"},{qty:1,name:"Shovel"},{qty:1,name:"Tent"},{qty:1,name:"Traveler's Clothes"}] },
  "Carouser": { gold:19, items:[{qty:1,name:"Dagger"},{qty:1,name:"Gaming Set",outil:true},{qty:1,name:"Fine Clothes"},{qty:1,name:"Glass Bottle"},{qty:1,name:"Mirror"},{qty:1,name:"Perfume"},{qty:1,name:"Pouch"},{qty:1,name:"Tinderbox"}] },
  "Chondathan Freebooter": { gold:38, items:[{qty:1,name:"Dagger"},{qty:1,name:"Weaver's Tools"},{qty:1,name:"Backpack"},{qty:1,name:"Ball Bearings"},{qty:1,name:"Basket"},{qty:1,name:"Bedroll"},{qty:1,name:"Bucket"},{qty:3,name:"Rations"},{qty:1,name:"Rope"},{qty:1,name:"Signal Whistle"},{qty:1,name:"Traveler's Clothes"}] },
  "Dead Magic Dweller": { gold:32, items:[{qty:1,name:"Greatclub"},{qty:1,name:"Leatherworker's Tools"},{qty:1,name:"Bedroll"},{qty:1,name:"Blanket"},{qty:1,name:"Healer's Kit"},{qty:1,name:"Pole"},{qty:3,name:"Rations"},{qty:1,name:"Tent"},{qty:1,name:"Tinderbox"},{qty:5,name:"Torch"},{qty:1,name:"Traveler's Clothes"},{qty:1,name:"Waterskin"}] },
  "Discredited Neural Tuner": { gold:0, items:[{qty:1,name:"Tinker's Tools"}] },
  "Dragon Cultist": { gold:30, items:[{qty:1,name:"Calligrapher's Supplies"},{qty:1,name:"Dagger"},{qty:1,name:"Glass Bottle"},{qty:1,name:"Lamp"},{qty:1,name:"Manacles"},{qty:1,name:"Oil (5 flasks)"},{qty:2,name:"Pouch"},{qty:1,name:"Robe"},{qty:1,name:"Rope"}] },
  "Emerald Enclave Caretaker": { gold:13, items:[{qty:1,name:"Shortbow"},{qty:20,name:"Arrow"},{qty:1,name:"Herbalism Kit"},{qty:1,name:"Bedroll"},{qty:1,name:"Blanket"},{qty:1,name:"Pouch"},{qty:1,name:"Tent"},{qty:1,name:"Traveler's Clothes"}] },
  "Fabricated Mind": { gold:7, items:[{qty:1,name:"Forgery Kit"},{qty:1,name:"Fine Clothes"},{qty:1,name:"Ink"},{qty:2,name:"Ink Pen"},{qty:3,name:"Iron Spikes"}] },
  "Flaming Fist Mercenary": { gold:4, items:[{qty:1,name:"Mace"},{qty:1,name:"Smith's Tools"},{qty:1,name:"Fine Clothes"},{qty:1,name:"Manacles"},{qty:1,name:"Portable Ram"}] },
  "Flaming Fist Outcast": { gold:21, items:[{qty:1,name:"Mace"},{qty:1,name:"Smith's Tools"},{qty:1,name:"Blanket"},{qty:1,name:"Lamp"},{qty:1,name:"Oil (5 flasks)"},{qty:1,name:"Tinderbox"},{qty:1,name:"Traveler's Clothes"}] },
  "Genie Touched": { gold:2, items:[{qty:1,name:"Light Hammer"},{qty:1,name:"Glassblower's Tools"},{qty:1,name:"Fine Clothes"},{qty:1,name:"Lamp"},{qty:1,name:"Oil (3 flasks)"},{qty:1,name:"Waterskin"}] },
  "Guild Debtor": { gold:16, items:[{qty:1,name:"Dagger"},{qty:1,name:"Disguise Kit"},{qty:1,name:"Costume"},{qty:1,name:"Traveler's Clothes"}] },
  "Harper": { gold:14, items:[{qty:1,name:"Disguise Kit"},{qty:1,name:"Bedroll"},{qty:1,name:"Costume"},{qty:1,name:"Grappling Hook"},{qty:1,name:"Rope"},{qty:1,name:"Traveler's Clothes"}] },
  "Haunted One": { gold:14, items:[{qty:1,name:"Gaming Set",outil:true},{qty:1,name:"Crowbar"},{qty:1,name:"Holy Water"},{qty:1,name:"Mirror"},{qty:1,name:"Oil (2 flasks)"},{qty:1,name:"Signal Whistle"},{qty:1,name:"Tinderbox"},{qty:1,name:"Traveler's Clothes"},{qty:5,name:"Torch"},{qty:1,name:"Waterskin"}] },
  "House Agent": { gold:20, items:[{qty:1,name:"Artisan's Tools",outil:true},{qty:1,name:"Fine Clothes"}] },
  "House Cannith Heir": { gold:17, items:[{qty:1,name:"Artisan's Tools",outil:true},{qty:1,name:"Crowbar"},{qty:1,name:"Fine Clothes"},{qty:2,name:"Pouch"}] },
  "House Deneith Heir": { gold:1, items:[{qty:1,name:"Spear"},{qty:1,name:"Shortbow"},{qty:20,name:"Arrow"},{qty:1,name:"Gaming Set",outil:true},{qty:1,name:"Fine Clothes"},{qty:1,name:"Healer's Kit"},{qty:1,name:"Quiver"}] },
  "House Ghallanda Heir": { gold:26, items:[{qty:1,name:"Cook's Utensils"},{qty:1,name:"Fine Clothes"},{qty:1,name:"Iron Pot"},{qty:1,name:"Lamp"},{qty:1,name:"Oil (5 flasks)"},{qty:1,name:"Perfume"}] },
  "House Jorasco Heir": { gold:25, items:[{qty:1,name:"Herbalism Kit"},{qty:1,name:"Fine Clothes"},{qty:1,name:"Healer's Kit"}] },
  "House Kundarak Heir": { gold:10, items:[{qty:1,name:"Thieves' Tools"},{qty:1,name:"Fine Clothes"}] },
  "House Lyrandar Heir": { gold:10, items:[{qty:1,name:"Navigator's Tools"},{qty:1,name:"Fine Clothes"}] },
  "House Medani Heir": { gold:10, items:[{qty:1,name:"Disguise Kit"},{qty:1,name:"Fine Clothes"}] },
  "House Orien Heir": { gold:18, items:[{qty:1,name:"Cartographer's Tools"},{qty:1,name:"Fine Clothes"},{qty:1,name:"Map"},{qty:1,name:"Map or Scroll Case"}] },
  "House Phiarlan Heir": { gold:10, items:[{qty:1,name:"Disguise Kit"},{qty:1,name:"Fine Clothes"}] },
  "House Sivis Heir": { gold:8, items:[{qty:1,name:"Calligrapher's Supplies"},{qty:1,name:"Fine Clothes"},{qty:1,name:"Ink"},{qty:5,name:"Ink Pen"},{qty:1,name:"Paper (30 sheets)"},{qty:1,name:"Parchment (9 sheets)"}] },
  "House Tharashk Heir": { gold:2, items:[{qty:1,name:"Gaming Set",outil:true},{qty:1,name:"Climber's Kit"},{qty:1,name:"Fine Clothes"},{qty:1,name:"Hunting Trap"},{qty:1,name:"Manacles"}] },
  "House Thuranni Heir": { gold:13, items:[{qty:1,name:"Musical Instrument",outil:true},{qty:1,name:"Costume"},{qty:1,name:"Fine Clothes"}] },
  "House Vadalis Heir": { gold:29, items:[{qty:1,name:"Herbalism Kit"},{qty:1,name:"Fine Clothes"},{qty:1,name:"Net"}] },
  "Ice Fisher": { gold:32, items:[{qty:1,name:"Woodcarver's Tools"},{qty:1,name:"Basket"},{qty:1,name:"Block and Tackle"},{qty:1,name:"Bucket"},{qty:1,name:"Chain"},{qty:1,name:"Hunting Trap"},{qty:1,name:"Net"},{qty:1,name:"Pole"},{qty:3,name:"Rations"},{qty:1,name:"Rope"},{qty:1,name:"Traveler's Clothes"}] },
  "Inquisitive": { gold:10, items:[{qty:1,name:"Thieves' Tools"},{qty:1,name:"Bullseye Lantern"},{qty:1,name:"Crowbar"},{qty:1,name:"Oil (10 flasks)"},{qty:1,name:"Traveler's Clothes"}] },
  "Investigator": { gold:16, items:[{qty:1,name:"Disguise Kit"},{qty:1,name:"Manacles"},{qty:1,name:"Shovel"},{qty:1,name:"Traveler's Clothes"},{qty:3,name:"Vial"}] },
  "Knight of the Gauntlet": { gold:9, items:[{qty:1,name:"Spear"},{qty:1,name:"Smith's Tools"},{qty:1,name:"Bullseye Lantern"},{qty:1,name:"Holy Symbol"},{qty:1,name:"Manacles"},{qty:1,name:"Oil (5 flasks)"},{qty:1,name:"Tinderbox"},{qty:1,name:"Traveler's Clothes"}] },
  "Lords' Alliance Vassal": { gold:13, items:[{qty:2,name:"Javelin"},{qty:1,name:"Calligrapher's Supplies"},{qty:1,name:"Fine Clothes"},{qty:1,name:"Ink"},{qty:5,name:"Ink Pen"},{qty:1,name:"Parchment (9 sheets)"}] },
  "Lorwyn Expert": { gold:29, items:[{qty:1,name:"Quarterstaff"},{qty:1,name:"Cartographer's Tools"},{qty:1,name:"Backpack"},{qty:1,name:"Basket"},{qty:1,name:"Parchment (4 sheets)"},{qty:1,name:"Rope"},{qty:1,name:"Traveler's Clothes"}] },
  "Mist Wanderer": { gold:30, items:[{qty:1,name:"Artisan's Tools",outil:true},{qty:1,name:"Lamp"},{qty:1,name:"Oil (5 flasks)"},{qty:1,name:"Pouch"},{qty:1,name:"Rope"},{qty:1,name:"Tinderbox"},{qty:1,name:"Traveler's Clothes"}] },
  "Moonwell Pilgrim": { gold:34, items:[{qty:1,name:"Quarterstaff"},{qty:1,name:"Painter's Supplies"},{qty:1,name:"Bedroll"},{qty:1,name:"Bell"},{qty:1,name:"Pouch"},{qty:1,name:"Robe"},{qty:1,name:"String"},{qty:1,name:"Traveler's Clothes"},{qty:1,name:"Waterskin"}] },
  "Mulhorandi Tomb Raider": { gold:26, items:[{qty:1,name:"Dagger"},{qty:1,name:"Light Hammer"},{qty:1,name:"Mason's Tools"},{qty:1,name:"Backpack"},{qty:1,name:"Bedroll"},{qty:1,name:"Crowbar"},{qty:1,name:"Ladder"},{qty:1,name:"Pole"},{qty:2,name:"Pouch"},{qty:1,name:"Rope"},{qty:1,name:"String"},{qty:1,name:"Tinderbox"},{qty:5,name:"Torch"},{qty:1,name:"Traveler's Clothes"},{qty:1,name:"Waterskin"}] },
  "Mutated Commuter": { gold:11, items:[{qty:1,name:"Gaming Set",outil:true},{qty:1,name:"Book (horror novel)"},{qty:1,name:"Flask"},{qty:1,name:"Lock"},{qty:1,name:"Signal Whistle"},{qty:1,name:"Traveler's Clothes"}] },
  "Mythalkeeper": { gold:16, items:[{qty:1,name:"Quarterstaff"},{qty:1,name:"Jeweler's Tools"},{qty:1,name:"Perfume"},{qty:1,name:"Pouch"},{qty:1,name:"Robe"},{qty:1,name:"Shovel"},{qty:1,name:"String"},{qty:1,name:"Waterskin"}] },
  "Pact Seeker": { gold:2, items:[{qty:1,name:"Book"},{qty:1,name:"Calligrapher's Supplies"},{qty:1,name:"Ink"},{qty:1,name:"Ink Pen"},{qty:1,name:"Parchment (10 sheets)"},{qty:1,name:"Traveler's Clothes"}] },
  "Purple Dragon Squire": { gold:9, items:[{qty:1,name:"Spear"},{qty:1,name:"Navigator's Tools"},{qty:1,name:"Fine Clothes"}] },
  "Rashemi Wanderer": { gold:23, items:[{qty:1,name:"Cartographer's Tools"},{qty:1,name:"Backpack"},{qty:1,name:"Bedroll"},{qty:1,name:"Hooded Lantern"},{qty:1,name:"Oil (3 flasks)"},{qty:1,name:"Rope"},{qty:1,name:"Tinderbox"},{qty:1,name:"Traveler's Clothes"},{qty:1,name:"Waterskin"}] },
  "Reconstructed Runaway": { gold:9, items:[{qty:1,name:"Smith's Tools"},{qty:1,name:"Bullseye Lantern"},{qty:1,name:"Caltrops"},{qty:1,name:"Chain"},{qty:1,name:"Crowbar"},{qty:1,name:"Grappling Hook"},{qty:1,name:"Oil (3 flasks)"}] },
  "Shadowmasters Exile": { gold:3, items:[{qty:2,name:"Dagger"},{qty:1,name:"Thieves' Tools"},{qty:1,name:"Caltrops"},{qty:1,name:"Costume"},{qty:1,name:"Grappling Hook"},{qty:1,name:"Iron Spikes"},{qty:1,name:"Mirror"},{qty:2,name:"Pouch"},{qty:1,name:"Rope"},{qty:1,name:"Traveler's Clothes"}] },
  "Shadowmoor Expert": { gold:8, items:[{qty:1,name:"Dagger"},{qty:1,name:"Glassblower's Tools"},{qty:1,name:"Backpack"},{qty:1,name:"Hunting Trap"},{qty:1,name:"Lamp"},{qty:1,name:"Oil (3 flasks)"},{qty:1,name:"Traveler's Clothes"},{qty:1,name:"Waterskin"}] },
  "Spellfire Initiate": { gold:36, items:[{qty:1,name:"Gaming Set",outil:true},{qty:1,name:"Arcane Focus (Crystal or Wand)"},{qty:2,name:"Pouch"},{qty:1,name:"Traveler's Clothes"}] },
  "Spirit Medium": { gold:32, items:[{qty:1,name:"Dagger"},{qty:1,name:"Gaming Set",outil:true},{qty:1,name:"Basket"},{qty:1,name:"Bell"},{qty:8,name:"Candle"},{qty:1,name:"Ink"},{qty:1,name:"Ink Pen"},{qty:1,name:"Paper (5 sheets)"},{qty:1,name:"Tinderbox"},{qty:1,name:"Traveler's Clothes"}] },
  "Vampire Devotee": { gold:19, items:[{qty:1,name:"Cook's Utensils"},{qty:1,name:"Fine Clothes"},{qty:2,name:"Glass Bottle"},{qty:1,name:"Healer's Kit"},{qty:1,name:"Perfume"},{qty:1,name:"Lamp"},{qty:1,name:"Oil (3 flasks)"},{qty:1,name:"Waterskin"}] },
  "Vampire Survivor": { gold:4, items:[{qty:1,name:"Woodcarver's Tools"},{qty:1,name:"Crowbar"},{qty:1,name:"Hooded Lantern"},{qty:1,name:"Holy Symbol (reliquary)"},{qty:1,name:"Holy Water"},{qty:1,name:"Mirror"},{qty:1,name:"Oil (3 flasks)"},{qty:1,name:"Tinderbox"},{qty:1,name:"Traveler's Clothes"},{qty:1,name:"Waterskin"}] },
  "Zhentarim Mercenary": { gold:11, items:[{qty:1,name:"Club"},{qty:1,name:"Dagger"},{qty:1,name:"Forgery Kit"},{qty:1,name:"Fine Clothes"},{qty:1,name:"Hooded Lantern"},{qty:1,name:"Oil (3 flasks)"},{qty:2,name:"Pouch"},{qty:1,name:"String"},{qty:1,name:"Tinderbox"}] },
};

/* ════════════════════════════════════════════════════════════
   D&D 2024 SPECIES DATA (PHB)
   traits: { niveau: [{name, desc}] } — lineages: { nom: {niveau: [...]}}
   ════════════════════════════════════════════════════════════ */
const SPECIES_DATA = {

'Aasimar': {
  type: 'Humanoid', size: 'Medium or Small', speed: 30,
  traits: {
    1: [
      { name:'Celestial Resistance', desc:'You have Resistance to Necrotic and Radiant damage.' },
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Healing Hands', desc:'Magic action: touch a creature — it regains HP equal to your Proficiency Bonus d4s. 1/Long Rest.' },
      { name:'Light Bearer', desc:'You know the Light cantrip (Charisma is your spellcasting ability for it).' }
    ],
    3: [
      { name:'Celestial Revelation', desc:'Bonus action (1/Long Rest, 1 minute): choose Heavenly Wings (fly speed = your speed), Inner Radiance (bright light 10 ft, Radiant damage = PB to creatures within 10 ft at end of your turn), or Necrotic Shroud (creatures within 10 ft make CHA save or Frightened until end of your next turn). While active, once per turn deal extra Radiant/Necrotic damage = your Proficiency Bonus.' }
    ]
  }
},

'Dragonborn': {
  type: 'Humanoid', size: 'Medium', speed: 30,
  traits: {
    1: [
      { name:'Draconic Ancestry', desc:'Choose a dragon type (Black/Copper: Acid · Blue/Bronze: Lightning · Brass/Gold/Red: Fire · Green: Poison · Silver/White: Cold). It sets your Breath Weapon and Damage Resistance.' },
      { name:'Breath Weapon', desc:'Replace one attack of the Attack action: exhale a 15-ft cone or 30×5-ft line (your choice). DEX save DC 8 + CON mod + PB; 1d10 damage of your ancestry type, half on success. Damage : 2d10 au niv.5, 3d10 au niv.11, 4d10 au niv.17. Uses = Proficiency Bonus / Long Rest.' },
      { name:'Damage Resistance', desc:'Resistance to the damage type of your Draconic Ancestry.' },
      { name:'Darkvision', desc:'Darkvision 60 ft.' }
    ],
    5: [
      { name:'Draconic Flight', desc:'Bonus action (1/Long Rest): spectral wings for 10 minutes — fly speed equal to your speed.' }
    ]
  }
},

'Dwarf': {
  type: 'Humanoid', size: 'Medium', speed: 30,
  // effects : valeurs mécaniques applicables en un clic à la fiche
  effects: { hpPerLevel: 1 },
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 120 ft.' },
      { name:'Dwarven Resilience', desc:'Resistance to Poison damage, and Advantage on saves to avoid or end the Poisoned condition.' },
      { name:'Dwarven Toughness', desc:'+1 HP maximum per level.' },
      { name:'Stonecunning', desc:'Bonus action (PB/Long Rest): Tremorsense 60 ft for 10 minutes while on a stone surface.' }
    ]
  }
},

'Elf': {
  type: 'Humanoid', size: 'Medium', speed: 30,
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Fey Ancestry', desc:'Advantage on saves to avoid or end the Charmed condition.' },
      { name:'Keen Senses', desc:'Proficiency in Insight, Perception, or Survival (choose one).' },
      { name:'Trance', desc:"You don't need sleep: 4 hours of trance give the benefits of a Long Rest." }
    ]
  },
  lineages: {
    'Drow': {
      1: [{ name:'Drow Lineage', desc:'Darkvision 120 ft. You know the Dancing Lights cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Faerie Fire', desc:'You always have Faerie Fire prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Darkness', desc:'You always have Darkness prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    },
    'High Elf': {
      1: [{ name:'High Elf Lineage', desc:'You know the Prestidigitation cantrip; on Long Rest you can swap it for another Wizard cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Detect Magic', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Misty Step', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    },
    'Wood Elf': {
      effects: { speed: 35 },
      1: [{ name:'Wood Elf Lineage', desc:'Speed 35 ft. You know the Druidcraft cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Longstrider', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Pass without Trace', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    }
  }
},

'Gnome': {
  type: 'Humanoid', size: 'Small', speed: 30,
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Gnomish Cunning', desc:'Advantage on Intelligence, Wisdom, and Charisma saving throws.' }
    ]
  },
  lineages: {
    'Forest Gnome': {
      1: [{ name:'Forest Gnome Lineage', desc:'You know the Minor Illusion cantrip. You always have Speak with Animals prepared — cast PB/Long Rest without a slot. Spellcasting: INT, WIS or CHA (choose).' }]
    },
    'Rock Gnome': {
      1: [{ name:'Rock Gnome Lineage', desc:'You know Mending and Prestidigitation. You can spend 10 min to create a Tiny clockwork device (up to 3) reproducing a Prestidigitation effect. Spellcasting: INT, WIS or CHA (choose).' }]
    }
  }
},

'Goliath': {
  type: 'Humanoid', size: 'Medium', speed: 35,
  effects: { speed: 35 },
  traits: {
    1: [
      { name:'Giant Ancestry', desc:"Choose a boon usable PB/Long Rest: Cloud's Jaunt (bonus action: teleport 30 ft) · Fire's Burn (+1d10 Fire on a hit) · Frost's Chill (+1d6 Cold + speed −10 on a hit) · Hill's Tumble (knock Prone a Large- creature you hit) · Stone's Endurance (reaction: reduce damage by 1d12 + CON) · Storm's Thunder (reaction: 1d8 Thunder to an attacker within 60 ft)." },
      { name:'Powerful Build', desc:'Advantage on saves to end the Grappled condition; you count as one size larger for carrying capacity.' }
    ],
    5: [
      { name:'Large Form', desc:'Bonus action (1/Long Rest, 10 min): become Large — Advantage on Strength checks, speed +10 ft.' }
    ]
  }
},

'Halfling': {
  type: 'Humanoid', size: 'Small', speed: 30,
  traits: {
    1: [
      { name:'Brave', desc:'Advantage on saves to avoid or end the Frightened condition.' },
      { name:'Halfling Nimbleness', desc:'You can move through the space of any creature larger than you (not a stopping place).' },
      { name:'Luck', desc:'When you roll a 1 on a d20 Test, reroll — you must use the new roll.' },
      { name:'Naturally Stealthy', desc:'You can take the Hide action even when only obscured by a creature one size larger than you.' }
    ]
  }
},

'Human': {
  type: 'Humanoid', size: 'Medium or Small', speed: 30,
  traits: {
    1: [
      { name:'Resourceful', desc:'You gain Heroic Inspiration whenever you finish a Long Rest.' },
      { name:'Skillful', desc:'Proficiency in one skill of your choice.' },
      { name:'Versatile', desc:'You gain an Origin feat of your choice (Skilled by default).' }
    ]
  }
},

/* Kalashtar — Eberron: Forge of the Artificer (2025).
   Seule espèce non-Humanoïde de la liste : Aberration, donc hors de portée des
   sorts qui ciblent les Humanoïdes (Charme-personne, Immobilisation de personne…). */
'Kalashtar': {
  type: 'Aberration', size: 'Medium', speed: 30,
  effects: { telepathyPerLevel: 10 },
  traits: {
    1: [
      { name:'Dual Mind', desc:'You have Advantage on Wisdom and Charisma saving throws.' },
      { name:'Mental Discipline', desc:'You have Resistance to Psychic damage.' },
      { name:'Mind Link', desc:"You have telepathy with a range in feet equal to 10 times your level. When you're using this trait to speak telepathically to a creature, you can take a Magic action to give that creature the ability to speak telepathically with you for 1 hour or until you take another Magic action to end this effect." },
      { name:'Severed from Dreams', desc:'You can\'t be the target of the Dream spell. In addition, when you finish a Long Rest, you gain proficiency in one skill of your choice. This proficiency lasts until you finish another Long Rest.' }
    ]
  }
},

'Orc': {
  type: 'Humanoid', size: 'Medium', speed: 30,
  traits: {
    1: [
      { name:'Adrenaline Rush', desc:'Bonus action: take the Dash action and gain Temp HP = your Proficiency Bonus. Uses = PB / Short or Long Rest.' },
      { name:'Darkvision', desc:'Darkvision 120 ft.' },
      { name:'Relentless Endurance', desc:'When reduced to 0 HP without being killed outright, drop to 1 HP instead. 1/Long Rest.' }
    ]
  }
},

'Tiefling': {
  type: 'Humanoid', size: 'Medium or Small', speed: 30,
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Otherworldly Presence', desc:'You know the Thaumaturgy cantrip (same spellcasting ability as your Fiendish Legacy).' }
    ]
  },
  lineages: {
    'Abyssal': {
      1: [{ name:'Abyssal Legacy', desc:'Resistance to Poison damage. You know the Poison Spray cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Ray of Sickness', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Hold Person', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    },
    'Chthonic': {
      1: [{ name:'Chthonic Legacy', desc:'Resistance to Necrotic damage. You know the Chill Touch cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'False Life', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Ray of Enfeeblement', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    },
    'Infernal': {
      1: [{ name:'Infernal Legacy', desc:'Resistance to Fire damage. You know the Fire Bolt cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Hellish Rebuke', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Darkness', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    }
  }
},

/* ════════════════════════════════════════════════════════════
   ESPÈCES DES AUTRES LIVRES 2024 — le livre est dans SOURCE_LIVRE.
   `choix` : ce que l'espèce fait choisir à la création (n compétences).
   `effects.skills` : maîtrises données d'office ; `effects.ac` : bonus de CA.
   Warcraft : Human, Dwarf, Orc et Gnome y ont les traits du Manuel des joueurs,
   ils ne sont donc pas répétés ; seul le Mechagnome est nouveau.
   ════════════════════════════════════════════════════════════ */

/* ── Eberron: Forge of the Artificer ── */
'Changeling': {
  type: 'Fey', size: 'Medium or Small', speed: 30,
  choix: { skill: { label: 'Changeling Instincts — two proficiencies', n: 2, options: ['duperie', 'perspicacite', 'intimidation', 'performance', 'persuasion'] } },
  traits: {
    1: [
      { name:'Changeling Instincts', desc:'Proficiency in two of these skills: Deception, Insight, Intimidation, Performance, Persuasion.' },
      { name:'Shape-Shifter', desc:'Action: change your looks and voice (coloring, hair, height, weight, sex, Medium or Small), or go back to your true form. You can pass for another playable species with the same limbs, but not for someone you have never seen; your statistics, clothes and gear stay the same. While changed, you have Advantage on Charisma checks.' }
    ]
  }
},

'Khoravar': {
  type: 'Humanoid', size: 'Medium or Small', speed: 30,
  choix: { skill: { label: 'Skill Versatility — a skill, or a tool noted by hand', n: 1, facultatif: true, options: '*' } },
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Fey Ancestry', desc:'Advantage on saves to avoid or end the Charmed condition.' },
      { name:'Fey Gift', desc:'You know the Friends cantrip; on a Long Rest you can swap it for another Cleric, Druid or Wizard cantrip. Spellcasting: INT, WIS or CHA (choose).' },
      { name:'Lethargy Resilience', desc:'When you fail a save against the Unconscious condition, you can succeed instead. Comes back after 1d4 Long Rests.' },
      { name:'Skill Versatility', desc:'Proficiency in one skill or tool of your choice; you can change it on each Long Rest.' }
    ]
  }
},

'Shifter': {
  type: 'Humanoid', size: 'Medium or Small', speed: 30,
  choix: { skill: { label: 'Bestial Instincts — proficiency', n: 1, options: ['acrobaties', 'athletisme', 'intimidation', 'survie'] } },
  traits: {
    1: [
      { name:'Bestial Instincts', desc:'Proficiency in Acrobatics, Athletics, Intimidation or Survival (choose one).' },
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Shifting', desc:'Bonus action (PB/Long Rest, 1 minute): take on a bestial look and gain Temp HP equal to twice your Proficiency Bonus, plus the benefit of your lineage. A Bonus action ends it early.' }
    ]
  },
  lineages: {
    'Beasthide': { 1: [{ name:'Beasthide', desc:'When you shift, gain 1d6 more Temp HP. While shifted, +1 AC.' }] },
    'Longtooth': { 1: [{ name:'Longtooth', desc:'When you shift, then as a Bonus action on your other shifted turns, make an Unarmed Strike with your fangs: it can deal 1d6 + STR Piercing instead of its normal damage.' }] },
    'Swiftstride': { 1: [{ name:'Swiftstride', desc:'While shifted, Speed +10 ft, and you can use your Reaction to move up to 10 ft without provoking Opportunity Attacks when a creature ends its turn within 5 ft of you.' }] },
    'Wildhunt': { 1: [{ name:'Wildhunt', desc:"While shifted, Advantage on Wisdom checks, and creatures within 30 ft can't have Advantage on attacks against you unless you are Incapacitated." }] }
  }
},

'Warforged': {
  type: 'Construct', size: 'Medium or Small', speed: 30,
  effects: { ac: 1 },
  choix: { skill: { label: 'Specialized Design — proficiency in one skill', n: 1, options: '*' } },
  traits: {
    1: [
      { name:'Construct Resilience', desc:'Resistance to Poison damage, and Advantage on saves to avoid or end the Poisoned condition.' },
      { name:'Integrated Protection', desc:"+1 AC (already counted by the armor calculator). Armor you wear can't be taken off you against your will while you live." },
      { name:"Sentry's Rest", desc:"You don't need sleep and magic can't put you to sleep. 6 hours motionless, but conscious, count as a Long Rest." },
      { name:'Specialized Design', desc:'Proficiency in one skill and with one tool of your choice.' },
      { name:'Tireless', desc:"Dehydration, malnutrition and suffocation don't give you Exhaustion." }
    ]
  }
},

/* ── Lorwyn: First Light ── */
'Boggart': {
  type: 'Humanoid', size: 'Small', speed: 30,
  traits: {
    1: [
      { name:'Goblinoid', desc:'You also count as a goblinoid for anything that asks for one.' },
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Fey Ancestry', desc:'Advantage on saves to avoid or end the Charmed condition.' },
      { name:'Fury of the Small', desc:'When your attack or spell damages a creature bigger than you, deal extra damage equal to your Proficiency Bonus. Once per turn, PB/Long Rest.' },
      { name:'Nimble Escape', desc:'Bonus action: Disengage or Hide.' }
    ]
  }
},

'Faerie': {
  type: 'Fey', size: 'Small', speed: 30,
  traits: {
    1: [
      { name:'Fairy Magic', desc:'You know the Druidcraft cantrip. Spellcasting: INT, WIS or CHA (choose).' },
      { name:'Flight', desc:'Fly Speed equal to your Speed, unless you wear Medium or Heavy armor.' },
      { name:'Shadowmoor Sight', desc:'Only if you come from Shadowmoor: Darkvision 120 ft.' }
    ],
    3: [{ name:'Faerie Fire', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
    5: [{ name:'Enlarge/Reduce', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
  }
},

'Flamekin': {
  type: 'Humanoid', size: 'Medium or Small', speed: 30,
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Fire Resistance', desc:'Resistance to Fire damage.' },
      { name:'Reach to the Blaze', desc:'You know the Produce Flame cantrip. Spellcasting: INT, WIS or CHA (choose).' }
    ],
    3: [{ name:'Burning Hands', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
    5: [{ name:'Flame Blade', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots), with no material component.' }]
  }
},

'Lorwyn Changeling': {
  type: 'Fey', size: 'Medium or Small', speed: 30,
  choix: { skill: { label: 'Delightful Imitator — proficiency', n: 1, options: ['duperie', 'performance'] } },
  traits: {
    1: [
      { name:'Shape Self', desc:'Action: take a two-legged Humanoid shape or a four-legged Beast shape. In Humanoid shape you can wear clothes and armor of your size.' },
      { name:'Darkvision', desc:'Darkvision 120 ft.' },
      { name:'Delightful Imitator', desc:'Proficiency in Deception or Performance (choose one).' },
      { name:'Unpredictable Movement', desc:'When you roll Initiative without Disadvantage, you can move up to half your Speed right away.' }
    ]
  }
},

'Rimekin': {
  type: 'Humanoid', size: 'Medium or Small', speed: 30,
  traits: {
    1: [
      { name:'Cold Fire Magic', desc:'You know the Ray of Frost cantrip. Spellcasting: INT, WIS or CHA (choose).' },
      { name:'Cold Resistance', desc:'Resistance to Cold damage.' },
      { name:'Darkvision', desc:'Darkvision 60 ft.' }
    ],
    3: [{ name:'Ice Knife', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
    5: [{ name:'Flame Blade', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots). Yours deals Cold damage instead of Fire.' }]
  }
},

/* ── Ravenloft: The Horrors Within ── */
'Dhampir': {
  type: 'Humanoid', size: 'Medium or Small', speed: 35,
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Spider Climb', desc:'Climb Speed equal to your Speed.' },
      { name:'Trace of Undeath', desc:'Resistance to Necrotic damage.' },
      { name:'Vampiric Bite', desc:"When your Unarmed Strike deals damage, you can bite: 1d4 + CON Piercing instead of its normal damage. If the target isn't a Construct or an Undead, you can also (PB/Long Rest) regain HP equal to that damage, or add that damage to your next ability check or attack roll within 1 minute." }
    ],
    3: [{ name:'Spider Climb (improved)', desc:'You can move on vertical surfaces and along ceilings with your hands free.' }]
  }
},

'Hexblood': {
  type: 'Fey', size: 'Medium or Small', speed: 30,
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Eerie Token', desc:'Bonus action (1/Long Rest): turn a lock of hair, a nail or the like into a token that lasts until your next Long Rest. Within 10 miles of it, a Magic action lets you either send 25 words by telepathy to whoever carries it, or see and hear from it for 1 minute (which destroys it at the end).' },
      { name:'Hex Magic', desc:'You always have Disguise Self and Hex prepared — cast each 1/Long Rest without a slot (or with your slots). Spellcasting: INT, WIS or CHA (choose).' }
    ]
  }
},

'Lupin': {
  type: 'Humanoid', size: 'Medium or Small', speed: 30,
  choix: { skill: { label: 'Werewolf Instincts — proficiency', n: 1, options: ['perception', 'discret', 'survie'] } },
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Feral Pounce', desc:'Your Unarmed Strikes deal Slashing damage. Once per turn, when one hits as part of the Attack action, you can both deal its damage and shove.' },
      { name:'Howl', desc:'Bonus action (PB/Long Rest): creatures of your choice within 15 ft make a WIS save (DC 8 + CON mod + PB) or have Disadvantage on attack rolls and saves until the start of your next turn.' },
      { name:'Werewolf Instincts', desc:'Proficiency in Perception, Stealth or Survival (choose one).' }
    ]
  }
},

'Reborn': {
  type: 'Humanoid', size: 'Medium or Small', speed: 30,
  choix: { skill: { label: 'Knowledge from a Past Life — proficiency in one skill', n: 1, options: '*' } },
  traits: {
    1: [
      { name:'Escaped Death', desc:'Advantage on Death Saving Throws.' },
      { name:'Everlasting', desc:"Dehydration, malnutrition and suffocation don't give you Exhaustion. You don't need sleep and magic can't put you to sleep; 4 hours motionless, but conscious, count as a Long Rest." },
      { name:'Knowledge from a Past Life', desc:'Proficiency in one skill of your choice. When you fail an ability check, you can add 1d6 to it, which may turn it into a success. PB/Long Rest.' },
      { name:'Strange Endurance', desc:'Resistance to Cold, Necrotic or Poison damage (choose one).' }
    ]
  }
},

/* ── D&D Beyond Drops ── */
'Bariaur': {
  type: 'Celestial', size: 'Medium', speed: 35,
  choix: { skill: { label: "Wanderer's Instincts — proficiency", n: 1, options: ['animaux', 'arcanes', 'nature', 'survie'] } },
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Ram', desc:'If you move at least 10 ft straight toward a creature and then shove it with an Unarmed Strike on the same turn, it has Disadvantage on the save.' },
      { name:'Stable Stance', desc:'Advantage on saves to avoid the Prone condition.' },
      { name:"Wanderer's Instincts", desc:'Proficiency in Animal Handling, Arcana, Nature or Survival (choose one).' }
    ]
  }
},

'Duskling': {
  type: 'Fey', size: 'Medium', speed: 30,
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Enhanced Jump', desc:'With a running start, your High Jump gains 2 ft and your Long Jump 10 ft.' },
      { name:'Inner Magic', desc:'On a Long Rest choose one benefit; a Bonus action changes it (PB/Long Rest). Ardor: Advantage on Charisma checks and on saves against the Frightened condition · Mobility: Speed +10 ft, and climbing or swimming costs no extra movement · Vigor: Temp HP equal to your Proficiency Bonus, and Advantage on Athletics and Acrobatics checks.' }
    ]
  }
},

/* ── D&D: World of Warcraft ── */
'Dracthyr': {
  type: 'Dragon', size: 'Medium', speed: 30,
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Gliding Wings', desc:"In your natural form, unless Incapacitated, you ignore up to 100 ft of a fall when working out its damage, and you glide 2 ft sideways for each foot you drop." },
      { name:'Natural Weaponry', desc:'In your natural form, Bonus action: shove a creature with an Unarmed Strike made with your wings or tail.' },
      { name:'Visage', desc:'Magic action: change into your humanoid form (its looks are fixed when you choose this species) or back. Your gear and statistics stay the same.' }
    ],
    5: [{ name:'Draconic Flight', desc:'In your natural form, Bonus action (1/Long Rest): Fly Speed equal to your Speed for 10 minutes.' }]
  }
},

'Draenei': {
  type: 'Humanoid', size: 'Medium', speed: 30,
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Heroic Presence', desc:"When you cast a spell from your lineage without having Heroic Inspiration, you gain it. 1/Short or Long Rest." }
    ]
  },
  lineages: {
    'Draenei': {
      1: [{ name:'Draenei Lineage', desc:'Resistance to Necrotic damage. You know the Spare the Dying cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Healing Word', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Prayer of Healing', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    },
    'Krokul': {
      1: [{ name:'Krokul Lineage', desc:'Resistance to Poison damage. You know the Poison Spray cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Ray of Sickness', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Hold Person', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    },
    'Lightforged': {
      1: [{ name:'Lightforged Lineage', desc:'Resistance to Radiant damage. You know the Sacred Flame cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Guiding Bolt', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Aid', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    },
    "Man'ari": {
      1: [{ name:"Man'ari Lineage", desc:'Resistance to Fire damage. You know the Fire Bolt cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Hellish Rebuke', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Darkness', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    }
  }
},

'Earthen': {
  type: 'Humanoid', size: 'Medium', speed: 30,
  traits: {
    1: [
      { name:'Azerite Surge', desc:'Replace one attack of the Attack action (PB/Long Rest) with a 15-ft cone: creatures you choose regain 1d10 HP, the others make a DEX save (DC 8 + CON mod + PB) for 1d10 Radiant, half on success. Both grow to 2d10 at level 5, 3d10 at 11, 4d10 at 17.' },
      { name:'Darkvision', desc:'Darkvision 120 ft.' },
      { name:'Earthen Resilience', desc:'Resistance to Poison damage, and Advantage on saves to avoid or end the Poisoned condition.' },
      { name:'Ingest Minerals', desc:"Malnutrition doesn't give you Exhaustion." },
      { name:'Quiet Contemplation', desc:'On a Short Rest, regain 1 more HP for each Hit Die you spend.' }
    ]
  }
},

'Elf (Warcraft)': {
  type: 'Humanoid', size: 'Medium', speed: 30,
  choix: { skill: { label: 'Keen Senses — proficiency', n: 1, options: ['perspicacite', 'perception', 'survie'] } },
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Fey Ancestry', desc:'Advantage on saves to avoid or end the Charmed condition.' },
      { name:'Keen Senses', desc:'Proficiency in Insight, Perception or Survival (choose one).' },
      { name:'Trance', desc:"You don't need sleep and magic can't put you to sleep: 4 hours of trance count as a Long Rest." }
    ]
  },
  lineages: {
    'Blood Elf': {
      1: [{ name:'Blood Elf Lineage', desc:'You know the Prestidigitation cantrip; on a Long Rest you can swap it for another Wizard cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Detect Magic', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Arcane Vigor', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    },
    'High Elf': {
      1: [{ name:'High Elf Lineage', desc:'You know the Prestidigitation cantrip; on a Long Rest you can swap it for another Wizard cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Detect Magic', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Misty Step', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    },
    'Night Elf': {
      effects: { skills: ['discret'] },
      1: [{ name:'Night Elf Lineage', desc:'Proficiency in Stealth. In Dim Light or Darkness you can Hide as a Bonus action. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Longstrider', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Pass without Trace', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    },
    'Nightborne': {
      1: [{ name:'Nightborne Lineage', desc:'Darkvision 120 ft. You know the Arcane Pulse cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Faerie Fire', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Darkness', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    },
    'Void Elf': {
      1: [{ name:'Void Elf Lineage', desc:'Darkvision 120 ft. You know the Mind Sliver cantrip. Spellcasting: INT, WIS or CHA (choose).' }],
      3: [{ name:'Entropic Embrace', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
      5: [{ name:'Misty Step', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
    }
  }
},

'Forsaken': {
  type: 'Undead', size: 'Medium or Small', speed: 30,
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Deathly Endurance', desc:'Resistance to Necrotic damage.' },
      { name:'Everlasting', desc:"Dehydration, malnutrition and suffocation don't give you Exhaustion. You don't need sleep and magic can't put you to sleep; 4 hours motionless, but conscious, count as a Long Rest." },
      { name:'Touch of the Grave', desc:'When you damage a creature (1/Long Rest), deal it extra Necrotic damage equal to your Proficiency Bonus in d4s, and regain as many HP.' },
      { name:'Will of the Forsaken', desc:'Advantage on saves to avoid or end the Charmed or Frightened condition.' }
    ]
  }
},

'Goblin': {
  type: 'Humanoid', size: 'Small', speed: 30,
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Fey Ancestry', desc:'Advantage on saves to avoid or end the Charmed condition.' },
      { name:'Fury of the Small', desc:'When your attack or spell damages a creature bigger than you, deal extra damage of the same type equal to your Proficiency Bonus. Once per turn, PB/Long Rest.' },
      { name:'Nimble Escape', desc:'Bonus action: Disengage or Hide.' }
    ]
  }
},

'Haranir': {
  type: 'Humanoid', size: 'Medium', speed: 30,
  effects: { skills: ['nature', 'survie'] },
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 120 ft.' },
      { name:'Gift of the World Trees', desc:'Proficiency in Nature and Survival.' },
      { name:'Haranir Magic', desc:'You know the Druidcraft and Thorn Whip cantrips. Spellcasting: INT, WIS or CHA (choose).' }
    ],
    3: [{ name:'Entangle', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }],
    5: [{ name:'Spike Growth', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }]
  }
},

'Mechagnome': {
  type: 'Construct', size: 'Small', speed: 30,
  traits: {
    1: [
      { name:'Built for Success', desc:'Add 1d4 to a d20 Test after seeing the roll but before its outcome. PB/Long Rest.' },
      { name:'Emergency Fail-Safe', desc:'Reaction when you become Bloodied (1/Short or Long Rest): spend a Hit Die and regain that roll + CON mod (at least 1).' },
      { name:'Mechanical Nature', desc:"Resistance to Poison damage, and Advantage on saves to avoid or end the Paralyzed or Poisoned condition. Dehydration, malnutrition and suffocation don't give you Exhaustion." },
      { name:"Sentry's Rest", desc:"You don't need sleep: 6 hours motionless, but conscious, count as a Long Rest." },
      { name:'Specialized Design', desc:'Proficiency with two tools of your choice.' }
    ]
  }
},

'Pandaren': {
  type: 'Humanoid', size: 'Medium', speed: 30,
  traits: {
    1: [
      { name:'Bouncy', desc:'Resistance to the Bludgeoning damage of a fall.' },
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Inner Peace', desc:'On a Short Rest, regain 1 more HP for each Hit Die you spend.' },
      { name:'Quaking Palm', desc:"When you hit a creature in melee on your turn, moving away from it doesn't provoke its Opportunity Attacks until the end of that turn." }
    ]
  }
},

'Tauren': {
  type: 'Humanoid', size: 'Medium', speed: 30,
  traits: {
    1: [
      { name:'Horns', desc:'When your Unarmed Strike deals damage, it can deal 1d6 + STR Piercing instead of its normal damage.' },
      { name:'Goring Rush', desc:'After you Dash and move at least 20 ft on your turn, Bonus action: one Unarmed Strike.' },
      { name:'Hammering Horns', desc:'After a melee hit from your Attack action, Bonus action: shove that target if it is within 5 ft — you can push it 10 ft instead of 5.' }
    ]
  },
  lineages: {
    'Mulgore Tauren': { 1: [{ name:'War Stomp', desc:"Replace one attack of the Attack action: creatures of your choice within 5 ft make a CON save (DC 8 + STR, CON or WIS mod + PB) or are Stunned until the end of your turn. Not while Prone, flying, climbing or swimming." }] },
    'Highmountain Tauren': { 1: [{ name:'Bull Rush', desc:'Action: move up to your Speed through other creatures without provoking Opportunity Attacks. Each Medium or smaller creature you cross makes a STR save (DC 8 + STR, CON or WIS mod + PB) or takes PB + STR damage (once per turn) and falls Prone.' }] },
    'Taunka': { effects: { ac: 1 }, 1: [{ name:'Shaggy Hide', desc:'+1 AC (already counted by the armor calculator) and Resistance to Cold damage.' }] }
  }
},

'Troll': {
  type: 'Humanoid', size: 'Medium', speed: 30,
  traits: {
    1: [
      { name:'Bloodied Frenzy', desc:'While Bloodied, you have Advantage on attack rolls.' },
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Troll Healing', desc:'Hit Dice you spend on a Short Rest give their maximum, plus your CON modifier.' }
    ]
  },
  lineages: {
    'Amani Troll': { 1: [{ name:'Amani Troll', desc:'Each time you spend Heroic Inspiration, you regain one spent Hit Die.' }] },
    'Darkspear Troll': { 1: [{ name:'Darkspear Troll', desc:'When you Dash, ice, rubble, snow and undergrowth cost you no extra movement until the end of your turn.' }] },
    'Zandalari Troll': { 1: [{ name:'Zandalari Troll', desc:'If you roll a 1 on a d20 Test, you gain Heroic Inspiration at the end of that turn.' }] }
  }
},

'Vulpera': {
  type: 'Humanoid', size: 'Small', speed: 30,
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Fire Resistance', desc:'Resistance to Fire damage.' },
      { name:'Nose for Trouble', desc:'The first damage you take after rolling Initiative is reduced by your level.' },
      { name:'Vulpera Nimbleness', desc:"You can move through the space of a creature bigger than you, but you can't stop there." }
    ]
  }
},

'Worgen': {
  type: 'Humanoid', size: 'Medium', speed: 30,
  traits: {
    1: [
      { name:'Darkflight', desc:'Bonus action (PB/Long Rest, 1 minute): take your bestial form and gain Temp HP equal to twice your Proficiency Bonus. In that form, Speed +10 ft, and you can use your Reaction to move 10 ft without provoking Opportunity Attacks when a creature ends its turn within 5 ft of you. A Bonus action ends it early.' },
      { name:'Necrotic Resistance', desc:'Resistance to Necrotic damage.' },
      { name:'Darkvision', desc:'Darkvision 60 ft.' },
      { name:'Instinctual Shift', desc:'When you roll Initiative with a use of Darkflight left, you can shift at once, without an action.' }
    ]
  }
},

/* ════════════════════════════════════════════════════════════
   ESPÈCES UNEARTHED ARCANA — matériel de playtest, pas encore officiel.
   Sources : UA « Underdark Options 2 » (10 septembre 2026) pour cinq d'entre
   elles, playtest du PHB (2022) pour l'Ardling.

   Le drapeau `ua: true` suffit : nomUA() préfixe « (UA) » partout où le nom
   est proposé au joueur. La clé, elle, reste le nom nu — c'est ce qui est
   enregistré dans la fiche et ce qui sert d'index. Le jour où WotC publie
   l'espèce pour de bon, on retire le drapeau et aucune fiche ne bouge.

   Groupées en fin de liste pour ne pas hacher la liste officielle.
   ════════════════════════════════════════════════════════════ */

/* L'Ardling est le cas à part du lot : il a été joué en playtest en 2022,
   puis écarté du PHB 2024 faute d'accueil favorable, et n'est jamais reparu.
   Il n'est donc pas « à venir » comme les cinq autres — il est en suspens.
   Gardé quand même : c'est du contenu UA jamais publié, et il coûte une clé. */
'Ardling': {
  ua: true, uaSource: "Player's Handbook Playtest 3 (Dec. 2022) — dropped before the 2024 PHB",
  type: 'Humanoid', size: 'Medium or Small', speed: 30,
  traits: {
    1: [
      { name:'Animal Ancestry', desc:'Choose one celestial ancestry — Climber (bear, cat, lizard, squirrel): Climb Speed equal to your Speed, and once per turn you can add your Proficiency Bonus to the damage of an Unarmed Strike · Flyer (bat, eagle, owl, raven): when you fall at least 10 ft you can use your Reaction to glide down and take no falling damage, and you have Advantage on the check of the Jump action · Racer (deer, dog, horse, triceratops): when you take the Dash action, your Speed increases by ten times your Proficiency Bonus for that action · Swimmer (crocodile, dolphin, frog, shark): you can hold your breath for an hour, you have a Swim Speed equal to your Speed, and you have Resistance to Cold damage.' },
      { name:'Divine Magic', desc:'You know the Thaumaturgy cantrip; on a Long Rest you can swap it for another Cleric cantrip. Spellcasting: INT, WIS or CHA (choose when you pick this species).' },
      { name:'Keen Senses', desc:'You have proficiency in the Perception skill.' }
    ]
  }
},

'Deep Imaskari': {
  ua: true, uaSource: 'Underdark Options 2 (Sept. 2026)',
  type: 'Humanoid', size: 'Medium or Small', speed: 30,
  traits: {
    1: [
      { name:'Photoresistant', desc:'You have Resistance to Radiant damage.' },
      { name:'Resourceful', desc:'You gain Heroic Inspiration whenever you finish a Long Rest.' },
      { name:'Unluminescent', desc:'Action: the crystals in your skin glow with Unlight — you shed Bright Light in a 5-ft radius until you take an action to stop it. They go dark if you die or have the Unconscious condition.' }
    ],
    3: [
      { name:'Aura of Unlight', desc:'Bonus action (1/Long Rest, 1 minute): Bright Light in a 10-ft Emanation. Choose one effect each time you create it — Abjuring Unlight: you and your allies inside gain a bonus to AC equal to half your Proficiency Bonus (round down) · Brilliant Unlight: a creature that is not your ally and starts its turn inside makes a CON save (DC 8 + CHA mod + PB) or is Blinded until the end of your next turn · Corrupting Unlight: you can change the damage of your attacks and spells to Radiant, and roll one unexpended Hit Point Die to add that much extra Radiant damage (the die is spent).' }
    ]
  }
},

'Drider': {
  ua: true, uaSource: 'Underdark Options 2 (Sept. 2026)',
  type: 'Monstrosity', size: 'Medium', speed: 30,
  traits: {
    1: [
      { name:'Arachnid Build', desc:'You count as one size larger when determining your carrying capacity.' },
      { name:'Darkvision', desc:'Darkvision 120 ft.' },
      { name:'Spells of the Spider Queen', desc:'You know the Dancing Lights cantrip. Spellcasting: INT, WIS or CHA (choose when you pick this species).' },
      { name:'Spider Climb', desc:'You have a Climb Speed equal to your Speed.' },
      { name:'Web Walker', desc:'You ignore movement restrictions caused by webs, and you know the location of any other creature in contact with the same web.' }
    ],
    3: [
      { name:'Faerie Fire', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' },
      { name:'Spider Climb (improved)', desc:'You can move up, down and across vertical surfaces and along ceilings while leaving your hands free.' }
    ],
    5: [
      { name:'Web', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }
    ]
  }
},

'Illithidkin': {
  ua: true, uaSource: 'Underdark Options 2 (Sept. 2026)',
  type: 'Humanoid', size: 'Medium or Small', speed: 30,
  effects: { telepathy: 30 },
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 120 ft.' },
      { name:'Psionic Aptitude', desc:'You know the Mage Hand cantrip and can make the spectral hand Invisible. Spellcasting: INT, WIS or CHA (choose when you pick this species).' },
      { name:'Sharpened Mind', desc:'You have Resistance to Psychic damage, and Advantage on saving throws to avoid or end the Charmed condition.' },
      { name:'Telepathy', desc:'You have telepathy with a range of 30 ft.' }
    ],
    3: [
      { name:'Command', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }
    ],
    5: [
      { name:'Levitate', desc:'Always prepared — cast 1/Long Rest without a slot (or with your slots).' }
    ]
  }
},

/* Kuo-toa : le document de playtest ne lui donne aucune vision dans le noir,
   si surprenant que ce soit pour un peuple des profondeurs. On s'en tient au
   texte publié — c'est le genre de trou qui se comble au prochain jet. */
'Kuo-toa': {
  ua: true, uaSource: 'Underdark Options 2 (Sept. 2026)',
  type: 'Humanoid', size: 'Medium', speed: 30,
  traits: {
    1: [
      { name:'Amphibious', desc:'You can breathe both air and water, and you have a Swim Speed equal to your Speed.' },
      { name:'Deific Manifestation', desc:'You always have Find Familiar prepared and cast it without material components — once per Long Rest without a spell slot. The familiar is a Celestial and can take one of the usual forms or that of a Homunculus or a Myconid Sprout; pick a second form as well, and the familiar gains one action, Reaction or trait from it.' },
      { name:'Slippery', desc:'Advantage on saving throws to avoid or end the Grappled and Restrained conditions.' }
    ]
  }
},

'Myconid': {
  ua: true, uaSource: 'Underdark Options 2 (Sept. 2026)',
  type: 'Plant', size: 'Medium or Small', speed: 30,
  effects: { telepathy: 30 },
  traits: {
    1: [
      { name:'Darkvision', desc:'Darkvision 120 ft.' },
      { name:'Rapport Spores', desc:'Action (1/Long Rest): spores fill a 30-ft Emanation. Creatures in it with an Intelligence score of 2 or higher that are not Constructs, Elementals or Undead gain telepathy within a range of 30 ft for 1 hour.' },
      { name:'Skill Meld', desc:'When you finish a Long Rest you can hold a melding ritual: choose up to six allies within 30 ft (yourself included if you wish) and one skill at least one participant is proficient in. All of them have proficiency in that skill until they finish a Long Rest.' },
      { name:'Telepathy', desc:'You have telepathy with a range of 30 ft.' }
    ]
  }
}
};

const CLASS_DATA = {

'Barbarian': {
  saves: ['for','con'],
  skillChoices: 2, skillList: ['animaux','athletisme','intimidation','nature','perception','survie'],
  armorProf: 'Light, Medium, Shields',
  weaponProf: 'Simple and Martial weapons',
  features: {
    1: [
      { name:'Rage', type:'feature', desc:"Bonus Action, not in Heavy armor. While it lasts: Resistance to Bludgeoning, Piercing and Slashing damage, bonus damage on STR-based attacks, Advantage on STR checks and saves, no spells and no Concentration. It lasts until the end of your next turn; extend it each round by attacking an enemy, forcing an enemy to make a save, or using a Bonus Action (10 minutes at most). One use returns on a Short Rest, all on a Long Rest." },
      { name:'Unarmored Defense', type:'feature', desc:"While wearing no armor, your AC = 10 + DEX modifier + CON modifier. You can use a shield and still gain this benefit." },
      /* MELEE : le Barbare ne choisit pas parmi les armes a distance. */
      { name:'Weapon Mastery', type:'feature', desc:"Use the Mastery property of 2 Simple or Martial Melee weapons, changing one of them on a Long Rest. You gain more at higher levels." }
    ],
    2: [
      { name:'Danger Sense', type:'feature', desc:"Advantage on DEX saving throws against effects you can see (traps, spells, etc.), as long as you are not Incapacitated." },
      { name:'Reckless Attack', type:'feature', desc:"Before making your first attack on your turn, choose to attack recklessly. You gain advantage on STR-based attacks this turn, but attack rolls against you have advantage until your next turn." }
    ],
    3: [
      { name:'Barbarian Subclass', type:'subclass', desc:"Choose your subclass from the list. You gain its first features now, and more at higher levels." },
      { name:'Primal Knowledge', type:'feature', desc:"Proficiency in one more skill from the Barbarian list. While raging, you can make Acrobatics, Intimidation, Perception, Stealth and Survival checks as STR checks." }
    ],
    4: [
      { name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." },
      { name:'Weapon Mastery (3 weapons)', type:'feature', desc:"You can now use the Mastery property of 3 kinds of weapons." }
    ],
    5: [
      { name:'Extra Attack', type:'feature', desc:"You can attack twice instead of once whenever you take the Attack action on your turn." },
      { name:'Fast Movement', type:'feature', desc:"While not wearing heavy armor, your walking speed increases by 10 feet." }
    ],
    6: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your chosen Barbarian subclass." }],
    7: [
      { name:'Feral Instinct', type:'feature', desc:"You have Advantage on Initiative rolls." },
      { name:'Instinctive Pounce', type:'feature', desc:"When you enter your Rage, you can move up to half your speed as part of the same Bonus Action." }
    ],
    8: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    9: [{ name:'Brutal Strike', type:'feature', desc:"When you use Reckless Attack, you can forgo advantage on one attack to make a Brutal Strike: deal extra 1d10 damage and choose an effect (Forceful Blow: push 15 ft; Hamstring Blow: target speed −15 ft until your next turn)." }],
    10: [
      { name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your chosen Barbarian subclass." },
      { name:'Weapon Mastery (4 weapons)', type:'feature', desc:"You can now use the Mastery property of 4 kinds of weapons." }
    ],
    11: [{ name:'Relentless Rage', type:'feature', desc:"If you drop to 0 HP while raging without dying outright, make a DC 10 CON save: on a success, your HP become twice your Barbarian level. The DC rises by 5 after each use and returns to 10 on a Short or Long Rest." }],
    12: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    13: [{ name:'Improved Brutal Strike', type:'feature', desc:"New Brutal Strike effects: Staggering Blow (the target has Disadvantage on its next save and can't make Opportunity Attacks until your next turn) and Sundering Blow (the next attack roll by someone else against it before your next turn gets +5)." }],
    14: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your chosen Barbarian subclass." }],
    15: [{ name:'Persistent Rage', type:'feature', desc:"When you roll Initiative, you can regain all spent Rage uses (once per Long Rest). Your Rage now lasts 10 minutes without needing to be extended, ending early only if you fall Unconscious or don Heavy armor." }],
    16: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    17: [{ name:'Improved Brutal Strike', type:'feature', desc:"Brutal Strike deals 2d10 extra damage, and you can apply two different effects." }],
    18: [{ name:'Indomitable Might', type:'feature', desc:"If your total on a STR check or STR saving throw is lower than your STR score, use the score instead." }],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice." }],
    20: [{ name:'Primal Champion', type:'feature', desc:"Your STR and CON scores increase by 4, to a maximum of 25." }]
  }
},

'Bard': {
  saves: ['dex','cha'],
  skillChoices: 3, skillList: ['acrobaties','animaux','arcanes','athletisme','discret','duperie','histoire','intimidation','investigation','medecine','nature','perception','performance','persuasion','prestidig','religion','survie','perspicacite'],
  armorProf: 'Light armor',
  /* « Simple weapons », rien d'autre en 2024 : epee longue, rapiere, epee
     courte et arbalete de poing appartenaient a la liste de 2014. C'est le
     College de la Vaillance qui les rend, au niveau 3. */
  weaponProf: 'Simple weapons',
  toolProf: "Musical Instrument (choice) ×3",
  features: {
    1: [
      { name:'Bardic Inspiration', type:'feature', desc:"Bonus Action: a creature within 60 ft that sees or hears you gains one Bardic Inspiration die (d6, then d8 at level 5, d10 at 10, d12 at 15). Once within the next hour, when it fails a D20 Test, it can roll the die and add it, possibly turning the failure into a success. Uses = CHA modifier (minimum 1), back on a Long Rest." },
      { name:'Spellcasting', type:'feature', desc:"You are a full spellcaster using Charisma. You know 2 cantrips and prepare 4 spells at level 1 (number set by your class table). Your prepared list is fixed: you may only swap a spell when you gain a level. Magical Secrets at level 10 opens the Cleric, Druid and Wizard lists." }
    ],
    2: [
      { name:'Expertise', type:'feature', desc:"Choose 2 skills you are proficient in. Your proficiency bonus is doubled for any check using those skills." },
      { name:'Jack of All Trades', type:'feature', desc:"Add half your proficiency bonus (rounded down) to ability checks that don't already use your proficiency bonus." }
    ],
    3: [{ name:'Bard Subclass', type:'subclass', desc:"Choose your subclass from the list. You gain its first features now, and more at higher levels." }],
    4: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    5: [
      { name:'Font of Inspiration', type:'feature', desc:"Your Bardic Inspiration uses all return on a Short or Long Rest. You can also expend a spell slot (no action) to regain one use." },
      { name:'Bardic Inspiration — d8', type:'feature', desc:"Your Bardic Inspiration die increases to a d8." }
    ],
    6: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your chosen Bard College." }],
    7: [{ name:'Countercharm', type:'feature', desc:"Reaction when you or a creature within 30 ft of you fails a save against an effect that causes Charmed or Frightened: the save is rerolled, with Advantage." }],
    8: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    9: [{ name:'Expertise', type:'feature', desc:"Choose 2 more skills. Your proficiency bonus is doubled for checks using those skills (4 total)." }],
    10: [
      { name:'Magical Secrets', type:'feature', desc:"When you gain a prepared spell or replace one, you can pick it from the Bard, Cleric, Druid or Wizard list. It counts as a Bard spell for you." },
      { name:'Bardic Inspiration — d10', type:'feature', desc:"Your Bardic Inspiration die increases to a d10." }
    ],
    12: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    14: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your chosen Bard College." }],
    15: [{ name:'Bardic Inspiration — d12', type:'feature', desc:"Your Bardic Inspiration die increases to a d12." }],
    16: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    18: [
      { name:'Superior Inspiration', type:'feature', desc:"When you roll Initiative, you regain Bardic Inspiration uses until you have two." },
    ],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice." }],
    20: [{ name:'Words of Creation', type:'feature', desc:"Power Word Heal and Power Word Kill are always prepared. When you cast either one, you can also target a second creature within 10 ft of the first." }]
  }
},

'Cleric': {
  saves: ['sag','cha'],
  skillChoices: 2, skillList: ['histoire','perspicacite','medecine','persuasion','religion'],
  armorProf: 'Light, Medium, Shields',
  weaponProf: 'Simple weapons',
  features: {
    1: [
      { name:'Divine Order', type:'feature', desc:"Choose Protector (proficiency with Martial weapons, training with Heavy armor) or Thaumaturge (one extra Cleric cantrip, and a bonus equal to your WIS modifier, minimum +1, on Intelligence (Arcana or Religion) checks)." },
      { name:'Spellcasting', type:'feature', desc:"You are a full spellcaster using Wisdom. You know 3 cantrips and prepare spells from the Cleric list — the number is set by your class table (4 at level 1), not by your WIS modifier. You may swap prepared spells on a Long Rest." }
    ],
    2: [{ name:'Channel Divinity', type:'feature', desc:"Two uses; one returns on a Short Rest, all on a Long Rest. Divine Spark (Magic action, 30 ft): 1d8 + WIS modifier, either as healing or as Necrotic/Radiant damage (CON save for half); 2d8 at level 7, 3d8 at 13, 4d8 at 18. Turn Undead (Magic action): each Undead of your choice within 30 ft makes a WIS save or is Frightened and Incapacitated for 1 minute, fleeing you; it ends if the creature takes damage. Your subclass adds options." }],
    3: [{ name:'Cleric Subclass', type:'subclass', desc:"Choose your subclass from the list. You gain its first features now, and more at higher levels." }],
    4: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    5: [{ name:'Sear Undead', type:'feature', desc:"When you use Turn Undead, roll a number of d8s equal to your WIS modifier (minimum 1d8): each Undead that fails the save takes that much Radiant damage, without ending the Turn." }],
    6: [
      { name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your chosen Divine Domain." },
      { name:'Channel Divinity (3/Long Rest)', type:'feature', desc:"You can now use Channel Divinity 3 times per Long Rest." }
    ],
    7: [{ name:'Blessed Strikes', type:'feature', desc:"Choose one: Divine Strike (once per turn, a weapon hit deals an extra 1d8 Necrotic or Radiant damage) or Potent Spellcasting (add your WIS modifier to the damage of your Cleric cantrips)." }],
    8: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    10: [{ name:'Divine Intervention', type:'feature', desc:"Magic action: cast any Cleric spell of level 5 or lower that isn't cast as a Reaction, without a spell slot or Material components. Once per Long Rest." }],
    12: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    14: [{ name:'Improved Blessed Strikes', type:'feature', desc:"Divine Strike: the extra damage becomes 2d8. Potent Spellcasting: when a Cleric cantrip damages a creature, you or a creature within 60 ft gains Temporary HP equal to twice your WIS modifier." }],
    16: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    17: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your chosen Divine Domain." }],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice." }],
    20: [{ name:'Greater Divine Intervention', type:'feature', desc:"When you use Divine Intervention, you can choose Wish. If you do, you can't use Divine Intervention again until you finish 2d4 Long Rests." }]
  }
},

'Druid': {
  saves: ['int','sag'],
  skillChoices: 2, skillList: ['arcanes','animaux','perspicacite','medecine','nature','perception','religion','survie'],
  /* Ni armure intermediaire, ni restriction sur le metal : la phrase de 2014
     sur le metal ne figure plus dans le livre, c'est devenu de la saveur. */
  armorProf: 'Light armor and Shields',
  weaponProf: 'Simple weapons',
  toolProf: "Herbalism Kit",
  features: {
    1: [
      /* Le sort manquait, et le jet n'est pas une Perception. */
      { name:'Druidic', type:'feature', langues:['Druidic'],
        desc:"You know Druidic, the secret language of Druids. Learning it also unlocked the magic of speaking with animals: you always have the Speak with Animals spell prepared. You can leave hidden messages in Druidic — anyone who knows it spots them automatically, others need a DC 15 Intelligence (Investigation) check to notice one and magic to read it." },
      { name:'Primal Order', type:'feature', desc:"Choose Magician (one extra Druid cantrip, and a bonus equal to your WIS modifier, minimum +1, on Intelligence (Arcana or Nature) checks) or Warden (proficiency with Martial weapons, training with Medium armor)." },
      { name:'Spellcasting', type:'feature', desc:"You are a full spellcaster using Wisdom. You know 2 cantrips and prepare spells from the Druid list — the number is set by your class table (4 at level 1). You may swap prepared spells on a Long Rest." },
    ],
    2: [
      { name:'Wild Shape', type:'feature', desc:"Bonus Action: take the form of a Beast you know, for hours equal to half your Druid level. Two uses (more at higher levels); one returns on a Short Rest, all on a Long Rest. Known forms: 4 Beasts of CR 1/4 or lower without a Fly Speed (6 of CR 1/2 at level 4, 8 of CR 1 with flyers allowed at level 8)." },
      { name:'Wild Companion', type:'feature', desc:"Magic action: spend a spell slot or a Wild Shape use to cast Find Familiar without Material components. The familiar is Fey and vanishes when you finish a Long Rest." }
    ],
    3: [
      { name:'Druid Subclass', type:'subclass', desc:"Choose your subclass from the list. You gain its first features now, and more at higher levels." }
    ],
    4: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Also, Wild Shape now allows CR 1/2 Beasts." }],
    5: [{ name:'Wild Resurgence', type:'feature', desc:"Once per turn, with no Wild Shape uses left, spend a spell slot to regain one (no action). Once per Long Rest, spend a Wild Shape use to gain a level 1 spell slot." }],
    6: [
      { name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Druid Circle." },
    ],
    7: [{ name:'Elemental Fury', type:'feature', desc:"Choose Potent Spellcasting (add your WIS modifier to the damage of your Druid cantrips) or Primal Strike (once per turn, a weapon or Wild Shape attack hit deals an extra 1d8 Cold, Fire, Lightning or Thunder damage)." }],
    8: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    10: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Druid Circle." }],
    12: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    14: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Druid Circle." }],
    15: [{ name:'Improved Elemental Fury', type:'feature', desc:"Potent Spellcasting: your Druid cantrips with a range of 10 ft or more gain 300 ft of range. Primal Strike: the extra damage becomes 2d8." }],
    16: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    18: [{ name:'Beast Spells', type:'feature', desc:"You can cast spells while in Wild Shape, except those whose Material component has a cost or is consumed." }],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice." }],
    20: [{ name:'Archdruid', type:'feature', desc:"Evergreen Wild Shape: when you roll Initiative with no Wild Shape uses left, you regain one. Nature Magician: once per Long Rest, turn unspent Wild Shape uses into one spell slot (2 spell levels per use). Longevity: you age one year for every ten." }]
  }
},

'Fighter': {
  saves: ['for','con'],
  skillChoices: 2, skillList: ['acrobaties','animaux','athletisme','histoire','perspicacite','intimidation','persuasion','perception','survie'],
  armorProf: 'All armor, Shields',
  weaponProf: 'Simple and Martial weapons',
  features: {
    1: [
      { name:'Fighting Style', type:'feature', desc:"You gain a Fighting Style feat of your choice. You can swap it for another one each time you gain a Fighter level." },
      { name:'Second Wind', type:'feature', desc:"Bonus Action: regain 1d10 + your Fighter level HP. Two uses (3 at level 4, 4 at level 10); one returns on a Short Rest, all on a Long Rest." },
      { name:'Weapon Mastery', type:'feature', desc:"Use the Mastery property of 3 kinds of Simple or Martial weapons, swapping your choices on a Long Rest. You gain more at higher levels." }
    ],
    2: [
      { name:'Action Surge', type:'feature', desc:"On your turn, take one extra action, except the Magic action. One use per Short or Long Rest." },
      { name:'Tactical Mind', type:'feature', desc:"When you fail an ability check, spend a use of Second Wind to add 1d10 to it instead of healing. If the check still fails, the use isn't spent." }
    ],
    3: [{ name:'Fighter Subclass', type:'subclass', desc:"Choose your subclass from the list. You gain its first features now, and more at higher levels." }],
    4: [
      { name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." },
      { name:'Weapon Mastery (4 weapons)', type:'feature', desc:"You can now use the Mastery property of 4 kinds of weapons." }
    ],
    5: [
      { name:'Extra Attack', type:'feature', desc:"You can attack twice instead of once whenever you take the Attack action on your turn." },
      { name:'Tactical Shift', type:'feature', desc:"When you use Second Wind as a Bonus Action, you can also move up to half your Speed without provoking Opportunity Attacks." }
    ],
    6: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    7: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your chosen Fighter subclass." }],
    8: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    9: [
      { name:'Indomitable', type:'feature', desc:"When you fail a saving throw, reroll it with a bonus equal to your Fighter level and use the new roll. Once per Long Rest (twice from level 13, three times from level 17)." },
      { name:'Tactical Master', type:'feature', desc:"When you attack with a weapon whose mastery property you can use, you can swap that property for Push, Sap or Slow for that attack." }
    ],
    10: [
      { name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your chosen Fighter subclass." },
      { name:'Weapon Mastery (5 weapons)', type:'feature', desc:"You can now use the Mastery property of 5 kinds of weapons." }
    ],
    11: [{ name:'Two Extra Attacks', type:'feature', desc:"You can attack three times whenever you take the Attack action on your turn." }],
    12: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    13: [
      { name:'Studied Attacks', type:'feature', desc:"When you miss a creature with an attack roll, you have Advantage on your next attack roll against it before the end of your next turn." },
      { name:'Indomitable (2/Long Rest)', type:'feature', desc:"You can now use Indomitable twice per Long Rest." }
    ],
    14: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    15: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your chosen Fighter subclass." }],
    16: [
      { name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." },
      { name:'Weapon Mastery (6 weapons)', type:'feature', desc:"You can now use the Mastery property of 6 kinds of weapons." }
    ],
    17: [
      { name:'Action Surge (2/Short Rest)', type:'feature', desc:"Two uses of Action Surge per Short or Long Rest, but only one per turn." },
      { name:'Indomitable (3/Long Rest)', type:'feature', desc:"You can now use Indomitable three times per Long Rest." }
    ],
    18: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your chosen Fighter subclass." }],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice." }],
    20: [{ name:'Three Extra Attacks', type:'feature', desc:"You can attack four times whenever you take the Attack action on your turn." }]
  }
},

'Monk': {
  saves: ['for','dex'],
  skillChoices: 2, skillList: ['acrobaties','athletisme','histoire','perspicacite','religion','discret'],
  armorProf: 'None',
  /* Les armes de guerre Legeres, cimeterre compris — pas seulement l'epee
     courte, qui etait la formulation de 2014. */
  weaponProf: 'Simple weapons and Martial weapons that have the Light property',
  toolProf: "Artisan's Tools (choice) or Musical Instrument (choice)",
  features: {
    1: [
      { name:'Martial Arts', type:'feature', desc:"While unarmed or using only Monk weapons, with no armor or Shield: make an Unarmed Strike as a Bonus Action; roll your Martial Arts die (d6, then d8 at level 5, d10 at 11, d12 at 17) for Unarmed Strikes and Monk weapons; and use DEX instead of STR for their attack and damage rolls, and for the save DC of your Grapple and Shove." },
      { name:'Unarmored Defense', type:'feature', desc:"While wearing no armor and not using a shield, your AC = 10 + DEX modifier + WIS modifier." }
    ],
    2: [
      { name:"Monk's Focus", type:'feature', desc:"Focus Points equal to your Monk level, all back on a Short or Long Rest. Flurry of Blows (1 point): two Unarmed Strikes as a Bonus Action. Patient Defense: Disengage as a Bonus Action, or for 1 point Disengage and Dodge. Step of the Wind: Dash as a Bonus Action, or for 1 point Disengage and Dash with your jump distance doubled." },
      { name:'Unarmored Movement', type:'feature', desc:"Your speed increases by 10 ft while not wearing armor. This bonus increases at higher levels." },
      { name:'Uncanny Metabolism', type:'feature', desc:"When you roll Initiative, you can regain all spent Focus Points and heal Monk level + one roll of your Martial Arts die. Once per Long Rest." }
    ],
    3: [
      { name:'Deflect Attacks', type:'feature', desc:"Reaction when an attack roll hits you with Bludgeoning, Piercing or Slashing damage: reduce the damage by 1d10 + DEX modifier + Monk level. If it drops to 0, spend 1 Focus Point to redirect it at a creature (5 ft for melee, 60 ft for ranged): DEX save or it takes two Martial Arts dice + DEX modifier." },
      { name:'Monk Subclass', type:'subclass', desc:"Choose your subclass from the list. You gain its first features now, and more at higher levels." }
    ],
    4: [
      { name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." },
      { name:'Slow Fall', type:'feature', desc:"Reaction: reduce fall damage by 5 × your Monk level." }
    ],
    5: [
      { name:'Extra Attack', type:'feature', desc:"You can attack twice instead of once when you take the Attack action. Your Martial Arts die becomes a d8." },
      { name:'Stunning Strike', type:'feature', desc:"Once per turn, when you hit with a Monk weapon or an Unarmed Strike, spend 1 Focus Point: the target makes a CON save. Failure: Stunned until the start of your next turn. Success: until then its Speed is halved and the next attack roll against it has Advantage." }
    ],
    6: [
      { name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Monastic Tradition." },
      { name:'Empowered Strikes', type:'feature', desc:"Your Unarmed Strikes can deal Force damage instead of their normal type." }
    ],
    7: [{ name:'Evasion', type:'feature', desc:"When you are subjected to an effect that allows a DEX save for half damage: success = no damage, failure = half damage. You must not be Incapacitated." }],
    8: [
      { name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." },
    ],
    9: [{ name:'Acrobatic Movement', type:'feature', desc:"While you wear no armor and carry no Shield, you can move along vertical surfaces and across liquids on your turn without falling." }],
    10: [
      { name:'Heightened Focus', type:'feature', desc:"Flurry of Blows makes three Unarmed Strikes. Patient Defense with a Focus Point also grants Temporary HP equal to two rolls of your Martial Arts die. Step of the Wind with a Focus Point can carry a willing Large or smaller creature within 5 ft along with you." },
      { name:'Self-Restoration', type:'feature', desc:"At the end of each of your turns, you can end Charmed, Frightened or Poisoned on yourself. Going without food and drink no longer gives you Exhaustion." }
    ],
    11: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Monastic Tradition. Your Martial Arts die becomes a d10." }],
    12: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    13: [{ name:'Deflect Energy', type:'feature', desc:"Deflect Attacks now works against attacks of any damage type." }],
    14: [{ name:'Disciplined Survivor', type:'feature', desc:"Proficiency in all saving throws. When you fail a save, you can spend 1 Focus Point to reroll it, and must use the new roll." }],
    15: [{ name:'Perfect Focus', type:'feature', desc:"When you roll Initiative without using Uncanny Metabolism, you regain Focus Points up to 4 if you have 3 or fewer." }],
    16: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    17: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Monastic Tradition. Martial Arts die increases to d12." }],
    18: [{ name:'Superior Defense', type:'feature', desc:"At the start of your turn, spend 3 Focus Points: for 1 minute (or until Incapacitated) you have Resistance to all damage except Force." }],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice." }],
    20: [{ name:'Body and Mind', type:'feature', desc:"Your DEX and WIS scores increase by 4, to a maximum of 25." }]
  }
},

'Paladin': {
  saves: ['sag','cha'],
  skillChoices: 2, skillList: ['athletisme','perspicacite','intimidation','medecine','persuasion','religion'],
  armorProf: 'All armor, Shields',
  weaponProf: 'Simple and Martial weapons',
  features: {
    1: [
      { name:'Lay on Hands', type:'feature', desc:"A pool of healing equal to 5 × your Paladin level, refilled on a Long Rest. Bonus Action: touch a creature (yourself included) and restore HP from the pool, or spend 5 points to end the Poisoned condition on it." },
      { name:'Spellcasting', type:'feature', desc:"You are a half-caster using Charisma, from level 1. No cantrips. The number of prepared spells is set by your class table (2 at level 1). You may swap prepared spells on a Long Rest." },
      { name:'Weapon Mastery', type:'feature', desc:"Use the Mastery property of 2 weapons. You can swap choices on Long Rest." }
    ],
    2: [
      { name:'Fighting Style', type:'feature', desc:"You gain a Fighting Style feat of your choice, or Blessed Warrior: two Cleric cantrips that count as Paladin spells and use CHA." },
      { name:"Paladin's Smite", type:'feature', desc:"You always have Divine Smite prepared. You can cast it once without a spell slot, and regain that use on a Long Rest." }
    ],
    3: [
      { name:'Channel Divinity', type:'feature', desc:"Two uses (three from level 11); one returns on a Short Rest, all on a Long Rest. Divine Sense (Bonus Action): for 10 minutes you sense the location and type of Celestials, Fiends and Undead within 60 ft, and consecrated or desecrated places. Your oath adds options." },
      { name:'Paladin Subclass', type:'subclass', desc:"Swear your sacred oath: Ancients, Devotion, Glory, or Vengeance. You gain Oath Spells (always prepared) and the first subclass feature." }
    ],
    4: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    5: [
      { name:'Extra Attack', type:'feature', desc:"You can attack twice instead of once whenever you take the Attack action." },
      { name:'Faithful Steed', type:'feature', desc:"Find Steed is always prepared. You can cast it once without a spell slot, and regain that use on a Long Rest." }
    ],
    6: [{ name:'Aura of Protection', type:'feature', desc:"While conscious, you and friendly creatures within 10 ft add your CHA modifier (minimum +1) to all saving throws." }],
    7: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your sacred Oath." }],
    8: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    9: [{ name:'Abjure Foes', type:'feature', desc:"Magic action, one use of Channel Divinity: up to your CHA modifier (minimum 1) creatures you can see within 60 ft make a WIS save or are Frightened for 1 minute or until they take damage. While Frightened this way, a target can only do one thing on its turn: move, take an action, or take a Bonus Action." }],
    10: [{ name:'Aura of Courage', type:'feature', desc:"While conscious, you and friendly creatures within 10 ft cannot be Frightened." }],
    11: [{ name:'Radiant Strikes', type:'feature', desc:"Your weapon attacks (melee and Unarmed Strikes) deal an extra 1d8 Radiant damage on hit." }],
    12: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    14: [{ name:'Restoring Touch', type:'feature', desc:"When you use Lay on Hands on a creature, you can also remove Blinded, Charmed, Deafened, Frightened, Paralyzed or Stunned from it, for 5 points of the pool per condition." }],
    15: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your sacred Oath." }],
    16: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    18: [{ name:'Aura Expansion', type:'feature', desc:"Your Aura of Protection and Aura of Courage now extend to 30 ft radius instead of 10 ft." }],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice." }],
    20: [{ name:'Subclass Feature', type:'subclass', desc:"You gain the final feature of your sacred Oath." }]
  }
},

/* ── Psion — Unearthed Arcana (matériel de playtest, non officiel) ──
   Aligné sur « Psion Update » (2 octobre 2025), qui remplace la version de
   mai 2025 : les Modes Psioniques disparaissent, les Disciplines arrivent
   plus tôt mais une à la fois, Réserves Psioniques est neuve, et les sorts
   mineurs se gagnent aux niveaux 4 et 10 au lieu de 10 et 14. */
'Psion': {
  ua: true, uaSource: 'Psion Update (Oct. 2025)',
  saves: ['int','sag'],
  skillChoices: 2, skillList: ['arcanes','perspicacite','intimidation','investigation','medecine','perception','persuasion'],
  armorProf: 'None',
  weaponProf: 'Simple weapons',
  features: {
    1: [
      { name:'Psionic Power', type:'feature', desc:"Psionic Energy Dice: <strong>4d6</strong> at level 1, 6d8 at 5, 8d8 at 9, 8d10 at 11, 10d10 at 13, 12d12 at 17. Regain one on a Short Rest, all on a Long Rest. Save DC = your spell save DC. Two powers: <em>Telekinetic Propel</em> (bonus action — a Large or smaller creature within 30 ft makes a STR save or is moved 5 ft straight toward or away from you; you may instead roll a Psionic Energy Die and move it 5 ft × the roll, and the die is expended only if the save fails). <em>Telepathic Connection</em> (you have telepathy 30 ft; as a bonus action roll a die to extend the range by 10 ft × the roll for 1 hour — the first use after each Long Rest doesn't expend the die)." },
      { name:'Spellcasting', type:'feature', desc:"Full spellcaster using Intelligence. You know 2 Psion cantrips (3 at level 4, 4 at level 10) and prepare Psion spells from your class table (4 at level 1). You may swap one prepared spell each time you gain a level. <em>Psionic Spellcasting</em>: your Psion spells need no Verbal or Material component, except Materials that are consumed or have a listed cost." },
      { name:'Subtle Telekinesis', type:'feature', desc:"You know Mage Hand. You can cast it without Somatic components and make the spectral hand Invisible." }
    ],
    2: [
      { name:'Psionic Discipline', type:'feature', desc:"You gain <strong>2</strong> disciplines fuelled by your Psionic Energy Dice — Biofeedback, Bolstering Precognition, Destructive Thoughts, Devilish Tongue, Expanded Awareness, Id Insinuation, Inerrant Aim, Observant Mind, Psionic Backlash, Psionic Guards, Sharpened Mind. One discipline per turn, once per turn (Psionic Guards and Sharpened Mind let you use another the same turn). You gain one more at levels 5, 10, 13 and 17, and can swap one each time you gain a level." }
    ],
    3: [{ name:'Psion Subclass', type:'subclass', desc:"Choose a subclass: Metamorph, Psi Warper, Psykinetic, or Telepath." }],
    4: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    5: [
      { name:'Psionic Discipline', type:'feature', desc:"You learn one additional Psionic Discipline." },
      { name:'Psionic Restoration', type:'feature', desc:"A meditation of 1 minute restores your expended Psionic Energy Dice. Once per Long Rest." }
    ],
    6: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Psion subclass." }],
    7: [{ name:'Psionic Surge', type:'feature', desc:"After you roll one or more Psionic Energy Dice, you can expend one Hit Point Die and treat any roll of 1, 2 or 3 on those dice as a 4." }],
    8: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    10: [
      { name:'Psionic Discipline', type:'feature', desc:"You learn one additional Psionic Discipline." },
      { name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Psion subclass." }
    ],
    12: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    13: [{ name:'Psionic Discipline', type:'feature', desc:"You learn one additional Psionic Discipline." }],
    14: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Psion subclass." }],
    16: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    17: [{ name:'Psionic Discipline', type:'feature', desc:"You learn one additional Psionic Discipline." }],
    18: [{ name:'Psionic Reserves', type:'feature', desc:"When you roll Initiative, you regain expended Psionic Energy Dice until you have four, if you have fewer than that." }],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice. Boon of Energy Resistance is recommended." }],
    20: [{ name:'Enkindled Life Force', type:'feature', desc:"Once per turn, when you roll one or more Psionic Energy Dice for a Psion feature or Discipline, you can expend one or two Hit Point Dice. For each one, roll an additional Psionic Energy Die and add it to the total — those extra dice are not expended." }]
  }
},

'Ranger': {
  saves: ['for','dex'],
  skillChoices: 3, skillList: ['animaux','athletisme','perspicacite','investigation','nature','perception','discret','survie'],
  armorProf: 'Light, Medium, Shields',
  weaponProf: 'Simple and Martial weapons',
  features: {
    1: [
      { name:'Favored Enemy', type:'feature', desc:"Hunter's Mark is always prepared. You can cast it without a spell slot twice per Long Rest (3 times at level 5, 4 at 9, 5 at 13, 6 at 17)." },
      { name:'Spellcasting', type:'feature', desc:"You are a half-caster using Wisdom, from level 1 (a 2024 change — spellcasting no longer waits for level 2). No cantrips. Prepared spells are set by your class table (2 at level 1) and can only be swapped when you gain a level." },
      { name:'Weapon Mastery', type:'feature', desc:"Use the Mastery property of 2 weapons. You can swap choices on Long Rest." }
    ],
    2: [
      /* Deux benefices cumules, pas un choix : « you gain the following
         benefits », au pluriel. « Canny » etait la formulation de 2014.
         expertise:1 dit au monteur de niveau combien de competences faire
         choisir — la capacite ne s'appelle pas « Expertise », elle en accorde
         une quand meme. */
      { name:'Deft Explorer', type:'feature', expertise:1, desc:"Two benefits: Expertise in one skill you are proficient in and lack Expertise in, and two languages of your choice." },
      { name:'Fighting Style', type:'feature', desc:"You gain a Fighting Style feat of your choice, or Druidic Warrior: two Druid cantrips that count as Ranger spells and use WIS." }
    ],
    3: [{ name:'Ranger Subclass', type:'subclass', desc:"Choose your subclass from the list. You gain its first features now, and more at higher levels." }],
    4: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    5: [{ name:'Extra Attack', type:'feature', desc:"You can attack twice instead of once whenever you take the Attack action." }],
    6: [{ name:'Roving', type:'feature', desc:"Your Speed increases by 10 ft while you aren't wearing Heavy armor. You also have a Climb Speed and a Swim Speed equal to your Speed." }],
    7: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Ranger Archetype." }],
    8: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    9: [{ name:'Expertise', type:'feature', desc:"Double your proficiency bonus in 2 more skills (3 total, with the one from Deft Explorer)." }],
    10: [{ name:'Tireless', type:'feature', desc:"As an action, give yourself temporary HP equal to 1d8 + WIS modifier. Use this WIS modifier times/Long Rest. On Short Rest, reduce your exhaustion level by 1." }],
    11: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Ranger Archetype." }],
    12: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    13: [{ name:'Relentless Hunter', type:'feature', desc:"Taking damage can't break your Concentration on Hunter's Mark." }],
    14: [{ name:"Nature's Veil", type:'feature', desc:"Bonus Action: you are Invisible until the end of your next turn. Uses = WIS modifier (minimum 1), back on a Long Rest." }],
    15: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Ranger Archetype." }],
    16: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    17: [{ name:'Precise Hunter', type:'feature', desc:"You have advantage on attack rolls against creatures marked by Hunter's Mark." }],
    18: [{ name:'Feral Senses', type:'feature', desc:"You have Blindsight with a range of 30 ft." }],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice." }],
    20: [{ name:'Foe Slayer', type:'feature', desc:"The damage die of your Hunter's Mark is a d10 instead of a d6." }]
  }
},

'Rogue': {
  saves: ['dex','int'],
  skillChoices: 4, skillList: ['acrobaties','athletisme','duperie','perspicacite','intimidation','investigation','perception','persuasion','prestidig','discret'],
  armorProf: 'Light armor',
  /* La maitrise est conditionnelle en 2024 : les armes de guerre Finesse ou
     Legeres, pas toutes. Le Roublard gagne la rapiere, le cimeterre, le fouet
     et l'arbalete de poing, et perd l'epee longue. isProficientWith lit cette
     forme — sans quoi le mot « Martial » lui ouvrirait l'epee a deux mains. */
  weaponProf: 'Simple weapons and Martial weapons that have the Finesse or Light property',
  toolProf: "Thieves' Tools",
  features: {
    1: [
      { name:'Expertise', type:'feature', desc:"Choose 2 skills you are proficient in. Your proficiency bonus is doubled for those skills." },
      { name:'Sneak Attack', type:'feature', desc:"Once per turn, deal 1d6 extra damage to one creature you hit with a Finesse or ranged weapon attack if you have advantage, or if an ally is adjacent to the target. Scales by 1d6 every odd level." },
      /* Deux langues, pas une : l'argot, et une autre « from the language
         tables in Chapter 2 » — au pluriel, donc la table rare est ouverte.
         C'est l'aptitude qui autorise ce que l'origine, elle, interdit. */
      { name:"Thieves' Cant", type:'feature',
        langues:["Thieves' Cant"], langueChoix:{ nb:1, tables:['standard','rare'] },
        desc:"You know Thieves' Cant, a secret mix of slang and signals used by criminals, plus one other language of your choice from either language table. You can hide messages in conversation that only other Cant speakers recognise." },
      /* « two kinds of weapons of your choice with which you have
         proficiency » : la restriction vient de ses maitrises, pas d'ici. */
      { name:'Weapon Mastery', type:'feature', desc:"Use the Mastery property of 2 kinds of weapons you are proficient with. You can change your choices on a Long Rest." }
    ],
    2: [{ name:'Cunning Action', type:'feature', desc:"Bonus action: Dash, Disengage, or Hide." }],
    3: [
      { name:'Rogue Subclass', type:'subclass', desc:"Choose your subclass from the list. You gain its first features now, and more at higher levels." },
      { name:'Steady Aim', type:'feature', desc:"Bonus Action, only if you haven't moved this turn: Advantage on your next attack roll this turn. Your Speed is then 0 until the end of the turn." }
    ],
    4: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    5: [
      { name:'Cunning Strike', type:'feature', desc:"When you deal Sneak Attack damage, give up 1d6 of it for one effect (save DC 8 + DEX modifier + PB). Poison: CON save or Poisoned for 1 minute, repeating the save at the end of each of its turns (needs a Poisoner's Kit). Trip: a Large or smaller target makes a DEX save or falls Prone. Withdraw: move up to half your Speed without provoking Opportunity Attacks." },
      { name:'Uncanny Dodge', type:'feature', desc:"Reaction: when an attacker you can see hits you, halve the attack's damage." }
    ],
    6: [{ name:'Expertise', type:'feature', desc:"Double your proficiency bonus in 2 more skills (4 total)." }],
    7: [
      { name:'Evasion', type:'feature', desc:"When you are subjected to an effect that allows a DEX save for half damage: success = no damage, failure = half damage." },
      { name:'Reliable Talent', type:'feature', desc:"Whenever you make an ability check using a skill or tool you are proficient in, treat any d20 roll of 9 or lower as a 10." }
    ],
    8: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    9: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Roguish Archetype." }],
    10: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    11: [{ name:'Improved Cunning Strike', type:'feature', desc:"You can use up to two Cunning Strike effects on the same Sneak Attack, paying the die cost of each." }],
    12: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    13: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Roguish Archetype." }],
    14: [{ name:'Devious Strikes', type:'feature', desc:"New Cunning Strike options. Daze (2d6): CON save, or on its next turn the target can only move, take an action, or take a Bonus Action. Knock Out (6d6): CON save or Unconscious for 1 minute or until it takes damage, repeating the save at the end of each of its turns. Obscure (3d6): DEX save or Blinded until the end of its next turn." }],
    15: [{ name:'Slippery Mind', type:'feature', desc:"You gain proficiency in WIS and CHA saving throws." }],
    16: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    17: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Roguish Archetype." }],
    18: [{ name:'Elusive', type:'feature', desc:"No attack roll has advantage against you while you are not Incapacitated." }],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice." }],
    20: [{ name:'Stroke of Luck', type:'feature', desc:"When you fail a D20 Test, you can turn the roll into a 20. Once per Short or Long Rest." }]
  }
},

'Sorcerer': {
  saves: ['con','cha'],
  skillChoices: 2, skillList: ['arcanes','duperie','perspicacite','intimidation','persuasion','religion'],
  armorProf: 'None',
  weaponProf: 'Simple weapons',
  features: {
    1: [
      { name:'Innate Sorcery', type:'feature', desc:"Bonus Action: for 1 minute, the save DC of your Sorcerer spells rises by 1 and you have Advantage on their attack rolls. Twice per Long Rest." },
      { name:'Spellcasting', type:'feature', desc:"You are a full spellcaster using Charisma. You know 4 cantrips and prepare 2 spells at level 1 (number set by your class table). Your prepared list is fixed: you may only swap a spell when you gain a level." }
    ],
    2: [
      { name:'Font of Magic', type:'feature', desc:"Sorcery Points as shown on your class table, all back on a Long Rest. Turn a spell slot into Sorcery Points equal to its level (no action), or, as a Bonus Action, create a slot that lasts until your next Long Rest: level 1 for 2 points, 2 for 3, 3 for 5 (Sorcerer 5), 4 for 6 (Sorcerer 7), 5 for 7 (Sorcerer 9)." },
      { name:'Metamagic', type:'feature', desc:"Choose 2 Metamagic options: Careful (protect allies from spells), Distant (double range), Empowered (reroll damage dice), Extended (double duration), Heightened (disadvantage on save), Quickened (cast with Bonus Action), Seeking (reroll missed attacks), Subtle (no verbal/somatic components), Transmuted (change damage type), or Twinned (target two creatures)." }
    ],
    3: [{ name:'Sorcerous Origin', type:'subclass', desc:"Choose your subclass from the list. You gain its first features now, and more at higher levels." }],
    4: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    5: [{ name:'Sorcerous Restoration', type:'feature', desc:"When you finish a Short Rest, regain Sorcery Points up to half your Sorcerer level (rounded down). Once per Long Rest." }],
    6: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Sorcerous Origin." }],
    7: [{ name:'Sorcery Incarnate', type:'feature', desc:"With no uses of Innate Sorcery left, you can still activate it by spending 2 Sorcery Points. While it is active, you can use up to two Metamagic options on each spell you cast." }],
    8: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    10: [{ name:'Metamagic (2 more)', type:'feature', desc:"You learn 2 more Metamagic options (4 total)." }],
    12: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    14: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Sorcerous Origin." }],
    16: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    /* « You gain two more options at Sorcerer level 10 and two more at
       Sorcerer level 17 » : le 17 manquait entierement. Les deux portent un nom
       distinct du « Metamagic » du niveau 2, sans quoi les choix des trois
       paliers s'ecraseraient — la cle de stockage est « classe::nom ». */
    17: [{ name:'Metamagic (2 final)', type:'feature', desc:"You learn 2 more Metamagic options (6 total)." }],
    18: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Sorcerous Origin." }],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice." }],
    20: [{ name:'Arcane Apotheosis', type:'feature', desc:"While Innate Sorcery is active, once per turn when you cast a spell, you can apply a Metamagic option to the spell without expending Sorcery Points." }]
  }
},

'Warlock': {
  saves: ['sag','cha'],
  skillChoices: 2, skillList: ['arcanes','duperie','histoire','intimidation','investigation','nature','religion'],
  armorProf: 'Light armor',
  weaponProf: 'Simple weapons',
  features: {
    1: [
      { name:'Eldritch Invocations', type:'feature', desc:"You gain 1 Eldritch Invocation (gaining more at higher levels). Invocations grant permanent magical abilities such as Agonizing Blast (add CHA to Eldritch Blast damage), Devil's Sight (see in magical darkness), or Mask of Many Faces (cast Disguise Self at will)." },
      { name:'Pact Magic', type:'feature', desc:"You are a spellcaster using Charisma with a unique slot system. You know 2 cantrips and prepare 2 spells at level 1 (number set by your class table); your prepared list can only change when you gain a level. All your slots are the same level and recharge on a Short or Long Rest." }
    ],
    2: [{ name:'Eldritch Invocations (3)', type:'feature', desc:"You know 3 Eldritch Invocations." }, { name:'Magical Cunning', type:'feature', desc:"A 1-minute rite: regain expended Pact Magic slots, up to half your maximum (rounded up). Once per Long Rest." }],
    3: [{ name:'Warlock Subclass', type:'subclass', desc:"Choose your subclass from the list. You gain its first features now, and more at higher levels." }],
    4: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    5: [{ name:'Eldritch Invocations (5)', type:'feature', desc:"You know 5 Eldritch Invocations." }],
    6: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Otherworldly Patron." }],
    7: [{ name:'Eldritch Invocations (6)', type:'feature', desc:"You know 6 Eldritch Invocations." }],
    8: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    9: [{ name:'Eldritch Invocations (7)', type:'feature', desc:"You know 7 Eldritch Invocations." },
        { name:'Contact Patron', type:'feature', desc:"You always have Contact Other Plane prepared. Once per Long Rest you can cast it without a spell slot to reach your patron, and you automatically succeed on its saving throw." }],
    10: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Otherworldly Patron." }],
    11: [{ name:'Mystic Arcanum — 6th Level', type:'feature', desc:"Choose one 6th-level spell from the Warlock spell list. You can cast it once per Long Rest without expending a spell slot." }],
    12: [{ name:'Eldritch Invocations (8)', type:'feature', desc:"You know 8 Eldritch Invocations." }, { name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    13: [{ name:'Mystic Arcanum — 7th Level', type:'feature', desc:"Choose one 7th-level Warlock spell. Cast it once per Long Rest without a spell slot." }],
    14: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Otherworldly Patron." }],
    15: [{ name:'Eldritch Invocations (9)', type:'feature', desc:"You know 9 Eldritch Invocations." }, { name:'Mystic Arcanum — 8th Level', type:'feature', desc:"Choose one 8th-level Warlock spell. Cast it once per Long Rest without a spell slot." }],
    16: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    17: [{ name:'Mystic Arcanum — 9th Level', type:'feature', desc:"Choose one 9th-level Warlock spell. Cast it once per Long Rest without a spell slot." }],
    18: [{ name:'Eldritch Invocations (10)', type:'feature', desc:"You know 10 Eldritch Invocations." }],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice." }],
    20: [{ name:'Eldritch Master', type:'feature', desc:"Your Magical Cunning now gives back all your expended Pact Magic slots." }]
  }
},

'Wizard': {
  saves: ['int','sag'],
  /* Sept competences au choix, Nature comprise. Elle manquait. */
  skillChoices: 2, skillList: ['arcanes','histoire','perspicacite','investigation','medecine','nature','religion'],
  armorProf: 'None',
  weaponProf: 'Simple weapons',
  features: {
    1: [
      { name:'Ritual Adept', type:'feature', desc:"You can cast any spell in your spellbook that has the Ritual tag as a Ritual, without preparing it — you read it from the book." },
      { name:'Arcane Recovery', type:'feature', desc:"Once per day when you finish a Short Rest, recover expended spell slots with a total level equal to half your Wizard level (rounded up). Can't recover 6th-level or higher slots this way." },
      { name:'Spellcasting', type:'feature', desc:"You are a full spellcaster using Intelligence. You start with 3 cantrips and a spellbook of 6 level-1 spells. Each day you prepare a subset of your spellbook — the number is set by your class table (4 at level 1). Unprepared spells stay in the book." }
    ],
    2: [
      /* Six competences au choix, pas deux, et aucune langue : le livre dit
         « Arcana, History, Investigation, Medicine, Nature, or Religion ».
         expertise:1 pour la meme raison que Deft Explorer. */
      { name:'Scholar', type:'feature', expertise:1, desc:"Choose one skill you are proficient in among Arcana, History, Investigation, Medicine, Nature or Religion. You gain Expertise in it." }
    ],
    3: [
      { name:'Wizard Subclass', type:'subclass', desc:"Choose your subclass from the list. You gain its first features now, and more at higher levels." },
      { name:'Cantrip Formulas', type:'feature', desc:"When you finish a Long Rest, you can study your spellbook for 1 minute to swap one Wizard cantrip you know for another Wizard cantrip." }
    ],
    4: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    5: [{ name:'Memorize Spell', type:'feature', desc:"When you finish a Short Rest, you can study your spellbook and replace one prepared Wizard spell of level 1 or higher with another one from the book." }],
    6: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Arcane Tradition." }],
    8: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    10: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Arcane Tradition." }],
    12: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    14: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Arcane Tradition." }],
    16: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    18: [{ name:'Spell Mastery', type:'feature', desc:"Choose a level 1 and a level 2 spell in your spellbook that take an action to cast. They are always prepared, and you cast them at their lowest level without a spell slot. On a Long Rest, you can replace one of them with a spell of the same level." }],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice." }],
    20: [{ name:'Signature Spells', type:'feature', desc:"Choose two level 3 spells in your spellbook. They are always prepared, and you can cast each of them once at level 3 without a spell slot, regaining both on a Short or Long Rest." }]
  }
},

'Artificer': {
  saves: ['con','int'],
  skillChoices: 2, skillList: ['arcanes','histoire','investigation','medecine','nature','perception','prestidig'],
  armorProf: 'Light, Medium, Shields',
  weaponProf: 'Simple weapons',
  toolProf: "Thieves' Tools, Tinker's Tools, and one Artisan's Tools (choice)",
  features: {
    1: [
      { name:"Tinker's Magic", type:'feature', desc:"You know Mending. Magic action with Tinker's Tools in hand: create one simple item within 5 ft (Ball Bearings, Caltrops, Crowbar, Flask, Grappling Hook, Hunting Trap, Lamp, Manacles, Net, Oil, Pole, Rope, Shovel, Torch, Vial, and other small gear). It vanishes on your next Long Rest. Uses = INT modifier (minimum 1), back on a Long Rest." },
      { name:'Spellcasting', type:'feature', desc:"You are a spellcaster using Intelligence. You know 2 cantrips and prepare spells from the Artificer list — the number is set by your class table (2 at level 1). You may swap prepared spells on a Long Rest." }
    ],
    2: [
      { name:'Replicate Magic Item', type:'feature', desc:"You know four magic item plans (up to 8, see the class table) and can swap one each time you gain an Artificer level. When you finish a Long Rest with Tinker's Tools in hand, create one or two items from different plans, and attune to one at once if you wish. You can keep 2 such items at a time (up to 6); past that, the oldest vanishes. A Wand or Weapon made this way works as your Spellcasting Focus." }
    ],
    3: [
      { name:'Artificer Subclass', type:'subclass', desc:"Choose your subclass from the list. You gain its first features now, and more at higher levels." },
      { name:'Subclass Feature', type:'subclass', desc:"You gain the first feature of your Artificer Specialist." }
    ],
    4: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    // L'Artificier prend ses capacités de spécialiste aux niveaux 3, 5, 9 et 15 —
    // c'est ce que fait SUBCLASS_DATA. La ligne « Subclass Feature » était au 6.
    5: [
      { name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Artificer Specialist." }
    ],
    6: [{ name:'Magic Item Tinker', type:'feature', desc:"For items made with Replicate Magic Item, within 5 ft. Charge (Bonus Action): expend a spell slot to give back as many charges as its level. Drain (Bonus Action, once per Long Rest): the item vanishes and becomes a spell slot, level 1 if Common, level 2 if Uncommon or Rare. Transmute (Magic action, once per Long Rest): turn the item into another one you know the plan for." }],
    7: [{ name:'Flash of Genius', type:'feature', desc:"Reaction when you or a creature you can see within 30 ft fails an ability check or a save: add your INT modifier (minimum +1), possibly turning it into a success. Uses = INT modifier (minimum 1), back on a Long Rest." }],
    8: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    9: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Artificer Specialist." }],
    10: [{ name:'Magic Item Adept', type:'feature', desc:"You can attune to up to 4 magic items at once." }],
    11: [{ name:'Spell-Storing Item', type:'feature', desc:"When you finish a Long Rest, store an Artificer spell of level 1 to 3 in a Simple or Martial weapon or a Spellcasting Focus. The spell must take an action to cast and not consume its Material components; it needn't be prepared. A creature holding the object can take a Magic action to produce the spell with your spellcasting modifier. Total uses = twice your INT modifier (minimum 2)." }],
    12: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    14: [{ name:'Advanced Artifice', type:'feature', desc:"Magic Item Savant: you can attune to up to 5 magic items at once. Refreshed Genius: finishing a Short Rest gives back one spent use of Flash of Genius." }],
    15: [{ name:'Subclass Feature', type:'subclass', desc:"You gain a feature from your Artificer Specialist." }],
    16: [{ name:'Ability Score Improvement', type:'asi', desc:"Increase one ability score by 2, or two scores by 1. Alternatively, take a feat." }],
    18: [{ name:'Magic Item Master', type:'feature', desc:"You can attune to up to 6 magic items at once." }],
    19: [{ name:'Epic Boon', type:'epic', desc:"Gain an Epic Boon feat or another feat of your choice." }],
    20: [{ name:'Soul of Artifice', type:'feature', desc:"Cheat Death: at 0 HP without dying outright, destroy any number of Uncommon or Rare items made with Replicate Magic Item; your HP become 20 × that number. Magical Guidance: if you are attuned to at least one magic item, a Short Rest gives back all uses of Flash of Genius." }]
  }
}

}; // end CLASS_DATA

/* ════════════════════════════════════════════════════════════
   SUBCLASS DATA  (D&D 2024 PHB)
   Keys match SUBCLASS_DATA[className][subclassName][level]
   ════════════════════════════════════════════════════════════ */
const SUBCLASS_DATA = {

'Barbarian': {
  'Path of the Berserker': {
    3:[
      { name:"Frenzy", desc:"While raging, if you use Reckless Attack, the first target you hit on your turn with a Strength-based attack takes extra damage: a number of d6s equal to your Rage Damage bonus, of the attack's own type." }
    ],
    6:[
      { name:"Mindless Rage", desc:"Immunity to the Charmed and Frightened conditions while raging. Entering your Rage ends either one on you." }
    ],
    10:[
      { name:"Retaliation", desc:"Reaction when a creature within 5 ft damages you: make one melee attack against it with a weapon or an Unarmed Strike." }
    ],
    14:[
      { name:"Intimidating Presence", desc:"Bonus Action: creatures of your choice in a 30-ft Emanation make a WIS save (DC 8 + STR + PB) or are Frightened for 1 minute, repeating the save at the end of each of their turns. Once per Long Rest, or expend a use of Rage to restore it (no action required)." }
    ],
  },
  'Path of the Wild Heart': {
    3:[
      { name:'Animal Speaker', desc:'You can cast Beast Sense and Speak with Animals, but only as Rituals. WIS is your spellcasting ability for them.' },
      { name:'Rage of the Wilds', desc:'Each time you activate your Rage, pick one. <em>Bear</em>: Resistance to every damage type except Force, Necrotic, Psychic and Radiant. <em>Eagle</em>: Disengage and Dash as part of the Bonus Action that starts the Rage, then both again as a Bonus Action while it lasts. <em>Wolf</em>: your allies have Advantage on attack rolls against your enemies within 5 ft of you.' }
    ],
    6:[{ name:'Aspect of the Wilds', desc:'You gain one animal aspect: Owl, Panther or Salmon. You can change it whenever you finish a Long Rest.' }],
    10:[{ name:'Nature Speaker', desc:'You can cast Commune with Nature, but only as a Ritual. WIS is your spellcasting ability for it.' }],
    14:[{ name:'Power of the Wilds', desc:'Each time you activate your Rage, also pick one. <em>Falcon</em>: Fly Speed equal to your Speed while you wear no armor. <em>Lion</em>: enemies within 5 ft of you have Disadvantage on attack rolls against anyone but you or another Barbarian using this option. <em>Ram</em>: a melee hit can knock a Large or smaller creature Prone.' }],
  },
  'Path of the World Tree': {
    3:[
      { name:"Vitality of the Tree", desc:"<em>Vitality Surge</em>: when you activate your Rage, you gain Temporary HP equal to your Barbarian level. <em>Life-Giving Force</em>: at the start of each of your turns while raging, another creature within 10 ft of you gains Temporary HP equal to a roll of as many d6s as your Rage Damage bonus; they vanish when the Rage ends." }
    ],
    6:[
      { name:"Branches of the Tree", desc:"Reaction while raging, when a creature you can see starts its turn within 30 ft of you: it makes a STR save (DC 8 + STR + PB) or is teleported to a space within 5 ft of you (or the nearest free one you can see). You can then reduce its Speed to 0 until the end of the current turn." }
    ],
    10:[
      { name:"Battering Roots", desc:"On your turn, your reach is 10 ft longer with Heavy or Versatile Melee weapons. When you hit with one, you can use the Push or Topple mastery on top of another mastery of that weapon." }
    ],
    14:[
      { name:"Travel along the Tree", desc:"When you activate your Rage, and as a Bonus Action while it lasts, teleport up to 60 ft to a space you can see. Once per Rage, the range can be 150 ft instead, and you can bring up to six willing creatures within 10 ft of you; they arrive within 10 ft of your destination." }
    ],
  },
  'Path of the Zealot': {
    3:[
      { name:"Divine Fury", desc:"On each of your turns while raging, the first creature you hit with a weapon or an Unarmed Strike takes an extra 1d6 + half your Barbarian level (round down) Necrotic or Radiant damage; you pick the type each time." },
      { name:"Warrior of the Gods", desc:"A pool of d12s to heal yourself: 4 dice, 5 at level 6, 6 at level 12, 7 at level 17. Bonus Action: spend any number of them and regain the total in HP. The pool refills on a Long Rest." }
    ],
    6:[
      { name:"Fanatical Focus", desc:"Once per Rage, when you fail a saving throw, reroll it with a bonus equal to your Rage Damage bonus; you must use the new roll." }
    ],
    10:[
      { name:"Zealous Presence", desc:"Bonus Action: up to ten other creatures within 60 ft gain Advantage on attack rolls and saving throws until the start of your next turn. Once per Long Rest, or expend a use of Rage to restore it (no action required)." }
    ],
    14:[
      { name:"Rage of the Gods", desc:"When you activate your Rage, you can take a divine form for 1 minute or until you drop to 0 HP. Once per Long Rest. <em>Flight</em>: Fly Speed equal to your Speed, and you can hover. <em>Resistance</em>: Necrotic, Psychic and Radiant damage. <em>Revivification</em>: Reaction when a creature within 30 ft would drop to 0 HP, expend a use of Rage and its HP become your Barbarian level instead." }
    ],
  },

  /* ── Unearthed Arcana ── */
  'Path of Lament': {
    3:[
      { name:"Banshee's Wail", desc:'When you activate your Rage or as a Bonus Action while Raging, each creature you choose in a 30-ft Emanation makes a CON save (DC 8 + your CON modifier + PB). On a failure it takes Psychic damage and has the Deafened condition for 1 minute; on a success it takes half damage only. Roll a number of d12s equal to your Rage Damage bonus for the damage. CON modifier uses (minimum of once) per Long Rest — you can also expend a use of Rage (no action) to regain all uses.' }
    ],
    6:[
      { name:'Commune with the Dead', desc:'You can cast Speak with Dead, but only as a Ritual. WIS is your spellcasting ability for it.' },
      { name:'Horrifying Strike', desc:'Once per turn when you hit a creature with a STR-based attack roll while your Rage is active, it must succeed on a WIS save (DC 8 + your CON modifier + PB) or have the Frightened condition until the start of your next turn.' }
    ],
    10:[
      { name:'Otherworldly Anguish', desc:"Your sorrow reaches beyond the realm of the living. <em>Deathly Wail</em>: a target that fails its save against Banshee's Wail and has HP equal to twice your Barbarian level or fewer drops to 0 HP instead of taking the damage. <em>Impenetrable Sorrow</em>: you can't be possessed. <em>Resistance</em>: you have Resistance to Cold and Necrotic damage while your Rage is active." }
    ],
    14:[
      { name:'Sorrow Form', desc:"When you activate your Rage, you can empower yourself with undeath for 1 minute or until you drop to 0 HP; once per Long Rest. <em>Immunities</em>: Immunity to the Charmed and Frightened conditions (those conditions end on you when you transform) and you can't gain Exhaustion levels. <em>Life-Draining Strike</em>: a creature that fails its save against your Horrifying Strike takes 2d10 Necrotic damage, and you regain HP equal to that damage. <em>Undead</em>: your creature type becomes Undead." }
    ],
  },
  "Path of the Spiritual Guardian": {
    3:[
      { name:"Spiritual Protectors", desc:"While your Rage is active, when a weapon or Unarmed Strike of yours hits a creature, pick one effect on it. <em>Distract</em>: Disadvantage on its attack rolls unless the target is you or another Barbarian with this feature, until the start of your next turn. <em>Hinder</em>: you can add the Slow mastery to a different mastery property in use with that weapon. <em>Strike</em>: it takes an extra 1d4 Cold, Fire, or Lightning damage (your choice)." }
    ],
    6:[
      { name:"Spirit Shield", desc:"Reaction during your Rage, when a creature other than you takes damage within 30 ft of you and you can see it: reduce that damage by Xd6, where X is your Rage Damage bonus." }
    ],
    10:[
      { name:"Consult the Spirits", desc:"Cast Augury or Clairvoyance with no spell slot and no Material components, using WIS as your spellcasting ability. Clairvoyance creates no spherical sensor: a guardian spirit is invisibly summoned to the chosen location. After casting either spell this way, no further use until a Short or Long Rest." }
    ],
    14:[
      { name:"Spirits' Fury", desc:"Melee weapon attack roll as part of the Attack action showing 18-20 on the d20: you can make one extra attack roll with that weapon within the action; usable again at the start of your next turn." }
    ],
  },
  'Path of the Storm Herald': {
    3:[
      { name:'Storm Aura', desc:"When you activate your Rage, choose <em>Desert</em>, <em>Sea</em>, or <em>Tundra</em> and extend a 10-ft Emanation for the Rage's duration. Its effect triggers when you Rage and again as a Bonus Action on each of your turns; save DC is 8 + PB + CON. <em>Desert</em>: each creature in the aura makes a DEX save or takes Fire damage equal to the total of a number of d4s equal to your Rage Damage bonus — one creature you see automatically succeeds. <em>Sea</em>: hurl lightning at one creature in the aura, DEX save for Lightning damage equal to the total of that many d6s (half on a success). <em>Tundra</em>: one other creature in the aura makes a STR save or subtracts the total of that many d4s from its next damage roll before your next turn." }
    ],
    6:[
      { name:'Storm Soul', desc:"You keep a benefit even when your aura isn't active, based on the environment chosen the last time you Raged. <em>Desert</em>: Fire Resistance, plus a Magic action to touch an unattended flammable object and set it burning. <em>Sea</em>: Lightning Resistance, you can breathe underwater, and you gain a Swim Speed equal to your Speed. <em>Tundra</em>: Cold Resistance, plus a Magic action to turn a 5-ft Cube of water you touch into ice for 1 minute (it fails if a creature is inside)." }
    ],
    10:[
      { name:'Shielding Storm', desc:'Each creature of your choice within your Storm Aura gains the damage Resistance you have from Storm Soul.' }
    ],
    14:[
      { name:'Raging Storm', desc:"Your aura's effect grows mightier, based on its environment. <em>Desert</em>: once per turn, a creature you can see that fails the save starts burning for 1 minute or until your Rage ends, taking an extra 1d4 Fire damage at the start of each of its turns. <em>Sea</em>: whether the target fails or succeeds, lightning leaps to a second target of your choice within 30 ft of it, which makes the same DEX save. <em>Tundra</em>: once per turn, a creature you can see that fails the save takes 2d4 Cold damage and has its Speed halved until the end of its next turn." }
    ],
  },
  'Path of Unlight': {
    3:[
      { name:'Radiant Rage', desc:'While your Rage is active, any creature that hits you with a melee attack roll takes Radiant damage equal to your Rage Damage bonus. You also shed Bright Light in a 20-ft radius for the duration of the Rage.' }
    ],
    6:[
      { name:'Unlight Revelation', desc:'You gain proficiency in Perception if you lack it, and Expertise in that skill. While your Rage is active, you have Blindsight with a range equal to the Bright Light shed by Radiant Rage.' }
    ],
    10:[
      { name:'Infectious Unlight', desc:'Damage from your Brutal Strike can be Radiant or its usual type (your choice), and you gain a new option. <em>Radiant Infection</em>: for 1 minute the target sheds Bright Light in a 10-ft radius and takes 1d6 Radiant damage at the start of each of its turns; it makes a CON save (DC 8 + your STR modifier + PB) at the end of each of its turns, ending the effect on a success.' },
      { name:'Harbinger of Unlight', desc:'The Unlight burning inside you no longer harms you: you gain Resistance to Radiant damage.' }
    ],
    14:[
      { name:'Brilliant Rage', desc:'While your Rage is active, you now shed Bright Light in a 30-ft radius. Bonus Action: each creature of your choice within 30 ft makes a CON save (DC 8 + your STR modifier + PB), taking 1d12 Radiant damage and the Blinded condition until the end of your next turn on a failure, or half damage only on a success. Once per Long Rest, unless you expend a use of your Rage (no action required) to restore it.' }
    ],
  },
  "Path of the Elements": {
    3:[
      { name:"Raging Elements", desc:"When you activate Rage, you can use one option below as part of that Bonus Action; while raging, a Bonus Action lets you use the same option or a different one again. Save DC = 8 + CON modifier + PB. Each use rolls a number of dice equal to your Rage Damage bonus and totals them. <em>Icefury</em> (d8s): one creature within 30 ft; melee spell attack (only if it is within 5 ft) or ranged spell attack, with CON as spellcasting ability. Hit: Cold damage equal to the total; its next instance of Fire damage before the end of your next turn deals +1d10 Fire. <em>Lava Burst</em> (d4s): one creature you can see within 30 ft, DEX save. Fail: Fire damage equal to the total; its next instance of Lightning damage until the end of your next turn deals +1d8 Lightning. Success: half damage, no extra effect. <em>Lightning Bolt</em> (d6s): one other creature you can see within 30 ft, DEX save. Fail: Lightning damage equal to the total; its next instance of Cold damage until the end of your next turn deals +1d6 Cold. Success: half damage, no extra effect." }
    ],
    6:[
      { name:"Echo of the Elements", desc:"You know the Elementalism cantrip. Expend one use of Rage to cast Daylight, Water Walk, or Wind Wall. Spellcasting ability for these: WIS." }
    ],
    10:[
      { name:"Primordial Bond", desc:"While raging: Resistance to Cold, Fire, and Lightning damage." }
    ],
    14:[
      { name:"Elemental Overload", desc:"Each Raging Elements option also gains the effect below. <em>Icefury</em>: hit or miss, the target reduces its next damage roll made before the start of your next turn by half the total rolled (round down). <em>Lava Burst</em>: on a failed or successful save, the target and each enemy within 10 ft of it start burning. <em>Lightning Bolt</em>: on a failed or successful save, pick a second target you can see within 30 ft of the first: DEX save, Lightning damage equal to the total (half on a success)." }
    ],
  },
},

'Bard': {
  'College of Dance': {
    3:[
      { name:'Dazzling Footwork', desc:"While you wear no armor and wield no Shield: <em>Dance Virtuoso</em> Advantage on Charisma (Performance) checks that involve dancing · <em>Unarmored Defense</em> base AC = 10 + DEX + CHA · <em>Agile Strikes</em> when you expend a Bardic Inspiration as part of an action, Bonus Action or Reaction, you can make one Unarmed Strike as part of it · <em>Bardic Damage</em> use DEX for the attack rolls of your Unarmed Strikes, and you can deal Bludgeoning damage equal to a roll of your Bardic Inspiration die + DEX instead of the normal damage — that roll doesn't expend the die." }
    ],
    6:[
      { name:'Inspiring Movement', desc:'Reaction when an enemy you can see ends its turn within 5 ft: expend one Bardic Inspiration to move up to half your Speed, then one ally of your choice within 30 ft can use its Reaction to move up to half its Speed. None of this movement provokes Opportunity Attacks.' },
      { name:'Tandem Footwork', desc:'When you roll Initiative without the Incapacitated condition, you can expend one Bardic Inspiration: roll the die, and you and each ally within 30 ft who can see or hear you add that much to Initiative.' }
    ],
    14:[
      { name:'Leading Evasion', desc:'When an effect lets you make a DEX save for half damage, you take none on a success and half on a failure. Creatures within 5 ft making that same save can share the benefit. Unusable while you have the Incapacitated condition.' }
    ],
  },
  'College of Glamour': {
    3:[
      { name:'Beguiling Magic', desc:'You always have Charm Person and Mirror Image prepared. Right after you cast an Enchantment or Illusion spell with a spell slot, a creature you can see within 60 ft makes a WIS save or has the Charmed or Frightened condition (your choice) for 1 minute, repeating the save at the end of each of its turns. Once per Long Rest — or restore the use by expending one Bardic Inspiration (no action required).' },
      { name:'Mantle of Inspiration', desc:'Bonus action: expend one Bardic Inspiration and roll the die. Choose up to your CHA modifier of other creatures within 60 ft (minimum one); each gains Temporary HP equal to twice the number rolled, and each can then use its Reaction to move up to its Speed without provoking Opportunity Attacks.' }
    ],
    6:[
      { name:'Mantle of Majesty', desc:'You always have Command prepared. Bonus action: cast Command without a spell slot and take on an unearthly appearance for 1 minute or until your Concentration ends; while it lasts you can cast Command as a Bonus Action without a slot, and a creature Charmed by you automatically fails its save against it. Once per Long Rest — or restore the use by expending a level 3+ spell slot (no action required).' }
    ],
    14:[
      { name:'Unbreakable Majesty', desc:'Bonus action: assume a magically majestic presence for 1 minute or until you have the Incapacitated condition. The first time a creature hits you with an attack roll on a turn, it must succeed on a CHA save or the attack misses instead. Once per Short or Long Rest.' }
    ],
  },
  'College of Lore': {
    3:[
      { name:'Bonus Proficiencies', desc:'You gain proficiency with three skills of your choice.' },
      { name:'Cutting Words', desc:'Reaction when a creature you can see within 60 ft makes a damage roll or succeeds on an ability check or an attack roll: expend one Bardic Inspiration and subtract the die roll from it, reducing the damage or turning the success into a failure.' }
    ],
    6:[
      { name:'Magical Discoveries', desc:'Learn two spells from the Cleric, Druid or Wizard lists, in any combination. Each must be a cantrip or of a level you have spell slots for. They are always prepared, and whenever you gain a Bard level you can swap one for another that meets the same conditions.' }
    ],
    14:[
      { name:'Peerless Skill', desc:"When you fail an ability check or an attack roll, you can expend one Bardic Inspiration and add the die roll to the d20, possibly turning the failure into a success. If it still fails, the Bardic Inspiration isn't expended." }
    ],
  },
  'College of Valor': {
    3:[
      { name:'Combat Inspiration', desc:"A creature holding a Bardic Inspiration die from you can spend it on one of two effects. <em>Defense</em>: when it is hit by an attack roll, it can use its Reaction to roll the die and add the result to its AC against that attack, possibly making it miss. <em>Offense</em>: right after it hits with an attack roll, it can roll the die and add the result to that attack's damage." },
      { name:'Martial Training', desc:'You gain proficiency with Martial weapons and training with Medium armor and Shields. You can also use a Simple or Martial weapon as a Spellcasting Focus for your Bard spells.' }
    ],
    6:[
      { name:'Extra Attack', desc:'You can attack twice instead of once whenever you take the Attack action. You can also cast one of your cantrips that has a casting time of an action in place of one of those attacks.' }
    ],
    14:[
      { name:'Battle Magic', desc:'After you cast a spell that has a casting time of an action, you can make one attack with a weapon as a Bonus Action.' }
    ],
  },
  /* Xanathar's Guide to Everything (2014). Seul collège de cette liste
     que le PHB 2024 n'a pas réédité — aucune version 2024 n'existe. */
  'College of Whispers': {
    3:[
      { name:'Psychic Blades', desc:'When you hit a creature with a weapon attack, you can expend one Bardic Inspiration to deal extra Psychic damage — 2d6, rising to 3d6 at level 5, 5d6 at level 10 and 8d6 at level 15. Once per round, on your turn.' },
      { name:'Words of Terror', desc:'Speak alone with a Humanoid for at least 1 minute: at the end of the conversation it makes a WIS save against your spell save DC or is Frightened of you, or of another creature of your choice, for 1 hour — until it is attacked or damaged, or sees its allies attacked or damaged. On a success it never suspects a thing. Once per Short or Long Rest.' }
    ],
    6:[
      { name:'Mantle of Whispers', desc:"Reaction when a Humanoid dies within 30 ft: capture its shadow, keeping it until you spend it or finish a Long Rest. Action to spend it: you take on the dead person's appearance, healthy and alive, for 1 hour (Bonus Action to end), with access to whatever they would freely tell a casual acquaintance. An Insight check to see through it is contested by your Deception, with a +5 bonus to your roll. Once per Short or Long Rest." }
    ],
    14:[
      { name:'Shadow Lore', desc:"Magic action: whisper a phrase that only one creature of your choice within 30 ft can hear. It makes a WIS save against your spell save DC, succeeding automatically if it shares no language with you or can't hear you. On a failure it is Charmed for 8 hours, or until you or your allies attack or damage it: convinced you know its most mortifying secret, it obeys your commands. Once per Long Rest." }
    ],
  },
  'College of the Moon': {
    3:[
      { name:"Moon's Inspiration", desc:"<em>Inspired Eclipse</em>: when you give a Bardic Inspiration die as a Bonus Action, you can also become Invisible and teleport up to 30 ft to a space you can see. You stay Invisible until the start of your next turn, or until you make an attack roll, deal damage or cast a spell. <em>Lunar Vitality</em>: once per turn when a spell of yours restores HP to a creature, expend a Bardic Inspiration die to add its roll to the healing; the creature also gains +10 ft Speed until the end of its next turn." },
      { name:"Primal Lore", desc:"You learn Druidic and one Druid cantrip, which counts as a Bard spell without counting against your cantrips; you can swap it on each Bard level gained. You also gain proficiency in Animal Handling, Insight, Medicine, Nature, Perception or Survival." }
    ],
    6:[
      { name:"Blessing of Moonlight", desc:"You always have Moonbeam prepared. Once per Long Rest, you can modify a casting of it: you shed Dim Light 5 ft while it lasts, and each time a creature fails its save against it, another creature you can see within 60 ft of you regains 2d4 HP." }
    ],
    14:[
      { name:"Eventide's Splendor", desc:"<em>Shadow of the New Moon</em>: when you use Inspired Eclipse, the creature receiving the die can also become Invisible until the start of its next turn and use its Reaction to teleport up to 30 ft. <em>Vibrance of the Full Moon</em>: Lunar Vitality can use a roll of 1d6 instead of expending a Bardic Inspiration die." }
    ],
  },


  /* ── Unearthed Arcana ── */
  "College of Spirits": {
    3:[
      { name:"Channeler", desc:"<em>Guiding Whispers</em>: Guidance cantrip known; 60-ft range when you cast it. <em>Spiritual Focus</em>: you gain a Gaming Set (Playing Cards) and proficiency with it, and you can use those cards, an Arcane Focus (Crystal or Orb), a Candle, or an Ink Pen as a Spellcasting Focus for your Bard spells." },
      { name:"Spirits from Beyond", desc:"Whenever you spend a Bonus Action giving a creature a Bardic Inspiration die, you can also channel a random spirit: roll the Bardic Inspiration die and read the matching number below. Finishing a Short or Long Rest dismisses a spirit you have not unleashed. <em>Controlled Channeling</em>: Bonus Action, expend one use of Bardic Inspiration to channel a spirit of your choice, whose number can't exceed the highest number on your Bardic Inspiration die (d8: up to Shade). <em>Unleashing a Spirit</em>: Magic action, release one channeled spirit on one creature (the target) you can see within 30 ft; save DC = your Bard spell save DC. Every die roll below uses your Bardic Inspiration die. <em>Beloved</em> (1): the target regains HP equal to a die roll + CHA · <em>Sharpshooter</em> (2): the target takes Force damage equal to a die roll + CHA · <em>Avenger</em> (3): until the end of your next turn, anything hitting the target with a melee attack roll takes a die roll of Force damage · <em>Renegade</em> (4): the target can spend its Reaction at once to teleport up to 30 ft to an unoccupied space it can see · <em>Fortune Teller</em> (5): the target has Advantage on D20 Tests until the start of your next turn · <em>Wayfarer</em> (6): the target gains Temp HP equal to a die roll + your Bard level, and +10 ft Speed while they last · <em>Trickster</em> (7): the target makes a WIS save; on a failure two die rolls of Psychic damage and Charmed until the start of your next turn, on a success half damage only · <em>Shade</em> (8): the target is Invisible until the end of its next turn; making an attack roll, dealing damage, or casting a spell ends it sooner; when this ends, each creature in a 5-ft Emanation from the target makes a CON save or takes two die rolls of Necrotic damage · <em>Arsonist</em> (9): the target makes a DEX save for four die rolls of Fire damage, half on a success · <em>Coward</em> (10): the target and each creature of your choice in a 30-ft Emanation from it make a WIS save or are Frightened until the start of your next turn; while Frightened, Speed is halved (round down) and only an action or a Bonus Action is possible, not both · <em>Brute</em> (11): chosen creatures in a 30-ft Emanation from the target make a STR save; on a failure three die rolls of Thunder damage and Prone, on a success half damage only · <em>Priest</em> (12): the target regains HP equal to two die rolls and is freed from one condition of your choice among Blinded, Charmed, Deafened, Paralyzed, Poisoned, or Stunned." }
    ],
    6:[
      { name:"Empowered Channeling", desc:"<em>Power from Beyond</em>: once per turn, a Bard spell you cast with a spell slot gains +1d6 on one damage roll or on the total HP it restores. <em>Spiritual Manifestation</em>: Spirit Guardians is always prepared and you can cast it once per Long Rest without a spell slot; once per Short or Long Rest you can modify a casting so that you and allies inside its Emanation have Half Cover." }
    ],
    14:[
      { name:"Mystical Connection", desc:"When rolling on the Spirits from Beyond table, you can roll twice and pick either result; if both dice match, you can pick any effect on the table instead." }
    ],
  },
},

'Cleric': {
  'Life Domain': {
    3:[
      { name:'Disciple of Life', desc:'When a spell you cast with a slot restores HP, the target regains an extra 2 + the slot level.' },
      { name:'Life Domain Spells', desc:'Always prepared — <strong>3</strong>: Aid, Bless, Cure Wounds, Lesser Restoration · <strong>5</strong>: Mass Healing Word, Revivify · <strong>7</strong>: Aura of Life, Death Ward · <strong>9</strong>: Greater Restoration, Mass Cure Wounds.' },
      { name:'Preserve Life', desc:'Magic action, one use of Channel Divinity: share out HP equal to 5 × your Cleric level among Bloodied creatures within 30 ft (you included), up to half of each one\'s HP maximum.' }
    ],
    6:[{ name:'Blessed Healer', desc:'Right after you cast a slot spell that heals someone other than you, you regain 2 + the slot level HP.' }],
    17:[{ name:'Supreme Healing', desc:'Healing dice from your spells and Channel Divinity always count as their maximum.' }],
  },
  'Light Domain': {
    3:[
      { name:'Light Domain Spells', desc:'Always prepared — <strong>3</strong>: Burning Hands, Faerie Fire, Scorching Ray, See Invisibility · <strong>5</strong>: Daylight, Fireball · <strong>7</strong>: Arcane Eye, Wall of Fire · <strong>9</strong>: Flame Strike, Scrying.' },
      { name:'Radiance of the Dawn', desc:'Magic action, one use of Channel Divinity: dispel magical Darkness in a 30-ft Emanation; chosen creatures there make a CON save or take 2d10 + Cleric level Radiant damage (half on a success).' },
      { name:'Warding Flare', desc:'Reaction when a creature you see within 30 ft makes an attack roll: give it Disadvantage. Uses equal to your WIS modifier (minimum 1), back on a Long Rest.' }
    ],
    6:[{ name:'Improved Warding Flare', desc:'Warding Flare uses also return on a Short Rest, and the attack\'s target gains 2d6 + WIS modifier Temporary HP.' }],
    17:[{ name:'Corona of Light', desc:'Magic action: for 1 minute you shed Bright Light 60 ft and Dim Light 30 ft more; enemies in the Bright Light have Disadvantage on saves against your Radiance of the Dawn and Fire or Radiant spells. Uses equal to your WIS modifier per Long Rest.' }],
  },
  'Trickery Domain': {
    3:[
      { name:'Blessing of the Trickster', desc:'Magic action: you or a willing creature within 30 ft has Advantage on DEX (Stealth) checks until your next Long Rest or until you use this again.' },
      { name:'Trickery Domain Spells', desc:'Always prepared — <strong>3</strong>: Charm Person, Disguise Self, Invisibility, Pass without Trace · <strong>5</strong>: Hypnotic Pattern, Nondetection · <strong>7</strong>: Confusion, Dimension Door · <strong>9</strong>: Dominate Person, Modify Memory.' },
      { name:'Invoke Duplicity', desc:'Bonus Action, one use of Channel Divinity: an intangible illusion of you appears within 30 ft for 1 minute. You can cast spells from its space, have Advantage on attacks against a creature within 5 ft of both of you, and move it 30 ft as a Bonus Action.' }
    ],
    6:[{ name:"Trickster's Transposition", desc:'When you create or move your illusion with a Bonus Action, you can swap places with it.' }],
    17:[{ name:'Improved Duplicity', desc:'You and your allies have Advantage on attacks against creatures within 5 ft of the illusion; when it ends, you or a creature within 5 ft of it regains HP equal to your Cleric level.' }],
  },
  'War Domain': {
    3:[
      { name:'Guided Strike', desc:'When you or a creature within 30 ft misses with an attack roll, spend one use of Channel Divinity to add +10 to that roll (your Reaction if it is someone else\'s roll).' },
      { name:'War Domain Spells', desc:"Always prepared — <strong>3</strong>: Guiding Bolt, Magic Weapon, Shield of Faith, Spiritual Weapon · <strong>5</strong>: Crusader's Mantle, Spirit Guardians · <strong>7</strong>: Fire Shield, Freedom of Movement · <strong>9</strong>: Hold Monster, Steel Wind Strike." },
      { name:'War Priest', desc:'Bonus Action: one attack with a weapon or an Unarmed Strike. Uses equal to your WIS modifier (minimum 1), back on a Short or Long Rest.' }
    ],
    6:[{ name:"War God's Blessing", desc:'Spend a use of Channel Divinity to cast Shield of Faith or Spiritual Weapon without a slot; cast this way, the spell needs no Concentration and lasts 1 minute.' }],
    17:[{ name:'Avatar of Battle', desc:'Resistance to Bludgeoning, Piercing and Slashing damage.' }],
  },
  'Knowledge Domain': {
    3:[
      { name:'Blessings of Knowledge', desc:"Proficiency with one type of Artisan's Tools, and proficiency and Expertise in two of these skills: Arcana, History, Nature, Religion." },
      { name:'Knowledge Domain Spells', desc:'Always prepared — <strong>3</strong>: Command, Comprehend Languages, Detect Magic, Detect Thoughts, Identify, Mind Spike · <strong>5</strong>: Dispel Magic, Nondetection, Tongues · <strong>7</strong>: Arcane Eye, Banishment, Confusion · <strong>9</strong>: Legend Lore, Scrying, Synaptic Static.' },
      { name:'Mind Magic', desc:'Magic action, one use of Channel Divinity: cast a Divination spell from your Knowledge Domain Spells that you have prepared, without a spell slot or Material components.' }
    ],
    6:[{ name:'Unfettered Mind', desc:'Telepathy out to 60 ft, with up to your WIS modifier of creatures at once (minimum one). You also gain proficiency in INT saves, or in another save you lack if you already have it.' }],
    17:[{ name:'Divine Foreknowledge', desc:'Bonus Action: Advantage on D20 Tests for 1 hour. Once per Long Rest, or expend a level 6+ spell slot to use it again.' }],
  },

  /* ── Unearthed Arcana ── */
  'Arcana Domain': {
    3:[
      { name:'Arcana Domain Spells', desc:"Always prepared — <strong>3</strong>: Detect Magic, Magic Missile, Magic Weapon, Nystul's Magic Aura · <strong>5</strong>: Counterspell, Dispel Magic · <strong>7</strong>: Arcane Eye, Leomund's Secret Chest · <strong>9</strong>: Bigby's Hand, Teleportation Circle." },
      { name:'Student of Arcana', desc:'<em>Magical Knowledge</em>: you gain proficiency in Arcana, or in one skill from the Cleric level-1 list. <em>Cantrips</em>: you learn two Wizard cantrips, and can swap one of them for another Wizard cantrip whenever you gain a Cleric level.' },
      { name:"Modify Magic", desc:"As you cast a spell, expend one use of Channel Divinity to alter it (no action required). <em>Fortifying Spell</em>: one target of the spell gains Temporary HP equal to 2d8 + your Cleric level. <em>Tenacious Spell</em>: when a creature you can see succeeds on its save against the spell, roll 1d6 and subtract it from that creature's first save against the spell." }
    ],
    6:[
      { name:"Dispelling Recovery", desc:"Right after you cast a spell with a slot that restores HP to a creature or ends a condition on one, you can cast Dispel Magic as part of the same action, Bonus Action or Reaction, without a slot. Once per Short or Long Rest, or expend one use of Channel Divinity to restore it (no action required)." }
    ],
    17:[
      { name:'Magical Mastery', desc:'Learn four Wizard spells, one each from levels 6, 7, 8, and 9, and always have them prepared. Whenever you gain a Cleric level, you can replace one of them with another Wizard spell of the same level.' }
    ],
  },
  'Freedom Domain': {
    3:[
      { name:'Freedom Domain Spells', desc:'Always prepared — <strong>3</strong>: Expeditious Retreat, Jump, Knock, Misty Step · <strong>5</strong>: Fly, Gaseous Form · <strong>7</strong>: Dimension Door, Freedom of Movement · <strong>9</strong>: Passwall, Tree Stride.' },
      { name:'Invoke Liberty', desc:'Magic action, presenting your Holy Symbol and expending a use of Channel Divinity: each ally in a 30-ft Emanation from you ends one condition of its choice on itself — <em>Frightened</em> · <em>Grappled</em> · <em>Paralyzed</em> · <em>Restrained</em> — then may use its Reaction to move up to its Speed without provoking Opportunity Attacks. At Cleric level 9 the list also includes Charmed and Petrified.' },
      { name:'Unencumbered Grace', desc:'While you wear no armor, your base AC equals 10 + DEX modifier + WIS modifier, and a Shield still works with it. You also gain Proficiency in Acrobatics, or Expertise in it if you are already proficient.' }
    ],
    6:[
      { name:'Unstoppable', desc:'Difficult Terrain no longer affects your movement. You also gain proficiency in DEX saves, or proficiency in one save you lack if you already have DEX.' }
    ],
    17:[
      { name:'Avatar of Freedom', desc:'Bonus Action: manifest a 30-ft Emanation around you for 10 minutes, ending early if you dismiss it or gain the Incapacitated condition. An ally entering it for the first time on a turn or starting its turn there gains +30 ft Speed until the end of its next turn; allies inside ignore Difficult Terrain and have Advantage on DEX checks. Once per Short or Long Rest.' }
    ],
  },
  "Grave Domain": {
    3:[
      { name:"Grave Domain Spells", desc:"Always prepared — <strong>3</strong>: Detect Evil and Good, False Life, Gentle Repose, Ray of Enfeeblement, Spare the Dying · <strong>5</strong>: Revivify, Vampiric Touch · <strong>7</strong>: Blight, Death Ward · <strong>9</strong>: Dispel Evil and Good, Raise Dead." },
      { name:"Circle of Mortality", desc:"<em>Pull of Death</em>: once per turn, when you cast a spell or hit with an attack roll and damage a creature missing any HP, it takes an extra 1d4 Necrotic damage (1d6 from Cleric level 11). <em>Return to Life</em>: you can cast Spare the Dying as a Bonus Action. When a spell or Channel Divinity of yours would roll dice to restore HP to a creature at 0 HP, don't roll the healing dice — use the maximum on each one (2d4 restores 8)." },
      { name:"Path to the Grave", desc:"Bonus Action: spend 1 Channel Divinity use with your Holy Symbol presented; one creature you can see within 30 ft is cursed until the start of your next turn (Disadvantage on attack rolls and saves). If you or an ally you can see lands an attack roll on it, you may end the curse (no action required) to add Necrotic or Radiant damage (your choice) equal to your Cleric level to that attack." }
    ],
    6:[
      { name:"Sentinel at Death's Door", desc:"Reaction when an attack roll hits you or a Bloodied creature within 60 ft that you can see: halve that attack's damage (round down) and, on a Critical Hit, cancel the effects it triggers. Usable a number of times equal to your WIS modifier (min 1), regained on a Long Rest." }
    ],
    17:[
      { name:"Divine Reaper", desc:"<em>Enhanced Necromancy</em>: when you cast a Necromancy spell of level 5 or lower that targets one creature, or any spell from the Grave Domain Spells table, you can spend 1 Channel Divinity use to add a second target within the spell's range — costly or consumed Material components must be provided for each target. <em>Keeper of Souls</em>: an enemy's death within 60 ft of you lets you restore HP equal to 2 × your Cleric level to yourself or one creature you can see within 60 ft; unusable while Incapacitated; once per Short or Long Rest, or restored by expending a level 6+ spell slot (no action required)." }
    ],
  },
  'Pestilence Domain': {
    3:[
      { name:'Blight Weaver', desc:"<em>Inoculated Soul</em>: you have Resistance to Necrotic and Poison damage and can't be infected by magical contagions. <em>Rot and Fester</em>: damage from your Cleric spells and Cleric features ignores Resistance to Necrotic and Poison damage, and when such a spell or feature deals Necrotic or Poison damage you can switch it to the other of those two types." },
      { name:'Pestilence Domain Spells', desc:'Always prepared — <strong>3</strong>: Detect Poison and Disease, Protection from Poison, Ray of Enfeeblement, Ray of Sickness · <strong>5</strong>: Stinking Cloud, Vampiric Touch · <strong>7</strong>: Blight, Giant Insect · <strong>9</strong>: Contagion, Insect Plague.' },
      { name:'Plague Blessing', desc:"Magic action, present your Holy Symbol and expend a use of Channel Divinity: a 5-ft Emanation of withering plague surrounds you or one willing creature you touch for 1 minute, ending early if you dismiss it, manifest it again, or are Incapacitated. Each creature of your choice that starts its turn in the Emanation makes a CON save against your spell save DC or gains 1 Exhaustion level — this can't push a creature past an Exhaustion level equal to your WIS modifier (minimum 1). Choose or roll the plague's symptom on the Plague Symptoms table." }
    ],
    6:[
      { name:'Virulent Burst', desc:'Reaction when an enemy within 60 ft is reduced to 0 HP: plague bursts from it in a 10-ft Emanation originating from that enemy, or 20 ft if it had at least 1 Exhaustion level. Each creature of your choice in the area makes a CON save against your spell save DC, and on a failure suffers one of these: <em>Putrid Shock</em> — Incapacitated until the end of its next turn, with Speed 0 while Incapacitated · <em>Toxic Infection</em> — 3d6 Necrotic or Poison damage (your choice). Uses equal to your WIS modifier (minimum once), regained on a Long Rest.' }
    ],
    17:[
      { name:'Vermin Form', desc:"Bonus Action: shape-shift into a Medium swarm of Tiny pests, keeping your shape, personality, memories, speech, and game statistics; your equipment doesn't transform but you can still use it. You gain Immunity to the Grappled, Paralyzed, Prone, and Restrained conditions, Resistance to Bludgeoning, Piercing, and Slashing damage, a Climb Speed equal to your Speed that scales difficult surfaces and ceilings without a check, and you can share other creatures' spaces. <em>Plague Bites</em>: a creature takes damage equal to your WIS modifier — Necrotic, Piercing, or Poison (your choice) — when you enter its space, or when it enters or ends its turn in yours, once per turn. You revert after 10 minutes, or if you end it (no action), are Incapacitated, or die; once per Long Rest, or restore the use by expending a level 5+ spell slot (no action required)." }
    ],
  },
  "Discipline Domain": {
    3:[
      { name:"Discipline Spells", desc:"Always prepared — <strong>3</strong>: Arcane Vigor, Guiding Bolt, Magic Weapon, Shield of Faith · <strong>5</strong>: Prayer of Mending, Protection from Energy · <strong>7</strong>: Guardian of Faith, Stoneskin · <strong>9</strong>: Circle of Power, Destructive Wave." },
      { name:"Holy Bolt", desc:"Bonus Action, present your Holy Symbol and spend 1 Channel Divinity use: ranged spell attack against one creature within 60 ft. On a hit, it takes 2d10 + WIS Radiant damage, and you can have one creature you can see within 60 ft regain 1d10 + WIS HP." },
      { name:"Atonement", desc:"Each creature healed by a level 1+ spell you cast is blessed until the end of your next turn. Whenever you use a spell slot to cast a spell that damages a creature, every blessed creature regains extra HP equal to that slot's level." }
    ],
    6:[
      { name:"Luminous Barrier", desc:"Bonus Action, spend 1 Channel Divinity use: each creature blessed by your Atonement gains Temporary HP equal to your Cleric level + WIS. A creature has Resistance to all damage for as long as it keeps these Temporary HP." }
    ],
    17:[
      { name:"Ultimate Penitence", desc:"<em>Ascending Step</em>: with Holy Bolt, you may teleport up to 30 ft to an unoccupied space you can see before making an attack roll. <em>Ascending Volley</em>: that same Bonus Action can also consume a spell slot to add bolts equal to the slot's level, on one target or several, each with its own attack roll." }
    ],
  },
  "Shadow Domain": {
    3:[
      { name:"Shadow Spells", desc:"Always prepared — <strong>3</strong>: Crown of Madness, Dissonant Whispers, Mind Spike, Shadow Word: Pain · <strong>5</strong>: Summon Undead, Vampiric Touch · <strong>7</strong>: Evard's Black Tentacles, Psychic Horror · <strong>9</strong>: Dominate Person, Void Eruption." },
      { name:"Shadowform", desc:"Bonus Action, expend one Channel Divinity use: assume the form for 1 minute. Ends early if dismissed (no action required), if you are Incapacitated, or when you deal Radiant damage with a spell. Benefits while in the form — <em>Shadow Stealth</em>: Hide as a Bonus Action while in Dim Light or Darkness. <em>Void Empowerment</em>: your slot-cast spells dealing Psychic or Necrotic damage can add 1d6 to one of their damage rolls." },
      { name:"Devouring Plague", desc:"On a failed save by a creature you can see within 30 ft, you can inflict 1d10 Necrotic damage on it and regain HP equal to the amount dealt. Uses equal to your WIS modifier (minimum once), all regained on a Long Rest." }
    ],
    6:[
      { name:"Dispersion", desc:"Reaction when hit by an attack roll: through the end of your next turn, Resistance to all damage (that hit included) and Fly Speed 40 ft, but no actions, Bonus Actions, or Reactions. Afterward, you can spend Hit Point Dice (at most half your total) and heal as on a Short Rest. Once per Short or Long Rest." }
    ],
    17:[
      { name:"Vampiric Embrace", desc:"During Shadowform, each 1d6 you roll as extra spell damage also heals one creature you choose within 30 ft by the number rolled." }
    ],
  },
},

'Druid': {
  'Circle of the Land': {
    3:[
      { name:'Circle of the Land Spells', desc:'After each Long Rest, pick a land: Arid (3: Blur, Burning Hands, Fire Bolt · 5: Fireball · 7: Blight · 9: Wall of Stone), Polar (3: Fog Cloud, Hold Person, Ray of Frost · 5: Sleet Storm · 7: Ice Storm · 9: Cone of Cold), Temperate (3: Misty Step, Shocking Grasp, Sleep · 5: Lightning Bolt · 7: Freedom of Movement · 9: Tree Stride) or Tropical (3: Acid Splash, Ray of Sickness, Web · 5: Stinking Cloud · 7: Polymorph · 9: Insect Plague). You have that land\'s spells up to your Druid level prepared.' },
      { name:"Land's Aid", desc:'Magic action, one Wild Shape use: flowers and thorns in a 10-ft Sphere within 60 ft. Chosen creatures make a CON save or take 2d6 Necrotic (half on a success), and one chosen creature there regains 2d6 HP. 3d6 at level 10, 4d6 at 14.' }
    ],
    6:[{ name:'Natural Recovery', desc:'Once per Long Rest, cast one level 1+ spell from your Circle Spells without a slot. After a Short Rest, recover spent slots totalling up to half your Druid level (rounded up), none of level 6+; once per Long Rest.' }],
    10:[{ name:"Nature's Ward", desc:'Immune to the Poisoned condition, and Resistance tied to your current land: Arid Fire, Polar Cold, Temperate Lightning, Tropical Poison.' }],
    14:[{ name:"Nature's Sanctuary", desc:'Magic action, one Wild Shape use: spectral trees fill a 15-ft Cube within 120 ft for 1 minute. You and your allies have Half Cover there and gain your Nature\'s Ward Resistance; move the Cube 60 ft as a Bonus Action.' }],
  },
  'Circle of the Moon': {
    3:[
      { name:'Circle Forms', desc:'In Wild Shape: maximum CR equal to your Druid level ÷ 3 (rounded down); AC at least 13 + WIS modifier; Temporary HP equal to 3 × your Druid level.' },
      { name:'Circle of the Moon Spells', desc:'Always prepared — <strong>3</strong>: Cure Wounds, Moonbeam, Starry Wisp · <strong>5</strong>: Conjure Animals · <strong>7</strong>: Fount of Moonlight · <strong>9</strong>: Mass Cure Wounds. You can cast them while in Wild Shape.' }
    ],
    6:[{ name:'Improved Circle Forms', desc:'In Wild Shape, your attacks can deal Radiant damage instead of their normal type, and you add your WIS modifier to CON saving throws.' }],
    10:[{ name:'Moonlight Step', desc:'Bonus Action: teleport up to 30 ft to a space you can see and gain Advantage on your next attack roll this turn. Uses equal to your WIS modifier (minimum 1) per Long Rest; spend a level 2+ slot to regain one.' }],
    14:[{ name:'Lunar Form', desc:'Once per turn, a Wild Shape attack hit deals an extra 2d10 Radiant damage. Moonlight Step can also bring a willing creature within 10 ft of you.' }],
  },
  'Circle of Vermin': {
    3:[
      { name:"Circle of Vermin Spells", desc:"Always prepared — <strong>3</strong>: Animal Friendship, Animal Messenger, Expeditious Retreat, Pass without Trace · <strong>5</strong>: Conjure Animals, Fear · <strong>7</strong>: Conjure Vermin, Phantasmal Killer · <strong>9</strong>: Insect Plague, Yolande's Regal Presence." },
      { name:"Vermin Companions", desc:"Your Wild Companion familiar can also be a Swarm of Bats, Piranhas or Rats. In that form, a creature whose space it occupies at the end of its turn takes 1d10 Piercing damage (you choose who is spared), and the 5-ft Emanation around it is Difficult Terrain for your enemies unless it is Incapacitated or its Speed is 0." }
    ],
    6:[
      { name:"Strengthened Swarm", desc:"While your swarm familiar is out: it has 3 × your Druid level more HP and adds your WIS modifier to its AC; its bites can deal Necrotic damage instead of Piercing; and you gain a Climb Speed equal to your Speed, on walls and ceilings with your hands free." }
    ],
    10:[
      { name:"Vermin Protectors", desc:"Bonus Action (1/Long Rest, or expend one use of Wild Shape): a 5-ft Emanation of vermin spirits for 10 minutes. When it appears, and as a Bonus Action while it lasts, you both Disengage and Dash. When you hit with an attack roll or your swarm familiar bites, the target makes a CON save against your spell save DC or takes 1d8 Necrotic damage and is pushed 10 ft." }
    ],
    14:[
      { name:"Vermin Dominion", desc:"While your swarm familiar is out: a creature it bites makes a STR save against your spell save DC or falls Prone, and you resist Bludgeoning, Piercing and Slashing damage while Vermin Protectors is active." }
    ],
  },
  'Circle of the Sea': {
    3:[
      { name:"Circle of the Sea Spells", desc:"Always prepared — <strong>3</strong>: Fog Cloud, Gust of Wind, Ray of Frost, Shatter, Thunderwave · <strong>5</strong>: Lightning Bolt, Water Breathing · <strong>7</strong>: Control Water, Ice Storm · <strong>9</strong>: Conjure Elemental, Hold Monster." },
      { name:"Wrath of the Sea", desc:"Bonus Action, expend one use of Wild Shape: ocean spray surrounds you in a 5-ft Emanation for 10 minutes. When it appears, and as a Bonus Action on your later turns, one other creature you can see in it makes a CON save against your spell save DC or takes Cold damage equal to your WIS modifier in d6s (minimum 1d6) and, if Large or smaller, is pushed up to 15 ft away." }
    ],
    6:[
      { name:"Aquatic Affinity", desc:"The Emanation of Wrath of the Sea grows to 10 ft, and you gain a Swim Speed equal to your Speed." }
    ],
    10:[
      { name:"Stormborn", desc:"While Wrath of the Sea is active: Fly Speed equal to your Speed, and Resistance to Cold, Lightning and Thunder damage." }
    ],
    14:[
      { name:"Oceanic Gift", desc:"You can manifest Wrath of the Sea around a willing creature within 60 ft instead; it gains all its benefits, using your spell save DC and WIS modifier. By expending two uses of Wild Shape, you manifest it around both of you." }
    ],
  },
  'Circle of the Stars': {
    3:[
      { name:"Star Map", desc:"A Tiny star chart that serves as a Spellcasting Focus for your Druid spells. While you hold it, you always have Guidance and Guiding Bolt prepared, and you can cast Guiding Bolt without a slot a number of times equal to your WIS modifier (minimum 1) per Long Rest. A lost map is replaced with a 1-hour ceremony, which can be part of a Short or Long Rest." },
      { name:"Starry Form", desc:"Bonus Action, expend one use of Wild Shape: for 10 minutes you keep your statistics but glow (Bright Light 10 ft, Dim Light 10 ft more), with one constellation. <em>Archer</em>: on activation and as a Bonus Action on later turns, a ranged spell attack within 60 ft for 1d8 + WIS Radiant. <em>Chalice</em>: when you cast a slot spell that restores HP, you or a creature within 30 ft regains 1d8 + WIS HP. <em>Dragon</em>: on INT and WIS checks and on CON saves to keep Concentration, a d20 roll of 9 or lower counts as a 10." }
    ],
    6:[
      { name:"Cosmic Omen", desc:"After each Long Rest, roll a die. Even is <em>Weal</em>, odd is <em>Woe</em>. Until your next Long Rest, you have a Reaction when a creature you can see within 30 ft is about to make a D20 Test: add 1d6 to it (Weal) or subtract 1d6 from it (Woe). Uses equal to your WIS modifier (minimum 1) per Long Rest." }
    ],
    10:[
      { name:"Twinkling Constellations", desc:"Archer and Chalice roll 2d8 instead of 1d8, and Dragon gives you a Fly Speed of 20 ft with hovering. At the start of each of your turns in Starry Form, you can change constellation." }
    ],
    14:[
      { name:"Full of Stars", desc:"While in Starry Form, you have Resistance to Bludgeoning, Piercing and Slashing damage." }
    ],
  },
  'Circle of Wildfire': {
    3:[
      { name:'Summon Wildfire Spirit', desc:'Expend a Wild Shape use to summon a wildfire spirit in an unoccupied space within 30 ft. It acts on your initiative, deals fire, and can move 30 ft. Its attacks count as magical.' },
      { name:'Wildfire Spells', desc:'Always prepared: Burning Hands, Cure Wounds (1st); Flaming Sphere, Scorching Ray (3rd); Plant Growth, Revivify (5th); Aura of Life, Fire Shield (7th); Flame Strike, Mass Cure Wounds (9th).' }
    ],
    6:[{ name:'Enhanced Bond', desc:'When you cast a spell that deals Fire or restores HP, roll a bonus 1d8 and add it to one roll (fire dmg or healing). Must be within 60 ft of your wildfire spirit.' }],
    10:[{ name:'Cauterizing Flames', desc:'When a Small or larger creature dies within 30 ft, a spectral flame appears at its space for 1 minute. You or an ally can enter that space to heal 2d10+WIS HP (once per flame). Number of flames = WIS mod/Long Rest.' }],
    14:[{ name:'Blazing Revival', desc:'When your wildfire spirit vanishes and you are at 0 HP, you can have the spirit explode: each creature within 10 ft takes 2d10 Fire (DEX save for half) and you regain 1 HP. 1/Long Rest.' }],
  },

  /* ── Unearthed Arcana ── */
  'Circle of Preservation': {
    3:[
      { name:'Circle of Preservation Spells', desc:'Always prepared — <strong>3</strong>: Bless, Lesser Restoration, Protection from Poison, Sanctuary · <strong>5</strong>: Beacon of Hope, Plant Growth · <strong>7</strong>: Aura of Life, Death Ward · <strong>9</strong>: Greater Restoration, Hallow.' },
      { name:'Preserved Land', desc:'Bonus Action, expend a use of Wild Shape: fill a 15-ft Cube from a point on the ground within 120 ft with revitalizing energy for 1 minute (ends early if you are Incapacitated, end more than 120 ft away, or die). When a creature ends its turn inside, you can grant it <em>Bolster</em>: Temp HP equal to 1d4 + your Druid level · <em>Purify</em>: end one effect giving it the Frightened or Poisoned condition. Nonmagical local vegetation sprouts inside, and a Bonus Action on later turns moves the Cube up to 30 ft.' },
      { name:'Student of Preservation', desc:"<em>Frugal Casting</em>: cast Druid spells without Material components, except those consumed or with a listed cost; a consumed component also has a 10 percent chance of not being used up. <em>Tool Proficiency</em>: gain proficiency with one type of Artisan's Tools." }
    ],
    6:[
      { name:'Improved Preservation', desc:'<em>Fortify Protectors</em>: you and your allies inside the Preserved Land Cube gain a bonus to CON saves equal to your WIS modifier (min +1). <em>Reject Desecrators</em>: an enemy whose space the Cube enters, or that enters the Cube or ends its turn there, makes a WIS save vs your spell save DC — on a failure it takes 2d10 Radiant damage and its Speed is halved until the end of its next turn, half damage only on a success. Each enemy saves only once per turn.' }
    ],
    10:[
      { name:'Facilitated Restoration', desc:'Cast Lesser Restoration or Greater Restoration without expending a spell slot or using components. You can do this a number of times equal to your WIS modifier (min once), regaining all uses on a Long Rest.' }
    ],
    14:[
      { name:'Sacrosanct Land', desc:"The Cube of your Preserved Land grows to a 30-ft Cube. Reaction when a creature you can see in that area is hit by an attack roll: halve that attack's damage against the creature." }
    ],
  },
  'Circle of Spores': {
    3:[
      { name:'Circle Spells', desc:'Always prepared — <strong>3</strong>: Blindness/Deafness, Charm Person, Chill Touch · <strong>5</strong>: Animate Dead · <strong>7</strong>: Confusion · <strong>9</strong>: Contagion.' },
      { name:'Halo of Spores', desc:'Invisible spores fill a 10-ft Emanation from you, granting telepathy out to 10 ft, or +10 ft of range if you already have telepathy. Reaction when a creature you can see moves into the Emanation or starts its turn there: it makes a CON save against your spell save DC, taking 1d4 Necrotic damage on a failure, or having Disadvantage on its next attack roll before the end of its turn on a success. The die becomes 1d6 at level 6, 1d8 at level 10, and 1d10 at level 14.' },
      { name:'Symbiotic Entity', desc:'Bonus Action: expend a use of Wild Shape to waken your spores instead of shape-shifting, gaining Temporary HP equal to four times your Druid level for 10 minutes — it ends early if you dismiss it, gain the Incapacitated condition, or use the feature again. <em>Deadly Halo</em>: roll your Halo of Spores damage die a second time and add it to the total. <em>Entropic Empowerment</em>: once per turn, deal an extra 1d6 Necrotic damage to a target you hit with a melee weapon or Unarmed Strike.' }
    ],
    6:[
      { name:'Fungal Infestation', desc:'Reaction when a Small or Medium Beast or Humanoid dies within 10 ft of you: it stands up immediately with 1 HP, and you may transfer any number of your Symbiotic Entity Temporary HP to it. It uses the Zombie stat block, is an ally, shares your Initiative but acts right after you, and obeys your mental commands, otherwise Dodging and moving away from danger. It lasts 1 hour, ending early if you end it as a Bonus Action or it drops to 0 HP. Uses equal to your WIS modifier (minimum 1), regained on a Long Rest.' }
    ],
    10:[
      { name:'Explosive Burst', desc:'When an Undead creature you created dies, it bursts with spores: each creature you choose within 10 ft of it makes a CON save against your spell save DC, taking 2d8 Necrotic damage on a failure or half as much on a success.' }
    ],
    14:[
      { name:'Fungal Body', desc:'You have Immunity to the Blinded, Deafened, Frightened, and Poisoned conditions, and any Critical Hit against you counts as a normal hit unless you have the Incapacitated condition. While you have the Unconscious condition, your spores drive your body: your Speed does not drop to 0, and on your turn they move you toward allies and away from danger.' }
    ],
  },
  'Circle of the Titan': {
    3:[
      { name:'Circle of the Titan Spells', desc:'Always prepared — <strong>3</strong>: Enlarge/Reduce, Thaumaturgy, Thunderwave · <strong>5</strong>: Fear · <strong>7</strong>: Fire Shield · <strong>9</strong>: Destructive Wave. You can also cast these spells while in your Titan Form.' },
      { name:'Titan Form', desc:'When you use Wild Shape you can take a Titan Form instead of a Beast, choosing <em>Behemoth</em>, <em>Leviathan</em>, or <em>Insectoid</em>. The form lasts 10 minutes rather than a number of hours. Each stat block gains extra benefits at the Druid levels it lists, and anything that applies to your Beast forms applies to your Titan Form.' },
      { name:'Behemoth', desc:'Titan Form option — Large (Huge at level 10+, Gargantuan at 14+), AC 13 + WIS, Temp HP equal to 4 × your Druid level, Speed 40 ft and Climb 40 ft, STR and DEX equal your WIS score, Darkvision 60 ft. <em>Siege Monster</em>: double damage to objects and structures. <em>Rend</em>: melee attack using your spell attack bonus, reach 10 ft, 1d8 + WIS Slashing, rising to 2d8 at level 6 and 3d8 at 12; two Rends per Attack at level 5+. <em>Incandescent Breath</em>: expend a level 1+ slot for a 5-ft-wide, 60-ft-long Line, DEX save, 2d10 Radiant per slot level (half on a success). <em>Rampager</em> (level 10+): Bonus Action, expend a level 1+ slot and move half your Speed without provoking; the first time each turn you enter the space of an enemy two sizes smaller, it makes a STR save or falls Prone, instead taking 1d10 Bludgeoning per slot level if already Prone.' },
      { name:'Leviathan', desc:'Titan Form option — Large (Huge at level 10+, Gargantuan at 14+), AC 13 + WIS, Temp HP equal to 4 × your Druid level, Speed 40 ft and Swim 40 ft, STR and DEX equal your WIS score, Darkvision 60 ft. <em>Amphibious</em>: you breathe air and water. <em>Siege Monster</em>: double damage to objects and structures. <em>Rend</em>: melee attack using your spell attack bonus, reach 10 ft, 1d8 + WIS Bludgeoning, rising to 2d8 at level 6 and 3d8 at 12; two Rends per Attack at level 5+. <em>Toxic Deluge</em> (level 10+): Bonus Action, expend a level 1+ slot; each creature you choose in a 10-ft Emanation makes a CON save or takes 2d4 Poison per slot level and is Poisoned until the start of your next turn.' },
      { name:'Insectoid', desc:"Titan Form option — Large (Huge at level 10+, Gargantuan at 14+), AC 13 + WIS, Temp HP equal to 4 × your Druid level, Speed 40 ft plus Fly 40 ft at level 10+, STR and DEX equal your WIS score, Darkvision 60 ft. <em>Flyby</em> (level 10+): you don't provoke Opportunity Attacks when you fly out of an enemy's reach. <em>Siege Monster</em>: double damage to objects and structures. <em>Rend</em>: melee attack using your spell attack bonus, reach 10 ft, 1d8 + WIS Piercing, rising to 2d8 at level 6 and 3d8 at 12; two Rends per Attack at level 5+. <em>Energizing Pollen</em>: expend a level 1+ slot and move up to half your Speed without provoking while trailing healing pollen; each creature you move within 5 ft of can regain 2d6 HP per slot level, once per turn each." }
    ],
    6:[
      { name:'Dire Impact', desc:"<em>Elemental Rend</em>: whenever you hit with your Titan Form's Rend, you can change its damage to Acid, Cold, Fire, Lightning, or Thunder. <em>Shock Wave</em>: once per turn, immediately after you move at least half your Speed, each creature in a 10-ft Emanation from you makes a CON save against your spell save DC or has the Prone condition." }
    ],
    10:[
      { name:'Primal Havoc', desc:"<em>Huge Size</em>: you can become Huge when you assume your Titan Form, if there's room. <em>Toughened Hide</em>: immediately after taking a Huge or larger Titan Form, expend a level 1+ slot to gain a bonus to AC equal to half the slot's level (round up) for the form's duration. <em>Above It All</em>: while Huge or larger in Titan Form, Difficult Terrain from heavy snow, ice, rubble, or undergrowth costs you no extra movement." }
    ],
    14:[
      { name:'Monstrous Appetite', desc:"<em>Gargantuan Size</em>: you can become Gargantuan when you assume your Titan Form, if there's room. <em>Grappling Rend</em>: once per turn while Huge or larger, a hit with your Rend can give the target the Grappled condition (escape DC equals your spell save DC), one target at a time. <em>Swallow</em>: Bonus Action while Gargantuan to make a Large or smaller creature you've Grappled attempt a STR save — on a failure you swallow it, ending the Grapple, and it is Blinded and Restrained with Total Cover, taking Acid damage at the start of each of your turns equal to a number of d12s equal to your WIS modifier. You can hold a number of creatures equal to your WIS modifier (minimum one) and must keep Concentration; losing it or leaving your Titan Form regurgitates them all Prone within 10 ft of you." }
    ],
  },
},

'Fighter': {
  'Battle Master': {
    3:[
      { name:'Combat Superiority', desc:'4 Superiority Dice (d8), all regained on a Short or Long Rest; one more at levels 7 and 15. One maneuver per attack. Maneuver save DC = 8 + STR or DEX modifier + PB.' },
      { name:'Maneuvers', desc:'Learn 3 maneuvers (5 at level 7, 7 at level 10, 9 at level 15). Each time you learn new ones, you may swap one you know.' },
      { name:'Student of War', desc:'Gain proficiency with one Artisan\'s Tool of your choice, and with one skill of your choice from the Fighter\'s level 1 skill list.' }
    ],
    7:[
      { name:'Know Your Enemy', desc:'Bonus Action: learn the Immunities, Resistances and Vulnerabilities of a creature you see within 30 ft. Once per Long Rest, or spend a Superiority Die to use it again.' },
      { name:'Maneuvers (5)', desc:'You know 5 maneuvers, and gain a fifth Superiority Die.' }
    ],
    10:[
      { name:'Improved Combat Superiority', desc:'Your Superiority Dice become d10s.' },
      { name:'Maneuvers (7)', desc:'You know 7 maneuvers.' }
    ],
    15:[{ name:'Relentless', desc:'Once per turn when you use a maneuver, you may roll 1d8 and use it instead of spending a Superiority Die.' },
        { name:'Maneuvers (9)', desc:'You know 9 maneuvers, and gain a sixth Superiority Die.' }],
    18:[{ name:'Ultimate Combat Superiority', desc:'Your Superiority Dice become d12s.' }],
  },
  'Champion': {
    3:[
      { name:"Improved Critical", desc:"Your attack rolls with weapons and Unarmed Strikes score a Critical Hit on a 19 or 20." },
      { name:"Remarkable Athlete", desc:"Advantage on Initiative rolls and Strength (Athletics) checks. Right after you score a Critical Hit, you can move up to half your Speed without provoking Opportunity Attacks." }
    ],
    7:[
      { name:"Additional Fighting Style", desc:"You gain another Fighting Style feat of your choice." }
    ],
    10:[
      { name:"Heroic Warrior", desc:"During combat, whenever you start your turn without Heroic Inspiration, you can give it to yourself." }
    ],
    15:[
      { name:"Superior Critical", desc:"Your attack rolls with weapons and Unarmed Strikes score a Critical Hit on an 18, 19 or 20." }
    ],
    18:[
      { name:"Survivor", desc:"<em>Defy Death</em>: Advantage on Death Saving Throws, and a roll of 18-20 on one counts as a 20. <em>Heroic Rally</em>: at the start of each of your turns, if you are Bloodied with at least 1 HP, you regain 5 + CON modifier HP." }
    ],
  },
  'Eldritch Knight': {
    3:[
      { name:"Spellcasting", desc:"You cast Wizard spells with INT, using an Arcane Focus. Two cantrips, a third at level 10. Three prepared level 1 spells at first, rising to 13 at level 20, from any school; slots reach level 2 at 7, level 3 at 13 and level 4 at 19. Each Fighter level gained lets you swap one cantrip and one prepared spell." },
      { name:"War Bond", desc:"1-hour ritual, possible during a Short Rest: you bond with a weapon. You can't be disarmed of it unless Incapacitated, and a Bonus Action teleports it to your hand from anywhere on the same plane. Two bonded weapons at most, summoned one at a time." }
    ],
    7:[
      { name:"War Magic", desc:"When you take the Attack action on your turn, you can replace one of the attacks with one of your Wizard cantrips that has a casting time of an action." }
    ],
    10:[
      { name:"Eldritch Strike", desc:"When you hit a creature with a weapon, it has Disadvantage on the next saving throw it makes against a spell you cast before the end of your next turn." }
    ],
    15:[
      { name:"Arcane Charge", desc:"When you use Action Surge, you can teleport up to 30 ft to a space you can see, before or after the additional action." }
    ],
    18:[
      { name:"Improved War Magic", desc:"When you take the Attack action on your turn, you can replace two of the attacks with one of your level 1 or 2 Wizard spells that has a casting time of an action." }
    ],
  },
  'Psi Warrior': {
    3:[
      { name:"Psionic Power", desc:"Psionic Energy Dice: <strong>4d6</strong> at level 3, 6d8 at 5, 8d8 at 9, 8d10 at 11, 10d10 at 13, 12d12 at 17. Regain one on a Short Rest, all on a Long Rest. <em>Protective Field</em>: Reaction when you or a creature you can see within 30 ft takes damage, expend a die and reduce it by the roll + INT (minimum 1). <em>Psionic Strike</em>: once on each of your turns after damaging a target within 30 ft with a weapon, expend a die for Force damage equal to the roll + INT. <em>Telekinetic Movement</em>: Magic action, move a loose Large or smaller object or a willing creature within 30 ft up to 30 ft; once per Short or Long Rest, or expend a die to restore it." }
    ],
    7:[
      { name:"Telekinetic Adept", desc:"<em>Psi-Powered Leap</em>: Bonus Action, Fly Speed equal to twice your Speed until the end of the turn; once per Short or Long Rest, or expend a die to restore it. <em>Telekinetic Thrust</em>: a target damaged by Psionic Strike makes a STR save (DC 8 + INT + PB) or is knocked Prone or moved up to 10 ft horizontally." }
    ],
    10:[
      { name:"Guarded Mind", desc:"Resistance to Psychic damage. If you start your turn Charmed or Frightened, expend a die (no action required) to end every effect causing it." }
    ],
    15:[
      { name:"Bulwark of Force", desc:"Bonus Action: you and others within 30 ft, up to your INT modifier in creatures (minimum 1), have Half Cover for 1 minute or until you are Incapacitated. Once per Long Rest, or expend a die to restore it." }
    ],
    18:[
      { name:"Telekinetic Master", desc:"You always have Telekinesis prepared and can cast it without a slot or components, using INT. On each of your turns while you concentrate on it, including the turn you cast it, you can make one weapon attack as a Bonus Action. Once per Long Rest, or expend a die to restore it." }
    ],
  },
  'Banneret': {
    3:[
      { name:'Knightly Envoy', desc:'<em>Comprehension</em>: cast Comprehend Languages, only as a Ritual, with CHA. <em>Polyglot</em>: learn one language; after a Long Rest you can swap it for one you heard, saw signed or read in the past 24 hours. <em>Well Spoken</em>: proficiency in Insight, Intimidation, Performance or Persuasion.' },
      { name:'Group Recovery', desc:'When you use Second Wind to regain HP, choose allies in a 30-ft Emanation, up to your CHA modifier (minimum one): each regains 1d4 + your Fighter level HP. Once per Short or Long Rest.' }
    ],
    7:[{ name:'Team Tactics', desc:'When you use Group Recovery, each chosen ally has Advantage on D20 Tests until the start of your next turn.' }],
    10:[{ name:'Rallying Surge', desc:'When you use Action Surge, choose allies in a 30-ft Emanation, up to your CHA modifier (minimum one). Each can take a Reaction to make one attack with a weapon or Unarmed Strike, or to move up to half its Speed without provoking Opportunity Attacks.' }],
    15:[{ name:'Shared Resilience', desc:'Reaction when an ally you can see within 60 ft fails a save: expend a use of Indomitable, and the ally rerolls it with a bonus equal to your Fighter level. It must use the new roll.' }],
    18:[{ name:'Inspiring Commander', desc:'Group Recovery and Rallying Surge now reach a 60-ft Emanation, and you are immune to the Charmed and Frightened conditions.' }],
  },


  /* ── Unearthed Arcana ── */
  'Arcane Archer': {
    3:[
      { name:'Arcane Archer Lore', desc:'You learn either the <em>Druidcraft</em> or <em>Prestidigitation</em> cantrip, using INT as your spellcasting ability for it. You also gain proficiency in Arcana and Nature; replace either one you already have with another skill of your choice.' },
      { name:'Arcane Shot', desc:'You learn two Arcane Shot options, gaining another at Fighter 7, 10, 15, and 18 and swapping one known option each time. Once per turn when you make a ranged attack with an Ammunition weapon you can apply one option, deciding on a hit that deals damage unless the option uses no attack roll. INT modifier uses (minimum 1), regained on a Short or Long Rest; the save DC is 8 + INT + PB. Your Arcane Shot Die is a d6, becoming a d8 at <strong>10</strong>, a d10 at <strong>15</strong>, and a d12 at <strong>18</strong>.' },
      { name:'Arcane Shot Options', desc:'<em>Banishing Shot</em>: +1 die Psychic, CHA save or banished to a harmless demiplane (Incapacitated, Speed 0) until the end of its next turn · <em>Beguiling Shot</em>: +2 dice Psychic, WIS save or Charmed until your next turn by you or an ally within 30 ft (ends early if the charmer harms it) · <em>Bursting Shot</em>: the target and each creature in a 10-ft Emanation from it take 2 dice Force · <em>Enfeebling Shot</em>: +2 dice Necrotic, CON save or Poisoned until the end of its next turn and its hits deal 1 die less damage · <em>Grasping Shot</em>: +1 die Slashing, STR save or Restrained for 1 minute (Athletics check vs your DC as an action to escape) · <em>Piercing Shot</em>: no attack roll — a 30-ft Line 1 ft wide ignoring cover, DEX save for damage as if hit plus 2 dice Piercing, half on a success · <em>Seeking Shot</em>: no attack roll — a creature seen in the last minute within long range makes a DEX save for damage as if hit plus 2 dice Force and you learn its location, half damage only on a success · <em>Shadow Shot</em>: +1 die Psychic, WIS save or Blinded until the end of its next turn.' }
    ],
    7:[
      { name:'Curving Shot', desc:"When you miss with an attack roll using an Ammunition weapon, you can take a Bonus Action immediately after to ricochet the shot at a new creature you can see within the weapon's range and within 60 ft of the original target, making a new attack roll against it." },
      { name:"Magical Ammunition", desc:"Magic action: imbue a piece of nonmagical ammunition and fire it at a solid surface you can see within range; it sticks there for the duration, then is destroyed. <em>Darkening Ammunition</em>: shadows fill a 15-ft Emanation for 1 minute, putting out nonmagical flames and giving creatures inside -5 to WIS (Perception) checks and Passive Perception. <em>Unlocking Ammunition</em>: a knock heard 300 ft away unlocks or unbars objects in a 15-ft Emanation, one nonmagical lock each. <em>Vine Ammunition</em>: a 120-ft climbable vine grows, withering after 10 minutes. Once per Short or Long Rest, or expend a use of Second Wind (no action required)." }
    ],
    10:[
      { name:'Ever-Ready Shot', desc:'When you roll Initiative, you can regain one expended use of Arcane Shot.' }
    ],
    15:[
      { name:'Indomitable Teleport', desc:'When you use your Indomitable feature and succeed on the saving throw, you can teleport up to 60 ft to an unoccupied space you can see.' }
    ],
    18:[
      { name:'Masterful Shots', desc:"Reaction when a creature you can see misses you with an attack roll: move up to half your Speed away from it without provoking Opportunity Attacks, then make a ranged attack roll against it if it is within your weapon's range." }
    ],
  },
  'Cavalier': {
    3:[
      { name:'Bonus Proficiency', desc:'Gain proficiency in one skill of your choice from Animal Handling, History, Insight, Performance, or Persuasion — or learn one language of your choice instead.' },
      { name:'Born to the Saddle', desc:'Advantage on saves made to avoid falling off your mount, and if you fall no more than 10 ft you land on your feet unless you have the Incapacitated condition. Mounting or dismounting costs only 5 ft of movement rather than half your Speed.' },
      { name:'Unwavering Mark', desc:'When you hit a creature with a Melee weapon, you can mark it until the end of your next turn; the mark ends early if you are Incapacitated, you die, or someone else marks the creature. While within 5 ft of you, a marked creature has Disadvantage on attack rolls against anyone but you, and if it hits another creature you have Advantage on attack rolls against it until the end of your next turn.' }
    ],
    7:[
      { name:'Warding Maneuver', desc:"Reaction while wielding a Melee weapon or a Shield, when you or a creature you can see within 5 ft is hit by an attack roll: roll 1d8 and add it to the target's AC against that attack. If the attack still hits, the target has Resistance to its damage. Uses equal to your CON modifier (minimum 1), regained on a Long Rest." }
    ],
    10:[
      { name:'Hold the Line', desc:'Creatures provoke an Opportunity Attack from you when they move 5 ft or more while within your reach, and a creature you hit with an Opportunity Attack has its Speed reduced to 0 until the end of the current turn.' }
    ],
    15:[
      { name:'Ferocious Charger', desc:"During the first round of each combat, you and your mount gain +10 ft Speed and your movement doesn't provoke Opportunity Attacks. When you move within 5 ft of a creature that round, it makes a STR save (DC 8 + STR + PB) or you push it 5 ft away or knock it Prone; a creature makes this save only once during a turn." }
    ],
    18:[
      { name:'Vigilant Defender', desc:"In combat you get a special Reaction usable once on every creature's turn except your own. It can only be used to make an Opportunity Attack, and not on a turn where you already took your normal Reaction." }
    ],
  },
  'Gladiator': {
    3:[
      { name:'Brutality', desc:"Once per turn when you hit with a Melee weapon attack roll, add one Brutality effect of your choice; you have CHA modifier uses (min once), regained on a Short or Long Rest. <em>Bleed</em>: activate Sap alongside a different mastery you are using, and deal extra damage of the weapon's type equal to your CHA modifier (min 1). <em>Bluff</em>: activate Vex alongside another mastery, and gain Advantage on your next save before the end of your next turn. <em>Stumble</em>: activate Topple alongside another mastery, and on its next turn the target can take only an action or a Bonus Action, not both." },
      { name:'Combat Theatrics', desc:'<em>Athletic Flair</em>: add your CHA modifier (min +1) to every DEX (Acrobatics) and STR (Athletics) check. <em>Bonus Proficiency</em>: gain proficiency in one of Acrobatics, Athletics, Deception, Intimidation, or Performance.' }
    ],
    7:[
      { name:'Flourish Parry', desc:"Reaction when an enemy hits you with a melee attack roll: add your CHA modifier (min +1) to your AC against that attack, possibly turning the hit into a miss. <em>Flourish Counter</em>: if the attack then misses, make a Melee weapon attack against that creature as part of the same Reaction, and on a hit you can apply a Brutality effect without spending a use. Once the counterattack hits, you can't counter again until a Long Rest or until you expend a use of Second Wind (no action required)." }
    ],
    10:[
      { name:'Bolder Brutalities', desc:'You add three options to Brutality. <em>Rive</em>: activate Cleave alongside a different mastery you are using, and add your ability modifier to the damage of the extra attack. <em>Rush</em>: activate Push alongside another mastery, then move up to your Speed without provoking Opportunity Attacks. <em>Stagger</em>: activate Slow alongside another mastery, and the target has Disadvantage on its next save before the end of your next turn.' }
    ],
    15:[
      { name:'Brutal Resurgence', desc:'You regain an expended use of Brutality whenever you use Second Wind to regain Hit Points, and again whenever you use Action Surge.' }
    ],
    18:[
      { name:'Mutilate', desc:"When you hit a Bloodied creature with an attack roll, it makes a CON save (DC 8 + your CHA modifier + PB). On a failure it is <em>Maimed</em> — it can make only one attack when it takes the Attack action — and <em>Sluggish</em> — its Speed is halved and it takes a -2 penalty to AC. The effects last until it regains Hit Points, and once a target fails this save you can't use the feature again until a Long Rest." }
    ],
  },
  'Hell Knight': {
    3:[
      { name:'Diabolical Gift', desc:"<em>Devil's Sight</em>: you see normally in Dim Light and Darkness, magical or not, within 120 ft. <em>Devil's Talents</em>: you know Infernal (another language of your choice if you already know it), and you gain proficiency in <em>Deception</em>, <em>Performance</em>, or <em>Sleight of Hand</em>." },
      { name:'Hell-Forged Weapon', desc:"When you take the Attack action, you can imbue every weapon you're holding with hellfire. A weapon stays transformed until you use this feature again, you fall Unconscious, it spends 1 minute or more beyond 5 ft of you, or you end the effect (no action required). A Hell-Forged Weapon sheds Dim Light in a 5-ft radius and can deal <em>Cold</em>, <em>Fire</em>, or <em>Necrotic</em> damage instead of its normal type — choose when you imbue it." },
      { name:'Infernal Wound', desc:'Your Infernal Wound Die is a d6. When you hit with your Hell-Forged Weapon, you can deal extra damage equal to one roll of the die, of the type chosen when you imbued the weapon, and give the target an infernal wound if it lacks one. A wounded creature takes another die roll of that damage at the start of each of its turns for 1 minute, until it regains HP, or until it or a creature within 5 ft takes an action to stanch the wound. CON modifier uses (minimum once), all regained on a Short or Long Rest.' }
    ],
    7:[
      { name:'Advanced Wounds', desc:"When you roll your Infernal Wound Die, you can apply one effect below; rolling a 6 adds its Devil's Luck rider. Usable once, then not again until the start of your next turn. <em>Purulence of Minauros</em>: each enemy in a 5-ft Emanation from the target takes Acid damage equal to your CON modifier and the target is Poisoned until the end of its next turn — Devil's Luck: each creature damaged takes a -1 penalty to AC until the end of your next turn. <em>Rupture of Cania</em>: the target takes Force damage equal to your CON modifier — Devil's Luck: it subtracts 1d6 from its next save before the end of your next turn. <em>Stygian Gangrene</em>: the target takes Cold damage equal to your CON modifier and can't take Reactions until the start of its next turn — Devil's Luck: its Speed is halved until the end of its next turn." },
      { name:'Infernal Equipment', desc:'<em>Infernal Resilience</em>: whenever you finish a Short or Long Rest, choose Cold, Fire, or Necrotic; while wearing Heavy armor or wielding a Shield you have Resistance to that type until you choose another. <em>Unholy Power</em>: you can treat a roll of 1 on your Infernal Wound Die as a 6.' }
    ],
    10:[
      { name:'Hellfire Surge', desc:'When you use Action Surge while holding a Hell-Forged Weapon, hellfire erupts in a 20-ft Emanation from you that lasts until the end of your next turn. A creature suffering an infernal wound that starts its turn inside the Emanation takes damage equal to two rolls of your Infernal Wound Die instead of one.' }
    ],
    15:[
      { name:"Devil's Misfortune", desc:'Reaction when a creature with an infernal wound hits you with an attack roll: roll your Infernal Wound Die and reduce the damage taken by the number rolled. On a 6 you roll again, to a maximum of three rolls, reducing the damage by the total. If the attack was a Critical Hit, it becomes a normal hit.' }
    ],
    18:[
      { name:'Infernal Bargain', desc:'When you roll a 6 on your Infernal Wound Die three or more times before the start of your next turn, you gain Heroic Inspiration. <em>Infernal Inspiration</em>: expend that Heroic Inspiration to force a creature you can see within 120 ft to reroll a d20 it rolled for a D20 Test. If the new roll makes it succeed, you regain an expended use of Indomitable or Second Wind (your choice); if the new roll makes it fail, you lose HP equal to 3d6 plus your Fighter level.' }
    ],
  },
  "Sorrow Knight": {
    3:[
      { name:"Despairing Strikes", desc:"Despairing Strike Dice by Fighter level: 3d8 at level 3, 4d10 at level 10, 5d12 at level 15; all regained on a Short or Long Rest. When you hit a creature with a weapon attack roll, you can expend one die (max 1 per attack): it takes extra Psychic damage equal to the roll, and you can also apply one effect. Effect save DC = 8 + WIS + PB. <em>Abandoned</em>: INT save or Deafened until the end of your next turn; while Deafened, it treats every creature it can see as an enemy for that time. <em>Dread</em>: Disadvantage on its next save made before the start of your next turn." },
      { name:"Solemn Gaze", desc:"<em>Darkvision</em>: 60 ft, or +60 ft if you already have it. <em>Empathetic Inquiry</em>: Magic action, one creature you can see within 30 ft makes a WIS save (DC 8 + WIS + PB); on a failure you learn an emotion prominent in its mind (a worry, love, hate). A target able to see you knows its emotions were read. Uses equal to your WIS modifier (minimum once), all regained on a Long Rest." }
    ],
    7:[
      { name:"Dreaded Appearance", desc:"Tactical Shift: you can replace the move with a teleport to an unoccupied space you can see within 30 ft. Right after reappearing, you can take on a fearful appearance: each creature of your choice in a 10-ft Emanation from you makes a WIS save (DC 8 + WIS + PB): on a failure, Psychic damage equal to one roll of your Despairing Strike die and Frightened until the end of your next turn; on a success, half damage only. The fearful appearance is usable once per Short or Long Rest." }
    ],
    10:[
      { name:"Unsettled Strikes", desc:"New Despairing Strike effects (same save DC). <em>Apathetic</em>: WIS save or Incapacitated until the start of your next turn, and it can answer only in single words while Incapacitated this way. <em>Lost</em>: CHA save; on a failure, Blinded and Speed 0 until the end of its next turn; on a success, Speed halved until the end of its next turn. <em>Weary</em>: CON save or 1 Exhaustion level, which can't take the target above 2 levels; levels from this effect vanish at the end of your next turn." }
    ],
    15:[
      { name:"Grim Constitution", desc:"Resistance to Necrotic and Psychic damage. When an effect would lower your HP maximum, you can make a DC 15 CON save; on a success the maximum stays the same. Each such save after the first raises the DC by 5; it resets to 15 on a Short or Long Rest." }
    ],
    18:[
      { name:"Grieving Mantle", desc:"When you use Action Surge, you gain these benefits for 1 minute or until you are Incapacitated. <em>Shade Form</em>: Reaction when hit by an attack roll, that attack's total damage against you drops to 0. <em>Unwavering Resolve</em>: Immunity to Charmed and Frightened; either condition already on you ends when the mantle activates." }
    ],
  },
},

'Monk': {
  'Warrior of Mercy': {
    3:[
      { name:"Hand of Harm", desc:"Once per turn when you damage a creature with an Unarmed Strike, expend 1 Focus Point to deal extra Necrotic damage equal to one Martial Arts die + WIS." },
      { name:"Hand of Healing", desc:"Magic action, 1 Focus Point: touch a creature to restore HP equal to one Martial Arts die + WIS. With Flurry of Blows, you can replace one of the Unarmed Strikes with this, at no Focus Point cost for the healing." },
      { name:"Implements of Mercy", desc:"You gain proficiency in Insight and Medicine, and with the Herbalism Kit." }
    ],
    6:[
      { name:"Physician's Touch", desc:"<em>Hand of Harm</em> can also give the creature the Poisoned condition until the end of your next turn. <em>Hand of Healing</em> can also end one of these on the creature: Blinded, Deafened, Paralyzed, Poisoned or Stunned." }
    ],
    11:[
      { name:"Flurry of Healing and Harm", desc:"With Flurry of Blows, you can replace each Unarmed Strike with Hand of Healing, and use Hand of Harm on a strike that deals damage (still once per turn), at no Focus Point cost for either. Total uses equal to your WIS modifier (minimum 1) per Long Rest." }
    ],
    17:[
      { name:"Hand of Ultimate Mercy", desc:"Magic action, 5 Focus Points: touch the corpse of a creature dead for 24 hours or less. It returns to life with 4d10 + WIS HP, freed of the Blinded, Deafened, Paralyzed, Poisoned and Stunned conditions. Once per Long Rest." }
    ],
  },
  'Warrior of the Open Hand': {
    3:[
      { name:"Open Hand Technique", desc:"Each hit from your Flurry of Blows can impose one effect. <em>Addle</em>: no Opportunity Attacks until the start of the target's next turn. <em>Push</em>: STR save or pushed up to 15 ft. <em>Topple</em>: DEX save or Prone." }
    ],
    6:[
      { name:"Wholeness of Body", desc:"Bonus Action: regain HP equal to one Martial Arts die + WIS (minimum 1). Uses equal to your WIS modifier (minimum 1) per Long Rest." }
    ],
    11:[
      { name:"Fleet Step", desc:"When you take a Bonus Action other than Step of the Wind, you can also use Step of the Wind right after it." }
    ],
    17:[
      { name:"Quivering Palm", desc:"When you hit with an Unarmed Strike, expend 4 Focus Points to set vibrations in the creature, lasting as many days as your Monk level. End them with an action, or by forgoing one attack of the Attack action, while on the same plane: CON save, 10d12 Force damage or half on a success. One creature at a time; you can end them harmlessly." }
    ],
  },
  'Warrior of Shadow': {
    3:[
      { name:"Shadow Arts", desc:"<em>Darkness</em>: expend 1 Focus Point to cast Darkness without components; you see within it, and can move it to a space within 60 ft of you at the start of each of your turns. <em>Darkvision</em>: 60 ft, or +60 ft if you already have it. <em>Shadowy Figments</em>: you know Minor Illusion; WIS is your spellcasting ability for it." }
    ],
    6:[
      { name:"Shadow Step", desc:"Bonus Action while entirely in Dim Light or Darkness: teleport up to 60 ft to a space you can see that is also in Dim Light or Darkness, then gain Advantage on your next melee attack this turn." }
    ],
    11:[
      { name:"Improved Shadow Step", desc:"With Shadow Step, you can expend 1 Focus Point to ignore the need for Dim Light or Darkness at both ends, and make an Unarmed Strike right after the teleport as part of the Bonus Action." }
    ],
    17:[
      { name:"Cloak of Shadows", desc:"Magic action while entirely in Dim Light or Darkness, 3 Focus Points: for 1 minute, or until you are Incapacitated or end your turn in Bright Light. <em>Invisibility</em>: you are Invisible. <em>Partially Incorporeal</em>: you move through occupied spaces as Difficult Terrain, shunted back if you end your turn in one. <em>Shadow Flurry</em>: Flurry of Blows costs no Focus Points." }
    ],
  },
  'Warrior of the Elements': {
    3:[
      { name:"Elemental Attunement", desc:"At the start of your turn, expend 1 Focus Point: for 10 minutes or until Incapacitated, elemental energy fills you. <em>Reach</em>: +10 ft on your Unarmed Strikes. <em>Elemental Strikes</em>: your Unarmed Strikes can deal Acid, Cold, Fire, Lightning or Thunder damage; when they do, you can force a STR save, moving the target up to 10 ft toward or away from you on a failure." },
      { name:"Manipulate Elements", desc:"You know Elementalism; WIS is your spellcasting ability for it." }
    ],
    6:[
      { name:"Elemental Burst", desc:"Magic action, 2 Focus Points: a 20-ft-radius Sphere within 120 ft. Each creature in it makes a DEX save, taking three Martial Arts dice of Acid, Cold, Fire, Lightning or Thunder damage, or half on a success." }
    ],
    11:[
      { name:"Stride of the Elements", desc:"While Elemental Attunement is active, you have a Fly Speed and a Swim Speed equal to your Speed." }
    ],
    17:[
      { name:"Elemental Epitome", desc:"While Elemental Attunement is active. <em>Damage Resistance</em>: to Acid, Cold, Fire, Lightning or Thunder; you can change it at the start of each of your turns. <em>Destructive Stride</em>: Step of the Wind gives +20 ft Speed this turn, and creatures you choose take one Martial Arts die of elemental damage when you come within 5 ft of them, once per turn each. <em>Empowered Strikes</em>: once on each of your turns, an Unarmed Strike deals an extra Martial Arts die of its own damage type." }
    ],
  },

  /* ── Unearthed Arcana ── */
  'Tattooed Warrior': {
    3:[
      { name:'Magic Tattoos', desc:'You gain the magic tattoos granted by this subclass, placed anywhere on your body and unaffected by damage or injury; they can look like brands, scars, birthmarks, scales, or any other marking. Tattoo save DCs equal 8 + WIS + PB, and WIS is your spellcasting ability for tattoo spells. On finishing a Long Rest you can reshape one tattoo, swapping its option for another on the same list.' },
      { name:'Beast Tattoos', desc:"You gain two animal tattoos of your choice. <em>Bat</em>: Dancing Lights, plus Blindsight out to 10 ft · <em>Butterfly</em>: Light, and you may use DEX instead of STR for a High Jump's height · <em>Crane</em>: Guidance, and missing with a Flurry of Blows attack gives Advantage on your next attack roll against that creature before the end of your next turn · <em>Horse</em>: Message, and spending 1 Focus Point on Step of the Wind raises your Speed by 10 ft until your next turn · <em>Tortoise</em>: Spare the Dying, and spending 1 Focus Point on Patient Defense gives +1 AC until your next turn." }
    ],
    6:[
      { name:'Celestial Tattoo', desc:'You gain one more tattoo depicting a celestial phenomenon, letting you spend 1 Focus Point to roll your Martial Arts die and add it to a check. <em>Comet</em>: the WIS check of the Search action · <em>Eclipse</em>: the DEX (Stealth) check of the Hide action · <em>Sunburst</em>: the INT check of the Study action.' }
    ],
    11:[
      { name:'Nature Tattoo', desc:'You gain one more tattoo depicting a natural feature, granting Resistance to a damage type you choose: <em>Sea Storm</em> — Cold, Lightning, or Thunder · <em>Volcano</em> — Acid, Fire, or Poison. You can change the chosen type whenever you finish a Short or Long Rest or use Uncanny Metabolism.' }
    ],
    17:[
      { name:'Monster Tattoo', desc:'You gain a tattoo of a mighty creature. <em>Beholder</em>: at the start of your turn spend 1 Focus Point for a hovering Fly Speed equal to your Speed for 10 minutes, and as a Magic action spend 1 Focus Point to fire four rays at targets within 120 ft, each a ranged spell attack (WIS) dealing 1 Martial Arts die + WIS Force damage · <em>Chromatic Dragon</em>: on the Attack action, spend 1 Focus Point to replace one attack with a 30-ft Cone of Acid, Cold, Fire, Lightning, or Poison — DEX save for 2 Martial Arts dice + WIS damage, half on a success · <em>Displacer Beast</em>: when you spend a Focus Point on Flurry of Blows or Step of the Wind, spend 1 more to cast Mirror Image as part of that Bonus Action · <em>Troll</em>: while Bloodied with at least 1 HP you regain 5 + WIS HP at the start of each of your turns, and severed body parts regrow after a Short or Long Rest.' }
    ],
  },
  'Warrior of Intoxication': {
    3:[
      { name:'Bonus Proficiencies', desc:"Gain proficiency in Performance — or, if you already have it, in one skill of your choice from the level 1 Monk list — and proficiency with Brewer's Supplies if you lack it." },
      { name:'Drunken Technique', desc:"Whenever you use Flurry of Blows, your Speed increases by 10 ft until the end of the current turn and your movement during that time doesn't provoke Opportunity Attacks." }
    ],
    6:[
      { name:'Tipsy Sway', desc:'<em>Leap to Your Feet</em>: while Prone, you can stand up by spending only 5 ft of movement rather than half your Speed. <em>Redirect Attack</em>: Reaction when a creature misses you with a melee attack roll — spend 1 Focus Point to make that attack hit one creature of your choice other than the attacker that you can see within 5 ft of yourself.' },
      { name:'Mystic Brew', desc:"On finishing a Short or Long Rest while holding Brewer's Supplies, magically produce one beverage: <em>Cinnamon Dragon</em>, <em>Heavenly Spirit</em>, or <em>Refreshing Dip</em>. Only you benefit; spend 1 minute drinking a pint to gain its effect for 1 hour, or 8 hours if you expend 1 Focus Point when creating it, and any leftover vanishes at your next rest. <em>Cinnamon Dragon</em>: Magic action to exhale toxic flames in a 30-ft Cone — DEX save (DC 8 + WIS + PB) or take Fire damage equal to four rolls of your Martial Arts die and be Poisoned until the end of its next turn, half damage only on a success. <em>Heavenly Spirit</em>: Resistance to Psychic and Radiant damage. <em>Refreshing Dip</em>: whenever you regain HP, regain extra HP equal to one roll of your Martial Arts die." }
    ],
    11:[
      { name:'Master Brewer', desc:"Two more options are added to Mystic Brew. <em>Blue Lightning</em>: whenever you take a Reaction that isn't an Opportunity Attack or casting a spell, make one Unarmed Strike as part of that Reaction. <em>Drunkard's Luck</em>: you gain Heroic Inspiration if you don't have it, and you can give yourself Heroic Inspiration when you roll Initiative without it." }
    ],
    17:[
      { name:'Intoxicated Frenzy', desc:'When you use Flurry of Blows, you can make up to three additional Unarmed Strikes with it — six in total — provided each strike targets a different creature this turn.' }
    ],
  },
  'Warrior of the Mystic Arts': {
    3:[
      { name:'Spellcasting', desc:'Third-caster progression on the Sorcerer list, using WIS as your spellcasting ability and an Arcane Focus as your Spellcasting Focus. You know two cantrips at <strong>3</strong> and a third at <strong>10</strong>, and you start with three prepared level 1 spells, rising to 13 prepared spells at level 20. Slots reach level 2 at <strong>7</strong>, level 3 at <strong>13</strong>, and level 4 at <strong>19</strong>. Each Monk level you can swap one cantrip and one prepared spell.' }
    ],
    6:[
      { name:"Mystic Focus", desc:"Expend a spell slot to regain Focus Points equal to its level (no action required). When you finish a Short Rest or use Uncanny Metabolism, you can spend unexpended Focus Points to recover one spell slot — level 1: 2 points · level 2: 3 points, from Monk 7 · level 3: 5 points, from Monk 13 · level 4: 6 points, from Monk 19." },
      { name:"Mystic Fighting Style", desc:"When you take the Attack action on your turn, you can replace one Unarmed Strike with one of your Sorcerer cantrips that has a casting time of an action." }
    ],
    11:[
      { name:'Focused Strike', desc:'When you use Stunning Strike, whether the target succeeds or fails on the saving throw, it has Disadvantage on saving throws against your spells until the start of your next turn.' }
    ],
    17:[
      { name:"Improved Mystic Fighting Style", desc:"When you use Flurry of Blows, you can replace two of the Unarmed Strikes with one of your level 1 or 2 Sorcerer spells that has a casting time of an action, cast as part of the same Bonus Action." }
    ],
  },
  'Warrior of Venom': {
    3:[
      { name:'Envenom Weapon', desc:"At the start of your turn, expend 1 Focus Point to coat one Monk weapon you're holding with a toxin drawn from your blood, choosing its effect as you apply it. The toxin lasts 1 minute or until a creature takes damage from the weapon. <em>Slowing Toxin</em>: until the start of your next turn the target's Speed is halved, it can't take Reactions, and it can take either an action or a Bonus Action on its turn, not both. <em>Venom</em>: the target takes Poison damage equal to two rolls of your Martial Arts die." },
      { name:'Potent Arsenal', desc:"You gain a Poisoner's Kit and proficiency with it, and you can craft a Basic Poison in 1 day (8 hours of work). Whenever you deal Poison damage with a Monk feature or a Monk weapon, you can change that damage type to Acid." }
    ],
    6:[
      { name:'Toxic Touch', desc:"Magic action, 1 Focus Point: a creature you touch makes a CON save or has the Poisoned condition for 1 minute, affected by one option of your choice. <em>Intoxicant</em>: it is also Charmed for the duration or until you or an ally damages it. <em>Sedative</em>: it falls asleep and is Unconscious until another creature uses an action to shake it awake. <em>Truth Serum</em>: it can't knowingly tell a lie." }
    ],
    11:[
      { name:'Toxin Refiner', desc:"Your body filters poison: you gain Immunity to Poison damage. Whenever you are subjected to Poison damage, both Envenom Weapon options deal extra Poison damage equal to one roll of your Martial Arts die — you can't gain this benefit again until the end of your next turn. Whenever you ingest a poison, you regain HP equal to one roll of your Martial Arts die." },
      { name:'Toxic Blood', desc:'Whenever a creature hits you with a melee attack roll, the attacker takes 1d6 Poison damage. While you are Bloodied, it instead takes Poison damage equal to one roll of your Martial Arts die.' }
    ],
    17:[
      { name:'Hallucinogenic Breath', desc:'When you take the Attack action, you can expend 2 Focus Points and replace one attack with an exhalation of hallucinogenic vapors at one creature you can see within 30 ft. It makes a CON save, taking Poison damage equal to three rolls of your Martial Arts die and gaining the Frightened condition for 1 minute or until it takes damage (half damage only on a success). While Frightened this way, it must take the Dash action and move away from you by the safest route each turn unless there is nowhere to move.' }
    ],
  },
  "Warrior of Mystic Brews": {
    3:[
      { name:"Bonus Proficiencies", desc:"Proficiency in Performance; if you already have it, pick one skill from the Monk's level 1 list instead. Also proficiency with Brewer's Supplies, if you lack it." },
      { name:"Drunken Technique", desc:"Each time you spend a Focus Point on Patient Defense: +10 ft Speed until the end of the current turn, and one Unarmed Strike right after that Bonus Action." }
    ],
    6:[
      { name:"Tipsy Sway", desc:"<em>Leap to Your Feet</em>: standing up from Prone costs only 5 ft of movement. <em>Redirect Attack</em>: Reaction + 1 Focus Point after an enemy's melee attack roll misses you: that attack hits a creature of your choice you can see within 5 ft of you (not the attacker)." },
      { name:"Mystic Brew", desc:"When a Short or Long Rest ends and you hold Brewer's Supplies, you can have them produce one magical beverage, picked from Cinnamon Dragon, Heavenly Spirit or Refreshing Dip: 1 pint, in a bottle or flask you hold or carry, otherwise it spills and vanishes. Any left over vanishes when you finish a Short or Long Rest. Only you benefit, and only once the full pint is drunk (1 minute); the effect then lasts 1 hour, ending early if you drink another magical beverage. <em>Enhancing a Magical Beverage</em>: spend 1 Focus Point at creation to extend the duration to 8 hours. <em>Cinnamon Dragon</em>: Magic action: exhale a 30-ft Cone; each creature in it makes a DEX save (DC 8 + WIS + PB); on a fail, Fire damage equal to 4 rolls of your Martial Arts die and Poisoned until the end of its next turn; on a success, half damage only. <em>Heavenly Spirit</em>: Resistance to two of Cold, Necrotic, Psychic, Radiant (your choice). <em>Refreshing Dip</em>: pool of dice matching your Martial Arts die, maximum WIS modifier + half Monk level (round down); when you regain HP, spend and roll one die to regain that many additional HP." }
    ],
    11:[
      { name:"Wizened Brewer", desc:"Three more Mystic Brew options. <em>Blue Lightning</em>: any Reaction other than an Opportunity Attack or casting a spell also lets you make one Unarmed Strike as part of it. <em>Drunkard's Luck</em>: gain Heroic Inspiration if you lack it, and you can grant it to yourself on making an ability check or save while lacking it. <em>Stumbling Monk</em>: any Bonus Action that isn't Patient Defense lets you also use Patient Defense right after it." }
    ],
    17:[
      { name:"Master Brewer", desc:"Each beverage you create with Mystic Brew can combine two different options; drinking it grants both effects for the duration." },
      { name:"Intoxicated Frenzy", desc:"Right after Patient Defense, you can move up to your Speed; entering any space within 5 ft of a creature on that move allows an Unarmed Strike against it (once per creature per turn). Hit: DEX save or Prone." }
    ],
  },
},

'Paladin': {
  'Oath of the Ancients': {
    3:[
      { name:"Oath of the Ancients Spells", desc:"Always prepared — <strong>3</strong>: Ensnaring Strike, Speak with Animals · <strong>5</strong>: Misty Step, Moonbeam · <strong>9</strong>: Plant Growth, Protection from Energy · <strong>13</strong>: Ice Storm, Stoneskin · <strong>17</strong>: Commune with Nature, Tree Stride." },
      { name:"Nature's Wrath", desc:"Magic action, one use of Channel Divinity: creatures of your choice you can see within 15 ft make a STR save or are Restrained by spectral vines for 1 minute, repeating the save at the end of each of their turns." }
    ],
    7:[
      { name:"Aura of Warding", desc:"You and your allies have Resistance to Necrotic, Psychic and Radiant damage while in your Aura of Protection." }
    ],
    15:[
      { name:"Undying Sentinel", desc:"When you drop to 0 HP without being killed outright, you can drop to 1 HP instead and regain HP equal to three times your Paladin level. Once per Long Rest. You also can't be aged magically, and you stop visibly aging." }
    ],
    20:[
      { name:"Elder Champion", desc:"Bonus Action: for 1 minute, your Aura of Protection gains the following. <em>Diminish Defiance</em>: enemies in it have Disadvantage on saves against your spells and Channel Divinity. <em>Regeneration</em>: you regain 10 HP at the start of each of your turns. <em>Swift Spells</em>: your spells with a casting time of an action can be cast as a Bonus Action. Once per Long Rest, or expend a level 5 spell slot to restore it." }
    ],
  },
  'Oath of Devotion': {
    3:[
      { name:"Oath of Devotion Spells", desc:"Always prepared — <strong>3</strong>: Protection from Evil and Good, Shield of Faith · <strong>5</strong>: Aid, Zone of Truth · <strong>9</strong>: Beacon of Hope, Dispel Magic · <strong>13</strong>: Freedom of Movement, Guardian of Faith · <strong>17</strong>: Commune, Flame Strike." },
      { name:"Sacred Weapon", desc:"When you take the Attack action, expend one use of Channel Divinity to imbue a Melee weapon you hold for 10 minutes: add your CHA modifier (minimum +1) to its attack rolls, and its hits can deal Radiant damage instead of their normal type. It sheds Bright Light 20 ft and Dim Light 20 ft more. It ends if you stop carrying the weapon or use this again." }
    ],
    7:[
      { name:"Aura of Devotion", desc:"You and your allies have Immunity to the Charmed condition while in your Aura of Protection; an ally already Charmed is unaffected by it while there." }
    ],
    15:[
      { name:"Smite of Protection", desc:"Whenever you cast Divine Smite, you and your allies have Half Cover while in your Aura of Protection, until the start of your next turn." }
    ],
    20:[
      { name:"Holy Nimbus", desc:"Bonus Action: for 10 minutes, your Aura of Protection gains the following. <em>Holy Ward</em>: Advantage on saves forced on you by Fiends and Undead. <em>Radiant Damage</em>: an enemy starting its turn in it takes CHA + PB Radiant damage. <em>Sunlight</em>: it is filled with sunlight. Once per Long Rest, or expend a level 5 spell slot to restore it." }
    ],
  },
  'Oath of Glory': {
    3:[
      { name:"Oath of Glory Spells", desc:"Always prepared — <strong>3</strong>: Guiding Bolt, Heroism · <strong>5</strong>: Enhance Ability, Magic Weapon · <strong>9</strong>: Haste, Protection from Energy · <strong>13</strong>: Compulsion, Freedom of Movement · <strong>17</strong>: Legend Lore, Yolande's Regal Presence." },
      { name:"Inspiring Smite", desc:"Right after you cast Divine Smite, expend one use of Channel Divinity to share out 2d8 + your Paladin level Temporary HP among creatures of your choice within 30 ft, you included." },
      { name:"Peerless Athlete", desc:"Bonus Action, one use of Channel Divinity: for 1 hour, Advantage on Strength (Athletics) and Dexterity (Acrobatics) checks, and your Long and High Jumps gain 10 ft." }
    ],
    7:[
      { name:"Aura of Alacrity", desc:"Your Speed increases by 10 ft. An ally that enters your Aura of Protection for the first time on a turn or starts its turn there gains +10 ft Speed until the end of its next turn." }
    ],
    15:[
      { name:"Glorious Defense", desc:"Reaction when you or a creature you can see within 10 ft is hit by an attack roll: add your CHA modifier (minimum +1) to the target's AC against it. If the attack misses, you can make one weapon attack against the attacker if it is within range. Uses equal to your CHA modifier (minimum 1) per Long Rest." }
    ],
    20:[
      { name:"Living Legend", desc:"Bonus Action, for 10 minutes. <em>Charismatic</em>: Advantage on all Charisma checks. <em>Saving Throw Reroll</em>: Reaction to reroll a failed save; you must use the new roll. <em>Unerring Strike</em>: once on each of your turns, a weapon attack that misses hits instead. Once per Long Rest, or expend a level 5 spell slot to restore it." }
    ],
  },
  'Oath of Vengeance': {
    3:[
      { name:"Oath of Vengeance Spells", desc:"Always prepared — <strong>3</strong>: Bane, Hunter's Mark · <strong>5</strong>: Hold Person, Misty Step · <strong>9</strong>: Haste, Protection from Energy · <strong>13</strong>: Banishment, Dimension Door · <strong>17</strong>: Hold Monster, Scrying." },
      { name:"Vow of Enmity", desc:"When you take the Attack action, expend one use of Channel Divinity: you have Advantage on attack rolls against one creature you can see within 30 ft for 1 minute. If it drops to 0 HP first, you can move the vow to another creature within 30 ft (no action required)." }
    ],
    7:[
      { name:"Relentless Avenger", desc:"When you hit with an Opportunity Attack, you can reduce the creature's Speed to 0 until the end of the turn, then move up to half your Speed as part of the same Reaction without provoking Opportunity Attacks." }
    ],
    15:[
      { name:"Soul of Vengeance", desc:"Reaction right after a creature under your Vow of Enmity hits or misses with an attack roll: make a melee attack against it if it is within range." }
    ],
    20:[
      { name:"Avenging Angel", desc:"Bonus Action, for 10 minutes. <em>Flight</em>: Fly Speed of 60 ft, and you can hover. <em>Frightful Aura</em>: an enemy starting its turn in your Aura of Protection makes a WIS save or is Frightened for 1 minute or until it takes damage; attack rolls against it have Advantage. Once per Long Rest, or expend a level 5 spell slot to restore it." }
    ],
  },
  'Oath of the Noble Genies': {
    3:[
      { name:"Genie Spells", desc:"Always prepared — <strong>3</strong>: Chromatic Orb, Elementalism, Thunderous Smite · <strong>5</strong>: Mirror Image, Phantasmal Force · <strong>9</strong>: Fly, Gaseous Form · <strong>13</strong>: Conjure Minor Elementals, Summon Elemental · <strong>17</strong>: Banishing Smite, Contact Other Plane." },
      { name:"Elemental Smite", desc:"Right after you cast Divine Smite, expend one use of Channel Divinity for one effect. <em>Dao's Crush</em>: the target is Grappled (escape DC = your spell save DC), and Restrained while Grappled. <em>Djinni's Escape</em>: teleport up to 30 ft; until the end of your next turn, Resistance to Bludgeoning, Piercing and Slashing, and Immunity to Grappled, Prone and Restrained. <em>Efreeti's Fury</em>: the target and another creature you can see within 30 ft of you each take 2d4 Fire damage. <em>Marid's Surge</em>: the target and creatures you choose in a 10-ft Emanation from you make a STR save or are pushed 15 ft and knocked Prone." },
      { name:"Genie's Splendor", desc:"Without armor, your base AC is 10 + DEX + CHA; a Shield is allowed. You also gain proficiency in Acrobatics, Intimidation, Performance or Persuasion." }
    ],
    7:[
      { name:"Aura of Elemental Shielding", desc:"You and your allies have Resistance to one type while in your Aura of Protection: Acid, Cold, Fire, Lightning or Thunder. You can change it at the start of each of your turns (no action required)." }
    ],
    15:[
      { name:"Elemental Rebuke", desc:"Reaction when an attack roll hits you: halve its damage against you, and the attacker makes a DEX save, taking 2d10 + CHA Acid, Cold, Fire, Lightning or Thunder damage, or half on a success. Uses equal to your CHA modifier (minimum 1) per Long Rest." }
    ],
    20:[
      { name:"Noble Scion", desc:"Bonus Action, for 10 minutes. <em>Flight</em>: Fly Speed of 60 ft, and you can hover. <em>Minor Wish</em>: Reaction when you or an ally in your Aura of Protection fails a D20 Test, turn it into a success. Once per Long Rest, or expend a level 5 spell slot to restore it." }
    ],
  },


  /* ── Unearthed Arcana ── */
  'Oath of the Spellguard': {
    3:[
      { name:'Guardian Bond', desc:'Magic action, one Channel Divinity use: forge a bond with a willing creature within 5 ft for 1 hour, ending early if you fall Unconscious, if you end it, or if you forge a new one. While the bonded creature is within your reach and is hit by an attack roll, Reaction: add your CHA modifier (minimum +1) to its AC, possibly turning the hit into a miss.' },
      { name:'Oath of the Spellguard Spells', desc:"Always prepared — <strong>3</strong>: Detect Magic, Shield · <strong>5</strong>: See Invisibility, Silence · <strong>9</strong>: Counterspell, Dispel Magic · <strong>13</strong>: Freedom of Movement, Otiluke's Resilient Sphere · <strong>17</strong>: Circle of Power, Hallow." },
      { name:'Spellguard Strike', desc:'Reaction when you see a creature within your reach cast a spell with Verbal, Somatic, or Material components: make one melee attack against it with a weapon or an Unarmed Strike.' }
    ],
    7:[
      { name:'Aura of Concentration', desc:'You and your allies in your Aura of Protection have Advantage on CON saves to maintain Concentration.' }
    ],
    15:[
      { name:'Spell-Breaking Blade', desc:"Immediately after your Spellguard Strike hits, you can cast Counterspell as part of the same Reaction. A slot spent on that Counterspell isn't expended if the spell fails to stop a spell." }
    ],
    20:[
      { name:'Eternal Spellguard', desc:'Bonus Action: empower your Aura of Protection for 1 minute or until you end it (no action required), once per Long Rest or by expending a level 5 spell slot. <em>Bodyguard</em>: your Guardian Bond target has Resistance to all damage while in the aura · <em>Protection from Magic</em>: you and your allies in the aura have Advantage on saves against spells · <em>Spell Ward</em>: spell attack rolls against you and your allies in the aura have Disadvantage.' }
    ],
  },
  'Oathbreaker': {
    3:[
      { name:'Conjure Undead', desc:'Bonus Action, one use of Channel Divinity: summon Skeletons or Zombies (your choice) equal to half your CHA modifier, rounded up, minimum one, in unoccupied spaces within 30 ft. They serve as allies for 1 minute before dissolving into ash, share your Initiative but act right after your turn, and obey your verbal commands — otherwise they Dodge and move to avoid danger.' },
      { name:'Dreadful Aspect', desc:'Immediately after you cast Divine Smite, expend one use of Channel Divinity: each creature of your choice in a 30-ft Emanation makes a WIS save or has the Frightened condition for 1 minute, repeating the save at the end of each of its turns.' },
      { name:'Oathbreaker Spells', desc:'Always prepared — <strong>3</strong>: Hellish Rebuke, Witch Bolt · <strong>5</strong>: Crown of Madness, Darkness · <strong>9</strong>: Fear, Summon Undead · <strong>13</strong>: Blight, Phantasmal Killer · <strong>17</strong>: Contagion, Steel Wind Strike.' }
    ],
    7:[
      { name:'Aura of Hate', desc:'When you — or any allied Fiend or Undead in your Aura of Protection — hits a creature with a melee attack, that attack deals extra Necrotic damage equal to your CHA modifier.' }
    ],
    15:[
      { name:'Supernatural Resistance', desc:'You gain Resistance to Bludgeoning, Piercing, and Slashing damage.' }
    ],
    20:[
      { name:'Dread Lord', desc:'Bonus Action: imbue your Aura of Protection with unholy gloom for 10 minutes or until you end it (no action required). <em>Darkness</em>: magical Darkness fills the aura, and you and your allies inside can see through it. <em>Fear</em>: a Frightened creature that starts its turn in the aura takes 4d10 Psychic damage. <em>Shadow Strike</em>: Bonus Action for a melee spell attack against one creature in the aura, dealing 3d10 + CHA Necrotic damage on a hit. Recharges on a Long Rest, or by expending a level 5 spell slot.' }
    ],
  },
  "Oath of the Ebon Blade": {
    1:[
      { name:"Death Coil", desc:"Replaces Lay on Hands. Creature type: Undead. Pool of d8s: 1 + CHA modifier dice (minimum 1 die), all regained on a Long Rest. Bonus Action: pick a creature you can see within 60 ft and spend up to CHA modifier dice (minimum 1); it makes a CON save. Roll the spent dice: Necrotic damage equal to the total on a failure, half on a success. You can instead have an Undead target regain HP equal to the total.", remplace:"Lay on Hands" }
    ],
    2:[
      { name:"Runic Smite", desc:"Replaces Paladin's Smite. Rune Strike is always prepared; one free cast without a spell slot per Long Rest.", remplace:"Paladin's Smite" }
    ],
    3:[
      { name:"Oath of the Ebon Blade Spells", desc:"Always prepared — <strong>3</strong>: Death Grip · <strong>5</strong>: Death and Decay · <strong>9</strong>: Summon Undead · <strong>13</strong>: Freedom of Movement · <strong>17</strong>: Circle of Power. Also prepared, by the rune on your weapon (if any): <em>Blood</em> — <strong>3</strong>: Vampiric Blood · <strong>5</strong>: Spiritual Weapon · <strong>9</strong>: Leeching Strike · <strong>13</strong>: Evard's Black Tentacles · <strong>17</strong>: Bonestorm. <em>Frost</em> — <strong>3</strong>: Chains of Ice · <strong>5</strong>: Frostscythe · <strong>9</strong>: Remorseless Winter · <strong>13</strong>: Ice Storm · <strong>17</strong>: Cone of Cold. <em>Unholy</em> — <strong>3</strong>: Scourge Strike · <strong>5</strong>: Ray of Enfeeblement · <strong>9</strong>: Bestow Curse · <strong>13</strong>: Blight · <strong>17</strong>: Contagion." },
      { name:"Runeforging", desc:"On finishing a Long Rest, inscribe one rune on a melee weapon in hand or move your rune to another weapon; each time you gain a level you can swap it for a different rune. <em>Blood</em>: Temporary HP = CHA modifier + Paladin level on inscribing and on each Long Rest finished with the rune in place; the same amount each time you drop an enemy to 0 HP while wielding the weapon. <em>Frost</em>: while wielding the weapon, your weapon attacks, Paladin spells and Paladin features ignore Cold Resistance, and a hit with the Light property's extra attack adds 1d4 Cold damage. <em>Unholy</em>: while wielding the weapon, your weapon attacks, Paladin spells and Paladin features ignore Necrotic Resistance; if the weapon is Heavy, your first hit with it each turn adds Necrotic damage = CHA modifier (minimum 1)." },
      { name:"Runic Power", desc:"Right after casting Rune Strike, you can spend one Channel Divinity use for an effect set by your weapon's rune. <em>Blood</em>: regain HP equal to the Necrotic damage that Rune Strike dealt. <em>Frost</em>: the Rune Strike target and each enemy in a 10-ft Emanation from it take 2d6 Cold damage. <em>Unholy</em>: the target is cursed until the end of your next turn; its next save subtracts 1d6, then the curse ends." }
    ],
    5:[
      { name:"Faithful Steed", desc:"Adds to the Paladin's Faithful Steed: the Otherworldly Steed from your Find Steed can be Undead. As Undead, its Otherworldly Slam deals Necrotic damage and it has a Bonus Action, <em>Ghostly Stride</em> (Undead only, recharges after a Long Rest): for the turn, steed and rider can pass through creatures and objects, treating them as Difficult Terrain; each takes 5 (1d10) Force damage on ending its turn inside an object." }
    ],
    7:[
      { name:"Aura of Deathly Endurance", desc:"Resistance to Cold, Necrotic and Psychic damage for you and allies inside your Aura of Protection." }
    ],
    11:[
      { name:"Runic Strikes", desc:"Replaces Radiant Strikes. Any attack-roll hit with a Melee weapon or Unarmed Strike adds 1d8 Necrotic damage.", remplace:"Radiant Strikes" }
    ],
    14:[
      { name:"Improved Death Coil", desc:"Replaces Restoring Touch. When Death Coil deals damage, the target also takes Necrotic damage equal to CHA modifier (minimum 1), whether it fails or succeeds on the save. When it heals an Undead, add your Paladin level to the HP regained.", remplace:"Restoring Touch" }
    ],
    15:[
      { name:"Runic Mastery", desc:"Invoke your weapon's rune, once per Long Rest. <em>Blood</em>: Reaction when a creature you can see within 10 ft is hit by another creature's attack roll: cut the damage it takes by your Paladin level, then lose HP equal to your Paladin level. <em>Frost</em>: when taking the Attack action on your turn, swap one attack for a 30-ft Cone of frost; each creature in it makes a DEX save vs your spell save DC, 8d6 Cold damage on a failure, half on a success. <em>Unholy</em>: on casting Summon Undead, you can drop its Concentration; duration becomes 1 minute for that casting, the Undead Spirit arrives with Temporary HP = Paladin level + CHA modifier, and the first time each turn it hits a creature it deals extra Necrotic damage = half your Paladin level (round up)." }
    ],
    20:[
      { name:"Aspect of the Horsemen", desc:"Bonus Action: the benefits below apply for 10 minutes; you can end them early (no action required). Once per Long Rest, or restored by expending a level 5 spell slot (no action required). <em>Generate Runic Power</em>: spend a level 4 spell slot (no action required) to regain one Runic Mastery use. <em>Runeforging</em>: Runic Power and Runic Mastery can use any rune's effect, whichever rune your weapon bears." }
    ],
  },
  "Oath of the Holy": {
    3:[
      { name:"Oath of the Holy Spells", desc:"Always prepared — <strong>3</strong>: Cure Wounds, Healing Word · <strong>5</strong>: Lesser Restoration, Prayer of Healing · <strong>9</strong>: Dispel Magic, Mass Healing Word · <strong>13</strong>: Aura of Life, Death Ward · <strong>17</strong>: Greater Restoration, Mass Cure Wounds." },
      { name:"Beacon of Light", desc:"Magic action, expend one Channel Divinity use: mark one ally within 60 ft for 1 minute. During that time, whenever a spell of yours or your Lay on Hands heals a creature other than that ally, the ally regains HP equal to half the amount healed." }
    ],
    7:[
      { name:"Lightbringer's Aura", desc:"When your spell or Lay on Hands restores HP to a Bloodied creature inside your Aura of Protection, it regains 1d6 extra HP." }
    ],
    15:[
      { name:"Infusion of Light", desc:"When you cast a spell that deals Radiant damage, your Lay on Hands pool regains HP equal to the total rolled for that Radiant damage, up to a maximum of 5 × your Paladin level." }
    ],
    20:[
      { name:"Holy Deliverance", desc:"Bonus Action: empower your Aura of Protection for 10 minutes, or until you end it (no action required). <em>Healing Power</em>: an ally that starts its turn Bloodied in the aura regains HP equal to your CHA modifier + PB. <em>Sunlight</em>: the whole aura is sunlight (Bright Light). Once per Long Rest, or restored by expending a level 5 spell slot (no action required)." }
    ],
  },
},

/* ── Psion (Unearthed Arcana — playtest) ──
   Metamorph, Psykinetic et Telepath suivent « Psion Update » (oct. 2025).
   Le Psi Warper n'y est pas réimprimé : le document dit qu'il a si bien
   marqué au sondage qu'il n'a pas besoin d'un second passage. Sa version de
   mai 2025 reste donc valide, on la garde telle quelle. */
'Psion': {
  'Metamorph': {
    3:[
      { name:'Metamorph Spells', desc:'Always prepared — <strong>3</strong>: Alter Self, Cure Wounds, Inflict Wounds, Lesser Restoration · <strong>5</strong>: Aura of Vitality, Haste · <strong>7</strong>: Polymorph, Stoneskin · <strong>9</strong>: Contagion, Mass Cure Wounds.' },
      { name:'Mutable Form', desc:'Bonus action, expend one Psionic Energy Die: roll it and gain Temporary HP equal to the roll + your INT modifier (minimum 1). For 1 minute you also gain +5 ft reach, +5 ft Speed, and your Touch-range spells with a casting time of an action reach 10 ft.' },
      { name:'Organic Weapons', desc:'Magic action (or as part of the Attack action, before the roll): reshape a free hand into an organic weapon. It keeps that form until you change it, fall Unconscious, or revert it. Use INT for attack and damage. <em>Bone Blade</em>: Simple melee, Finesse, 1d8 Piercing — Advantage if a non-Incapacitated ally is within 5 ft of the target. <em>Flesh Maul</em>: Simple melee, 1d10 Bludgeoning — the target has Disadvantage on its next STR or CON save. <em>Viscera Launcher</em>: Simple ranged 30/90, 1d6 Acid — +1d6 Acid once per turn on a hit.' }
    ],
    6:[
      { name:'Extra Attack', desc:'Attack twice on the Attack action. You can replace one attack with a Psion cantrip that has a casting time of an action.' },
      { name:'Flesh Weaver', desc:'When you use Mutable Form, expend an additional Psionic Energy Die to gain, while it lasts: <em>Organic Defense</em> (+2 AC) and <em>Empowered Healing</em> (when a spell you cast with a slot restores HP, expend one die and add its roll to the HP regained).' }
    ],
    10:[{ name:'Improved Mutable Form', desc:'Mutable Form lasts 10 minutes and grants one benefit of your choice until it ends: <em>Stony Epidermis</em> (Advantage on CON saves to keep Concentration, plus Resistance to a damage type of your choice), <em>Superior Stride</em> (while unarmoured: Dash as a Bonus Action, and Climb and Swim Speed equal to your Speed), or <em>Unnatural Flexibility</em> (+1 AC, move through spaces as narrow as 1 inch, and spend 5 ft of movement to escape nonmagical restraints or end the Grappled condition).' }],
    14:[{ name:'Life-Bending Weapons', desc:'On a hit with your Organic Weapon, roll one Psionic Energy Die and deal that much extra Necrotic damage — this roll does not expend the die. Alternatively, expend one die: the target takes that much extra Necrotic damage and each creature of your choice in a 30-ft Emanation regains HP equal to the roll + your INT modifier. Once per turn.' }],
  },
  /* Psi Warper — version « The Psion » (mai 2025), non réimprimée dans la
     mise à jour : le document indique qu'elle n'a pas besoin d'un autre test. */
  'Psi Warper': {
    3:[
      { name:'Psi Warper Spells', desc:'Always prepared as you gain levels: Jump, Longstrider · Misty Step, Shatter · Blink, Thunder Step · Dimension Door · Far Step.' },
      { name:'Teleportation', desc:'Cast Misty Step without a spell slot once per Long Rest — or restore that use by expending one Psionic Energy Die (no action required).' },
      { name:'Warp Propel', desc:'When a target fails its save against your Telekinetic Propel, you can teleport it (instead of pushing) to an unoccupied space you can see within 30 ft, horizontal to you.' }
    ],
    6:[
      { name:'Warp Space', desc:'When you cast Shatter, expend one Psionic Energy Die to widen the Sphere to a 20-ft radius.' },
      { name:'Teleporter Combat', desc:'Right after casting Misty Step, you can cast a Psion cantrip with a casting time of an action as part of that Bonus Action.' }
    ],
    10:[{ name:'Duplicitous Target', desc:'Reaction when a creature you can see attacks you: expend a Psionic Energy Die and swap places with a willing, non-Incapacitated creature within 30 ft. That creature becomes the target of the attack.' }],
    14:[{ name:'Mass Teleportation', desc:'Magic action, expend four Psionic Energy Dice: teleport up to your INT modifier of Huge or smaller creatures within 30 ft to spaces you can see within 150 ft. An unwilling creature is unaffected on a successful WIS save.' }],
  },
  'Psykinetic': {
    3:[
      { name:'Psykinetic Spells', desc:'Always prepared — <strong>3</strong>: Cloud of Daggers, Levitate, Shield, Thunderwave · <strong>5</strong>: Slow, Telekinetic Crush · <strong>7</strong>: Otiluke\'s Resilient Sphere, Stone Shape · <strong>9</strong>: Telekinesis, Wall of Force.' },
      { name:'Stronger Telekinesis', desc:'When you cast Mage Hand, its range increases by 30 ft and the spectral hand can carry up to 20 pounds.' },
      { name:'Telekinetic Techniques', desc:'When you use Telekinetic Propel you can roll 1d4 and use that number instead of expending a Psionic Energy Die. When the target fails its save, add one effect: <em>Boost</em> (its Speed +10 ft until the start of your next turn), <em>Disorient</em> (no Opportunity Attacks until the start of its next turn), or <em>Telekinetic Bolt</em> (Force damage equal to the number rolled on the Psionic Energy Die).' }
    ],
    6:[
      { name:'Destructive Trance', desc:'At the start of your turn, expend one Psionic Energy Die: for 10 minutes you gain a Fly Speed of 20 ft and can hover, and when you cast a Psion spell with a spell slot you can roll a Psionic Energy Die and add it to one damage roll of that spell — that roll does not expend the die.' },
      { name:'Rebounding Field', desc:'When you cast Shield in response to being hit and the attack misses, expend one Psionic Energy Die: the attacker makes a DEX save, taking Force damage equal to a die roll + your INT modifier (half as much on a success). You gain Temporary HP equal to the damage dealt, whether the save succeeds or fails.' }
    ],
    10:[{ name:'Enhanced Telekinetic Crush', desc:'When you cast Telekinetic Crush, expend one Psionic Energy Die: the target\'s Speed is halved until the start of your next turn whether it saves or not, and you add the die\'s roll to one damage roll of the spell.' }],
    14:[{ name:'Heightened Telekinesis', desc:'Cast Telekinesis without a spell slot by expending four Psionic Energy Dice instead. Cast that way, you can drop Concentration — the duration becomes 1 minute — and you can target Gargantuan creatures and objects.' }],
  },
  'Telepath': {
    3:[
      { name:'Telepath Spells', desc:'Always prepared — <strong>3</strong>: Bane, Command, Detect Thoughts, Mind Spike · <strong>5</strong>: Counterspell, Slow · <strong>7</strong>: Compulsion, Confusion · <strong>9</strong>: Modify Memory, Yolande\'s Regal Presence.' },
      { name:'Mind Infiltrator', desc:'When you cast Detect Thoughts, expend one Psionic Energy Die so the spell needs no components and no Concentration. With its Read Thoughts effect, a target that fails its WIS save doesn\'t notice you probing its mind.' },
      { name:'Telepathic Distraction', desc:'Reaction when a creature you can see within range of your telepathy hits with an attack roll: roll one Psionic Energy Die and subtract it from the attack roll, possibly turning the hit into a miss. The die is expended only if the attack then misses.' }
    ],
    6:[
      { name:'Bulwark Mind', desc:'At the start of your turn, expend one Psionic Energy Die: for 10 minutes you have Resistance to Psychic damage, and you add a roll of your Psionic Energy Die to every INT, WIS and CHA saving throw — that roll does not expend the die. Unusable while you have the Incapacitated condition.' },
      { name:'Potent Thoughts', desc:'Your telepathy reaches 60 ft, and you add your INT modifier to the damage of any Psion cantrip.' }
    ],
    10:[{ name:'Telepathic Bolstering', desc:'Reaction when you, or a creature you can see within range of your telepathy, fails an ability check or misses an attack: expend one Psionic Energy Die and add its roll to the d20. The die is expended only if the check then succeeds or the attack hits.' }],
    14:[{ name:'Scramble Minds', desc:'Cast Confusion without a spell slot by expending four Psionic Energy Dice instead. Cast that way, the Sphere\'s radius becomes 30 ft and one creature you can see in the area automatically succeeds on its save. While the spell lasts, you choose each affected creature\'s behaviour from the table instead of it rolling.' }],
  },
},

'Ranger': {
  'Beast Master': {
    3:[
      { name:"Primal Companion", desc:"You summon a primal beast: Beast of the Land, Sea or Sky. It acts on your turn, moving and using its Reaction on its own, but only takes the Dodge action unless you command it with a Bonus Action, or sacrifice one attack of your Attack action for its Beast's Strike. AC 13 + WIS, your PB on its checks and saves, your spell attack modifier to hit. If it died within the last hour, a Magic action, a touch and a spell slot revive it after 1 minute with all its HP. On a Long Rest, you can summon a different one." }
    ],
    7:[
      { name:"Exceptional Training", desc:"When a Bonus Action commands your beast to act, it can also Dash, Disengage, Dodge or Help with its own Bonus Action. Its hits can deal Force damage instead of their normal type." }
    ],
    11:[
      { name:"Bestial Fury", desc:"When you command Beast's Strike, the beast uses it twice. The first time each turn it hits a creature under your Hunter's Mark, it deals extra Force damage equal to that spell's bonus damage." }
    ],
    15:[
      { name:"Share Spells", desc:"When you cast a spell targeting yourself, it can also affect your beast if it is within 30 ft of you." }
    ],
  },
  'Fey Wanderer': {
    3:[
      { name:'Dreadful Strikes', desc:'A weapon hit can deal an extra 1d4 Psychic damage to the target, which can take this extra damage only once per turn (1d6 at Ranger level 11).' },
      { name:'Otherworldly Glamour', desc:'Add your WIS modifier (minimum +1) to every CHA check. You also gain proficiency in Deception, Performance or Persuasion.' },
      { name:'Fey Wanderer Spells', desc:'Always prepared — <strong>3</strong>: Charm Person · <strong>5</strong>: Misty Step · <strong>9</strong>: Summon Fey · <strong>13</strong>: Dimension Door · <strong>17</strong>: Mislead.' }
    ],
    7:[{ name:'Beguiling Twist', desc:'Advantage on saves to avoid or end the Charmed or Frightened condition. Reaction when you or a creature you can see within 120 ft succeeds on such a save: another creature you can see within 120 ft makes a WIS save against your spell save DC or is Charmed or Frightened for 1 minute, repeating the save at the end of each of its turns.' }],
    11:[{ name:'Fey Reinforcements', desc:'Cast Summon Fey without a Material component, and once per Long Rest without a spell slot. You can make a casting not require Concentration; it then lasts 1 minute.' }],
    15:[{ name:'Misty Wanderer', desc:'Cast Misty Step without a spell slot, WIS modifier uses (minimum once) per Long Rest. Each time you cast it, you can bring one willing creature within 5 ft, which lands within 5 ft of you.' }],
  },
  'Gloom Stalker': {
    3:[
      { name:"Dread Ambusher", desc:"<em>Ambusher's Leap</em>: +10 ft Speed on your first turn of each combat. <em>Dreadful Strike</em>: once per turn when you hit with a weapon, deal an extra 2d6 Psychic damage; uses equal to your WIS modifier (minimum 1) per Long Rest. <em>Initiative Bonus</em>: add your WIS modifier to Initiative rolls." },
      { name:"Gloom Stalker Spells", desc:"Always prepared — <strong>3</strong>: Disguise Self · <strong>5</strong>: Rope Trick · <strong>9</strong>: Fear · <strong>13</strong>: Greater Invisibility · <strong>17</strong>: Seeming." },
      { name:"Umbral Sight", desc:"Darkvision 60 ft, or +60 ft if you already have it. While entirely in Darkness, you are Invisible to any creature that relies on Darkvision to see you there." }
    ],
    7:[
      { name:"Iron Mind", desc:"You gain proficiency in WIS saving throws, or in INT or CHA saving throws if you already have it." }
    ],
    11:[
      { name:"Stalker's Flurry", desc:"Dreadful Strike deals 2d8, and adds one of these. <em>Sudden Strike</em>: another attack with the same weapon against a different creature within 5 ft of the target and within range. <em>Mass Fear</em>: the target and each creature within 10 ft of it make a WIS save or are Frightened until the start of your next turn." }
    ],
    15:[
      { name:"Shadowy Dodge", desc:"Reaction when a creature makes an attack roll against you: give it Disadvantage. Hit or miss, you can then teleport up to 30 ft to a space you can see." }
    ],
  },
  'Hunter': {
    3:[
      { name:'Hunter\'s Prey', desc:'You gain Colossus Slayer or Horde Breaker. You can swap it for the other whenever you finish a Short or Long Rest.' },
      { name:'Hunter\'s Lore', desc:'While a creature is marked by your Hunter\'s Mark, you know its Immunities, Resistances and Vulnerabilities.' }
    ],
    7:[{ name:'Defensive Tactics', desc:'You gain Escape the Horde or Multiattack Defense. You can swap it for the other whenever you finish a Short or Long Rest.' }],
    11:[{ name:'Superior Hunter\'s Prey', desc:'Once per turn when you damage a creature marked by your Hunter\'s Mark, you can also deal that spell\'s extra damage to another creature you can see within 30 ft of it.' }],
    15:[{ name:'Superior Hunter\'s Defense', desc:'Reaction when you take damage: Resistance to that damage and any other of the same type until the end of the current turn.' }],
  },
  'Winter Walker': {
    3:[
      { name:"Frigid Explorer", desc:"<em>Biting Cold</em>: your weapon attacks, Ranger spells and Ranger features ignore Resistance to Cold. <em>Frost Resistance</em>: Resistance to Cold damage. <em>Polar Strikes</em>: once per turn when you hit with a weapon, deal an extra 1d4 Cold damage (1d6 at level 11)." },
      { name:"Hunter's Rime", desc:"When you cast Hunter's Mark, you gain 1d10 + your Ranger level Temporary HP. The creature you marked can't take the Disengage action." },
      { name:"Winter Walker Spells", desc:"Always prepared — <strong>3</strong>: Ice Knife · <strong>5</strong>: Hold Person · <strong>9</strong>: Remove Curse · <strong>13</strong>: Ice Storm · <strong>17</strong>: Cone of Cold." }
    ],
    7:[
      { name:"Fortifying Soul", desc:"Magic action: creatures you can see, up to your WIS modifier (minimum 1), each regain 1d10 + your Ranger level HP and have Advantage on saves to avoid or end the Frightened condition for 1 hour. Once per Long Rest." }
    ],
    11:[
      { name:"Chilling Retribution", desc:"Reaction when a creature hits you with an attack roll: it makes a WIS save against your spell save DC or is Stunned, with a Speed of 0, until the end of your next turn. Uses equal to your WIS modifier (minimum 1) per Long Rest." }
    ],
    15:[
      { name:"Frozen Haunt", desc:"When you cast Hunter's Mark, you can take a snowy ghost form until the spell ends. <em>Frozen Soul</em>: Immunity to Cold, and creatures you choose in a 15-ft Emanation take 2d4 Cold damage when the form starts and at the start of each of your turns. <em>Partially Incorporeal</em>: Immunity to Grappled, Prone and Restrained, and you move through creatures and objects as Difficult Terrain (1d10 Force if you end your turn inside one). Once per Long Rest, or expend a level 4+ spell slot to restore it." }
    ],
  },


  /* ── Unearthed Arcana ── */
  "Hollow Warden": {
    3:[
      { name:"Hollow Warden Spells", desc:"Always prepared — <strong>3</strong>: Wrathful Smite · <strong>5</strong>: Alter Self · <strong>9</strong>: Phantom Steed · <strong>13</strong>: Dominate Beast · <strong>17</strong>: Steel Wind Strike." },
      { name:"Wrath of the Wild", desc:"Bonus Action: expend a use of Favored Enemy to transform for 1 minute, gaining all the benefits below; it ends early if you have the Incapacitated condition, die, or end it (no action required). <em>Ancient Armor</em>: +1 AC, rising to +2 at Ranger level 11. <em>Prowling Retribution</em>: a creature you can see within 5 ft of you that has just damaged you or an ally provokes an Opportunity Attack from you. <em>Unnerving Aura</em>: on transforming and at the start of your later turns, creatures of your choice in a 10-ft Emanation from you make a WIS save (your spell save DC); on a failure, Frightened until the start of your next turn." }
    ],
    7:[
      { name:"Hungering Might", desc:"Bonus to CON saves equal to your WIS modifier (min +1). Once per turn while transformed by Wrath of the Wild and Bloodied, regain 1d10 + your WIS modifier HP when you hit a creature with an attack roll." }
    ],
    11:[
      { name:"Rot and Violence", desc:"Extra benefits while transformed by Wrath of the Wild. <em>Menacing Aura</em>: failing the Unnerving Aura save also blocks HP regain and Reactions until the start of your next turn. <em>Strangling Roots</em>: on a hit with a weapon attack roll, you can trigger Sap or Slow mastery alongside a different mastery property in use on that weapon." }
    ],
    15:[
      { name:"Ancient Might", desc:"<em>Ominous Strikes</em>: attack rolls that hit a Frightened creature deal extra damage equal to your WIS modifier. <em>Persistent Wrath</em>: if you drop to 0 HP while transformed by Wrath of the Wild and aren't killed outright, you can set your HP to twice your Ranger level instead; once per Long Rest, or restore the use by expending a level 4+ spell slot (no action required). <em>Timeless</em>: Immunity to Exhaustion." }
    ],
  },
  "Demon Hunter": {
    1:[
      { name:"Spellcasting", desc:"Your Ranger spells take an Arcane Focus as Spellcasting Focus (not a Druidic Focus)." }
    ],
    2:[
      { name:"Deft Explorer", desc:"Pick your Deft Explorer languages from the language tables in chapter 2 of World of Warcraft; Eredun and Nathrezim recommended." },
      { name:"Fighting Style", desc:"Choose a Fighting Style feat, the Druidic Warrior option (Player's Handbook), or <em>Void Warrior</em>: learn 2 Warlock cantrips (Chill Touch and Mind Sliver recommended), treated as Ranger spells with WIS as spellcasting ability. Can swap 1 for another Warlock cantrip on each Ranger level gained." }
    ],
    3:[
      { name:"Demon Hunter Spells", desc:"Always prepared (the All spell plus one column of your choice: Devourer, Havoc, or Vengeance) — <strong>3</strong>: All: Throw Glaive; Devourer: Consume Soul; Havoc: Fel Rush; Vengeance: Infernal Strike · <strong>5</strong>: All: Sigil of Flame; Devourer: Misty Step; Havoc: Eye Beam; Vengeance: Fiery Brand · <strong>9</strong>: All: Metamorphosis; Devourer: Soul Reap; Havoc: Blink; Vengeance: Demon Spikes · <strong>13</strong>: All: Chaos Nova; Devourer: Collapsing Star; Havoc: Fire Shield; Vengeance: Banishment · <strong>17</strong>: All: Destructive Wave; Devourer: Steel Wind Strike; Havoc: Conjure Volley; Vengeance: Sigil of Chains." },
      { name:"Soul Fragments", desc:"Each Long Rest grants soul fragments equal to your WIS modifier (minimum 1), or WIS + 1 from Ranger level 13 and WIS + 2 from level 17. Each is a Tiny crystal object that disintegrates at your next Long Rest; if you end up more than 30 ft from one, it instantly teleports onto your person. Save DC for fragment effects = your Ranger spell save DC. <em>Double Jump</em>: expend 1 to cast Feather Fall or Jump with no spell slot. <em>Soul Cleave</em>: once on each of your turns when you take the Attack action, expend 1 to replace one attack; each creature in a 10-ft Emanation from you makes a DEX save, and on a failure it takes 1d12 + WIS Psychic damage and you regain HP equal to your WIS modifier. <em>Regaining Soul Fragments</em>: Reaction when an enemy you can see dies within 30 ft of you: regain 1 expended fragment." },
      { name:"Spectral Sight", desc:"Blindsight 10 ft." }
    ],
    7:[
      { name:"Torment", desc:"Creatures marked by your Hunter's Mark have Disadvantage on attack rolls against anyone but you. Once per turn when you hit a marked creature with a weapon or Ranger spell attack roll, choose one: <em>Aura of Pain</em>: it subtracts 1d4 from its next save made before the end of your next turn. <em>Chaos Strike</em>: it takes an extra 1d8 Fire damage." }
    ],
    11:[
      { name:"Illidari Knowledge", desc:"Two new Soul Fragments uses. <em>Disrupt</em>: expend 2 to cast Counterspell when its trigger occurs, using your spellcasting ability. <em>Warglaive Mastery</em>: Bonus Action, expend 1 to cast Throw Glaive with no spell slot." }
    ],
    15:[
      { name:"Soul Shatter", desc:"Soul Cleave damage becomes 2d12 + WIS. When you roll Initiative with no soul fragments, regain 1." }
    ],
    18:[
      { name:"Improved Spectral Sight", desc:"Replaces Feral Senses. Truesight 30 ft.", remplace:"Feral Senses" }
    ],
  },
},

'Rogue': {
  'Arcane Trickster': {
    3:[
      { name:"Spellcasting", desc:"You cast Wizard spells with INT, using an Arcane Focus. Three cantrips: Mage Hand and two others, one more at level 10. Three prepared level 1 spells at first, rising to 13 at level 20, from any school; slots reach level 2 at 7, level 3 at 13 and level 4 at 19. Each Rogue level gained lets you swap one cantrip (not Mage Hand) and one prepared spell." },
      { name:"Mage Hand Legerdemain", desc:"You know Mage Hand. You can cast it as a Bonus Action and make the hand Invisible. You control it as a Bonus Action, and can make Dexterity (Sleight of Hand) checks through it." }
    ],
    9:[
      { name:"Magical Ambush", desc:"If you are Invisible when you cast a spell on a creature, it has Disadvantage on any save it makes against the spell on that turn." }
    ],
    13:[
      { name:"Versatile Trickster", desc:"When you use the Trip option of Cunning Strike on a creature, you can also use it on another creature within 5 ft of your Mage Hand." }
    ],
    17:[
      { name:"Spell Thief", desc:"Reaction right after a creature casts a spell that targets you or includes you in its area: it makes an INT save against your spell save DC. On a failure, the spell has no effect on you, and if it is level 1+ and of a level you can cast, you have it prepared for 8 hours and the creature can't cast it meanwhile. Once per Long Rest after a successful theft." }
    ],
  },
  'Assassin': {
    3:[
      { name:"Assassinate", desc:"<em>Initiative</em>: Advantage on Initiative rolls. <em>Surprising Strikes</em>: during the first round of combat, Advantage on attack rolls against creatures that haven't taken a turn yet, and your Sneak Attack deals extra damage equal to your Rogue level, of the weapon's type." },
      { name:"Assassin's Tools", desc:"You gain a Disguise Kit and a Poisoner's Kit, and proficiency with both." }
    ],
    9:[
      { name:"Infiltration Expertise", desc:"<em>Masterful Mimicry</em>: after studying someone for 1 hour, you can imitate their speech, handwriting or both without error. <em>Roving Aim</em>: Steady Aim no longer reduces your Speed to 0." }
    ],
    13:[
      { name:"Envenom Weapons", desc:"When a target fails its save against the Poison option of your Cunning Strike, it also takes 2d6 Poison damage, which ignores Resistance." }
    ],
    17:[
      { name:"Death Strike", desc:"When you hit with your Sneak Attack during the first round of combat, the target makes a CON save (DC 8 + DEX + PB) or the attack's damage is doubled against it." }
    ],
  },
  'Soulknife': {
    3:[
      { name:"Psionic Power", desc:"Psionic Energy Dice: <strong>4d6</strong> at level 3, 6d8 at 5, 8d8 at 9, 8d10 at 11, 10d10 at 13, 12d12 at 17. Regain one on a Short Rest, all on a Long Rest. <em>Psi-Bolstered Knack</em>: when you fail an ability check with a skill or tool you are proficient with, add a die; it is expended only if the check then succeeds. <em>Psychic Whispers</em>: Magic action, telepathy within 1 mile with up to PB creatures you can see, for as many hours as a die roll." },
      { name:"Psychic Blades", desc:"When you take the Attack action or make an Opportunity Attack, you can manifest a blade in a free hand: Simple Melee, 1d6 Psychic + the ability modifier used, Finesse, Thrown (60/120 ft), Vex mastery, which doesn't count against your Weapon Mastery. After attacking with it on your turn, a Bonus Action gives a second blade attack dealing 1d4 instead, if your other hand is free." }
    ],
    9:[
      { name:"Soul Blades", desc:"<em>Homing Strikes</em>: when a Psychic Blade attack misses, add a Psionic Energy Die to the roll; it is expended only if the attack then hits. <em>Psychic Teleportation</em>: Bonus Action, expend a die and teleport to a space you can see up to 10 × the roll in feet away." }
    ],
    13:[
      { name:"Psychic Veil", desc:"Magic action: you are Invisible for 1 hour, ending early when you deal damage or force a saving throw. Once per Long Rest, or expend a Psionic Energy Die to restore it." }
    ],
    17:[
      { name:"Rend Mind", desc:"When Psychic Blades deal Sneak Attack damage, the target makes a WIS save (DC 8 + DEX + PB) or is Stunned for 1 minute, repeating the save at the end of each of its turns. Once per Long Rest, or expend three Psionic Energy Dice to restore it." }
    ],
  },
  "Swashbuckler": {
    3:[
      { name:"Fancy Footwork", desc:"Melee attack roll on your turn: no Opportunity Attacks against you from that target until the turn ends." },
      { name:"Rakish Audacity", desc:"When rolling Initiative, you can add your CHA modifier. Sneak Attack also works without Advantage if the target is the only creature within 5 ft of you and you lack Disadvantage on the attack roll; other Sneak Attack rules still apply." }
    ],
    9:[
      { name:"Panache", desc:"New Cunning Strike options. <em>Goad</em> (Cost: 1d6): WIS save or, until the end of its next turn, against anyone but you the target has Disadvantage on attack rolls and can't make Opportunity Attacks. <em>Awe</em> (Cost: 3d6): creatures you choose within 30 ft of you make a WIS save or are Charmed until your next turn ends." }
    ],
    13:[
      { name:"Dashing Strikes", desc:"New Cunning Strike options. <em>Invigorate</em> (Cost: 2d6): pick a creature you can see within 30 ft; until the end of its next turn, it can add 1d6 to each attack roll and save it makes. <em>Parrying Stance</em> (Cost: 2d6): roll 1d6 and add the result to your AC until the start of your next turn." }
    ],
    17:[
      { name:"Master Duelist", desc:"Right after using Sneak Attack, you can attack that target again if it is the only creature within 5 ft of you." }
    ],
  },
  'Thief': {
    3:[
      { name:"Fast Hands", desc:"Bonus Action: make a Dexterity (Sleight of Hand) check to pick a lock, disarm a trap with Thieves' Tools or pick a pocket; or take the Utilize action; or take the Magic action to use a magic item that requires it." },
      { name:"Second-Story Work", desc:"You gain a Climb Speed equal to your Speed, and can use DEX instead of STR for your jump distance." }
    ],
    9:[
      { name:"Supreme Sneak", desc:"New Cunning Strike option. <em>Stealth Attack</em> (cost 1d6): if you are Invisible from the Hide action, this attack doesn't end it, provided you end the turn behind Three-Quarters or Total Cover." }
    ],
    13:[
      { name:"Use Magic Device", desc:"<em>Attunement</em>: up to four magic items at once. <em>Charges</em>: when you use a property that expends charges, roll 1d6; on a 6, none are expended. <em>Scrolls</em>: you can use any Spell Scroll, with INT. Above level 1, make an Intelligence (Arcana) check (DC 10 + the spell's level); on a failure, the scroll disintegrates." }
    ],
    17:[
      { name:"Thief's Reflexes", desc:"You take two turns during the first round of any combat: one at your Initiative, one at your Initiative minus 10." }
    ],
  },
  'Scion of the Three': {
    3:[
      { name:"Bloodthirst", desc:"Reaction when an enemy you can see within 30 ft takes damage and is left Bloodied but alive: teleport to a space within 5 ft of it and make one melee attack. Uses equal to your INT modifier (minimum 1) per Long Rest." },
      { name:"Dread Allegiance", desc:"Serve Bane, Bhaal or Myrkul, a choice you can change on each Long Rest. Each gives a Resistance and a cantrip cast with INT: Bane, Psychic and Minor Illusion; Bhaal, Poison and Blade Ward; Myrkul, Necrotic and Chill Touch." }
    ],
    9:[
      { name:"Strike Fear", desc:"New Cunning Strike option. <em>Terrify</em> (cost 1d6): the target makes a WIS save or is Frightened for 1 minute, repeating the save at the end of each of its turns. You have Advantage on attack rolls against it meanwhile." }
    ],
    13:[
      { name:"Aura of Malevolence", desc:"When you teleport with Bloodthirst, creatures of your choice within 10 ft of the space you left or of your destination take damage equal to your INT modifier, of the type tied to your Dread Allegiance. It ignores Resistance." }
    ],
    17:[
      { name:"Dread Incarnate", desc:"<em>Cutthroat</em>: regain one use of Bloodthirst on a Short Rest. <em>Murderous Intent</em>: treat any 1 or 2 on your Sneak Attack dice as a 3." }
    ],
  },


  /* ── Unearthed Arcana ── */
  'House Agent': {
    3:[
      { name:'House Insignia', desc:"You carry a magical brooch or coin bearing your sponsor's heraldry and can cast spells with it, using CHA as your spellcasting ability. You learn the Friends cantrip and can cast Find Familiar as a Ritual, choosing the Spider form — your sponsor supplies the Material component for the first casting. Once you cast a spell with the insignia, you can't cast that spell again until you finish a Long Rest. If you lose the insignia, your house delivers a replacement when you next finish a Long Rest." },
      { name:'Insignia Spells', desc:'Learned at the listed Rogue levels — <strong>3</strong>: Charm Person · <strong>5</strong>: Suggestion · <strong>9</strong>: Hypnotic Pattern.' },
      { name:'Charming Presence', desc:'You can take the Influence action as a Bonus Action. You also gain proficiency in one skill of your choice: <em>Deception</em> · <em>Intimidation</em> · <em>Performance</em> · <em>Persuasion</em>.' }
    ],
    9:[
      { name:'Backstab', desc:'You have Advantage on attack rolls against creatures within 5 ft of you that are Friendly to you or have the Charmed condition. New Cunning Strike option — <em>Stunning Betrayal</em> (Cost: 4d6): if the target was Friendly or Charmed when you hit it, it has the Stunned condition until the start of your next turn.' }
    ],
    13:[
      { name:'Infiltration Partner', desc:'The familiar you have through Find Familiar gains Darkvision with a range of 120 ft and Truesight with a range of 30 ft. When you cast Find Familiar, or finish a Short or Long Rest while you have a familiar, you can grant it Temporary HP equal to your Rogue level.' },
      { name:'Silver Tongue', desc:"A creature's Hostile attitude no longer imposes Disadvantage on your CHA checks to influence that creature." }
    ],
    17:[
      { name:'Subtle Manipulator', desc:"New Cunning Strike option — <em>Confound</em> (5d6): the target makes a WIS save against your spellcasting DC or has the Charmed condition for 1 minute, repeating the save whenever it takes damage. You can also cast Friends as a Bonus Action, and its target no longer automatically succeeds on the save for being a non-Humanoid or for fighting you. Finally, when a spell of yours that Charmed a target ends, the target doesn't know you Charmed it." }
    ],
  },
  'Magic Stealer': {
    3:[
      { name:'Empower Sneak Attack', desc:"Reaction when a creature you can see within 30 ft casts a level 1+ spell: absorb its energy. Until the end of your next turn, your next Sneak Attack hit deals extra Force damage, rolling a number of d6s equal to the spell's level. You have INT modifier uses (minimum 1), regained on a Long Rest." },
      { name:'Drain Magic', desc:'Magic action: touch a willing creature and end one ongoing level 1 or 2 spell on it; it immediately recovers one expended spell slot of level 2 or lower (its choice). Once per Short or Long Rest.' }
    ],
    9:[
      { name:'Magical Sabotage', desc:"New Cunning Strike options. <em>Spell Susceptibility</em> (2d6): the target has Disadvantage on its next save against a spell, until the start of your next turn · <em>Disrupt Spell</em> (3d6): until the start of your next turn, each spell the target casts requires an INT save or it dissipates with no effect and the action, Bonus Action, or Reaction is wasted — a slot spent on it isn't expended · <em>Steal Resistance</em> (2d6): name a damage type; if the target has Resistance to it, it loses that Resistance and you gain it until the start of your next turn." }
    ],
    13:[
      { name:'Occult Shroud', desc:'Whenever you finish a Long Rest, you can cast Nondetection using INT as your spellcasting ability, targeting only yourself, with the duration increased to 24 hours.' },
      { name:'Improved Drain Magic', desc:'Drain Magic becomes a Bonus Action, can end an ongoing spell of level 1, 2, or 3 on the target, and lets the target recover an expended spell slot of level 3 or lower (its choice).' }
    ],
    17:[
      { name:'Eldritch Implosion', desc:'When you use Empower Sneak Attack, you can force the caster to make a CON save (DC 8 + your DEX modifier + PB). On a failure, the spell dissipates with no effect and the target has the Stunned condition until the start of its next turn.' }
    ],
  },
  "Phantom": {
    3:[
      { name:"Wails from the Grave", desc:"Right after you deal Sneak Attack damage on your turn, pick a second creature you can see within 30 ft of the first; it takes Necrotic damage equal to a roll of half the Sneak Attack dice for your level (round up). Uses equal to your DEX modifier (minimum once), all regained on a Long Rest." },
      { name:"Whispers of the Dead", desc:"On finishing a Short or Long Rest, you can gain one skill or tool proficiency you lack. It lasts until you use this feature again to pick a different one." }
    ],
    9:[
      { name:"Tokens of the Departed", desc:"You gain two soul trinkets: Tiny objects, form set by the DM or rolled on the Player's Handbook Trinkets table. A trinket teleports onto your person if you move more than 30 ft from it. <em>Death's Knell</em>: when you deal Sneak Attack damage on your turn, destroy one to immediately use Wails from the Grave without spending a use. <em>Life Essence</em>: while you have at least one, Advantage on Death Saving Throws and CON saves. <em>Spirit Query</em>: Magic action, destroy one to immediately cast Augury with no spell components and CON as spellcasting modifier; if you know the creature tied to the trinket, you can instead ask its spirit one question, and it appears and replies as briefly as it can in a language it spoke while alive. <em>Gaining Additional Soul Trinkets</em>: Reaction when a creature you can see within 30 ft of you dies, gain another trinket, tied to that creature, on your person. Maximum 2 at a time, 3 at Rogue level 13, 4 at level 17; gaining one while at your maximum immediately destroys an existing trinket in favor of the new one. Finishing a Long Rest with fewer than two brings you up to two." },
      { name:"Voice of Death", desc:"Cast Speak with Dead once without a spell slot or spell components, with DEX as spellcasting modifier; this casting returns on a Short or Long Rest. One of your soul trinkets can stand in for the corpse as the target; the spirit of the creature tied to it answers." }
    ],
    13:[
      { name:"Ghost Walk", desc:"Bonus Action: take a spectral form for 10 minutes or until you end it (no action required). <em>Flight</em>: Fly Speed of 10 ft, and you can hover. <em>Hazy Form</em>: attack rolls against you have Disadvantage. <em>Incorporeal Movement</em>: you pass through creatures and objects as Difficult Terrain, taking 1d10 Force damage if you end your turn inside one. Once per Long Rest, or destroy a soul trinket (no action required) to restore the use." }
    ],
    17:[
      { name:"Death's Friend", desc:"<em>Death's Lament</em>: when you use Wails from the Grave, you can deal its Necrotic damage to the first creature as well as the second. <em>Draw of Death</em>: when you roll Initiative with no soul trinkets remaining, you gain one for Tokens of the Departed." }
    ],
  },
},

'Sorcerer': {
  /* Contenu 2024, relu sur dnd2024.wikidot.com (sorcerer:*-sorcery). */
  'Draconic Sorcery': {
    3:[
      { name:'Draconic Resilience', desc:"Your Hit Point maximum increases by 3, and by 1 more whenever you gain another Sorcerer level. While you aren't wearing armor, your base AC equals 10 + your DEX and CHA modifiers." },
      { name:'Draconic Spells', desc:"Always prepared: Alter Self, Chromatic Orb, Command, Dragon's Breath (Sorcerer 3); Fear, Fly (5); Arcane Eye, Charm Monster (7); Legend Lore, Summon Dragon (9)." }
    ],
    6:[{ name:'Elemental Affinity', desc:"Choose Acid, Cold, Fire, Lightning or Poison: you have Resistance to that type, and when a spell you cast deals that type, add your CHA modifier to one damage roll of that spell." }],
    14:[{ name:'Dragon Wings', desc:"Bonus Action: draconic wings for 1 hour (dismissed freely), Fly Speed 60 ft. Once per Long Rest, or spend 3 Sorcery Points to use it again." }],
    18:[{ name:'Dragon Companion', desc:"You can cast Summon Dragon without a Material component, and once per Long Rest without a spell slot. When you cast it, you can make it not require Concentration; its duration then becomes 1 minute." }]
  },
  'Wild Magic Sorcery': {
    3:[
      { name:'Wild Magic Surge', desc:"Once per turn, right after you cast a Sorcerer spell with a spell slot, you can roll 1d20: on a 20, roll on the Wild Magic Surge table. A spell created by a surge can't be affected by Metamagic." },
      { name:'Tides of Chaos', desc:"Gain Advantage on one D20 Test before you roll. You regain the use when you cast a Sorcerer spell with a spell slot — which then automatically rolls on the Wild Magic Surge table — or when you finish a Long Rest." }
    ],
    6:[{ name:'Bend Luck', desc:"Reaction right after another creature you can see rolls the d20 for a D20 Test: spend 1 Sorcery Point, roll 1d4 and apply it as a bonus or a penalty to that roll." }],
    14:[{ name:'Controlled Chaos', desc:"Whenever you roll on the Wild Magic Surge table, you can roll twice and use either number." }],
    18:[{ name:'Tamed Surge', desc:"Right after you cast a Sorcerer spell with a spell slot, you can create any Wild Magic Surge effect except the final row instead of rolling. Once per Long Rest." }]
  },
  'Aberrant Sorcery': {
    3:[
      { name:'Psionic Spells', desc:"Always prepared: Arms of Hadar, Calm Emotions, Detect Thoughts, Dissonant Whispers, Mind Sliver (Sorcerer 3); Hunger of Hadar, Sending (5); Evard's Black Tentacles, Summon Aberration (7); Rary's Telepathic Bond, Telekinesis (9)." },
      { name:'Telepathic Speech', desc:"Bonus Action: telepathic link with a creature you can see within 30 ft, usable within CHA modifier miles (min 1), for a number of minutes equal to your Sorcerer level. You need a language in common." }
    ],
    6:[
      { name:'Psionic Sorcery', desc:"You can cast your level 1+ Psionic Spells by spending Sorcery Points equal to the spell's level instead of a slot; cast that way, they need no Verbal, Somatic or non-costly Material components." },
      { name:'Psychic Defenses', desc:"Resistance to Psychic damage, and Advantage on saving throws to avoid or end the Charmed or Frightened condition." }
    ],
    14:[{ name:'Revelation in Flesh', desc:"Bonus Action, spend 1+ Sorcery Points: for 10 minutes, one benefit per point — Swim Speed equal to twice your Speed and water breathing; Fly Speed (hover); see Invisible creatures within 60 ft; squeeze through 1-inch spaces and slip nonmagical restraints." }],
    18:[{ name:'Warping Implosion', desc:"Magic action: teleport up to 120 ft. Each creature within 30 ft of the space you left makes a STR save: 3d10 Force and pulled toward that space on a failure, half damage on a success. Once per Long Rest, or 5 Sorcery Points." }]
  },
  'Clockwork Sorcery': {
    3:[
      { name:'Clockwork Spells', desc:"Always prepared: Aid, Alarm, Lesser Restoration, Protection from Evil and Good (Sorcerer 3); Dispel Magic, Protection from Energy (5); Freedom of Movement, Summon Construct (7); Greater Restoration, Wall of Force (9)." },
      { name:'Restore Balance', desc:"Reaction when a creature you can see within 60 ft is about to roll a d20 with Advantage or Disadvantage: it rolls with neither. Uses equal to your CHA modifier (min 1) per Long Rest." }
    ],
    6:[{ name:'Bastion of Law', desc:"Magic action, spend 1 to 5 Sorcery Points: a ward of that many d8s on you or a creature within 30 ft. When the warded creature takes damage, it can roll some of those dice and reduce the damage by the total. Lasts until your next Long Rest or until you use this again." }],
    14:[{ name:'Trance of Order', desc:"Bonus Action, for 1 minute: attack rolls against you can't have Advantage, and on your D20 Tests you can treat a roll of 9 or lower as a 10. Once per Long Rest, or 5 Sorcery Points." }],
    18:[{ name:'Clockwork Cavalcade', desc:"Magic action, 30-ft Cube from you: restore up to 100 HP divided among creatures of your choice, repair damaged objects, and end every spell of level 6 or lower on creatures and objects of your choice. Once per Long Rest, or 7 Sorcery Points." }]
  },
  'Spellfire Sorcery': {
    3:[
      { name:"Spellfire Burst", desc:"Once per turn when you spend at least 1 Sorcery Point as part of a Magic action or a Bonus Action on your turn, choose one effect. <em>Bolstering Flames</em>: you or a creature you can see within 30 ft gains 1d4 + CHA Temporary HP. <em>Radiant Fire</em>: a creature you can see within 30 ft takes 1d4 Fire or Radiant damage." },
      { name:"Spellfire Spells", desc:"Always prepared — <strong>3</strong>: Cure Wounds, Guiding Bolt, Lesser Restoration, Scorching Ray · <strong>5</strong>: Aura of Vitality, Dispel Magic · <strong>7</strong>: Fire Shield, Wall of Fire · <strong>9</strong>: Greater Restoration, Flame Strike." }
    ],
    6:[
      { name:"Absorb Spells", desc:"You always have Counterspell prepared. When a target fails its save against your Counterspell, you regain 1d4 Sorcery Points." }
    ],
    14:[
      { name:"Honed Spellfire", desc:"Bolstering Flames adds your Sorcerer level to the Temporary HP, and Radiant Fire deals 1d8." }
    ],
    18:[
      { name:"Crown of Spellfire", desc:"When you use Innate Sorcery, you can add these for as long as it is active. <em>Burning Life Force</em>: once per turn when an attack roll hits you, expend Hit Point Dice (up to your CHA modifier, minimum 1) and reduce the damage by their total. <em>Flight</em>: Fly Speed of 60 ft, and you can hover. <em>Spell Avoidance</em>: against spells and magical effects that allow a save for half damage, you take none on a success and half on a failure, unless Incapacitated. Once per Long Rest, or spend 5 Sorcery Points to restore it." }
    ],
  },


  /* ── Unearthed Arcana ── */
  'Ancestral Sorcery': {
    3:[
      { name:"Ancestor's Lore", desc:'Add your CHA modifier (minimum +1) to every INT check you make. You also gain proficiency in one skill of your choice among Arcana, History, Investigation, Nature, or Religion.' },
      { name:'Ancestral Spells', desc:"Always prepared — <strong>3</strong>: Command, Guidance, Locate Object, Protection from Evil and Good, Resistance, Spiritual Weapon · <strong>5</strong>: Magic Circle, Spirit Guardians · <strong>7</strong>: Divination, Locate Creature · <strong>9</strong>: Legend Lore, Yolande's Regal Presence." },
      { name:'Visage of the Ancestor', desc:'Choose the form your ancestor takes, whether its likeness in life or a symbolic creature. While your Innate Sorcery is active, that form appears as a spectral haze around you and you have Advantage on any ability check made as part of the Influence action.' }
    ],
    6:[
      { name:'Superior Spell Disruption', desc:'You always have Counterspell and Dispel Magic prepared. While your Innate Sorcery is active, you can cast each of them without expending a spell slot: Counterspell then gives the target Disadvantage on its CON save, and Dispel Magic gives you Advantage on your checks to end ongoing spells. Once you cast one of them this way, you need a Long Rest before casting that spell this way again.' }
    ],
    14:[
      { name:'Ancestral Majesty', desc:'While your Innate Sorcery is active, a magical aura fills a 5-ft Emanation around you. When a creature you can see enters the Emanation or ends its turn there, you can force it to make a CHA save; on a failure it has the Prone condition or the Frightened condition until the end of your next turn (your choice). A creature makes this save only once per turn.' },
      { name:'Steady Spellcaster', desc:"Taking damage can't break your Concentration on Sorcerer spells." }
    ],
    18:[
      { name:"Ancestor's Ward", desc:'While your Innate Sorcery is active, you have Advantage on saves against spells. Once during a use of Innate Sorcery, when you fail a save against a spell, you can choose to succeed instead.' }
    ],
  },
  'Defiled Sorcery': {
    3:[
      { name:'Defile and Empower', desc:"Once per turn when you roll damage for a spell cast with a spell slot, roll unexpended Hit Point Dice up to half the slot's level (round up, min one die) and add the total to one damage roll; those dice are expended. <em>Life Steal</em>: instead target a creature you can see within 30 ft — it makes a CON save vs your spell save DC (creatures Immune to Exhaustion succeed automatically), and on a failure you roll and expend its Hit Point Dice instead, up to half the slot's level (round down, min one die). Once a creature fails that save, Life Steal is unavailable until a Long Rest unless you spend 3 Sorcery Points (no action required)." },
      { name:'Defiler Spells', desc:'Always prepared — <strong>3</strong>: Blindness/Deafness, Inflict Wounds, Ray of Enfeeblement, Ray of Sickness · <strong>5</strong>: Bestow Curse, Vampiric Touch · <strong>7</strong>: Blight, Hallucinatory Terrain · <strong>9</strong>: Antilife Shell, Contagion.' }
    ],
    6:[
      { name:'Corrupted Caster', desc:"<em>Defiler's Ward</em>: when you take a Bonus Action to turn Sorcery Points into a spell slot, gain Temp HP equal to the total of d6s rolled equal to the slot's level; while you have Temp HP, a creature that hits you with a melee attack roll takes Necrotic or Poison damage (your choice) equal to your CHA modifier. <em>Strengthened Rot</em>: damage from your Sorcerer spells and features ignores Resistance to Necrotic and Poison damage." }
    ],
    14:[
      { name:'Withering Aura', desc:"While your Innate Sorcery is active, a 15-ft Emanation of defiling magic surrounds you. <em>Defiling Shroud</em>: when an enemy in the aura hits you with an attack roll, reduce that attack's total damage by your CHA modifier. <em>Essence Siphon</em>: when an enemy dies in the aura, regain 1d4 Sorcery Points — only once until you use Innate Sorcery again." }
    ],
    18:[
      { name:'Superior Defiler', desc:"<em>Fouled Soul</em>: you have Immunity to the Poisoned and Exhaustion conditions. <em>Furthered Defilement</em>: your Withering Aura grows to a 30-ft Emanation, and enemies can't regain Hit Points while inside it." }
    ],
  },
  'Demonic Sorcery': {
    3:[
      { name:'Abyssal Rupture', desc:'When you use Innate Sorcery, you tear open a 10-ft-radius Sphere of Abyssal energy centered on a point you can see within 30 ft. On activation and as a Bonus Action while Innate Sorcery is active, choose one option below; at the start of each of your turns you can move the Sphere to another point you can see within 30 ft. <em>Demonic Lash</em>: melee spell attack against a target within 5 ft of the rupture — on a hit, 1d8 Slashing damage, and a Large or smaller target can be pulled up to 10 ft toward the center. <em>Terrifying Screams</em>: each creature in the rupture makes a WIS save against your spell save DC or takes 1d4 Psychic damage.' },
      { name:'Demonic Spells', desc:'Always prepared — <strong>3</strong>: Bane, Dissonant Whispers, Spike Growth, Web · <strong>5</strong>: Bestow Curse, Dispel Magic · <strong>7</strong>: Giant Insect, Hallucinatory Terrain · <strong>9</strong>: Contact Other Plane, Modify Memory.' }
    ],
    6:[
      { name:'Abyssal Realm', desc:"When you spend at least 1 Sorcery Point as part of a Magic action or a Bonus Action on your turn, you can flood either a 10-ft Emanation from yourself or the Sphere of your Abyssal Rupture with one layer of the Abyss (save DC equals your spell save DC). <em>Gaping Maw's Frenzy</em>: name a horizontal direction; each creature in the area that fails a CHA save must spend as much movement as possible going that way by the safest route at the start of its next turn. <em>Maze of Azzatar</em>: each creature makes an INT save, and on a failure you have the benefits of the Invisible condition against it until the start of your next turn. <em>Slime Pits' Haze</em>: each creature makes a CON save or gains your choice of the Charmed or Poisoned condition until the start of your next turn." }
    ],
    14:[
      { name:'Abyssal Conduit', desc:'<em>Rupture Expansion</em>: your Abyssal Rupture becomes a 30-ft-radius Sphere, and its area is Difficult Terrain for your enemies. <em>Fiendish Servant</em>: you always have Summon Fiend prepared, and you can cast it without Concentration — that casting lasts 1 minute and you must choose Demon. The summoned Fiend has Advantage on attack rolls while inside your Abyssal Rupture.' }
    ],
    18:[
      { name:'Abyssal Explosion', desc:"Magic action: fill a 30-ft-radius Sphere with an explosion of Abyssal energy. Each creature in it makes a CON save against your spell save DC; on a failure it takes 8d6 Force damage if it isn't a Fiend, and it has the Incapacitated condition until the start of your next turn. Once per Long Rest, unless you spend 7 Sorcery Points (no action required) to restore the use." }
    ],
  },
  'Faerzress Sorcery': {
    3:[
      { name:'Faerzress Spells', desc:'Always prepared — <strong>3</strong>: Faerie Fire, Magic Weapon, Misty Step, Witch Bolt · <strong>5</strong>: Nondetection, Sending · <strong>7</strong>: Arcane Eye, Stone Shape · <strong>9</strong>: Passwall, Scrying.' },
      { name:'Faerzress Zone', desc:'Magic action, 3 Sorcery Points: flood an area within 120 ft, no larger than a 40-ft Cube, with faerzress for 24 hours. Inside it, creatures automatically succeed on saves against Divination effects and magical sensors cannot enter, teleportation of 1 mile or more into or out of the area is blocked, and the area is lit by Dim Light in which Darkvision sees color and grants Advantage on WIS (Perception) checks relying on sight. Filling the same area every day for 365 days makes it permanent.' },
      { name:'Immunity to Faerzress', desc:'You ignore the detrimental effects of faerzress. Creatures in a faerzress area do not automatically succeed on saves against your Divination spells, and sensors created by your spells, such as Clairvoyance and Arcane Eye, can enter such an area. When you teleport yourself or others, those creatures may cross into or out of faerzress no matter the distance.' }
    ],
    6:[
      { name:'Faerzress Affinity', desc:'You gain Resistance to Lightning damage and Darkvision out to 60 ft, or +30 ft of range if you already have Darkvision, and you discern color in Darkness. You also have Advantage on WIS (Perception) checks to see in Dim Light or Darkness, and your Immunity to Faerzress extends to allies within 30 ft.' }
    ],
    14:[
      { name:'Faerzress Spell', desc:'When one or more creatures fail a save against a spell you cast, spend 1 Sorcery Point to lace one of those targets with faerzress for 1 minute: it cannot teleport, it cannot cast Divination spells, and it has Disadvantage on saves against Divination spells.' },
      { name:'Faerzress Step', desc:'You always have Teleport prepared and can cast it once without expending a spell slot, regaining that use on a Long Rest. In addition, whenever you roll on the Teleportation Outcome table, you may instead choose any outcome available for your familiarity.' }
    ],
    18:[
      { name:'Faerzress Form', desc:'When you use your Innate Sorcery, you can become pure faerzress energy for 1 minute, keeping your shape, personality, memories, speech, and game statistics; your equipment does not transform but stays usable. You gain Immunity to the Grappled, Paralyzed, Petrified, Poisoned, Prone, and Restrained conditions, Resistance to every damage type except Force and Psychic, and a Fly Speed equal to your Speed with hovering, moving through creatures and objects as Difficult Terrain but taking 1d10 Force damage if you end your turn inside an object. Once per Long Rest, or spend 7 Sorcery Points to restore the use.' }
    ],
  },
  "Shadow Sorcery": {
    3:[
      { name:"Shadow Spells", desc:"Always prepared — <strong>3</strong>: Bane, Darkness, Inflict Wounds, Pass Without Trace · <strong>5</strong>: Hunger of Hadar, Nondetection · <strong>7</strong>: Greater Invisibility, Phantasmal Killer · <strong>9</strong>: Contagion, Creation." },
      { name:"Power of Shadow", desc:"<em>Eyes of the Dark</em>: Darkvision 120 ft and Blindsight 10 ft; you also see normally through areas of Darkness created by your own spells. <em>Strength of the Grave</em>: if you would drop to 0 HP without dying outright, you can make a CHA save (DC 5 + the damage taken); on a success, your HP change to CHA modifier + Sorcerer level instead. After a success, this benefit is unavailable until you finish a Long Rest." }
    ],
    6:[
      { name:"Beasts of Ill Omen", desc:"Spend 3 Sorcery Points: cast Summon Beast as a Bonus Action with no spell slot, no Material components, and no need to have it prepared. Enemies within 5 ft of the creature have Disadvantage on saves against your spells. Each time you cast the spell, you can remove its Concentration requirement; that casting then lasts 1 minute and ends early on a recast." }
    ],
    14:[
      { name:"Shadow Walk", desc:"Bonus Action while you are in Dim Light or Darkness: teleport up to 120 ft to an unoccupied space you can see, also in Dim Light or Darkness." }
    ],
    18:[
      { name:"Umbral Form", desc:"When you use Innate Sorcery, you can take on a shadowy form for as long as Innate Sorcery stays active, or end the form sooner (no action required). <em>Incorporeal Movement</em>: you move through creatures and objects as Difficult Terrain, taking 1d10 Force damage if you end your turn inside one · <em>Shadow Resilience</em>: Resistance to all damage except Force and Radiant. Once per Long Rest, unless you spend 6 Sorcery Points (no action required) to restore the use." }
    ],
  },
},

'Warlock': {
  /* Contenu 2024, relu sur dnd2024.wikidot.com (warlock:*-patron). */
  'Archfey Patron': {
    3:[
      { name:'Archfey Spells', desc:"Always prepared: Calm Emotions, Faerie Fire, Misty Step, Phantasmal Force, Sleep (Warlock 3); Blink, Plant Growth (5); Dominate Beast, Greater Invisibility (7); Dominate Person, Seeming (9)." },
      { name:'Steps of the Fey', desc:"Cast Misty Step without a slot a number of times equal to your CHA modifier (min 1) per Long Rest. Each casting adds one effect: Refreshing Step (you or a creature within 10 ft gains 1d10 Temporary HP) or Taunting Step (creatures within 5 ft of where you left: WIS save or Disadvantage on attacks against anyone but you until your next turn)." }
    ],
    6:[{ name:'Misty Escape', desc:"You can cast Misty Step as a Reaction when you take damage. New Steps of the Fey options: Disappearing Step (Invisible until your next turn, or until you attack, deal damage or cast a spell) and Dreadful Step (creatures within 5 ft of where you left or arrive: WIS save or 2d10 Psychic)." }],
    10:[{ name:'Beguiling Defenses', desc:"Immune to the Charmed condition. Reaction right after a creature you can see hits you: halve the damage, and the attacker makes a WIS save or takes Psychic damage equal to the damage you take. Once per Long Rest, or expend a Pact Magic slot." }],
    14:[{ name:'Bewitching Magic', desc:"Right after you cast an Enchantment or Illusion spell using an action and a spell slot, you can cast Misty Step as part of the same action, without a slot." }]
  },
  'Celestial Patron': {
    3:[
      { name:'Celestial Spells', desc:"Always prepared: Aid, Cure Wounds, Guiding Bolt, Lesser Restoration, Light, Sacred Flame (Warlock 3); Daylight, Revivify (5); Guardian of Faith, Wall of Fire (7); Greater Restoration, Summon Celestial (9)." },
      { name:'Healing Light', desc:"Pool of d6s equal to 1 + your Warlock level. Bonus Action: heal yourself or a creature within 60 ft, rolling up to your CHA modifier (min 1) in dice from the pool. The pool refills on a Long Rest." }
    ],
    6:[{ name:'Radiant Soul', desc:"Resistance to Radiant damage. Once per turn, when a spell you cast deals Radiant or Fire damage, add your CHA modifier to that spell's damage against one target." }],
    10:[{ name:'Celestial Resilience', desc:"When you use Magical Cunning or finish a Short or Long Rest, gain Temporary HP equal to your Warlock level + CHA modifier; up to five creatures you can see gain half your Warlock level + CHA modifier." }],
    14:[{ name:'Searing Vengeance', desc:"When you or an ally within 60 ft is about to make a Death Saving Throw, that creature instead regains half its HP maximum and can end Prone; creatures of your choice within 30 ft of it take 2d8 + CHA modifier Radiant damage and are Blinded until the end of the turn. Once per Long Rest." }]
  },
  'Fiend Patron': {
    3:[
      { name:"Dark One's Blessing", desc:"When you reduce an enemy to 0 HP — or someone else does within 10 ft of you — gain Temporary HP equal to your CHA modifier + Warlock level (min 1)." },
      { name:'Fiend Spells', desc:"Always prepared: Burning Hands, Command, Scorching Ray, Suggestion (Warlock 3); Fireball, Stinking Cloud (5); Fire Shield, Wall of Fire (7); Geas, Insect Plague (9)." }
    ],
    6:[{ name:"Dark One's Own Luck", desc:"Add 1d10 to an ability check or saving throw, after seeing the roll but before its effects. Uses equal to your CHA modifier (min 1) per Long Rest, at most once per roll." }],
    10:[{ name:'Fiendish Resilience', desc:"When you finish a Short or Long Rest, choose a damage type other than Force: you have Resistance to it until you choose another." }],
    14:[{ name:'Hurl Through Hell', desc:"Once per turn when you hit a creature with an attack roll: CHA save or it vanishes through the Lower Planes, taking 8d10 Psychic damage (unless it is a Fiend) and Incapacitated until the end of your next turn. Once per Long Rest, or expend a Pact Magic slot." }]
  },
  'Great Old One Patron': {
    3:[
      { name:'Awakened Mind', desc:"Bonus Action: telepathic link with a creature you can see within 30 ft, usable within CHA modifier miles (min 1), for a number of minutes equal to your Warlock level. You need a language in common." },
      { name:'Great Old One Spells', desc:"Always prepared: Detect Thoughts, Dissonant Whispers, Phantasmal Force, Tasha's Hideous Laughter (Warlock 3); Clairvoyance, Hunger of Hadar (5); Confusion, Summon Aberration (7); Modify Memory, Telekinesis (9)." },
      { name:'Psychic Spells', desc:"Your Warlock spells that deal damage can deal Psychic damage instead. Your Enchantment and Illusion Warlock spells need no Verbal or Somatic components." }
    ],
    6:[{ name:'Clairvoyant Combatant', desc:"When you form an Awakened Mind link, the creature makes a WIS save: on a failure it has Disadvantage on attacks against you and you have Advantage against it while the link lasts. Once per Short or Long Rest, or expend a Pact Magic slot." }],
    10:[
      { name:'Eldritch Hex', desc:"Hex is always prepared. When you cast it, the target also has Disadvantage on saving throws of the chosen ability." },
      { name:'Thought Shield', desc:"Your thoughts can't be read unless you allow it. Resistance to Psychic damage, and a creature that deals Psychic damage to you takes the same amount." }
    ],
    14:[{ name:'Create Thrall', desc:"When you cast Summon Aberration, you can make it not require Concentration (duration 1 minute). The Aberration gains Temporary HP equal to your Warlock level + CHA modifier, and the first time each turn it hits a creature under your Hex, it deals extra Psychic damage equal to that spell's bonus damage." }]
  },

  /* ── Unearthed Arcana ── */
  'Hexblade Patron': {
    3:[
      { name:'Hexblade Spells', desc:'Always prepared — <strong>3</strong>: Arcane Vigor, Hex, Shield, Wrathful Smite · <strong>5</strong>: Bestow Curse, Conjure Barrage · <strong>7</strong>: Freedom of Movement, Staggering Smite · <strong>9</strong>: Animate Objects, Steel Wind Strike.' },
      { name:"Hexblade's Curse", desc:"Bonus Action: curse one creature you can see within 30 ft for 1 minute; it ends early if you use the feature again, dismiss it, or die. Casting a spell with a slot that curses a target can apply the curse instead of the Bonus Action, and the curse then lasts 1 minute or the spell's duration, whichever is longer. <em>Hungering Hex</em>: you regain 1d8 + CHA HP when the cursed target drops to 0 HP. <em>Accursed Shield</em>: +2 AC while wearing no armor and wielding no Shield, whenever you are within 10 ft of the cursed target. Uses equal to your CHA modifier (minimum once), all regained on a Long Rest." },
      { name:'Unyielding Will', desc:'When you succeed on a save to maintain Concentration, each creature of your choice in a 10-ft Emanation from you takes 2d6 Necrotic damage; usable again at the start of your next turn. When you fail such a save, you can choose to succeed instead and gain Temporary HP equal to 1d10 + your Warlock level, once per Long Rest.' }
    ],
    6:[
      { name:'Malign Brutality', desc:'<em>Harrowing Hex</em>: after casting a level 1+ spell with a casting time of an action, make one weapon attack as a Bonus Action. <em>Hindering Curse</em>: when you hit the cursed target with an attack roll, it has Disadvantage on its next save before the start of your next turn. <em>Inescapable Hex</em>: when the cursed target ends its turn 30 ft or further from you, you can move up to your Speed straight toward it.' }
    ],
    10:[
      { name:'Armor of Hexes', desc:"Reaction when you take damage from the target cursed by your Hexblade's Curse: reduce that damage by an amount equal to your Warlock level." }
    ],
    14:[
      { name:'Masterful Hex', desc:"<em>Accursed Critical</em>: your attack rolls against the cursed target score a Critical Hit on a 19 or 20. <em>Explosive Hex</em>: when you damage the cursed target, it and each creature of your choice in a 30-ft Emanation from it take 3d6 Necrotic, Psychic, or Radiant damage (your choice) and have their Speed reduced by 10 ft until the start of your next turn — once per Long Rest, or restored by expending a Pact Magic slot (no action required). <em>Hex Restoration</em>: regain one use of Hexblade's Curse on a Short Rest or when you use Magical Cunning." }
    ],
  },
  'Primordial Patron': {
    3:[
      { name:'Elemental Node', desc:"Choose an element, which sets the damage type of your subclass features (<em>Air</em> Thunder · <em>Earth</em> Acid · <em>Fire</em> Fire · <em>Water</em> Cold); you can change it whenever you gain a level. Magic action: create a 5-ft-radius Sphere of that element centered on a point within 60 ft, and move it up to 30 ft as a Bonus Action on later turns. A creature other than you makes a DEX save against your spell save DC — when the node appears, when it moves into its space, and when it enters the node or ends its turn there (once per turn) — taking 1d6 damage of your element's type, or half on a success. It lasts 1 minute, until you dismiss it (no action required), or until you create another node; once per Short or Long Rest, or expend a Pact Magic spell slot (no action) to restore the use. Damage rises to 2d6 at Warlock level 6 and 3d6 at level 14." },
      { name:'Elemental Spells', desc:"Always prepared, the primordial spells plus those of your chosen element — <strong>3</strong>: Chromatic Orb, Darkvision · <em>Air</em> Feather Fall, Shatter · <em>Earth</em> Entangle, Knock · <em>Fire</em> Burning Hands, Heat Metal · <em>Water</em> Alter Self, Ice Knife. <strong>5</strong>: Elemental Weapon · <em>Air</em> Fly · <em>Earth</em> Plant Growth · <em>Fire</em> Fireball · <em>Water</em> Water Walk. <strong>7</strong>: Summon Elemental (the spirit's element matches yours) · <em>Air</em> Freedom of Movement · <em>Earth</em> Vitriolic Sphere · <em>Fire</em> Wall of Fire · <em>Water</em> Control Water. <strong>9</strong>: Commune with Nature · <em>Air</em> Steel Wind Strike · <em>Earth</em> Wall of Stone · <em>Fire</em> Flame Strike · <em>Water</em> Cone of Cold." }
    ],
    6:[
      { name:'Elemental Haven', desc:'Your node shields you. <em>Elemental Protection</em>: while within your node, you gain a bonus to AC equal to your CHA modifier (minimum of 1). <em>Elemental Teleport</em>: Bonus Action to teleport into your node or the nearest unoccupied space within 5 ft of it, CHA modifier times (minimum of once) per Long Rest.' }
    ],
    10:[
      { name:'Primeval Protection', desc:"<em>Elemental Fortitude</em>: you have Resistance to your chosen element's damage type, and Immunity to it while within your Elemental Node. <em>Node Improvement</em>: your Elemental Node becomes a 10-ft-radius Sphere." }
    ],
    14:[
      { name:'Elemental Harbinger', desc:"<em>Elemental Vortex</em>: whenever you expend a Pact Magic spell slot while within your node, one creature you choose within 30 ft of the node must succeed on a STR save or be pulled up to 15 ft toward its center. <em>Node Improvement</em>: your node now lasts up to 1 hour. <em>Primordial Herald</em>: while within your node, you can cast Planar Ally without expending a spell slot by speaking your patron's name — usable again only after you finish 2d4 Long Rests." }
    ],
  },
  'Sorcerer-King Patron': {
    3:[
      { name:'Sorcerer-King Spells', desc:'Always prepared — <strong>3</strong>: Command, Compelled Duel, Hold Person, Mind Spike, Wrathful Smite · <strong>5</strong>: Fear, Sending · <strong>7</strong>: Compulsion, Staggering Smite · <strong>9</strong>: Dominate Person, Synaptic Static. <em>Psionic Casting</em>: cast spells from this table without Verbal or Material components, except Materials that are consumed or have a listed cost.' },
      { name:"Tyrant's Herald", desc:'<em>Intimidating Presence</em>: gain proficiency in Intimidation if you lack it, plus Expertise in that skill. <em>Voice of Tyranny</em>: cast Command as a Bonus Action without expending a spell slot, a number of times equal to your CHA modifier (min once), regaining all uses on a Long Rest.' }
    ],
    6:[
      { name:'Decisive Edict', desc:'When you cast a spell using a Pact Magic slot, profane power can erupt in a 30-ft Emanation from you; for each creature you can see in it, choose <em>Marshal</em>: it has Advantage on attack rolls until the end of its next turn · <em>Oppress</em>: it must succeed on a WIS save vs your spell save DC or be Frightened until the end of its next turn. Once per Short or Long Rest, and you also regain it when you use Magical Cunning.' }
    ],
    10:[
      { name:'Vindictive Rebuke', desc:'Reaction when an enemy hits you with an attack roll: it rerolls the d20 and must use the new roll. If the attack then misses, that creature takes Psychic damage equal to your Warlock level. You have CHA modifier uses (min once), regained on a Long Rest.' }
    ],
    14:[
      { name:'Absolute Tyranny', desc:"Whenever you cast Command, you can target one additional creature within the spell's range, and any creature Frightened by you automatically fails its save against your Command." }
    ],
  },
  "Undead Patron": {
    3:[
      { name:"Form of Dread", desc:"Bonus Action: take on an avatar form of your patron for 1 minute; it ends early if you have the Incapacitated condition or choose to end it (no action required). Uses equal to your CHA modifier (minimum once), all regained on a Long Rest. <em>Facsimile of Life</em>: gain Temporary HP equal to 1d10 + your Warlock level. <em>Fearless Form</em>: Immunity to the Frightened condition; transforming ends that condition if you have it. <em>Frightful Avatar</em>: once per turn on a hit with an attack roll, you can impose a WIS save against your spell save DC; on a failure the target is Frightened until the end of your next turn." },
      { name:"Undead Spells", desc:"Always prepared — <strong>3</strong>: Bane, Blindness/Deafness, Phantasmal Force, Ray of Sickness · <strong>5</strong>: Speak with Dead, Summon Undead · <strong>7</strong>: Greater Invisibility, Phantasmal Killer · <strong>9</strong>: Antilife Shell, Cloudkill." }
    ],
    6:[
      { name:"Grave Touched", desc:"<em>Arcane Necrosis</em>: Necrotic damage you deal with attacks, Warlock spells, or Warlock features ignores Resistance to it; once per turn when you cast a damaging spell, you can switch its damage type to Necrotic. <em>Dreaded Necrosis</em>: once per turn while in Form of Dread, when a hit with an attack roll deals Necrotic damage, roll one additional damage die for that Necrotic damage. <em>Undead Endurance</em>: dehydration, malnutrition, and suffocation cause you no Exhaustion levels; no sleep needed, and magic can't force you to sleep." }
    ],
    10:[
      { name:"Necrotic Husk", desc:"<em>Necrotic Resilience</em>: Resistance to Necrotic damage, which becomes Immunity while you use Form of Dread. <em>Unholy Resuscitation</em>: on dropping to 0 HP without dying outright, you can make each creature of your choice in a 30-ft Emanation from you make a CON save against your spell save DC, taking 2d10 + your CHA modifier Necrotic damage, half on a success; your HP then become twice your Warlock level and you gain 1 Exhaustion level. Once per Short or Long Rest." }
    ],
    14:[
      { name:"Superior Dread", desc:"Added benefits while you use Form of Dread. <em>Dread Resistance</em>: Resistance to Bludgeoning, Piercing, and Slashing damage. <em>Ghostly Flight</em>: Fly Speed equal to your Speed, with hovering; you can pass through creatures and objects as Difficult Terrain, but ending your turn inside one deals you 1d10 Force damage. <em>Profane Casting</em>: your Conjuration and Necromancy Warlock spells need no Verbal, Somatic, or Material components, barring costly or consumed Material components." }
    ],
  },
  'Vestige Patron': {
    3:[
      { name:'Vestige Companion', desc:"A Small Celestial, Fiend, or Undead companion (choose the type) with AC 13 + your CHA modifier, HP 4 + four times your Warlock level, Fly 30 ft (hover), and your PB added to its checks and saves. It acts on your turn but takes only the Dodge action unless you spend a Bonus Action to command it or sacrifice one of your attacks for its <em>Vestige's Strike</em> (your spell attack bonus, reach 5 ft or range 60 ft, 1d6 + 3 + CHA Fire, Necrotic, or Radiant by type). Once per day as a Bonus Action it uses <em>Divine Power</em> — <em>Cursed Invocation</em> (Undead): curse a creature within 30 ft for 1 minute, giving it Disadvantage on attacks against you and the vestige · <em>Fiendish Swap</em> (Fiend): you and the vestige teleport and swap places within 60 ft · <em>Healing Touch</em> (Celestial): a touched creature regains 2d8 + CHA HP and ends Blinded, Deafened, or Poisoned. At 0 HP it disappears until you spend 1 minute manifesting it again; a Magic action dismisses it to a pocket dimension or returns it within 30 ft, and each Long Rest you can resummon it in a new form and type." },
      { name:'Vestige Spells', desc:"Choose one Cleric Domain — <em>Life</em> · <em>Light</em> · <em>Trickery</em> · <em>War</em>. Its Domain Spells become Warlock spells for you and are always prepared once your Warlock level equals the Cleric level listed for them on that Domain's table." }
    ],
    6:[
      { name:'Vestige Power', desc:'Your Vestige Companion regains its use of Divine Power whenever you finish a Short or Long Rest, and whenever you use your Magical Cunning feature. While you are within 30 ft of the vestige, you also have Resistance to the same damage types it has.' }
    ],
    10:[
      { name:"Vestige Recovery", desc:"When your Vestige Companion would drop to 0 HP, you can take a Reaction and expend a Pact Magic spell slot to set it to its HP maximum instead. It then teleports to a space you can see within 30 ft of it. Once per Long Rest." }
    ],
    14:[
      { name:"Semblance of Life", desc:"Magic action, with the vestige within 90 ft: it shape-shifts for 1 hour into the spirit of Summon Celestial, Summon Fiend or Summon Undead, matching its type. It uses that stat block at a spell level equal to half your Warlock level (round down), but keeps its personality, Divine Power, HP and Hit Dice. It gains Temporary HP equal to the spirit's HP, and changes back when they run out. Once per Long Rest." }
    ],
  },
},

'Wizard': {
  'Abjurer': {
    3:[
      { name:'Abjuration Savant', desc:'Add two Wizard Abjuration spells of level 2 or lower to your spellbook for free, and one more Abjuration spell each time you gain access to a new level of spell slots.' },
      { name:'Arcane Ward', desc:"When you cast an Abjuration spell with a spell slot, you can raise a ward on yourself that lasts until your next Long Rest, with a HP maximum equal to twice your Wizard level + INT. It takes your damage for you — your Resistances and Vulnerabilities apply first — and once at 0 HP it stops absorbing but its magic remains. Casting an Abjuration spell with a slot restores twice the slot's level in HP; a Bonus Action spending a slot does the same. Once per Long Rest." }
    ],
    6:[
      { name:'Projected Ward', desc:"Reaction when a creature you can see within 30 ft takes damage: your Arcane Ward absorbs it instead. If that drops the ward to 0 HP, the warded creature takes what's left." }
    ],
    10:[
      { name:'Spell Breaker', desc:"You always have Counterspell and Dispel Magic prepared. You can cast Dispel Magic as a Bonus Action and add your PB to its ability check. When you cast either spell with a spell slot and it fails to stop a spell, the slot isn't expended." }
    ],
    14:[
      { name:'Spell Resistance', desc:'You have Advantage on saving throws against spells, and Resistance to the damage of spells.' }
    ],
  },
  'Diviner': {
    3:[
      { name:'Divination Savant', desc:'Add two Wizard Divination spells of level 2 or lower to your spellbook for free, and one more Divination spell each time you gain access to a new level of spell slots.' },
      { name:'Portent', desc:'When you finish a Long Rest, roll two d20s and record them. You can replace any D20 Test made by you or by a creature you can see with one of these rolls — decided before the roll, and only once per turn. Each is spent once, and unused rolls are lost at your next Long Rest.' }
    ],
    6:[
      { name:'Expert Divination', desc:'When you cast a Divination spell using a level 2+ spell slot, you regain one expended spell slot. It must be of a lower level than the one you spent, and no higher than level 5.' }
    ],
    10:[
      { name:'The Third Eye', desc:'Bonus action, once per Short or Long Rest — choose <em>Darkvision</em> (120 ft), <em>Greater Comprehension</em> (you can read any language), or <em>See Invisibility</em> (cast it without a spell slot). The benefit lasts until you start a Short or Long Rest.' }
    ],
    14:[
      { name:'Greater Portent', desc:'You roll three d20s for your Portent feature instead of two.' }
    ],
  },
  'Evoker': {
    3:[
      { name:'Evocation Savant', desc:'Add two Wizard Evocation spells of level 2 or lower to your spellbook for free, and one more Evocation spell each time you gain access to a new level of spell slots.' },
      { name:'Potent Cantrip', desc:"When you cast a damaging cantrip at a creature and miss with the attack roll, or the target succeeds on its saving throw, it still takes half the cantrip's damage — but suffers none of the cantrip's other effects." }
    ],
    6:[
      { name:'Sculpt Spells', desc:"When you cast an Evocation spell that affects other creatures you can see, choose a number of them equal to 1 + the spell's level. They automatically succeed on their saving throws against it, and take no damage where they would normally take half." }
    ],
    10:[
      { name:'Empowered Evocation', desc:'Whenever you cast a Wizard spell from the Evocation school, you can add your INT modifier to one of its damage rolls.' }
    ],
    14:[
      { name:'Overchannel', desc:'When you cast a damaging Wizard spell with a level 1–5 spell slot, you can deal maximum damage with it on that turn. The first use costs nothing; every further use before a Long Rest deals you 2d12 Necrotic per level of the slot, rising by 1d12 each time, and that damage ignores Resistance and Immunity.' }
    ],
  },
  'Illusionist': {
    3:[
      { name:'Illusion Savant', desc:'Add two Wizard Illusion spells of level 2 or lower to your spellbook for free, and one more Illusion spell each time you gain access to a new level of spell slots.' },
      { name:'Improved Illusions', desc:"You cast Illusion spells without Verbal components, and an Illusion spell of yours with a range of 10 ft or more gains 60 ft of range. You also know Minor Illusion — or another Wizard cantrip if you already know it, and it doesn't count against your total. You create both a sound and an image with a single casting of it, and you can cast it as a Bonus Action." }
    ],
    6:[
      { name:'Phantasmal Creatures', desc:"You always have Summon Beast and Summon Fey prepared. When you cast either, you can change its school to Illusion so the creature appears spectral — and you can cast that version once without a spell slot, which halves the creature's HP. Once per spell per Long Rest." }
    ],
    10:[
      { name:'Illusory Self', desc:'Reaction when a creature hits you with an attack roll: an illusory duplicate steps between you, the attack automatically misses, and the illusion dissipates. Once per Short or Long Rest — or restore the use by expending a level 2+ spell slot (no action required).' }
    ],
    14:[
      { name:'Illusory Reality', desc:'When you cast an Illusion spell with a spell slot, you can choose one inanimate, nonmagical object that is part of the illusion and make it real — a Bonus Action while the spell lasts. It stays real for 1 minute, during which it can neither deal damage nor impose conditions.' }
    ],
  },
  'Bladesinger': {
    3:[
      { name:'Bladesong', desc:"Bonus action, while you wear no armor and use no Shield: the Bladesong lasts 1 minute, ending early if you have the Incapacitated condition, don armor or a Shield, or use two hands to attack with a weapon. <em>Agility</em>: bonus to AC equal to your INT modifier (minimum +1), +10 ft Speed, and Advantage on Dexterity (Acrobatics) checks. <em>Bladework</em>: use INT for the attack and damage rolls of any weapon you're proficient with. <em>Focus</em>: add your INT modifier to CON saves made to keep Concentration. Uses = your INT modifier (minimum one), all regained on a Long Rest and one back whenever you use Arcane Recovery." },
      { name:'Training in War and Song', desc:"You gain proficiency with every Melee Martial weapon that has neither the Two-Handed nor the Heavy property, and you can use a Melee weapon you're proficient with as a Spellcasting Focus for your Wizard spells. You also gain proficiency in Acrobatics, Athletics, Performance or Persuasion." }
    ],
    6:[
      { name:'Extra Attack', desc:'You can attack twice instead of once whenever you take the Attack action. You can also cast one of your Wizard cantrips that has a casting time of an action in place of one of those attacks.' }
    ],
    10:[
      { name:'Song of Defense', desc:"Reaction when you take damage while your Bladesong is active: expend one spell slot and reduce the damage by five times the slot's level." }
    ],
    14:[
      { name:'Song of Victory', desc:'After you cast a spell that has a casting time of an action, you can make one attack with a weapon as a Bonus Action.' }
    ],
  },


  /* ── Unearthed Arcana ── */
  'Conjurer': {
    3:[
      { name:'Benign Transposition', desc:'Bonus Action: teleport up to 30 ft to an unoccupied space you can see, or swap places with a willing Medium or smaller creature in a space within range. INT modifier uses (minimum 1), regained on a Long Rest.' },
      { name:'Conjuration Savant', desc:'Add two Wizard Conjuration spells of level 2 or lower to your spellbook for free, and one more Conjuration spell each time you gain access to a new level of spell slots (of a level you have slots for).' }
    ],
    6:[
      { name:"Distant Transposition", desc:"Benign Transposition's range rises to 60 ft, and you can restore one use of it by expending a level 3+ spell slot (no action required)." },
      { name:'Durable Summons', desc:'A creature you summon or create with a Conjuration spell cast using a spell slot gains Temporary HP equal to twice your Wizard level when it appears. While it has those Temporary HP it has Resistance to every damage type except Force, Necrotic, Psychic, and Radiant.' }
    ],
    10:[
      { name:'Focused Conjuration', desc:'Taking damage can never break your Concentration on a Conjuration spell.' }
    ],
    14:[
      { name:"Splintered Summons", desc:"When you use a slot to cast a Conjuration spell that summons a spirit whose stat block is in the spell, such as Summon Aberration, you can summon two of the same kind instead of one, each with half the HP. Losing Concentration dismisses both. Once per Long Rest, or expend a level 5+ spell slot to restore it (no action required)." }
    ],
  },
  'Enchanter': {
    3:[
      { name:'Enchanting Conversationalist', desc:'Gain proficiency in <em>Deception</em>, <em>Intimidation</em>, or <em>Persuasion</em>, and add your INT modifier (minimum +1) to ability checks made with that skill.' },
      { name:'Enchantment Savant', desc:'Add two Wizard Enchantment spells of level 2 or lower to your spellbook for free, and one more Enchantment spell each time you gain access to a new level of spell slots (of a level you have slots for).' },
      { name:"Hypnotic Presence", desc:"Magic action: a creature you can see within 10 ft that can see or hear you makes a WIS save against your spell save DC or is Charmed for 1 minute, Incapacitated with a Speed of 0. It ends early if the target is more than 10 ft away, can neither see nor hear you, or takes damage. Uses equal to your INT modifier (minimum 1) per Long Rest." }
    ],
    6:[
      { name:'Split Enchantment', desc:'When you cast an Enchantment spell that targets an extra creature at higher levels, such as Charm Person, you can raise its effective level by 1. INT modifier uses, regained on a Long Rest.' }
    ],
    10:[
      { name:'Instinctive Charm', desc:"Reaction when a creature you can see within 30 ft hits you with an attack roll: it makes a WIS save against your spell save DC. On a failure the attack misses you and instead targets another creature within the attack's range (your choice if several), using the same attack roll. Once per Long Rest, or by casting an Enchantment spell with a spell slot." }
    ],
    14:[
      { name:"Alter Memories", desc:"When you use a slot to cast an Enchantment spell that imposes the Charmed condition, one of its targets stays unaware of being Charmed by you. Once before the spell ends, a Magic action forces that creature to make an INT save against your spell save DC or lose up to 1 + INT modifier hours of memories (minimum 1), never more than the spell's duration." }
    ],
  },
  'Imaskarcanist': {
    3:[
      { name:'Unlight Adept', desc:'When you cast a spell that deals Acid, Cold, Fire, Lightning, or Thunder damage, you can change that damage type to Radiant. Dim Light created by your spells is Bright Light instead.' },
      { name:'Unlight Invigoration', desc:'Bonus Action: choose a willing creature you can see within 30 ft and expend one or two of your Hit Point Dice. The target gains Temporary HP equal to the total rolled + your INT modifier, and until it has no Temporary HP left it has Advantage on STR checks and sheds Bright Light in a 10-ft radius.' }
    ],
    6:[
      { name:'Unlight Restoration', desc:'Bonus Action: choose a creature you can see within 30 ft and expend one or two of your Hit Point Dice. It regains HP equal to the total rolled and sheds Bright Light in a 10-ft radius until the end of its next turn. If you expended two dice, you may instead forgo the healing to end one condition on it: <em>Blinded</em> · <em>Deafened</em> · <em>Paralyzed</em> · <em>Poisoned</em>.' }
    ],
    10:[
      { name:'Secrets of Deep Imaskar', desc:'<em>Imaskarcana Lore</em>: attune to a magic item as a Magic action, once per Long Rest. <em>Piercing Unlight</em>: your spells ignore Resistance to Radiant damage. <em>Unlight Resilience</em>: you gain Resistance to Radiant damage. <em>Imaskar Seals</em>: Glyph of Warding is always prepared, and once per Long Rest you cast it without a slot or Material components, as if using your highest Wizard slot — any previous glyph made this way breaks, its spell ending untriggered.' }
    ],
    14:[
      { name:'Doom of Unlight', desc:'Reaction when a creature takes Radiant damage from a spell you cast: it makes a CON save against your spell save DC or is cursed. While cursed, it sheds Bright Light in a 20-ft radius, attack rolls against it have Advantage, it takes Radiant damage equal to your character level at the start of each of its turns, and it has Advantage on STR checks and melee attack rolls — hitting a creature with a melee attack lets it repeat the save to end the curse. If it drops to 0 HP it explodes: roll d8s equal to half your character level, and creatures in a 10-ft Emanation on it take that much Radiant damage. Once per Long Rest, unless you expend a level 6+ spell slot (no action required).' }
    ],
  },
  'Necromancer': {
    3:[
      { name:'Necromancy Savant', desc:'Add two Wizard Necromancy spells of level 2 or lower to your spellbook for free, and one more Necromancy spell each time you gain access to a new level of spell slots (of a level you have slots for).' },
      { name:"Necromancy Spellbook", desc:"<em>Necrotic Resistance</em>: Resistance to Necrotic damage. <em>Undead Familiar</em>: Find Familiar is in your spellbook; the familiar can be a Skeleton or a Zombie, or take a normal form with the Undead type, and you can forgo one attack of your Attack action to let it attack with its Reaction. <em>Undead Vitality</em>: when you cast a Necromancy spell with a slot, an Undead you can see within 60 ft regains HP equal to the slot's level + your Wizard level." }
    ],
    6:[
      { name:'Grave Power', desc:'While holding your spellbook: <em>Grave Resilience</em> — using Arcane Recovery lowers your Exhaustion level by 1 · <em>Overwhelming Necrosis</em> — damage from your Wizard spells and Wizard features ignores Resistance to Necrotic damage.' },
      { name:"Undead Thralls", desc:"You always have Animate Dead prepared and can cast it once per Long Rest without a slot; you can raise its effective level by 1 each time. While holding your spellbook: <em>Undead Fortitude</em>, the Undead your Necromancy spells create or summon have INT modifier + half your Wizard level more HP; <em>Withering Strike</em>, Undead you control within 60 ft deal extra Necrotic damage equal to your INT modifier (minimum 1) when they hit." }
    ],
    10:[
      { name:'Harvest Undead', desc:'Reaction right after damage leaves you Bloodied without killing you: reduce an Undead you control that you can see to 0 HP, then regain HP equal to your Wizard level.' }
    ],
    14:[
      { name:"Death's Master", desc:"While holding your spellbook. <em>Bolster Undead</em>: Bonus Action, any number of Undead you created or summoned within 60 ft gain Temporary HP equal to your Wizard level; once per Long Rest. <em>Extinguish Undead</em>: when an Undead you can see drops to 0 HP, you can make it burst. Creatures in a 10-ft Emanation make a DEX save, taking half its unexpended Hit Dice (round up, minimum 1) in d6s of Necrotic damage and losing Reactions until their next turn, or half damage only on a success. For an Undead you don't control, this costs a Reaction and a level 5+ spell slot." }
    ],
  },
  'Transmuter': {
    3:[
      { name:'Transmutation Savant', desc:'Add two Wizard Transmutation spells of level 2 or lower to your spellbook for free, and one more Transmutation spell each time you gain access to a new level of spell slots (of a level you have slots for).' },
      { name:"Transmuter's Stone", desc:'On a Long Rest, create a Tiny magic stone that lasts until you use this feature again and serves as a Spellcasting Focus for your Wizard spells. Whoever carries it gains proficiency in CON saves plus one benefit you choose: <em>Darkvision</em> 60 ft, or +60 ft to existing Darkvision · <em>Speed</em> +10 ft · <em>Resistance</em> to Acid, Cold, Fire, Lightning, Poison, or Thunder. You can change the benefit whenever you cast a Transmutation spell using a spell slot.' },
      { name:'Wondrous Alteration', desc:'You always have Alter Self prepared and can cast it once without a spell slot, regaining that use on a Long Rest. While under its effects each option gains more: <em>Aquatic Adaptation</em> — Dash as a Bonus Action while underwater · <em>Change Appearance</em> — Advantage on CHA (Deception) checks · <em>Natural Weapons</em> — your growth deals 2d6 of its damage type and you have Advantage on CON saves to maintain Concentration.' }
    ],
    6:[
      { name:"Empowered Transmutation", desc:"When you use a slot to cast a Transmutation spell that makes no attack roll and forces no saving throw, such as Fly or Magic Weapon, you can raise its effective level by 1. Uses equal to your INT modifier (minimum 1) per Long Rest." }
    ],
    10:[
      { name:'Potent Stone', desc:"Your Transmuter's Stone can carry up to two benefits, each option taken only once except Resistance, which must use different damage types; you can change either or both when you cast a Transmutation spell with a spell slot. Two new options join the list: <em>Mighty Build</em> — Advantage on STR saves and the bearer counts as one size larger for carrying capacity · <em>Tremorsense</em> — Tremorsense out to 30 ft." },
      { name:'Shape-Shifter', desc:'You always have Polymorph prepared and can cast it once without a spell slot, regaining that use on a Long Rest. When you target yourself you can modify the spell — once per Long Rest — to keep <em>Game Statistics</em> (personality, memories, speech, your INT, WIS, and CHA scores, class features, languages, and feats) and <em>Transmute Spells</em> (cast Transmutation spells while shape-shifted, except those with a costed or consumed Material component).' }
    ],
    14:[
      { name:'Master Transmuter', desc:"Magic action while carrying your Transmuter's Stone: consume its stored magic for one benefit, after which the stone crumbles to dust unless you expend a level 7+ spell slot as part of the action. <em>Major Transformation</em>: after 10 minutes of handling, turn one nonmagical object no larger than a 10-ft Cube (or eight connected 5-ft Cubes) into another of similar size and mass and equal or lesser value · <em>Panacea</em>: a creature you touch regains half its HP maximum (round down), is cured of magical contagions and curses including Attunement to a cursed item, and loses the Poisoned and Petrified conditions · <em>Restore Life</em>: cast Raise Dead without a spell slot, the stone replacing the Material components · <em>Restore Youth</em>: a willing creature you touch drops to 0 Exhaustion and permanently looks 3d10 years younger, to a minimum of young adulthood." }
    ],
  },
},

'Artificer': {
  'Alchemist': {
    3:[
      { name:"Tools of the Trade", desc:"<em>Tool Proficiency</em>: Alchemist's Supplies and the Herbalism Kit; for each one you already have, another type of Artisan's Tools. <em>Potion Crafting</em>: brewing a potion takes half the time." },
      { name:"Alchemist Spells", desc:"Always prepared — <strong>3</strong>: Healing Word, Ray of Sickness · <strong>5</strong>: Flaming Sphere, Melf's Acid Arrow · <strong>9</strong>: Gaseous Form, Mass Healing Word · <strong>13</strong>: Death Ward, Vitriolic Sphere · <strong>17</strong>: Cloudkill, Raise Dead." },
      { name:"Experimental Elixir", desc:"On a Long Rest with Alchemist's Supplies in hand, you make two elixirs (3 at level 5, 4 at 9, 5 at 15), each with a random effect; they vanish at your next Long Rest. Drinking one, or giving it to a creature within 5 ft, is a Bonus Action. Magic action and a spell slot: make one more and pick its effect. Roll 1d6 — <em>1 Healing</em>: 2d8 + INT HP (3d8 at 9, 4d8 at 15) · <em>2 Swiftness</em>: +10 ft Speed for 1 hour (15 ft, 20 ft) · <em>3 Resilience</em>: +1 AC for 10 minutes (1 hour, 8 hours) · <em>4 Boldness</em>: +1d4 to attack rolls and saves for 1 minute (10 minutes, 1 hour) · <em>5 Flight</em>: Fly Speed 10 ft for 10 minutes (20 ft, 30 ft) · <em>6</em>: you pick." }
    ],
    5:[
      { name:"Alchemical Savant", desc:"When you cast a spell using Alchemist's Supplies as the focus, add your INT modifier (minimum +1) to one roll that restores HP or deals Acid, Fire or Poison damage." }
    ],
    9:[
      { name:"Restorative Reagents", desc:"Cast Lesser Restoration without a slot or preparation, using Alchemist's Supplies as the focus. Uses equal to your INT modifier (minimum 1) per Long Rest." }
    ],
    15:[
      { name:"Chemical Mastery", desc:"<em>Alchemical Eruption</em>: once on each of your turns, an Artificer spell that deals Acid, Fire or Poison damage to a target also deals it 2d8 Force. <em>Chemical Resistance</em>: Resistance to Acid and Poison, Immunity to Poisoned. <em>Conjured Cauldron</em>: once per Long Rest, cast Tasha's Bubbling Cauldron without a slot, preparation or Material components, using Alchemist's Supplies." }
    ],
  },
  'Armorer': {
    3:[
      { name:'Tools of the Trade', desc:'Training with Heavy armor. Proficiency with Smith\'s Tools, or another type of Artisan\'s Tools if you already have it. Crafting nonmagical or magic armor takes you half the time.' },
      { name:'Armorer Spells', desc:'Always prepared — <strong>3</strong>: Magic Missile, Thunderwave · <strong>5</strong>: Mirror Image, Shatter · <strong>9</strong>: Hypnotic Pattern, Lightning Bolt · <strong>13</strong>: Fire Shield, Greater Invisibility · <strong>17</strong>: Passwall, Wall of Force.' },
      { name:'Arcane Armor', desc:'Magic action with Smith\'s Tools in hand: the armor you wear becomes Arcane Armor until you don another suit or die. It has no Strength requirement, goes on or off as a Utilize action, can\'t be removed against your will, and is a Spellcasting Focus for your Artificer spells.' },
      { name:'Armor Model', desc:'Your Arcane Armor follows a model: Dreadnaught, Guardian or Infiltrator. You can use INT for the attack and damage rolls of its special weapon. With Smith\'s Tools in hand, you can change model whenever you finish a Short or Long Rest.' }
    ],
    5:[{ name:'Extra Attack', desc:'You can attack twice instead of once whenever you take the Attack action on your turn.' }],
    9:[{ name:'Improved Armorer', desc:'<em>Armor Replication</em>: one more Replicate Magic Item plan, and one more item created with it, both in the Armor category. <em>Improved Arsenal</em>: +1 to attack and damage rolls with your model\'s special weapon.' }],
    15:[{ name:'Perfected Armor', desc:'<em>Dreadnaught</em>: Force Demolisher deals 2d6; Giant Stature gives +10 ft reach, Large or Huge size, and Advantage on STR checks and saves. <em>Guardian</em>: Thunder Pulse deals 1d10; Reaction when a Huge or smaller creature you can see ends its turn within 30 ft: STR save or be pulled up to 25 ft toward you, and you can make a melee weapon attack if it ends within 5 ft (INT modifier uses per Long Rest, minimum one). <em>Infiltrator</em>: Lightning Launcher deals 2d6, and a target it damages sheds Dim Light and has Disadvantage on attacks against you until your next turn starts; Bonus Action for a Fly Speed of twice your Speed until the end of the turn (INT modifier uses per Long Rest, minimum one).' }],
  },
  'Artillerist': {
    3:[
      { name:"Tools of the Trade", desc:"<em>Ranged Weaponry</em>: proficiency with Martial Ranged weapons. <em>Tool Proficiency</em>: Woodcarver's Tools, or another type of Artisan's Tools if you already have it. <em>Wand Crafting</em>: crafting a magic Wand takes half the time." },
      { name:"Artillerist Spells", desc:"Always prepared — <strong>3</strong>: Shield, Thunderwave · <strong>5</strong>: Scorching Ray, Shatter · <strong>9</strong>: Fireball, Wind Wall · <strong>13</strong>: Ice Storm, Wall of Fire · <strong>17</strong>: Cone of Cold, Wall of Force." },
      { name:"Eldritch Cannon", desc:"Magic action with Smith's or Woodcarver's Tools: a Small or Tiny cannon appears within 5 ft for 1 hour. AC 18, HP 5 × your Artificer level, Immunity to Poison and Psychic; Mending restores 2d6 HP. Once per Long Rest, or expend a spell slot; one cannon at a time. Bonus Action within 60 ft of it: move it up to 15 ft and activate it. <em>Flamethrower</em>: 15-ft Cone, DEX save, 2d8 Fire, half on a success. <em>Force Ballista</em>: ranged spell attack within 120 ft, 2d8 Force and a 5-ft push. <em>Protector</em>: it and creatures you choose within 10 ft gain 1d8 + INT Temporary HP." }
    ],
    5:[
      { name:"Arcane Firearm", desc:"On a Long Rest, use Woodcarver's Tools to turn a Rod, Staff, Wand or Martial Ranged weapon into your Arcane Firearm, a Spellcasting Focus. An Artificer spell cast through it adds 1d8 to one of its damage rolls." }
    ],
    9:[
      { name:"Explosive Cannon", desc:"<em>Detonate</em>: Reaction when your cannon takes damage within 60 ft of you, destroy it; creatures within 20 ft of it make a DEX save, 3d10 Force damage or half on a success. <em>Firepower</em>: the cannon's damage rolls and Protector's Temporary HP gain 1d8." }
    ],
    15:[
      { name:"Fortified Position", desc:"<em>Double Firepower</em>: you can have two cannons, create both with the same Magic action (one slot each if you use slots) and activate both with the same Bonus Action. <em>Shimmering Field Projection</em>: you and your allies have Half Cover within 10 ft of a cannon." }
    ],
  },
  'Battle Smith': {
    3:[
      { name:"Tools of the Trade", desc:"<em>Tool Proficiency</em>: Smith's Tools, or another type of Artisan's Tools if you already have it. <em>Weapon Crafting</em>: crafting a weapon, magic or not, takes half the time." },
      { name:"Battle Smith Spells", desc:"Always prepared — <strong>3</strong>: Heroism, Shield · <strong>5</strong>: Shining Smite, Warding Bond · <strong>9</strong>: Aura of Vitality, Conjure Barrage · <strong>13</strong>: Aura of Purity, Fire Shield · <strong>17</strong>: Banishing Smite, Mass Cure Wounds." },
      { name:"Battle Ready", desc:"<em>Arcane Empowerment</em>: with a magic weapon, you can use INT for attack and damage rolls. <em>Weapon Knowledge</em>: proficiency with Martial weapons, and any weapon you are proficient with can be the Spellcasting Focus of your Artificer spells." },
      { name:"Steel Defender", desc:"A Medium Construct companion that acts on your turn; it only Dodges unless you command it with a Bonus Action. AC 12 + INT, HP 5 + 5 × your Artificer level, Speed 40 ft, your PB on its checks and saves. <em>Force-Empowered Rend</em>: your spell attack modifier to hit, 1d8 + 2 + INT Force. <em>Repair</em> (3/day): it, or a Construct or object within 5 ft, regains 2d8 + INT HP. <em>Deflect Attack</em>: Reaction, Disadvantage on an attack roll by a creature within 5 ft of it against someone else. Dead for less than 1 hour, it returns with a Magic action, a touch and a spell slot; you can build a new one on a Long Rest." }
    ],
    5:[
      { name:"Extra Attack", desc:"You can attack twice instead of once whenever you take the Attack action, and can forgo one of those attacks to command your Steel Defender to use Force-Empowered Rend." }
    ],
    9:[
      { name:"Arcane Jolt", desc:"When you hit with a magic weapon or your Steel Defender hits, add 2d6 Force damage, or restore 2d6 HP to a creature or object you can see within 30 ft of the target. Once per turn at most; uses equal to your INT modifier (minimum 1) per Long Rest." }
    ],
    15:[
      { name:"Improved Defender", desc:"<em>Improved Jolt</em>: Arcane Jolt's damage and healing become 4d6. <em>Improved Deflection</em>: when your Steel Defender uses Deflect Attack, the attacker takes 1d4 + INT Force damage." }
    ],
  },
  'Cartographer': {
    3:[
      { name:"Tools of the Trade", desc:"<em>Tool Proficiency</em>: Calligrapher's Supplies and Cartographer's Tools; for each one you already have, another type of Artisan's Tools. <em>Scroll Crafting</em>: scribing a Spell Scroll takes half the time." },
      { name:"Cartographer Spells", desc:"Always prepared — <strong>3</strong>: Faerie Fire, Guiding Bolt, Healing Word · <strong>5</strong>: Locate Object, Mind Spike · <strong>9</strong>: Call Lightning, Clairvoyance · <strong>13</strong>: Banishment, Locate Creature · <strong>17</strong>: Scrying, Teleportation Circle." },
      { name:"Adventurer's Atlas", desc:"On a Long Rest with Cartographer's Tools in hand, touch two or more creatures (you can be one of them), up to 1 + INT modifier: each receives a magical map, lasting until you use this again or die. <em>Awareness</em>: holders add 1d4 to Initiative rolls. <em>Positioning</em>: holders on the same plane know where the others are, and can target one another within range regardless of sight or cover." },
      { name:"Mapping Magic", desc:"<em>Illuminated Cartography</em>: cast Faerie Fire without a slot, a number of times equal to your INT modifier (minimum 1) per Long Rest. <em>Portal Jump</em>: on your turn, spend half your Speed to teleport to a space you can see within 10 ft, or within 5 ft of a map holder who is within 30 ft of you." }
    ],
    5:[
      { name:"Guided Precision", desc:"Once per turn, when you cast a spell from your Cartographer Spells or hit a creature affected by your Faerie Fire with an attack roll, add your INT modifier to one damage roll. Taking damage can't break your Concentration on Faerie Fire." }
    ],
    9:[
      { name:"Ingenious Movement", desc:"When you use Flash of Genius, you or a willing creature you can see within 30 ft can teleport up to 30 ft as part of that Reaction." }
    ],
    15:[
      { name:"Superior Atlas", desc:"<em>Safe Haven</em>: a map holder about to drop to 0 HP can destroy its map instead; its HP become twice your Artificer level and it teleports within 5 ft of you or another holder. <em>Unerring Path</em>: while you hold one of the maps, cast Find the Path once per Long Rest without a slot, preparation or components." }
    ],
  },

  /* ── Unearthed Arcana ── */
  "Reanimator": {
    3:[
      { name:"Reanimator Spells", desc:"Always prepared — <strong>3</strong>: False Life, Spare the Dying, Witch Bolt · <strong>5</strong>: Blindness/Deafness, Enhance Ability · <strong>9</strong>: Animate Dead, Lightning Bolt · <strong>13</strong>: Blight, Death Ward · <strong>17</strong>: Antilife Shell, Raise Dead." },
      { name:"Reanimator's Skill Set", desc:"<em>Jolt to Life</em>: when you cast Spare the Dying you can alter it to revive the target, which regains HP equal to your Artificer level; each creature of your choice in a 10-ft Emanation from it makes a DEX save vs your spell save DC, taking 2d4 Lightning damage on a failure, half on a success. Damage becomes 3d4 at Artificer level 11 and 4d4 at 17. Uses equal to your INT modifier, all regained on a Long Rest. <em>Reanimator's Tools</em>: proficiency with Alchemist's Supplies, or with one other Artisan's Tools of your choice if you already have it." },
      { name:"Reanimated Companion", desc:"Magic action with Tinker's Tools or other Artisan's Tools you're proficient with: create a Reanimated Companion in an unoccupied space within 5 ft (appearance is your choice, no effect on stats). Friendly toward you and your allies; it follows your orders. Lasts until you finish a Long Rest or dismiss it as a Magic action; if you die it drops to 0 HP and dies, triggering Death Burst. Create it once per Long Rest or by expending a spell slot; only one at a time, and none while yours is present. In combat it acts during your turn, moving and using its Reaction on its own, but only Dodges unless you spend a Bonus Action to command an action; while you are Incapacitated it acts on its own with no Dodge limit. Medium Undead, Neutral — AC 10 + INT, HP 5 + five times your Artificer level (d8 Hit Dice equal to your Artificer level), Speed 30 ft. STR 11 (+0), DEX 10 (+0), CON 16 (+3), INT 4 (-3), WIS 10 (+0), CHA 6 (-2), saves equal to modifiers. Resistance to Necrotic and Poison; Immunity to Lightning, Charmed, Exhaustion, and Poisoned. Blindsight 60 ft, Passive Perception 10. Understands the languages you know. CR None (XP 0), PB equal to yours. <em>Death Burst</em>: on death, each creature in a 10-ft Emanation from it makes a DEX save vs your spell save DC, taking 2d4 Necrotic on a failure, half on a success. <em>Lightning Absorption</em>: Lightning damage heals it by the amount dealt. <em>Dreadful Swipe</em> (action): melee attack roll with your spell attack modifier, reach 5 ft; on a hit 1d4 + INT Necrotic, and until the start of its next turn the target can't take Opportunity Attacks." }
    ],
    5:[
      { name:"Strange Modifications", desc:"Whenever you create your Reanimated Companion, give it one option of your choice. <em>Arcane Conduit</em>: you can cast spells as though from the companion's space (using your own senses), and once per turn when you cast an Artificer Evocation or Necromancy spell and deal damage while the companion is within 120 ft of you, add your INT modifier to one of that spell's damage rolls. <em>Ferocity</em>: Dreadful Swipe's damage die becomes 1d6." }
    ],
    9:[
      { name:"Improved Reanimation", desc:"Your companion's Death Burst deals 4d4, and its Necrotic damage ignores Resistance." },
      { name:"Macabre Modifications", desc:"Your companion now gets two Strange Modifications options at creation instead of one, and these are added to the choices. <em>Bloated</em>: it becomes Large, its Dreadful Swipe pushes a Large or smaller target it hits up to 10 ft away from it, and you add your INT modifier to its Death Burst damage. <em>Gaunt</em>: Speed becomes 45 ft with an equal Climb Speed, and it climbs difficult surfaces and ceilings with no ability check; each creature of your choice starting its turn in a 10-ft Emanation from it must succeed on a WIS save vs your spell save DC or be Frightened until the start of its next turn. <em>Moist</em>: it gains a Swim Speed equal to its Speed and can squeeze through a 1-inch space with no extra movement; a creature within 10 ft of it that hits it with an attack roll takes Acid damage equal to your INT modifier." }
    ],
    15:[
      { name:"Refined Reanimation", desc:"<em>Facilitated Revival</em>: cast Raise Dead with no spell slot and no Material components, using Tinker's Tools or other Artisan's Tools you're proficient with as the Spellcasting Focus; once per Long Rest. <em>Life Transfer</em>: Reaction when you or your companion takes damage — you gain HP equal to the companion's current HP, then it drops to 0 HP and dies, triggering Death Burst. <em>Superior Modifications</em>: your companion now gets three Strange Modifications options at creation." }
    ],
  },
},

}; // end SUBCLASS_DATA

/* ── Effets des objets magiques harmonises ──
   Texte relu sur le SRD 2024 (Open5e, document srd-2024). Cle : le nom de
   l'objet en minuscules, tel que le compendium l'ajoute a l'inventaire.
     scores   : { cle, plus, max } (« +2, maximum 20 ») ou { cle, fixe } (« vaut 19 »,
                sans effet si le score est deja egal ou superieur) ;
     mods     : bonus plats, sur les cibles des modificateurs de la fiche
                (ac, all_sv, all_sk, init) ; sansArmure : ni armure ni bouclier ;
     capacites: affichees dans Features & Traits tant que l'objet est harmonise ;
                nonNain : seulement si le porteur n'est pas un nain ;
     aube     : rappel au repos long, avec un tirage de pourcentage. */
const EFFETS_OBJETS = {
  'belt of dwarvenkind': {
    scores: [{ cle: 'con', plus: 2, max: 20 }],
    capacites: [
      { name: 'Dwarvish', desc: 'You know Dwarvish.' },
      { name: 'Friend of Dwarvenkind', desc: 'Advantage on Charisma (Persuasion) checks made to interact with dwarves and duergar.' },
      { name: 'Darkvision', desc: 'Darkvision 60 ft (only if you are not a dwarf or duergar).', nonNain: true },
      { name: 'Poison Resistance', desc: 'Resistance to Poison damage, and Advantage on saving throws to avoid or end the Poisoned condition (only if you are not a dwarf or duergar).', nonNain: true },
    ],
    aube: { chance: 50, texte: 'beard', reussite: 'you grow a full beard (or a thicker one)', echec: 'no change to your beard' },
  },
  'amulet of health':          { scores: [{ cle: 'con', fixe: 19 }] },
  'gauntlets of ogre power':   { scores: [{ cle: 'for', fixe: 19 }] },
  'headband of intellect':     { scores: [{ cle: 'int', fixe: 19 }] },
  'belt of giant strength (hill)':           { scores: [{ cle: 'for', fixe: 21 }] },
  'belt of giant strength (frost or stone)': { scores: [{ cle: 'for', fixe: 23 }] },
  'belt of giant strength (fire)':           { scores: [{ cle: 'for', fixe: 25 }] },
  'belt of giant strength (cloud)':          { scores: [{ cle: 'for', fixe: 27 }] },
  'belt of giant strength (storm)':          { scores: [{ cle: 'for', fixe: 29 }] },
  'ring of protection':  { mods: [{ cible: 'ac', val: 1 }, { cible: 'all_sv', val: 1 }] },
  'cloak of protection': { mods: [{ cible: 'ac', val: 1 }, { cible: 'all_sv', val: 1 }] },
  'bracers of defense':  { mods: [{ cible: 'ac', val: 2, sansArmure: true }] },
  'stone of good luck (luckstone)': { mods: [{ cible: 'all_sv', val: 1 }, { cible: 'all_sk', val: 1 }, { cible: 'init', val: 1 }] },
  'periapt of proof against poison': { capacites: [{ name: 'Poison Immunity', desc: 'Immunity to the Poisoned condition and to Poison damage.' }] },
  'periapt of health': { capacites: [
    { name: 'Periapt of Health', desc: 'Magic action: regain 2d4 + 2 HP; once until the next dawn.' },
    { name: 'Poison Ward', desc: 'Advantage on saving throws to avoid or end the Poisoned condition.' },
  ] },
  'necklace of adaptation': { capacites: [{ name: 'Adaptation', desc: 'You breathe normally in any environment, and have Advantage on saving throws to avoid or end the Poisoned condition.' }] },
  'cloak of elvenkind': { capacites: [{ name: 'Elvenkind', desc: 'Wisdom (Perception) checks to perceive you have Disadvantage; you have Advantage on Dexterity (Stealth) checks.' }] },
  'ring of free action': { capacites: [{ name: 'Free Action', desc: 'Difficult Terrain costs no extra movement; magic can\'t reduce your Speeds or give you the Paralyzed or Restrained condition.' }] },
};

/* ── Ressources de classe par défaut ──
   Regles 2024 : colonnes des tables de classe et texte des capacites, relus
   sur dnd2024.wikidot.com. reset :
     'long'   — tout revient au repos long ;
     'short'  — tout revient au repos court (et au long) ;
     'short1' — UNE utilisation revient au repos court, toutes au repos long
                (Rage, Conduit divin, Forme sauvage, Second souffle).
   `c` (facultatif) sert aux maxima qui dependent d'une caracteristique ;
   sans lui, max reste null et se saisit a la main. */
const CLASS_RESOURCES = {
  Barbarian: lvl => [
    { name:'Rages', used:0, max:[2,2,3,3,3,4,4,4,4,4,4,5,5,5,5,5,6,6,6,6][Math.min(lvl,20)-1], reset:'short1' }
  ],
  Bard: (lvl, c) => [
    /* Font of Inspiration (5) les rend au repos court : pas une ressource a part. */
    { name:'Bardic Inspiration', used:0,
      max: c ? Math.max(1, Math.floor(((parseInt(c.cha) || 10) - 10) / 2)) : null,
      reset: lvl >= 5 ? 'short' : 'long', note:'= CHA mod (min 1)' }
  ],
  Cleric: lvl => lvl < 2 ? [] : [
    { name:'Channel Divinity', used:0, max:lvl>=18?4:lvl>=6?3:2, reset:'short1' }
  ],
  Druid: lvl => lvl < 2 ? [] : [
    { name:'Wild Shape', used:0, max:lvl>=17?4:lvl>=6?3:2, reset:'short1' }
  ],
  Fighter: (lvl, c) => {
    const r = [{ name:'Second Wind', used:0, max:lvl>=10?4:lvl>=4?3:2, reset:'short1' }];
    if (lvl >= 2) r.push({ name:'Action Surge', used:0, max:lvl>=17?2:1, reset:'short' });
    if (lvl >= 9) r.push({ name:'Indomitable', used:0, max:lvl>=17?3:lvl>=13?2:1, reset:'long' });
    /* Battle Master : 4 des de superiorite, 5 au niveau 7, 6 au 15 (repos court). */
    if (lvl >= 3 && (c?.classes || []).some(x => x.classe === 'Fighter' && x.sousClasse === 'Battle Master'))
      r.push({ name:'Superiority Dice', used:0, max:lvl>=15?6:lvl>=7?5:4, reset:'short' });
    return r;
  },
  Monk: lvl => lvl < 2 ? [] : [
    { name:'Focus Points', used:0, max:lvl, reset:'short' },
    { name:'Uncanny Metabolism', used:0, max:1, reset:'long' }
  ],
  Paladin: (lvl, c) => {
    /* Oath of the Ebon Blade : Death Coil prend la place de Lay on Hands, une
       reserve de d8 egale a 1 + mod. de CHA (minimum 1). */
    const lameEbene = (c?.classes || []).some(x => x.classe === 'Paladin' && x.sousClasse === 'Oath of the Ebon Blade');
    const r = [lameEbene
      ? { name:'Death Coil', used:0, max: c ? Math.max(1, 1 + Math.floor(((parseInt(c.cha) || 10) - 10) / 2)) : null,
          reset:'long', note:'d8s = 1 + CHA mod (min 1)' }
      : { name:'Lay on Hands', used:0, max:lvl*5, reset:'long' }];
    if (lvl >= 3) r.push({ name:'Channel Divinity', used:0, max:lvl>=11?3:2, reset:'short1' });
    return r;
  },
  Psion: lvl => [
    // Dés d'Énergie Psionique (Psion Update, oct. 2025) : 4d6 → 6d8 au niv. 5,
    // 8d8 au 9, 8d10 au 11, 10d10 au 13, 12d12 au 17. Les Modes Psioniques,
    // eux, ont été retirés de la classe.
    { name:'Psionic Energy Dice', used:0,
      max:[4,4,4,4,6,6,6,6,8,8,8,8,10,10,10,10,12,12,12,12][Math.min(lvl,20)-1], reset:'long' }
  ],
  Ranger: lvl => [
    /* Favored Enemy : Hunter's Mark sans emplacement. */
    { name:"Hunter's Mark", used:0, max:lvl>=17?6:lvl>=13?5:lvl>=9?4:lvl>=5?3:2, reset:'long' }
  ],
  /* Esquive instinctive (une reaction) et Derobade (permanente) ne se
     comptent pas. */
  Rogue: lvl => lvl >= 20 ? [{ name:'Stroke of Luck', used:0, max:1, reset:'short' }] : [],
  Sorcerer: lvl => {
    const r = [{ name:'Innate Sorcery', used:0, max:2, reset:'long' }];
    if (lvl >= 2) r.push({ name:'Sorcery Points', used:0, max:lvl, reset:'long' });
    if (lvl >= 5) r.push({ name:'Sorcerous Restoration', used:0, max:1, reset:'long' });
    return r;
  },
  Warlock: lvl => {
    /* Les emplacements de pacte sont dans la grille de sorts : une ressource
       « Spell Slots » en plus faisait deux compteurs qui divergeaient. */
    const r = [];
    if (lvl >= 2)  r.push({ name:'Magical Cunning', used:0, max:1, reset:'long' });
    if (lvl >= 11) r.push({ name:'Mystic Arcanum', used:0, max:lvl>=17?4:lvl>=15?3:lvl>=13?2:1, reset:'long' });
    return r;
  },
  Wizard: lvl => {
    const r = [{ name:'Arcane Recovery', used:0, max:1, reset:'long' }];
    if (lvl >= 20) r.push({ name:'Signature Spells', used:0, max:2, reset:'short' });
    return r;
  },
  Artificer: (lvl, c) => {
    const mod = c ? Math.max(1, Math.floor(((parseInt(c.int) || 10) - 10) / 2)) : null;
    const r = [{ name:"Tinker's Magic", used:0, max:mod, reset:'long', note:'= INT mod (min 1)' }];
    if (lvl >= 7) r.push({ name:'Flash of Genius', used:0, max:mod, reset: lvl >= 20 ? 'short' : lvl >= 14 ? 'short1' : 'long', note:'= INT mod (min 1)' });
    if (lvl >= 11) r.push({ name:'Spell-Storing Item', used:0, max:mod === null ? null : mod * 2, reset:'long', note:'= 2 × INT mod (min 2)' });
    return r;
  }
};


/* ── Tables de classe (PHB 2024) ──
   Les colonnes propres a chaque classe, relues ligne par ligne sur les tables
   « <Class> Features » des regles gratuites 2024 (D&D Beyond) et croisees avec
   dnd2024.wikidot.com : aucun ecart. Bonus de maitrise, capacites, sorts
   mineurs, sorts prepares et emplacements ne sont PAS recopies ici : ils
   viennent des tables que la fiche utilise deja (CLASS_DATA, CANTRIPS_KNOWN,
   PREPARED_SPELLS, emplacementsClasse), qui donnent les memes chiffres. Une
   chaine vide = « — ». Psion (UA, oct. 2025) : des d'energie psionique de
   CLASS_RESOURCES. Artificier : table de Eberron - Forge of the Artificer,
   relue sur dnd2024.wikidot.com et dungeondocs. */
const CLASS_TABLE_COLS = {
  Artificer: {
    "Plans Known": ["",4,4,4,4,5,5,5,5,6,6,6,6,7,7,7,7,8,8,8],
    "Magic Items": ["",2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,6,6,6],
  },
  Barbarian: {
    "Rages": [2,2,3,3,3,4,4,4,4,4,4,5,5,5,5,5,6,6,6,6],
    "Rage Damage": ["+2","+2","+2","+2","+2","+2","+2","+2","+3","+3","+3","+3","+3","+3","+3","+4","+4","+4","+4","+4"],
    "Weapon Mastery": [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
  },
  Bard: {
    "Bardic Die": ["d6","d6","d6","d6","d8","d8","d8","d8","d8","d10","d10","d10","d10","d10","d12","d12","d12","d12","d12","d12"],
  },
  Cleric: {
    "Channel Divinity": ["",2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4],
  },
  Druid: {
    "Wild Shape": ["",2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4],
  },
  Fighter: {
    "Second Wind": [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
    "Weapon Mastery": [3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,6,6,6,6,6],
  },
  Monk: {
    "Martial Arts": ["1d6","1d6","1d6","1d6","1d8","1d8","1d8","1d8","1d8","1d8","1d10","1d10","1d10","1d10","1d10","1d10","1d12","1d12","1d12","1d12"],
    "Focus Points": ["",2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],
    "Unarmored Movement": ["","+10 ft.","+10 ft.","+10 ft.","+10 ft.","+15 ft.","+15 ft.","+15 ft.","+15 ft.","+20 ft.","+20 ft.","+20 ft.","+20 ft.","+25 ft.","+25 ft.","+25 ft.","+25 ft.","+30 ft.","+30 ft.","+30 ft."],
  },
  Paladin: {
    "Channel Divinity": ["","",2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3],
  },
  Ranger: {
    "Favored Enemy": [2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,6,6,6,6],
  },
  Rogue: {
    "Sneak Attack": ["1d6","1d6","2d6","2d6","3d6","3d6","4d6","4d6","5d6","5d6","6d6","6d6","7d6","7d6","8d6","8d6","9d6","9d6","10d6","10d6"],
  },
  Sorcerer: {
    "Sorcery Points": ["",2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],
  },
  Warlock: {
    "Eldritch Invocations": [1,3,3,3,5,5,6,6,7,7,7,8,8,8,9,9,9,10,10,10],
  },
  Psion: {
    "Psionic Energy Dice": ["4d6","4d6","4d6","4d6","6d8","6d8","6d8","6d8","8d8","8d8","8d10","8d10","10d10","10d10","10d10","10d10","12d12","12d12","12d12","12d12"],
  },
};
const ORDINAUX_SORTS = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th'];
/** Table de progression d'une classe, niveaux 1 a 20 : { cols, rows }.
    Chaque ligne : [niveau, bonus de maitrise, capacites[], ...colonnes].
    Avec une sous-classe, ses capacites s'ajoutent (sous: true) et un tiers
    lanceur (Eldritch Knight, Arcane Trickster) gagne ses colonnes de sorts. */
function tableClasse(classe, sousClasse) {
  const cd = CLASS_DATA[classe];
  if (!cd) return null;
  const spec = CLASS_TABLE_COLS[classe] || {};
  const tiers = tiersLanceur(classe, sousClasse);
  const type = typeLanceur(classe, sousClasse);
  const mineurs = tiers ? Array.from({ length: 20 }, (_, i) => tiers.mineurs(i + 1))
                : (CANTRIPS_KNOWN[classe] || null);
  const prepares = tiers ? tiers.prepares : (PREPARED_SPELLS[classe] || null);
  const avecMineurs = !!mineurs && mineurs.some(Boolean);
  const cols = ['Level', 'Proficiency Bonus', 'Features', ...Object.keys(spec)];
  if (avecMineurs) cols.push('Cantrips');
  if (prepares) cols.push('Prepared Spells');
  let niveauxSorts = 0;
  if (type && type !== 'pacte') {
    for (let n = 1; n <= 20; n++) (emplacementsClasse(classe, sousClasse, n) || []).forEach((v, i) => { if (v) niveauxSorts = Math.max(niveauxSorts, i + 1); });
    cols.push(...ORDINAUX_SORTS.slice(0, niveauxSorts));
  }
  if (type === 'pacte') cols.push('Spell Slots', 'Slot Level');
  const sous = sousClasse && SUBCLASS_DATA[classe]?.[sousClasse];
  const tiret = v => (v === '' || v === 0 || v === null || v === undefined) ? '—' : v;
  const rows = [];
  for (let n = 1; n <= 20; n++) {
    const capacites = (cd.features[n] || []).map(f => ({ name: f.name, type: f.type, desc: f.desc || '' }));
    (sous?.[n] || []).forEach(f => capacites.push({ name: f.name, type: f.type, desc: f.desc || '', sous: true }));
    const ligne = [n, '+' + (Math.floor((n - 1) / 4) + 2), capacites, ...Object.values(spec).map(a => tiret(a[n - 1]))];
    if (avecMineurs) ligne.push(tiret(mineurs[n - 1]));
    if (prepares) ligne.push(tiret(prepares[n - 1]));
    const empl = type ? (emplacementsClasse(classe, sousClasse, n) || []) : [];
    if (type === 'pacte') {
      const i = empl.findIndex(x => x > 0);
      ligne.push(i < 0 ? '—' : empl[i], i < 0 ? '—' : i + 1);
    } else for (let i = 0; i < niveauxSorts; i++) ligne.push(tiret(empl[i]));
    rows.push(ligne);
  }
  return { cols, rows };
}

/* ── Sous-classes renommées ──
   Les écoles de magie portaient leur nom de 2014 (« School of Conjuration »).
   Le PHB 2024 les appelle autrement, et quatre d'entre elles n'ont de version
   2024 que sous un autre nom. La clé stockée dans la fiche est le nom : sans
   cette table, un magicien perdrait sa sous-classe au prochain chargement.
   Elle est appliquée une fois, au premier rendu, puis ne matche plus rien. */
const SUBCLASS_RENOMMEES = {
  /* Noms 2014 → 2024, relus sur dnd2024.wikidot.com. */
  'Draconic Bloodline':           'Draconic Sorcery',
  'Wild Magic':                   'Wild Magic Sorcery',
  'Aberrant Mind':                'Aberrant Sorcery',
  'Clockwork Soul':               'Clockwork Sorcery',
  'The Archfey':                  'Archfey Patron',
  'The Celestial':                'Celestial Patron',
  'The Fiend':                    'Fiend Patron',
  'The Great Old One':            'Great Old One Patron',
  'Circle of Stars':              'Circle of the Stars',
  'Warrior of the Four Elements': 'Warrior of the Elements',
  'Oath of Ancients':             'Oath of the Ancients',
  'School of Abjuration':    'Abjurer',
  'School of Conjuration':   'Conjurer',
  'School of Divination':    'Diviner',
  'School of Enchantment':   'Enchanter',
  'School of Evocation':     'Evoker',
  'School of Illusion':      'Illusionist',
  'School of Necromancy':    'Necromancer',
  'School of Transmutation': 'Transmuter',
};

/* ════════════════════════════════════════════════════════════
   UNEARTHED ARCANA — étiquetage des options de playtest

   Une option UA n'est pas officielle : elle peut changer d'un document à
   l'autre, ou ne jamais sortir. Le joueur doit le voir au moment où il
   choisit, pas le découvrir en partie. D'où le préfixe « (UA) » partout où
   le nom est *proposé*.

   La clé d'une option UA reste le nom nu (« Psion », « Myconid ») : c'est
   elle qui part dans la fiche et qui sert d'index dans les tables. Si WotC
   publie l'option pour de bon, il suffit de retirer le drapeau — aucune
   fiche existante ne casse, aucune migration à écrire.

   Espèces et classes portent le drapeau sur l'entrée elle-même (`ua: true`).
   Les sous-classes, non : SUBCLASS_DATA[classe][sous-classe] est indexé par
   niveau, et une clé de métadonnée s'y ferait passer pour un palier. D'où
   cette table à côté, dont un smoke-test vérifie qu'elle ne dérive pas.
   ════════════════════════════════════════════════════════════ */

/* Sous-classe de playtest → document d'origine. Les noms de sous-classes
   sont uniques toutes classes confondues, la clé simple suffit. */
const UA_SUBCLASSES = {
  'Ancestral Sorcery': 'Arcane Subclasses (June 2025)',
  'Cavalier': 'Subclasses Update (Oct. 2025)',
  'Circle of Preservation': 'Apocalyptic Subclasses (Aug. 2025)',
  'Circle of Spores': 'Underdark Options 2 (Sept. 2026)',
  'Circle of the Titan': 'Villainous Options Update (June 2026)',
  'Defiled Sorcery': 'Apocalyptic Subclasses (Aug. 2025)',
  'Demonic Sorcery': 'Villainous Options Update (June 2026)',
  'Faerzress Sorcery': 'Underdark Options 2 (Sept. 2026)',
  'Freedom Domain': 'Underdark Options 2 (Sept. 2026)',
  'Gladiator': 'Apocalyptic Subclasses (Aug. 2025)',
  'Hell Knight': 'Villainous Options Update (June 2026)',
  'Hexblade Patron': 'Arcane Subclasses (June 2025)',
  'House Agent': 'Underdark Options (Aug. 2026)',
  'Imaskarcanist': 'Underdark Options (Aug. 2026)',
  'Magic Stealer': 'Mystic Subclasses (Jan. 2026)',
  'Oath of the Spellguard': 'Mystic Subclasses (Jan. 2026)',
  'Oathbreaker': 'Subclasses Update (Oct. 2025)',
  'Path of Lament': 'Villainous Options 2 (Apr. 2026)',
  'Path of the Storm Herald': 'Subclasses Update (Oct. 2025)',
  'Path of Unlight': 'Underdark Options (Aug. 2026)',
  'Pestilence Domain': 'Villainous Options (Apr. 2026)',
  'Primordial Patron': 'Villainous Options 2 (Apr. 2026)',
  'Sorcerer-King Patron': 'Apocalyptic Subclasses (Aug. 2025)',
  'Tattooed Warrior': 'Arcane Updates (Sept. 2025)',
  'Warrior of Intoxication': 'Subclasses Update (Oct. 2025)',
  'Warrior of Venom': 'Villainous Options 2 (Apr. 2026)',
};

/* ── Options officielles hors Manuel des joueurs ──
   Une option qui n'est plus du playtest n'est pas pour autant dans le PHB : il
   faut posseder le livre pour la jouer. L'infobulle le dit, a la place de
   l'avertissement de playtest qu'elle portait avant. */
const SOURCE_LIVRE = {};
['Arcana Domain', 'Arcane Archer', 'Conjurer', 'Enchanter', 'Necromancer', 'Transmuter', 'Vestige Patron', 'Warrior of the Mystic Arts',
 'Agent of the Ninth Quill', 'Bejeweled Conclave Spy', 'Cosmic Dawn Experiment',
 'Covenant of the Grave Recruit', 'Crucible Storm Chaser', 'Familiar Trainer',
 'Horizon Weaver Initiate', 'Phantasmic Circus Trouper', 'Seer Apprentice',
 'Ward of the Sheltering Hands',
  'Boon of Erupting Spellpower', 'Boon of Magic School Mastery', 'Boon of the Iron Mind',
 'Arcane Warrior',
 /* Dons d'origine et dons generaux du livre (ORIGIN_FEATS, GENERAL_FEATS). */
 'Arcane Artist', 'Arcane Eloquence', 'Arcane Infiltrator', 'Arcane Omens', 'Arcane Overload',
 'Arcane Safeguard', 'Arcane Undertaker', 'Familiar Friend', 'Portal Jumper', 'Transmuted Anatomy',
 'Abjuration Adept', 'Conjuration Adept', 'Divination Adept', 'Enchantment Adept', 'Evocation Adept',
 'Illusion Adept', 'Necromancy Adept', 'Transmutation Adept',
 'Elemental Familiar', 'Otherworldly Familiar', 'Soothing Familiar', 'Warlike Familiar',
 'Magic Connoisseur', 'Spell Resistant', 'Spell Subterfuge',
].forEach(nom => { SOURCE_LIVRE[nom] = 'Arcana Unleashed (2026)'; });
['Path of the Elements', 'Path of the Spiritual Guardian', 'Discipline Domain', 'Shadow Domain',
 'Warrior of Mystic Brews', 'Oath of the Ebon Blade', 'Oath of the Holy', 'Demon Hunter', 'Swashbuckler',
].forEach(nom => { SOURCE_LIVRE[nom] = 'D&D: World of Warcraft (2026)'; });
['College of Spirits', 'Grave Domain', 'Hollow Warden', 'Phantom', 'Shadow Sorcery', 'Undead Patron', 'Reanimator',
].forEach(nom => { SOURCE_LIVRE[nom] = 'Ravenloft: The Horrors Within (2026)'; });
SOURCE_LIVRE['Sorrow Knight'] = 'D&D Beyond Drops (Oct. 2026)';
['Kalashtar', 'Changeling', 'Khoravar', 'Shifter', 'Warforged',
].forEach(nom => { SOURCE_LIVRE[nom] = 'Eberron: Forge of the Artificer (2025)'; });
['Boggart', 'Faerie', 'Flamekin', 'Lorwyn Changeling', 'Rimekin',
].forEach(nom => { SOURCE_LIVRE[nom] = 'Lorwyn: First Light'; });
['Dhampir', 'Hexblood', 'Lupin', 'Reborn',
].forEach(nom => { SOURCE_LIVRE[nom] = 'Ravenloft: The Horrors Within (2026)'; });
['Dracthyr', 'Draenei', 'Earthen', 'Elf (Warcraft)', 'Forsaken', 'Goblin', 'Haranir', 'Mechagnome',
 'Pandaren', 'Tauren', 'Troll', 'Vulpera', 'Worgen',
].forEach(nom => { SOURCE_LIVRE[nom] = 'D&D: World of Warcraft (2026)'; });
SOURCE_LIVRE['Bariaur'] = 'D&D Beyond Drops (Nov. 2026)';
SOURCE_LIVRE['Duskling'] = 'D&D Beyond Drops (Sept. 2026)';
/* Historiques et dons des autres livres. */
Object.entries({
  "Eberron: Forge of the Artificer (2025)": [
    "Aberrant Heir", "Archaeologist", "House Agent", "House Cannith Heir", "House Deneith Heir",
    "House Ghallanda Heir", "House Jorasco Heir", "House Kundarak Heir", "House Lyrandar Heir",
    "House Medani Heir", "House Orien Heir", "House Phiarlan Heir", "House Sivis Heir", "House Tharashk Heir",
    "House Thuranni Heir", "House Vadalis Heir", "Inquisitive", "Potent Dragonmark", "Greater Aberrant Mark",
    "Greater Mark of Detection", "Greater Mark of Finding", "Greater Mark of Handling",
    "Greater Mark of Healing", "Greater Mark of Hospitality", "Greater Mark of Making",
    "Greater Mark of Passage", "Greater Mark of Scribing", "Greater Mark of Sentinel", "Greater Mark of Shadow",
    "Greater Mark of Storm", "Greater Mark of Warding", "Boon of Siberys", "Aberrant Dragonmark",
    "Mark of Detection", "Mark of Finding", "Mark of Handling", "Mark of Healing", "Mark of Hospitality",
    "Mark of Making", "Mark of Passage", "Mark of Scribing", "Mark of Sentinel", "Mark of Shadow",
    "Mark of Storm", "Mark of Warding",],
  "Astarion's Book of Hungers": [
    "Carouser", "Vampire Devotee", "Vampire Survivor", "Tireless Reveler", "Vampire Hunter",
    "Vampire's Plaything", "Bloodlust", "Bomber", "Cloying Mists", "Delicious Pain", "Light Bringer",
    "Love Bites", "Putrefy", "Rebuke", "Treacherous Allure", "Vampire-Touched", "Boon of Blazing Dawn",
    "Boon of Looming Shadows", "Boon of Misty Escape",],
  "Forgotten Realms: Heroes of Faerûn": [
    "Chondathan Freebooter", "Dead Magic Dweller", "Dragon Cultist", "Emerald Enclave Caretaker",
    "Flaming Fist Mercenary", "Genie Touched", "Harper", "Ice Fisher", "Knight of the Gauntlet",
    "Lords' Alliance Vassal", "Moonwell Pilgrim", "Mulhorandi Tomb Raider", "Mythalkeeper",
    "Purple Dragon Squire", "Rashemi Wanderer", "Shadowmasters Exile", "Spellfire Initiate",
    "Zhentarim Mercenary", "Cult of the Dragon Initiate", "Emerald Enclave Fledgling", "Harper Agent",
    "Lords' Alliance Agent", "Purple Dragon Rook", "Spellfire Spark", "Tyro of the Gauntlet",
    "Zhentarim Ruffian", "Cold Caster", "Dragonscarred", "Enclave Magic", "Fairy Trickster", "Genie Magic",
    "Harper Teamwork", "Lordly Resolve", "Mythal-Touched", "Order's Resilience", "Purple Dragon Commandant",
    "Spellfire Adept", "Street Justice", "Zhentarim Tactics", "Boon of Bloodshed", "Boon of Bountiful Health",
    "Boon of Communication", "Boon of Desperate Resilience", "Boon of Exquisite Radiance", "Boon of Fluid Forms",
    "Boon of Fortune's Favor", "Boon of Poison Mastery", "Boon of Revelry", "Boon of Terror",
    "Boon of the Bright Sun", "Boon of the Furious Storm", "Boon of the Soul Drinker",],
  "Project Lamordia": [
    "Discredited Neural Tuner", "Fabricated Mind", "Mutated Commuter", "Reconstructed Runaway",],
  "D&D Beyond Drops (Dec. 2026)": [
    "Circle of Vermin", "Flaming Fist Outcast", "Guild Debtor",],
  "Ravenloft: The Horrors Within (2026)": [
    "Haunted One", "Investigator", "Mist Wanderer", "Spirit Medium", "Sharp Eye", "Survivor", "Aberrant Anatomy",
    "Echoing Soul", "Gathered Whispers", "Living Shadow", "Mist Walker", "Second Skin", "Symbiotic Being",
    "Touch of Death", "Watchers",],
  "Lorwyn: First Light": [
    "Lorwyn Expert", "Shadowmoor Expert", "Child of the Sun", "Shadowmoor Hexer",],
  "D&D Beyond Drops (May 2026)": [
    "Pact Seeker", "Fey Pact", "Infernal Pact", "Fey Sentinel", "Infernal Bulwark", "Infernal Dragoon",],
  "D&D: World of Warcraft (2026)": [
    "Arathi Heritage", "Child of the Sea", "Will to Survive", "Clearcasting", "Elusive Brawler",
    "Enveloping Mist", "Fingers of Frost", "Fists of Fury", "Hot Streak", "Inscription Adept",
    "Stagger and Sway",],
  "D&D Beyond Drops (July 2026)": [
    "Pack Fighting", "Prone Fighting", "Shifting Combatant", "Tactical Combatant",],
  "D&D Beyond Drops (Aug. 2026)": [
    "Fey Tormentor",],
  "D&D Beyond Drops (Oct. 2026)": [
    "Shadow Pact", "Shadow Trapper", "Shadow Weaver",],
  "D&D Beyond Drops (Nov. 2026)": [
    "Upper Planes Pact", "Elysium Diplomat", "Ysgardian Warrior",],
}).forEach(([livre, noms]) => noms.forEach(nom => { SOURCE_LIVRE[nom] = livre; }));

/** Livre dont vient cette option, vide si elle est dans le PHB. */
function livreSource(nom) {
  return (nom && SOURCE_LIVRE[nom]) || '';
}

/* Dons du PHB dont le texte suivait encore les règles de 2014. La description
   est recopiée sur la fiche quand le don est pris : ces fiches gardaient donc
   l'ancienne. On la reconnaît à sa longueur et à son empreinte, sans garder ici
   quarante textes faux. Un texte retouché par le joueur ne correspond plus, et
   reste tel quel. */
const DONS_TEXTES_PERIMES = {
  "Actor":[178,'1qk7kzz'], "Athlete":[152,'vcepz3'], "Charger":[147,'1t80wge'], "Chef":[163,'r60l3l'],
  "Crossbow Expert":[235,'133zpxp'], "Crusher":[155,'syynj7'], "Defensive Duelist":[139,'1jk3vqq'], "Dual Wielder":[152,'y7azys'],
  "Durable":[159,'1jom827'], "Elemental Adept":[137,'1ayg3tm'], "Grappler":[168,'fu7vat'], "Great Weapon Master":[212,'1jdh7c3'],
  "Heavily Armored":[34,'1sl7nx2'], "Heavy Armor Master":[103,'18rawmg'], "Inspiring Leader":[110,'5y5vt2'], "Keen Mind":[193,'13pm4qp'],
  "Lightly Armored":[46,'16rnd0m'], "Mage Slayer":[151,'15els10'], "Medium Armor Master":[114,'lewt7g'], "Moderately Armored":[35,'14l2xak'],
  "Mounted Combatant":[218,'78a1fa'], "Observant":[162,'xchk5v'], "Piercer":[118,'1mz5ujc'], "Poisoner":[180,'1owfme5'],
  "Polearm Master":[178,'p3o6d8'], "Resilient":[89,'14obz4w'], "Ritual Caster":[126,'1pkjdgl'], "Sentinel":[225,'182t5az'],
  "Sharpshooter":[199,'gbxwg2'], "Shield Master":[187,'78aaab'], "Skulker":[159,'1ong0g9'], "Slasher":[160,'87jiwx'],
  "Speedy":[137,'1f3g0vg'], "Spell Sniper":[109,'1bw306f'], "Telekinetic":[117,'1cll9kz'], "Telepathic":[161,'17422f'],
  "War Caster":[187,'mwjw80'], "Alert":[93,'m2qsqj'], "Crafter":[125,'sektfa'], "Healer":[159,'1sdrcfi'],
  "Savage Attacker":[94,'14vqflv'], "Tavern Brawler":[183,'102a307'],
};
function empreinteTexte(t) {
  let h = 0;
  for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
/** Texte à jour d'un don pris avant la correction ; null s'il n'y a rien à
    changer. Le compendium met une ligne de prérequis devant : on la garde. */
function texteDonAJour(nom, desc) {
  const p = Object.prototype.hasOwnProperty.call(DONS_TEXTES_PERIMES, nom) && DONS_TEXTES_PERIMES[nom];
  const t = String(desc || '');
  if (!p || t.length < p[0]) return null;
  const tete = t.slice(0, t.length - p[0]);
  if (tete && !/\n\n$/.test(tete)) return null;
  return empreinteTexte(t.slice(tete.length)) === p[1] ? tete + descDon(nom) : null;
}

/** Cette espèce, cette classe ou cette sous-classe est-elle du playtest ? */
function estUA(nom) {
  if (!nom) return false;
  return !!(SPECIES_DATA[nom]?.ua || CLASS_DATA[nom]?.ua || UA_SUBCLASSES[nom]);
}

/** Nom tel qu'on l'affiche dans une liste de choix : « (UA) Myconid ». */
function nomUA(nom) {
  return estUA(nom) ? '(UA) ' + nom : nom;
}

/** Document de playtest d'origine, pour l'infobulle d'une option. */
function sourceUA(nom) {
  if (!nom) return '';
  return SPECIES_DATA[nom]?.uaSource || CLASS_DATA[nom]?.uaSource || UA_SUBCLASSES[nom] || '';
}

/** Texte d'infobulle pour une option de playtest (vide si l'option est officielle). */
function infoUA(nom) {
  const src = sourceUA(nom);
  return src ? `Unearthed Arcana — ${src} · playtest material, not official yet` : '';
}

/** Options d'une liste de choix, groupées par livre : le Manuel des joueurs
    d'abord, les autres livres ensuite, le playtest à la fin. `rendu(nom)` donne
    l'<option>. Avec quatre-vingts historiques, une liste à plat ne se lit plus.
    `officiel` : historiques. « House Agent » est aussi une sous-classe de
    playtest, et l'historique du même nom se retrouvait classé avec elle. */
function optionsParLivre(noms, rendu, officiel) {
  const groupes = new Map();
  noms.forEach(n => {
    const g = !officiel && estUA(n) ? 'Unearthed Arcana (playtest)' : livreSource(n) || "Player's Handbook (2024)";
    if (!groupes.has(g)) groupes.set(g, []);
    groupes.get(g).push(n);
  });
  const rang = g => g.startsWith("Player's") ? 0 : g.startsWith('Unearthed') ? 2 : 1;
  return [...groupes.entries()].sort((a, b) => rang(a[0]) - rang(b[0]) || a[0].localeCompare(b[0]))
    .map(([g, l]) => `<optgroup label="${g}">${l.map(rendu).join('')}</optgroup>`).join('');
}

/** Effets chiffrés de l'espèce, complétés par ceux de la lignée. */
function effetsEspece(c) {
  const d = SPECIES_DATA[c?.species];
  return Object.assign({}, d?.effects, d?.lineages?.[c?.lineage]?.effects || {});
}

/** Le même, prêt à coller comme attribut dans une <option>.
    A defaut d'avertissement de playtest, on indique le livre a posseder. */
function titreLivre(nom) {
  const l = livreSource(nom);
  return l ? ` title="${l}"` : '';
}
function titreUA(nom) {
  const info = infoUA(nom) || livreSource(nom);
  return info ? ` title="${info}"` : '';
}
