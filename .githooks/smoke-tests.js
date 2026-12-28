/* Smoke-tests Kaleysur — valide les calculs purs extraits des HTML (version indexée git).
   Exécuté par le hook pre-commit : un échec bloque le commit.
   Les fonctions sont extraites du source par scan d'accolades équilibrées :
   si un marqueur devient introuvable après un refactor, le test échoue bruyamment
   → mettre à jour le marqueur ici.
   N.B. pas de 'use strict' : on dépend du mode sloppy pour que les déclarations
   de fonctions faites dans eval() fuient vers la portée du module. */
const { execSync } = require('child_process');

/* Chaque fichier n'est lu qu'une fois : relancer git pour chaque test prenait
   presque tout le temps de la suite. */
const _lus = new Map();
function staged(file) {
  if (!_lus.has(file)) _lus.set(file, execSync(`git show :"${file}"`, { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 }));
  return _lus.get(file);
}

/* Extrait un bloc depuis `marker` jusqu'à la fermeture équilibrée de la première
   accolade/crochet rencontré. Suffisant pour les fonctions de calcul ciblées
   (aucune ne contient de { } ou [ ] dans des littéraux de chaîne). */
function extract(src, marker) {
  const start = src.indexOf(marker);
  if (start === -1) throw new Error(`Marqueur introuvable : "${marker}"`);
  let i = start;
  while (i < src.length && src[i] !== '{' && src[i] !== '[') i++;
  const open = src[i], close = open === '{' ? '}' : ']';
  let depth = 0;
  for (; i < src.length; i++) {
    if (src[i] === open) depth++;
    else if (src[i] === close) { depth--; if (depth === 0) return src.slice(start, i + 1) + ';'; }
  }
  throw new Error(`Bloc non fermé pour : "${marker}"`);
}

const failures = [];
let assertions = 0;
function eq(actual, expected, label) {
  assertions++;
  const a = JSON.stringify(actual), e = JSON.stringify(expected);
  if (a !== e) failures.push(`${label} : attendu ${e}, obtenu ${a}`);
}
function ok(cond, label) {
  assertions++;
  if (!cond) failures.push(label);
}

/* ══════════ joueurs.html + js/rules-2024.js ══════════ */
{
  const J = staged('joueurs.html');
  const R = staged('js/rules-2024.js'); // données de règles extraites
  const window = {};
  eval([
    extract(J, 'function mod(score)'),
    extract(J, 'function pb(niveau)'),
    extract(J, 'function esc(val)'),
    extract(J, 'function getClasses(c)'),
    extract(J, 'function getTotalLevel(c)'),
    extract(R, 'const EFFETS_OBJETS'),
    extract(J, 'const CLES_SCORES'),
    extract(J, 'function nomObjetNorm(n)'),
    extract(J, 'function scoreBase(c, cle)'),
    extract(J, 'function estNain(c)'),
    extract(J, 'function sansArmure(c)'),
    extract(J, 'function effetsObjetsActifs(c, inv)'),
    extract(J, 'function appliquerScoresObjets(c)'),
    extract(J, 'function synchroniserObjets(c, inv)'),
    extract(J, 'function rappelsAube(c, inv, tirer = () => Math.floor(Math.random() * 100) + 1)'),
    extract(J, 'function classesReelles(c)'),
    extract(R, 'const BACKGROUND_EQUIP'),
    extract(J, 'function equipementHistorique(bg, choix, outil)'),
    extract(J, 'function fusionnerObjets(items, ajout)'),
    extract(J, 'function migrerInspiration(pd, c)'),
    extract(J, 'function relancerD20(mode, des, nouveau)'),
    extract(J, 'const RESSOURCES_2014'),
    extract(J, 'const RESSOURCES_RENOMMEES'),
    extract(J, 'function migrerRessources2024(c)'),
    extract(J, 'function reposCourtRessources(resources)'),
    extract(R, 'const MULTICLASS_SLOTS'),
    extract(R, 'const FULL_CASTER_SLOTS'),
    extract(R, 'const HALF_CASTER_SLOTS'),
    extract(R, 'const THIRD_CASTER_SLOTS'),
    extract(R, 'const WARLOCK_SLOTS'),
    extract(R, 'const ARTIFICER_SLOTS'),
    extract(R, 'const LANCEURS'),
    extract(R, 'function typeLanceur(classe, sousClasse)'),
    extract(R, 'function emplacementsClasse(classe, sousClasse, niveau)'),
    extract(R, 'function niveauLanceurEffectif(classes)'),
    extract(R, 'function emplacementsPersonnage(classes)'),
    extract(J, 'function computeMulticlassSlots(c)'),
    extract(J, 'function emplacementsTotaux(classes)'),
    extract(J, 'function poserEmplacements(c)'),
    extract(J, 'function migrerEmplacements(c)'),
    extract(J, 'const CLASSES_LISTE_COMPLETE'),
    extract(J, 'function normNomSort(n)'),
    extract(J, 'function indexSorts(liste)'),
    extract(J, 'function trouverSorts(txt, idx)'),
    extract(J, 'function sortsDansCapacite(nom, desc, idx)'),
    extract(J, 'function niveauSortMax(classe, sousClasse, niveau)'),
    extract(J, 'function sortsAutomatiques(c, liste)'),
    extract(J, 'function ficheSort(item, extra)'),
    extract(R, 'const TIERS_LANCEURS'),
    extract(R, 'function tiersLanceur(classe, sousClasse)'),
    extract(J, 'function quotaNouveauxSorts(classe, de, a, sousClasse)'),
    extract(J, 'function sortsProposables(c, classe, sousClasse, niveau, liste, mineurs)'),
    extract(J, 'function prerempliPlan(rows, classes)'),
    extract(J, 'function ajouterSortsAuto(c, liste)'),
    extract(R, 'const STARTING_ARMOR'),
    extract(R, 'const STARTING_WEAPONS'),
    extract(R, 'const STARTING_SPELLS'),
    extract(R, 'const PREPARED_SPELLS'),
    extract(R, 'const CLASS_DATA'),
    extract(R, 'const SUBCLASS_DATA'),
    extract(R, 'const SPECIES_DATA'),
    extract(R, 'const DND_CLASSES'),
    extract(R, 'const GENERAL_FEATS'),
    extract(R, 'const CLASS_RESOURCES'),
    extract(R, 'const MULTICLASS_PREREQ'),
    extract(J, 'function syncClassesToLegacy(c)'),
    extract(J, 'function migrerNomsSousClasse(c)'),
    extract(J, 'function abilKeysFromFeat(abilStr)'),
    extract(J, 'function preparedTotal(c)'),
    extract(J, 'function multiclassPrereqCheck(c, className)'),
    extract(R, 'const CANTRIPS_KNOWN'),
    extract(R, 'const PROPRIETES_MAITRISE'),
    extract(R, 'const ARMES_MAITRISE'),
    extract(R, 'const MAITRISES_BASE'),
    extract(R, 'const INVOCATIONS'),
    extract(R, 'const INVOCATIONS_PAR_NIVEAU'),
    extract(R, 'const MANOEUVRES'),
    extract(R, 'const FEATURE_CHOICES'),
    extract(J, 'function armesMaitrisables(className)'),
    extract(J, 'function nbMaitrises(className, niveau)'),
    extract(J, 'function nbManoeuvres(niveau)'),
    extract(J, 'function nomsChoix(nom)'),
    extract(J, 'function choixAuPalier(paliers, niveau)'),
    extract(J, 'function optionsSousClasse(featureName, def, className, niveau, perso)'),
    extract(J, 'function choixSousClasseActifs(c)'),
    extract(J, 'function synchroniserSortsChoisis(c)'),
    extract(J, 'function featureOptions(featureName, className, niveau, persoChoix)'),
    extract(J, 'function synchroniserArcanes(c)'),
    extract(J, 'function synchroniserCompetencesChoisies(c)'),
    extract(J, 'function synchroniserInvocations(c)'),
    extract(J, 'function choixApresMenu(pris, sel, repetables)'),
    extract(J, 'function classeOffreCapacite(className, featureName)'),
    extract(J, 'function languesDeClasse(className, niveau)'),
    extract(J, 'function capacitesRemplacees(className, subclassName, niveau)'),
    extract(J, 'function sousClassesDuNiveau1(className)'),
    extract(J, 'function syncRessourceLameEbene(c)'),
    extract(J, 'function featureChoicesAt(className, subclassName, level, niveauClasse)'),
    extract(J, 'function cleChoix(className, featureName)'),
    extract(J, 'function getFeatureChoice(c, featureName, className)'),
    extract(J, 'function migrerChoixCapacites(c)'),
    extract(J, 'function deDeVie(c)'),
    extract(J, 'function reserveDesDeVie(c)'),
    extract(J, 'function poserDesVieUtilises(c, reserve)'),
    extract(J, 'function infoPacte(c)'),
    extract(J, 'function rendreEmplacementsPacte(c)'),
    extract(J, 'function attenteKey(u)'),
    extract(J, 'function lireAttente(u)'),
    extract(J, 'function marquerAttente(u, revCloud)'),
    extract(J, 'function effacerAttente(u)'),
    extract(J, 'function choisirAuDemarrage(local, distant, attente)'),
    extract(J, 'function ddConcentration(degats)'),
    extract(J, 'function ddbModsActifs(d)'),
    extract(J, 'function ddbCaracteristiques(d, mods)'),
    extract(J, 'function ddbPointsDeVie(d, stats, niveauTotal, mods)'),
    extract(J, 'function migrerNomsAttaques(c)'),
    extract(J, 'function migrerDegatsObjets(c)'),
    extract(J, 'function setFeatureChoice(c, featureName, className, selection)'),
    extract(J, 'function pendingFeatureChoices(c)'),
    extract(J, 'function cantripsAt(className, level)'),
    extract(J, 'function expertiseAt(className, level)'),
    extract(J, 'function bonusHistorique(abilities, mode, b2, b1)'),
    extract(J, 'function appliquerExpertise(c, cles, n)'),
    extract(J, 'function topSlotLevel(slots)'),
    extract(J, 'function aLeDon(c, nom)'),
    extract(J, 'function pvBonusParNiveau(c, classeMontee, sousClasse)'),
    extract(J, 'function pvBonusAcquisition(nom, niveauPerso, niveauClasse)'),
    extract(J, 'function planLevelUp(c, className, opts)'),
    extract(J, 'function abrevAbil(k)'),
    extract(J, 'function abilTexte(t)'),
    extract(J, 'function applyLevelUp(c, plan, choices)'),
    extract(J, 'const SKILLS'),
    extract(J, 'function mineursDesChoix(className, choix)'),
    extract(J, 'function classePlanParDefaut(c)'),
    extract(J, 'function niveauAtteint(c)'),
    extract(J, 'function competencesExpertisables(c)'),
    extract(J, 'function quotasSortsMontee(plan, sousClasse, choixCapacites)'),
    extract(J, 'function optionsSortsMontee(c, plan, quotas, liste)'),
    extract(J, 'function choixDepuisLigne(c, plan, row, liste)'),
    extract(J, 'function manquesLigne(c, plan, row, liste, choix)'),
    extract(J, 'function ajouterSortsChoisis(c, noms, classe, liste)'),
    extract(J, 'function simulerPlan(c, rows, liste)'),
    extract(J, 'function applyStartingGear(c, className, items)'),
    extract(J, 'function startingMaxHp(c, hitDie, speciesEffects)'),
    extract(J, 'function startingSpellHint(className)'),
    extract(J, 'const SIZE_CARRY_MULT'),
    extract(J, 'function carryCapacity(c)'),
    extract(J, 'function coinWeight(currency)'),
    extract(J, 'function inventoryWeight(inv)'),
    extract(J, 'const ARMOR_PRESETS'),
    extract(J, 'function isShieldItem(item)'),
    extract(J, 'function armorFromItem(item)'),
    extract(J, 'function isEquippable(item)'),
    extract(J, 'function defaultArmorConfig(c)'),
    extract(J, 'function aResilienceDraconique(c)'),
    extract(J, 'function poserCADraconique(c)'),
    extract(J, 'function aLeStyle(c, style)'),
    extract(J, 'function attaqueADistance(atk)'),
    extract(J, 'function calculerCA(c)'),
    extract(J, 'function poserCAManuelle(c, valeur)'),
    extract(J, 'function equippedArmorMismatch(c, inv)'),
    extract(J, 'const ATTUNE_MAX'),
    extract(J, 'function isAttunable(item)'),
    extract(J, 'function attunedItems(inv)'),
    extract(J, 'function migrateAttunement(inv)'),
    extract(J, 'function maitrisesDeChoix(c, classe)'),
    extract(J, 'function isProficientWith(c, weaponCat, props)'),
    extract(J, 'function attackFromItem(item, c)'),
    extract(J, 'function syncAttackForItem(c, item, equipped)'),
    extract(J, 'const COIN_RATE'),
    extract(J, 'function purseValue(currency)'),
    extract(J, 'function itemsValue(items)'),
    extract(J, 'function fmtGp(v)'),
    extract(J, 'function searchNotes(pages, query)'),
    extract(J, 'function diffNotes(local, distant)'),
    extract(J, 'function buildWikiIndex(entries)'),
    extract(J, 'function renderNoteMarkdown(texte, wikiIndex)'),
    extract(J, 'window.rollDiceExpr = function'),
  ].join('\n'));
  const rollDiceExpr = window.rollDiceExpr;

  // Bonus de maîtrise (table D&D : 1-4 → +2 … 17-20 → +6)
  [[1,2],[4,2],[5,3],[8,3],[9,4],[12,4],[13,5],[16,5],[17,6],[20,6]]
    .forEach(([n, p]) => eq(pb(n), p, `pb(${n})`));

  // Modificateur de caractéristique
  [[1,-5],[8,-1],[10,0],[11,0],[15,2],[16,3],[20,5],[30,10]]
    .forEach(([s, m]) => eq(mod(s), m, `mod(${s})`));

  // Échappement HTML
  eq(esc('<b "x">&'), '&lt;b &quot;x&quot;&gt;&amp;', 'esc(html)');
  eq(esc(null), '', 'esc(null)');

  // Niveau total multiclasse
  eq(getTotalLevel({ classes: [{ niveau: 3 }, { niveau: '2' }] }), 5, 'getTotalLevel multiclasse');
  eq(getTotalLevel({ niveau: 7 }), 7, 'getTotalLevel legacy');
  eq(getTotalLevel({}), 1, 'getTotalLevel vide');


  /* ── Qui lance quoi : une seule table, trois ecrans ──
     La fiche, l'onglet plan et le multiclassement avaient chacun leur copie de
     la liste des lanceurs, et elles avaient diverge : le Psion etait complet
     d'un cote, demi-lanceur de l'autre, si bien que le meme personnage
     affichait deux tables selon l'ecran. */
  eq(typeLanceur('Psion', ''), 'complet', 'Psion : lanceur complet, partout');
  eq(typeLanceur('Wizard', ''), 'complet', 'Magicien : lanceur complet');
  eq(typeLanceur('Paladin', 'Oath of Devotion'), 'demi', 'Paladin : demi-lanceur');
  eq(typeLanceur('Ranger', 'Hunter'), 'demi', 'Rodeur : demi-lanceur');
  eq(typeLanceur('Warlock', ''), 'pacte', 'Occultiste : magie de pacte');
  eq(typeLanceur('Artificer', ''), 'artificier', 'Artificier : sa propre table');
  eq(typeLanceur('Fighter', 'Champion'), null, 'Champion : aucun sort');
  eq(typeLanceur('Rogue', 'Thief'), null, 'Voleur : aucun sort');
  /* La sous-classe seule fait la difference ici. */
  eq(typeLanceur('Fighter', 'Eldritch Knight'), 'tiers', 'Chevalier Occulte : tiers-lanceur');
  eq(typeLanceur('Rogue', 'Arcane Trickster'), 'tiers', 'Filou Arcanique : tiers-lanceur');
  eq(typeLanceur('', ''), null, 'pas de classe, pas de sorts');

  /* ── Le demi-lanceur 2024 lance des sorts des le niveau 1 ──
     C'est le seul ecart avec la table 2014. Un 0 ici veut dire que la table
     2014 est revenue. */
  eq(emplacementsClasse('Paladin', '', 1), [2,0,0,0,0,0,0,0,0], 'Paladin 1 : 2 emplacements (2024)');
  eq(emplacementsClasse('Ranger', '', 1), [2,0,0,0,0,0,0,0,0], 'Rodeur 1 : 2 emplacements (2024)');
  eq(emplacementsClasse('Paladin', '', 5), [4,2,0,0,0,0,0,0,0], 'Paladin 5');
  eq(emplacementsClasse('Paladin', '', 20), [4,3,3,3,2,0,0,0,0], 'Paladin 20 : plafonne au niveau 5 de sort');

  /* ── Le tiers-lanceur a sa propre table ──
     Elle n'est PAS la table multiclasse au tiers du niveau : un Chevalier
     Occulte 7 a 4 emplacements de niveau 1 et 2 de niveau 2, alors que la regle
     multiclasse (floor(7/3) = 2) n'en donnerait que 3 de niveau 1. Confondre
     les deux est l'erreur naturelle. */
  eq(emplacementsClasse('Fighter', 'Eldritch Knight', 2), [0,0,0,0,0,0,0,0,0], 'Chevalier Occulte 2 : rien avant le niveau 3');
  eq(emplacementsClasse('Fighter', 'Eldritch Knight', 3), [2,0,0,0,0,0,0,0,0], 'Chevalier Occulte 3 : les premiers');
  eq(emplacementsClasse('Fighter', 'Eldritch Knight', 7), [4,2,0,0,0,0,0,0,0], 'Chevalier Occulte 7 : 4/2, pas la table multiclasse');
  eq(emplacementsClasse('Rogue', 'Arcane Trickster', 20), [4,3,3,1,0,0,0,0,0], 'Filou Arcanique 20');
  eq(emplacementsClasse('Fighter', 'Champion', 20), null, 'Champion 20 : toujours aucun sort');

  /* ── Multiclassement : 2024 arrondit AU SUPERIEUR les demi-lanceurs ──
     Niveaux impairs uniquement : c'est la que floor et ceil different. */
  eq(niveauLanceurEffectif([{classe:'Paladin', niveau:5}]), 3, 'Paladin 5 : ceil(5/2) = 3, pas 2');
  eq(niveauLanceurEffectif([{classe:'Ranger', niveau:3}]), 2, 'Rodeur 3 : ceil(3/2) = 2, pas 1');
  eq(niveauLanceurEffectif([{classe:'Paladin', niveau:5}, {classe:'Wizard', niveau:5}]), 8,
     'Paladin 5 + Magicien 5 : 3 + 5 = 8');
  eq(niveauLanceurEffectif([{classe:'Fighter', sousClasse:'Eldritch Knight', niveau:9}]), 3,
     'Chevalier Occulte 9 : floor(9/3) = 3, le tiers arrondit a l\'inferieur');
  eq(niveauLanceurEffectif([{classe:'Fighter', sousClasse:'Eldritch Knight', niveau:8}]), 2,
     'Chevalier Occulte 8 : floor(8/3) = 2');
  eq(niveauLanceurEffectif([{classe:'Fighter', sousClasse:'Champion', niveau:20}]), 0,
     'Champion 20 : ne compte pas');
  eq(niveauLanceurEffectif([{classe:'Warlock', niveau:10}]), 0,
     'Occultiste : la magie de pacte ne se combine pas');

  /* ── Mono ou multi : deux mecanismes, pas un ──
     Un seul lanceur utilise SA table de classe. Passer par la table multiclasse
     donnerait un resultat faux pour un tiers-lanceur. */
  eq(emplacementsPersonnage([{classe:'Fighter', sousClasse:'Eldritch Knight', niveau:7}]),
     [4,2,0,0,0,0,0,0,0], 'Chevalier Occulte seul : sa table de classe');
  eq(emplacementsPersonnage([{classe:'Paladin', sousClasse:'', niveau:5}]),
     [4,2,0,0,0,0,0,0,0], 'Paladin seul : sa table de classe');
  eq(emplacementsPersonnage([{classe:'Fighter', sousClasse:'Champion', niveau:20}]), null,
     'aucun lanceur : aucun emplacement');
  eq(emplacementsPersonnage([{classe:'Warlock', sousClasse:'', niveau:5}]), null,
     'Occultiste seul : magie de pacte, affichee a part');
  /* Un niveau a zero ne doit pas compter comme une classe. */
  eq(emplacementsPersonnage([{classe:'Wizard', sousClasse:'', niveau:0}]), null,
     'une classe a zero niveau ne lance rien');


  /* ── Aucune table d'emplacements hors des regles ──
     Chaque copie privee derive : celle de l'import portait encore le Psion en
     demi-lanceur et l'arrondi 2014 longtemps apres leur correction ailleurs.
     Les motifs ci-dessous sont des lignes caracteristiques des tables ; ils ne
     peuvent apparaitre par hasard dans du code d'interface. */
  {
    const MOTIFS = [
      [/\[\s*4\s*,\s*3\s*,\s*3\s*,\s*3\s*,\s*2\s*,\s*1/, 'lanceur complet / multiclasse'],
      [/\[\s*4\s*,\s*2\s*,\s*0\s*,\s*0\s*,\s*0/,         'demi-lanceur'],
      [/\[\s*0\s*,\s*0\s*,\s*2\s*,\s*0\s*,\s*0/,         'magie de pacte'],
      [/\[\s*4\s*,\s*3\s*,\s*3\s*,\s*1\s*,\s*0/,         'tiers-lanceur'],
    ];
    for (const [re, quoi] of MOTIFS) {
      ok(!re.test(J), 'joueurs.html : table « ' + quoi + '  » recopiee hors des regles');
    }
    /* Et elles existent bien la ou elles doivent etre. */
    for (const [re, quoi] of MOTIFS) {
      ok(re.test(R), 'js/rules-2024.js : la table « ' + quoi + ' » y est');
    }

    /* Les listes de lanceurs ne doivent pas non plus se recopier : c'est par la
       qu'une copie reintroduit le Psion en demi-lanceur. */
    ok(!/HALF_CASTERS|FULL_CASTERS|HALF_CAST_CLS|FULL_CAST_CLS/.test(J),
       'joueurs.html : plus de liste de lanceurs recopiee');
    ok(!/const SLOT_TABLE/.test(J), 'joueurs.html : plus de table d\'emplacements privee');
  }

  // Emplacements de sorts multiclasse (PHB)
  eq(computeMulticlassSlots({ classes: [{ classe: 'Wizard', niveau: 5 }] }),
     [4,3,2,0,0,0,0,0,0], 'slots Wizard 5');
  eq(computeMulticlassSlots({ classes: [{ classe: 'Paladin', niveau: 4 }, { classe: 'Wizard', niveau: 3 }] }),
     [4,3,2,0,0,0,0,0,0], 'slots Paladin4+Wizard3 (eff.5)');
  eq(computeMulticlassSlots({ classes: [{ classe: 'Fighter', niveau: 5 }] }), null, 'slots Fighter (aucun)');
  eq(computeMulticlassSlots({ classes: [{ classe: 'Warlock', niveau: 5 }] }), null, 'slots Warlock (pact magic exclu)');

  // Parseur d'expressions de dés — bornes sur 200 tirages
  for (let k = 0; k < 200; k++) {
    const r = rollDiceExpr('2d6+3');
    ok(r.total >= 5 && r.total <= 15, `rollDiceExpr 2d6+3 hors bornes (${r.total})`);
    if (r.total < 5 || r.total > 15) break;
  }
  ok((() => { const r = rollDiceExpr('d20'); return r.total >= 1 && r.total <= 20; })(), 'rollDiceExpr d20 bornes');
  eq(rollDiceExpr('+3').total, 3, 'rollDiceExpr constante');
  ok(rollDiceExpr('2d6-1').total >= 1, 'rollDiceExpr malus');

  /* ── Cohérence des données de règles 2024 ──
     Les const d'un eval direct ne fuient pas vers la portée appelante :
     on les récupère via une IIFE qui les renvoie. */
  // Le fichier de règles est du JS valide complet : on l'exécute en entier plutôt
  // que d'extraire bloc par bloc (les accolades dans les descriptions piègent le scan).
  const { CLASS_DATA, SPECIES_DATA, BACKGROUND_DATA, GENERAL_FEATS, ORIGIN_FEATS,
          STARTING_EQUIP, DND_CLASSES, SUBCLASS_DATA, PREPARED_SPELLS, SPELL_PREP_STYLE,
          STARTING_SPELLS, LANGUAGES, TOOL_CHOICES, MULTICLASS_PREREQ, STARTING_ARMOR,
          FEATURE_CHOICES, estUA, nomUA, sourceUA, titreUA, STARTING_WEAPONS,
          CANTRIPS_KNOWN, CLASS_RESOURCES, infoUA, UA_SUBCLASSES,
          SUBCLASS_RENOMMEES, SOURCE_LIVRE, livreSource, donsDisponibles, ficheDon,
          /* typeLanceur n'est pas repris ici : les declarations de fonction
             d'un eval direct fuient deja dans cette portee, et le redeclarer en
             const provoquerait un conflit de nom au chargement. */
          LANCEURS, ARMES_MAITRISE, PROPRIETES_MAITRISE, INVOCATIONS, MANOEUVRES } =
    new Function(R + '; return { CLASS_DATA, SPECIES_DATA, BACKGROUND_DATA, GENERAL_FEATS,'
      + ' ORIGIN_FEATS, STARTING_EQUIP, DND_CLASSES, SUBCLASS_DATA, PREPARED_SPELLS,'
      + ' STARTING_SPELLS, LANGUAGES, TOOL_CHOICES, MULTICLASS_PREREQ, STARTING_ARMOR,'
      + ' FEATURE_CHOICES, estUA, nomUA, sourceUA, titreUA, STARTING_WEAPONS,'
      + ' CANTRIPS_KNOWN, CLASS_RESOURCES, infoUA, UA_SUBCLASSES,'
      + ' SUBCLASS_RENOMMEES, SOURCE_LIVRE, livreSource, donsDisponibles, ficheDon,'
      + ' LANCEURS, ARMES_MAITRISE, PROPRIETES_MAITRISE, INVOCATIONS, MANOEUVRES,'
      + ' SPELL_PREP_STYLE };')();
  /* L'invariant qui empeche la divergence de revenir : une classe ne peut pas
     figurer dans deux categories. C'est exactement ce qui s'etait produit — le
     Psion etait a la fois complet et demi-lanceur, et chaque ecran attrapait
     celle qu'il testait en premier. L'ordre de typeLanceur rend aujourd'hui le
     doublon inoffensif, mais il reste un piege arme pour la prochaine lecture. */
  {
    const vues = new Map();
    ['complet', 'demi', 'pacte', 'artificier'].forEach(type =>
      LANCEURS[type].forEach(cls => {
        ok(!vues.has(cls), `LANCEURS : « ${cls} » est a la fois ${vues.get(cls)} et ${type}`);
        vues.set(cls, type);
      }));
    /* Toute classe connue doit etre classee, sinon ses emplacements disparaissent
       en silence le jour ou on en ajoute une. */
    Object.keys(CLASS_DATA).forEach(cls => {
      const sous = Object.keys(SUBCLASS_DATA[cls] || {});
      const lance = !!typeLanceur(cls, '') || sous.some(sc => typeLanceur(cls, sc));
      const attendu = !!(PREPARED_SPELLS[cls] || CANTRIPS_KNOWN[cls] || cls === 'Warlock');
      if (attendu) ok(lance, `${cls} : prepare des sorts mais n'est classe nulle part`);
    });
  }

  const SKILL_KEYS = extract(J, 'const SKILLS = [')
    .match(/key:'([a-z]+)'/g).map(s => s.slice(5, -1));

  // Toutes les classes choisissent leur sous-classe au niveau 3 (PHB 2024)
  Object.entries(CLASS_DATA).forEach(([cls, d]) => {
    const first = Object.entries(d.features)
      .filter(([, fs]) => fs.some(f => f.type === 'subclass'))
      .map(([l]) => +l).sort((a, b) => a - b)[0];
    eq(first, 3, `${cls} : sous-classe au niveau 3`);
    ok(Array.isArray(d.saves) && d.saves.length === 2, `${cls} : 2 jets de sauvegarde`);
    ok(!!DND_CLASSES[cls], `${cls} : présent dans DND_CLASSES (dé de vie)`);
    // Compétences de classe : quota cohérent et clés valides
    ok(d.skillChoices >= 2 && d.skillChoices <= 4, `${cls} : quota de compétences (${d.skillChoices})`);
    ok(Array.isArray(d.skillList) && d.skillList.length >= d.skillChoices,
       `${cls} : liste de compétences au moins aussi grande que le quota`);
    (d.skillList || []).forEach(k =>
      ok(SKILL_KEYS.includes(k), `${cls} : compétence « ${k} » inconnue`));
    eq(new Set(d.skillList).size, (d.skillList || []).length, `${cls} : pas de doublon de compétence`);
  });

  // Backgrounds : clés de compétences valides + origin feat documenté
  Object.entries(BACKGROUND_DATA).forEach(([bg, d]) => {
    eq(d.abilities.length, 3, `${bg} : 3 caractéristiques`);
    ok(!!ficheDon(d.feat)?.desc && !GENERAL_FEATS[d.feat], `${bg} : origin feat « ${d.feat} » documenté`);
    (d.skillKeys || []).forEach(k =>
      ok(SKILL_KEYS.includes(k), `${bg} : clé de compétence « ${k} » inconnue`));
    eq((d.skillKeys || []).length, 2, `${bg} : 2 compétences`);
  });

  // Espèces : vitesse et traits de base présents ; lignées non vides
  const CREATURE_TYPES = ['Humanoid','Aberration','Celestial','Construct','Dragon','Elemental','Fey','Giant','Monstrosity','Plant','Undead'];
  Object.entries(SPECIES_DATA).forEach(([sp, d]) => {
    ok(typeof d.speed === 'number' && d.speed > 0, `${sp} : vitesse définie`);
    ok(typeof d.size === 'string' && d.size.length > 0, `${sp} : taille définie`);
    // Le type conditionne les sorts qui ciblent les Humanoïdes : jamais implicite
    ok(CREATURE_TYPES.includes(d.type), `${sp} : type de créature manquant ou inconnu (${d.type})`);
    ok(Array.isArray(d.traits[1]) && d.traits[1].length > 0, `${sp} : traits de niveau 1`);
    Object.values(d.traits).flat().forEach(t =>
      ok(t.name && typeof t.desc === 'string' && t.desc.length > 15, `${sp}/${t.name} : description trop courte`));
    Object.entries(d.lineages || {}).forEach(([ln, lv]) =>
      ok(Array.isArray(lv[1]) && lv[1].length > 0, `${sp}/${ln} : trait de niveau 1`));
  });
  // Kalashtar (Eberron: Forge of the Artificer) — la seule Aberration jouable
  {
    const k = SPECIES_DATA.Kalashtar;
    ok(!!k, 'Kalashtar présent');
    eq(k.type, 'Aberration', 'Kalashtar : Aberration, pas Humanoïde');
    eq(k.speed, 30, 'Kalashtar : 30 ft');
    eq(k.effects.telepathyPerLevel, 10, 'Kalashtar : télépathie 10 ft/niveau');
    ['Dual Mind','Mental Discipline','Mind Link','Severed from Dreams'].forEach(t =>
      ok(k.traits[1].some(x => x.name === t), `Kalashtar : trait « ${t} »`));
    eq(k.traits[1].length, 4, 'Kalashtar : 4 traits, pas un de plus');
    ok(!k.lineages, 'Kalashtar : aucune lignée');
  }
  eq(Object.keys(SPECIES_DATA).filter(n => SPECIES_DATA[n].type !== 'Humanoid').map(n => n + ':' + SPECIES_DATA[n].type).sort(),
     ['Bariaur:Celestial', 'Changeling:Fey', 'Dracthyr:Dragon', 'Drider:Monstrosity', 'Duskling:Fey', 'Faerie:Fey', 'Forsaken:Undead',
      'Hexblood:Fey', 'Kalashtar:Aberration', 'Lorwyn Changeling:Fey', 'Mechagnome:Construct', 'Myconid:Plant', 'Warforged:Construct'],
     'espèces non-Humanoïdes : hors de portée de Charm Person et Hold Person');

  /* ── Étiquetage Unearthed Arcana ──
     Une option de playtest doit s'annoncer au moment du choix, sinon le joueur
     la découvre en partie. Le contrat : la clé reste le nom nu (c'est elle qui
     part dans la fiche), seul l'affichage porte « (UA) ». */
  {
    const uaEspeces = Object.keys(SPECIES_DATA).filter(n => SPECIES_DATA[n].ua);
    const uaClasses = Object.keys(CLASS_DATA).filter(n => CLASS_DATA[n].ua);

    ok(uaEspeces.length > 0, 'au moins une espèce UA étiquetée');
    ok(uaClasses.includes('Psion'), 'Psion : toujours du playtest (Dark Sun, pas encore paru)');
    ok(!uaClasses.includes('Artificier') && !uaClasses.includes('Artificer'),
       "Artificier : paru dans Eberron: Forge of the Artificer — plus du playtest");

    // Chaque option UA dit d'où elle vient : sans ça, l'infobulle est muette.
    [...uaEspeces, ...uaClasses].forEach(n => {
      ok(typeof sourceUA(n) === 'string' && sourceUA(n).length > 10, `${n} : uaSource manquante`);
      eq(nomUA(n), '(UA) ' + n, `${n} : préfixe « (UA) »`);
      ok(titreUA(n).startsWith(' title="'), `${n} : infobulle de playtest`);
    });

    // Le nom affiché ne doit jamais devenir une clé : sinon un aller-retour
    // fiche → liste enregistrerait « (UA) Myconid » et l'espèce serait perdue.
    [...uaEspeces, ...uaClasses].forEach(n =>
      ok(!SPECIES_DATA[nomUA(n)] && !CLASS_DATA[nomUA(n)], `${n} : le nom affiché n'est pas une clé`));

    // Contenu officiel : jamais préfixé, jamais d'infobulle.
    ['Human', 'Elf', 'Kalashtar', 'Wizard', 'Artificer'].forEach(n => {
      ok(!estUA(n), `${n} : officiel, pas de drapeau UA`);
      eq(nomUA(n), n, `${n} : nom inchangé`);
      ok(!/playtest|Unearthed/i.test(titreUA(n)), `${n} : aucune infobulle de playtest`);
    });
    eq(nomUA(''), '', 'nom vide : pas de préfixe');
    ok(!estUA('EspeceInconnue'), 'espèce inconnue : pas UA');
    eq(nomUA('EspeceInconnue'), 'EspeceInconnue', 'espèce inconnue : nom inchangé');

    // Les cinq espèces de l'UA « Underdark Options 2 » (10 septembre 2026)
    const UNDERDARK = ['Deep Imaskari', 'Drider', 'Illithidkin', 'Kuo-toa', 'Myconid'];
    UNDERDARK.forEach(n => {
      ok(!!SPECIES_DATA[n], `${n} : espèce présente`);
      ok(SPECIES_DATA[n]?.ua, `${n} : étiquetée UA`);
      eq(SPECIES_DATA[n]?.speed, 30, `${n} : 30 ft`);
    });
    eq(SPECIES_DATA['Drider'].type, 'Monstrosity', 'Drider : Monstruosité, pas Humanoïde');
    eq(SPECIES_DATA['Myconid'].type, 'Plant', 'Myconid : Plante, pas Humanoïde');
    // Sorts acquis en montant : le trait doit exister au niveau annoncé
    ok(SPECIES_DATA['Drider'].traits[3]?.some(t => t.name === 'Faerie Fire'), 'Drider : Faerie Fire au niveau 3');
    ok(SPECIES_DATA['Drider'].traits[5]?.some(t => t.name === 'Web'), 'Drider : Web au niveau 5');
    ok(SPECIES_DATA['Illithidkin'].traits[3]?.some(t => t.name === 'Command'), 'Illithidkin : Command au niveau 3');
    ok(SPECIES_DATA['Illithidkin'].traits[5]?.some(t => t.name === 'Levitate'), 'Illithidkin : Levitate au niveau 5');
    ok(SPECIES_DATA['Deep Imaskari'].traits[3]?.some(t => t.name === 'Aura of Unlight'), 'Deep Imaskari : Aura of Unlight au niveau 3');
    // Le Kuo-toa n'a aucune vision dans le noir dans le document publié : c'est
    // voulu, pas un oubli de saisie. On fige le constat pour qu'il se voie.
    ok(!SPECIES_DATA['Kuo-toa'].traits[1].some(t => t.name === 'Darkvision'),
       'Kuo-toa : pas de Darkvision (conforme au document de playtest)');

    // L'Ardling vient d'un autre playtest, écarté du PHB 2024
    ok(SPECIES_DATA['Ardling']?.ua, 'Ardling : étiqueté UA');
    ok(/2022/.test(sourceUA('Ardling')), 'Ardling : source datée de 2022');

    // Télépathie à portée fixe (Illithidkin, Myconid) : entier positif
    Object.entries(SPECIES_DATA).forEach(([sp, d]) => {
      const t = d.effects?.telepathy;
      if (t !== undefined) ok(Number.isInteger(t) && t > 0, `${sp} : telepathy invalide (${t})`);
    });
    eq(SPECIES_DATA['Illithidkin'].effects.telepathy, 30, 'Illithidkin : télépathie 30 ft');
    eq(SPECIES_DATA['Myconid'].effects.telepathy, 30, 'Myconid : télépathie 30 ft');
  }

  // Feats généraux : description non vide
  Object.entries(GENERAL_FEATS).forEach(([f, d]) =>
    ok(typeof d.desc === 'string' && d.desc.length > 20, `feat « ${f} » : description`));

  // Équipement de départ : au moins une option par classe jouable
  Object.entries(STARTING_EQUIP).forEach(([cls, opts]) => {
    ok(opts.length >= 1, `${cls} : option d'équipement`);
    opts.forEach(o => ok(typeof o.gold === 'number', `${cls}/${o.label} : bourse`));
  });
  // Aucune classe ne doit sortir du créateur les mains vides (l'Artificier l'était)
  Object.keys(CLASS_DATA).forEach(cls =>
    ok(!!STARTING_EQUIP[cls], `${cls} : aucun équipement de départ — le créateur laisse la fiche vide`));

  /* ── Équipement de départ → CA et attaques (applyStartingGear) ── */
  const gear = (cls, optIdx, abils) => {
    const c = Object.assign({ for:15, dex:14, con:13, int:12, sag:10, cha:8 }, abils);
    applyStartingGear(c, cls, STARTING_EQUIP[cls][optIdx].items);
    return c;
  };
  // Toute option A doit produire au moins une attaque : sinon un nom d'arme a changé
  // dans STARTING_EQUIP sans être répercuté dans STARTING_WEAPONS.
  Object.keys(STARTING_EQUIP).forEach(cls => {
    const c = gear(cls, 0);
    ok((c.attaques || []).length >= 1, `${cls} option A : aucune arme reconnue`);
    (c.attaques || []).forEach(a => {
      ok(/^\d+d\d+([+-]\d+)?$/.test(a.degats), `${cls}/${a.name} : dégâts mal formés (${a.degats})`);
      ok(['for','dex'].includes(a.atkType), `${cls}/${a.name} : atkType invalide (${a.atkType})`);
      ok(a.prof === true, `${cls}/${a.name} : maîtrise attendue`);
    });
  });
  // Armures : le mode doit correspondre à l'armure reçue
  eq(gear('Cleric', 0).armorConfig.mode, 'medium', 'Clerc : chemise de mailles = intermédiaire');
  eq(gear('Cleric', 0).armorConfig.baseAC, 13, 'Clerc : CA de base 13');
  eq(gear('Cleric', 0).armorConfig.shield, true, 'Clerc : bouclier détecté');
  eq(gear('Fighter', 0).armorConfig.mode, 'heavy', 'Guerrier : cotte de mailles = lourde');
  eq(gear('Fighter', 0).armorConfig.baseAC, 16, 'Guerrier : CA de base 16');
  eq(gear('Rogue', 0).armorConfig.mode, 'light', 'Roublard : armure légère');
  // Défense sans armure : la classe décide quand aucune armure n'est fournie
  eq(gear('Barbarian', 0).armorConfig.mode, 'unarmoredBarb', 'Barbare : défense sans armure');
  eq(gear('Monk', 0).armorConfig.mode, 'unarmoredMonk', 'Moine : défense sans armure');
  eq(gear('Wizard', 0).armorConfig.mode, 'unarmored', 'Magicien : sans armure');
  // Option « or uniquement » : pas d'armure, pas d'attaque, mais un armorConfig valide
  const goldOnly = gear('Barbarian', 1);
  eq(goldOnly.armorConfig.mode, 'unarmoredBarb', 'or seul : la classe décide encore de la CA');
  eq(goldOnly.armorConfig.shield, false, 'or seul : pas de bouclier');
  ok(!goldOnly.attaques, 'or seul : aucune attaque inventée');
  // Dégâts = dé de l'arme + modificateur de la caractéristique utilisée
  eq(gear('Barbarian', 0, { for:17 }).attaques[0].degats, '1d12+3', 'Hache d\'armes 1d12 + FOR 17');
  eq(gear('Barbarian', 0, { for:8 }).attaques[0].degats,  '1d12-1', 'Hache d\'armes avec FOR 8');
  eq(gear('Barbarian', 0, { for:10 }).attaques[0].degats, '1d12',   'Aucun modificateur affiché si 0');
  // Doublons : 4 haches de jet → une seule ligne d'attaque
  eq(gear('Barbarian', 0).attaques.length, 2, 'Barbare : haches de jet regroupées en une ligne');
  // Finesse : la meilleure des deux caractéristiques
  eq(gear('Rogue', 0, { for:10, dex:17 }).attaques[1].atkType, 'dex', 'Épée courte (finesse) → DEX');
  eq(gear('Rogue', 0, { for:17, dex:10 }).attaques[1].atkType, 'for', 'Épée courte (finesse) → FOR');
  // Les armes à distance restent en DEX quelle que soit la FOR
  eq(gear('Ranger', 0, { for:18, dex:10 }).attaques[2].atkType, 'dex', 'Arc long toujours en DEX');
  // Focus d'incantation monté sur bâton : reconnu comme arme
  ok(gear('Wizard', 0).attaques.some(a => a.name === 'Quarterstaff'),
     'Magicien : « Arcane Focus (Quarterstaff) » compte comme un bâton');

  /* ── PV de départ (startingMaxHp) ── */
  eq(startingMaxHp({ con:14 }, '1d8',  {}), 10, 'd8 + CON 14 = 10 PV');
  eq(startingMaxHp({ con:10 }, '1d12', {}), 12, 'd12 + CON 10 = 12 PV');
  eq(startingMaxHp({ con:6 },  '1d6',  {}),  4, 'd6 + CON 6 = 4 PV');
  eq(startingMaxHp({ con:1 },  '1d6',  {}),  1, 'PV jamais sous 1');
  // Robustesse naine : le bonus était affiché sur la fiche mais jamais ajouté
  eq(startingMaxHp({ con:14 }, '1d8', { hpPerLevel:1 }), 11, 'Nain : +1 PV/niveau appliqué');
  eq(startingMaxHp({ con:14 }, '1d8', { speed:25 }),     10, 'Un effet sans PV ne change rien');
  // Toute espèce déclarant hpPerLevel doit être un entier positif
  Object.entries(SPECIES_DATA).forEach(([sp, d]) => {
    const h = d.effects?.hpPerLevel;
    if (h !== undefined) ok(Number.isInteger(h) && h > 0, `${sp} : hpPerLevel invalide (${h})`);
  });

  /* ── Montée de niveau (planLevelUp / applyLevelUp) ── */
  const hero = (over) => Object.assign({
    for:14, dex:14, con:14, int:14, sag:14, cha:14, pvMax:20, pvActuel:20, nbDeVie:2,
  }, over);

  // Caractéristiques des dons : chaque libellé doit se traduire en clés valides
  eq(abilKeysFromFeat('CHA'), ['cha'], 'abilKeysFromFeat simple');
  eq(abilKeysFromFeat('FOR or DEX'), ['for','dex'], 'abilKeysFromFeat « or »');
  eq(abilKeysFromFeat('FOR, DEX or SAG'), ['for','dex','sag'], 'abilKeysFromFeat liste');
  eq(abilKeysFromFeat('choice').length, 6, 'abilKeysFromFeat « choice »');
  Object.entries(GENERAL_FEATS).forEach(([name, f]) => {
    if (!f.asi) return;
    const keys = abilKeysFromFeat(f.abil);
    ok(keys.length > 0, `don « ${name} » : abil « ${f.abil} » illisible`);
    keys.forEach(k => ok(['for','dex','con','int','sag','cha'].includes(k),
      `don « ${name} » : clé « ${k} » invalide`));
  });



  /* ── Une modal ouverte est isolee ── */
  {
    /* Un refus d'applyLevelUp ne doit pas fermer la modal : le joueur y a saisi
       ses PV, sa sous-classe, son don et ses choix de capacite, et un message
       d'erreur devant une modal fermee ne dit pas ou reprendre. L'ordre des
       deux lignes est tout le correctif, donc c'est l'ordre qu'on verifie. */
    /* Le bouton Cancel est declare AVANT Confirm dans le fichier : borner la
       fin sur lui donnait une tranche vide, et les trois assertions passaient
       a cote sans rien dire. On prend donc une fenetre a partir du debut. */
    const debutConf = J.indexOf("$('lvlup-confirm').addEventListener");
    const conf = J.slice(debutConf, debutConf + 3000);
    const iLecture = conf.indexOf('if (!res.ok)');
    const iFermeture = conf.indexOf("overlay.classList.remove('open')");
    ok(iLecture !== -1, 'montee : le resultat est lu');
    ok(iFermeture !== -1, 'montee : la modal se ferme');
    ok(iLecture < iFermeture,
       'montee : un refus ne ferme pas la modal — les choix seraient perdus');

    /* Les raccourcis a une lettre ne doivent pas traverser une modal : le test
       du focus ne suffit pas, puisqu'un clic sur un bouton de la modal sort du
       champ de saisie sans fermer quoi que ce soit. */
    const raccourcis = J.slice(J.indexOf('17b. Raccourcis clavier globaux'),
                               J.indexOf("case '?':"));
    ok(/modalOuverte\(\)/.test(raccourcis),
       'raccourcis : une modal ouverte les absorbe');
    ok(/e\.key !== 'Escape'/.test(raccourcis),
       "raccourcis : Echap reste actif — il ferme la modal");
    /* Les quatre lettres qui changent l'etat du personnage. */
    ["case 'l'", "case 'r'", "case 's'", "case 'd'"].forEach(c =>
      ok(raccourcis.includes(c) || J.includes(c), 'raccourci ' + c + ' toujours present'));

    /* La liste des overlays doit couvrir les modals qui existent vraiment :
       en oublier une la laisse permeable sans que rien ne le signale. */
    const liste = J.slice(J.indexOf('const MODALS = ['), J.indexOf('function modalOuverte'));
    ['.new-char-modal-overlay.open', '.sr-modal-overlay.open',
     '.ddb-modal-overlay.open', '#compendium-overlay.open', '.modal-overlay.open']
      .forEach(sel => ok(liste.includes(sel), 'MODALS : ' + sel + ' surveille'));
    /* Et chaque overlay declare dans le markup doit y figurer. */
    const declares = [...J.matchAll(/id="([a-z0-9-]*overlay[a-z0-9-]*)"/g)].map(m => m[1]);
    declares.filter(id => id !== 'sidebar-overlay').forEach(id => {
      const parClasse = new RegExp('id="' + id + '"[^>]*class="([^"]*)"').exec(J)
                     || new RegExp('class="([^"]*)"[^>]*id="' + id + '"').exec(J);
      const couvert = liste.includes('#' + id)
        || (parClasse && parClasse[1].split(/\s+/).some(c => liste.includes('.' + c + '.open')));
      ok(couvert, 'MODALS : « ' + id +' » n\'est surveille par aucun selecteur');
    });
  }


  /* ── La forme des attaques est celle que la fiche lit ── */
  {
    /* La fiche rend atk.name et atk.degats ; les deux imports ecrivaient
       nom/degat, donc les attaques importees arrivaient sans nom ni degats.
       Les SORTS, eux, utilisent bien nom/degat : les deux formes coexistent,
       et c'est ce qui a permis a la confusion de durer. */
    const canon = { name:'', degats:'', typeDegat:'', atkType:'', prof:true, bonus:'' };
    Object.keys(canon).forEach(k =>
      ok(J.includes("C().attaques.push({ name:''"), 'attaque ajoutee a la main : forme canonique'));

    /* Aucun import ne doit plus poser les anciens noms dans une attaque. */
    const zoneImports = J.slice(J.indexOf('function parseRoll20JSON'), J.indexOf('function parseDnDBeyondJSON') + 20000);
    ok(!/attaques\.push\(\{\s*nom:/.test(zoneImports), 'import : plus de « nom » dans une attaque');
    ok(!/^\s*nom: champ\(l, 'atkname'/m.test(zoneImports), 'Roll20 : plus de « nom » dans une attaque');
    /* Le filtre final lit le meme champ que la construction : en renommer un
       sans l'autre vidait silencieusement toute la liste. */
    ok(!/filter\(a => a\.nom\)/.test(J), 'Roll20 : le filtre lit le champ qui existe');

    /* La migration reprend les fiches deja importees, et ne touche pas aux sorts. */
    const c = { attaques: [{ nom:'Rapière', degat:'1d8+4', typeDegat:'perçant' }],
                spells:   [{ nom:'Trait de feu', degat:'1d10' }] };
    ok(migrerNomsAttaques(c), 'migration : il y a quelque chose a reprendre');
    eq(c.attaques[0].name, 'Rapière', 'migration : le nom est repris');
    eq(c.attaques[0].degats, '1d8+4', 'migration : les degats sont repris');
    eq(c.attaques[0].nom, undefined, 'migration : l\'ancien champ disparait');
    eq(c.spells[0].nom, 'Trait de feu', 'migration : les sorts gardent leur forme');
    eq(c.spells[0].degat, '1d10', 'migration : les degats de sort sont intacts');
    ok(!migrerNomsAttaques(c), 'migration : rien a refaire au second passage');

    /* Une attaque deja a la bonne forme ne doit pas etre ecrasee. */
    const d = { attaques: [{ name:'Arc', degats:'1d8', nom:'VIEUX', degat:'VIEUX' }] };
    migrerNomsAttaques(d);
    eq(d.attaques[0].name, 'Arc', 'migration : ne remplace pas une valeur deja bonne');
    eq(d.attaques[0].degats, '1d8', 'migration : idem pour les degats');
  }

  /* ── Le dé de vie se lit dans toutes ses formes ── */
  {
    /* c.deVie a trois formes selon le chemin de creation. Le repos court la
       lisait avec .replace('1d',''), ce qui marchait pour « 1d10 » mais donnait
       un d5 pour « 5d10 » et un d110 pour « 11d10 » — d'ou un defaut qui ne se
       voyait qu'apres un import. */
    const avec = (deVie, classes) => deDeVie({ deVie, classes });
    const g = [{ classe:'Fighter', sousClasse:'', niveau:5 }];

    eq(avec('1d10', g), 10, 'de de vie : forme normale');
    eq(avec('1d6', g), 6, 'de de vie : d6');
    eq(avec('1d12', g), 12, 'de de vie : d12');
    eq(avec('5d10', g), 10, 'de de vie : forme Roll20 (nombre total devant)');
    eq(avec('11d10', g), 10, 'de de vie : deux chiffres devant');
    /* Plusieurs des : on prend celui de la classe ou il a le plus de niveaux. */
    eq(avec('5d10 + 2d8', [{ classe:'Fighter', niveau:5 }, { classe:'Wizard', niveau:2 }]), 10,
       'de de vie : multiclasse, la classe dominante decide');
    eq(avec('5d10 + 2d8', [{ classe:'Fighter', niveau:2 }, { classe:'Wizard', niveau:5 }]), 6,
       'de de vie : multiclasse, l\'autre sens');
    /* Libelle vide ou illisible : la classe tranche, sinon d8. */
    eq(avec('', g), 10, 'de de vie : sans libelle, la classe decide');
    eq(avec('n\'importe quoi', [{ classe:'', niveau:1 }]), 8, 'de de vie : dernier recours');

    /* Le repos court doit passer par la, pas re-decouper la chaine. */
    ok(/const reserve = reserveDesDeVie\(c\);/.test(J), 'repos court : lit les tailles au lieu de les deviner');
    /* Les trois autres decoupages de « 1d » lisent DND_CLASSES[...].de, dont la
       forme est garantie. C'est la chaine STOCKEE sur le personnage qui ne doit
       plus etre decoupee a l'aveugle, puisqu'elle prend trois formes. */
    {
      let aveugle = false;
      let i = J.indexOf('c.deVie');
      while (i !== -1) {
        if (J.slice(i, i + 60).includes(".replace('1d'")) aveugle = true;
        i = J.indexOf('c.deVie', i + 1);
      }
      ok(!aveugle, 'c.deVie : plus de decoupage a l aveugle');
    }
  }

  /* ── Le libellé suit la classe dominante à la montée ── */
  {
    /* Sans ca, un Magicien qui multiclasse Guerrier garde son d6 pour toujours,
       et le repos court avec. */
    const m = hero({ classes:[{classe:'Wizard',sousClasse:'',niveau:5,customSousClasse:''}], deVie:'1d6' });
    applyLevelUp(m, planLevelUp(m, 'Wizard'), {});
    eq(m.deVie, '1d6', 'mono-classe : le de ne bouge pas');

    const mc = hero({ classes:[{classe:'Wizard',sousClasse:'',niveau:2,customSousClasse:''},
                               {classe:'Fighter',sousClasse:'Champion',niveau:5,customSousClasse:''}],
                      deVie:'1d6' });
    applyLevelUp(mc, planLevelUp(mc, 'Fighter'), {});
    eq(mc.deVie, '1d10', 'multiclasse : le de suit la classe dominante');
    eq(deDeVie(mc), 10, 'et le repos court roulera le bon de');
  }


  /* ── Une feuille vierge n'a pas de classe fantome ── */
  {
    /* emptyCharacter pose une entree de classe vide. La compter donnait un
       niveau total de 1 a un personnage sans classe, puis applyLevelUp
       ajoutait la vraie classe A COTE : deux classes, total 2, des la
       premiere montee. */
    const vierge = () => hero({ classes:[{ classe:'', sousClasse:'', niveau:1, customSousClasse:'' }] });

    eq(classesReelles(vierge()).length, 0, 'feuille vierge : aucune classe reelle');
    eq(classesReelles(hero({ classes:[{classe:'Fighter',niveau:3},{classe:'',niveau:1}] })).length, 1,
       'une entree vide a cote d\'une vraie ne compte pas');

    const c = vierge();
    const p = planLevelUp(c, 'Fighter');
    ok(p.ok, 'feuille vierge : la montee est possible');
    ok(p.isNewClass, 'feuille vierge : la classe est nouvelle');
    eq(p.totalAfter, 1, 'feuille vierge : on arrive au niveau 1, pas 2');
    applyLevelUp(c, p, { hp:8 });
    eq(c.classes.length, 1, 'feuille vierge : une seule classe apres la montee');
    eq(c.classes[0].classe, 'Fighter', 'feuille vierge : la bonne classe');
    eq(getTotalLevel(c), 1, 'feuille vierge : niveau total 1');

    /* Une vraie classe a cote d'une entree vide : l'indice doit designer la
       bonne, sinon le plan et l'application parlent de deux classes
       differentes. */
    const mix = hero({ classes:[{ classe:'', sousClasse:'', niveau:1, customSousClasse:'' },
                                { classe:'Wizard', sousClasse:'', niveau:3, customSousClasse:'' }] });
    const pm = planLevelUp(mix, 'Wizard');
    eq(pm.fromLevel, 3, 'entree vide en tete : le niveau lu est le bon');
    ok(!pm.isNewClass, 'entree vide en tete : la classe existe deja');
    applyLevelUp(mix, pm, { hp:5 });
    eq(mix.classes.length, 1, 'entree vide en tete : elle a disparu');
    eq(mix.classes[0].niveau, 4, 'entree vide en tete : c\'est bien le Magicien qui monte');
  }

  /* ── La vue partagée compte le niveau total ── */
  {
    /* c.niveau vaut le niveau de la PREMIERE classe apres une montee, mais le
       niveau TOTAL apres un import. La vue en tirait le bonus de maitrise. */
    const mc = { niveau: 5, classes:[{classe:'Fighter',niveau:5},{classe:'Wizard',niveau:5}] };
    eq(getTotalLevel(mc), 10, 'multiclasse : le total est 10, pas 5');
    eq(Math.ceil(getTotalLevel(mc) / 4) + 1, 4, 'multiclasse : bonus de maitrise +4');
    eq(Math.ceil((parseInt(mc.niveau) || 1) / 4) + 1, 3, 'et +3 si on croit c.niveau');

    const vue = J.slice(J.indexOf('function renderViewSheet'), J.indexOf('function renderViewSheet') + 4000);
    /* Un const portant le nom d'une fonction appelee juste en dessous la
       masquait : sans avatarPng, la vue plantait sur une zone morte temporelle
       — donc pour presque toutes les fiches, puisque peu portent une image.
       Trouve en essayant de verifier le bonus de maitrise, pas par l'audit. */
    ok(!vue.includes('const avatarHtml ='),
       'vue partagee : plus de const qui masque la fonction avatarHtml');
    ok(vue.includes('const avatarBloc ='),
       'vue partagee : le bloc d\'avatar a son propre nom');
    ok(/const niveau = getTotalLevel\(c\)/.test(vue),
       'vue partagee : le niveau vient du total');
    ok(!/const niveau = parseInt\(c\.niveau\)/.test(vue),
       'vue partagee : plus de confiance a c.niveau');
  }

  /* ── Le bonus d'historique ne se perd plus ── */
  {
    /* La boucle sautait les caracteristiques sans valeur du tableau, et le
       +2/+1 partait avec elles. Ce qui suit est la forme du code, faute de DOM :
       la condition doit dependre AUSSI du bonus, pas seulement de la valeur. */
    /* Trois endroits appellent abilBox.querySelectorAll — on visait par erreur
       celui qui VIDE les cases. On ancre donc sur la ligne qui calcule le
       bonus, qui n'existe que dans le bloc voulu. */
    const debutAbil = J.indexOf("const bonus = bgBonus[k] || 0;");
    const bloc = J.slice(Math.max(0, debutAbil - 400), debutAbil + 400);
    ok(/if \(!s\.value && !bonus\) return/.test(bloc),
       'bonus d\'historique : une case vide ne le fait plus disparaitre');
    ok(/parseInt\(c\[k\]\) \|\| 10/.test(bloc),
       'bonus d\'historique : a defaut de choix, on part de la fiche');
    ok(!/if \(!s\.value\) return;/.test(bloc),
       'bonus d\'historique : plus de sortie seche sur la valeur');
  }

  /* ── Les doublons de nom se signalent ── */
  {
    const bloc = J.slice(J.indexOf('const noteNom'), J.indexOf('const noteNom') + 900);
    ok(bloc.length > 100, 'doublons : le garde existe');
    ok(/already goes by this name/.test(bloc), 'doublons : le joueur est prevenu');
    /* On previent, on n'interdit pas : deux jumeaux sont le droit du joueur. */
    ok(!/return;/.test(bloc.slice(0, bloc.indexOf('addEventListener'))),
       'doublons : aucun blocage, seulement un avertissement');
    /* Le nom par defaut, pas les commentaires : « Nouveau personnage » subsiste
       legitimement dans un commentaire de code, et l'assertion large le prenait
       pour une chaine affichee. */
    ok(!J.includes("trim() || 'Nouveau personnage'"),
       'nom par defaut : plus de francais dans l interface joueur');
    ok(J.includes("trim() || 'New character'"),
       'nom par defaut : New character');
  }


  /* ── Resilient donne la maitrise de sauvegarde ── */
  {
    /* Le don applique son +1 et s'inscrit dans les capacites, mais n'ecrivait
       jamais c.saveXxx. Un Magicien qui le prend en CON pour ses jets de
       Concentration n'avait toujours pas la maitrise sur sa fiche, alors que la
       description affichee la lui promet mot pour mot. */
    const m = hero({ classes:[{classe:'Wizard',sousClasse:'',niveau:3,customSousClasse:''}], con:14 });
    eq(m.saveCon, undefined, 'avant : pas de maitrise en CON');
    const r = applyLevelUp(m, planLevelUp(m, 'Wizard'),
                           { asiMode:'feat', feat:'Resilient', featAbil:'con' });
    eq(m.saveCon, true, 'Resilient : la maitrise de sauvegarde est posee');
    eq(m.con, 15, 'Resilient : le +1 est applique aussi');
    ok(r.log.some(x => /Save proficiency/.test(x)), 'Resilient : le journal le dit');

    /* Les six caracteristiques ecrivent la bonne cle. */
    const CLES = { for:'saveFor', dex:'saveDex', con:'saveCon',
                   int:'saveInt', sag:'saveSag', cha:'saveCha' };
    for (const [abil, cle] of Object.entries(CLES)) {
      const h = hero({ classes:[{classe:'Wizard',sousClasse:'',niveau:3,customSousClasse:''}] });
      applyLevelUp(h, planLevelUp(h, 'Wizard'), { asiMode:'feat', feat:'Resilient', featAbil:abil });
      eq(h[cle], true, 'Resilient ' + abil.toUpperCase() + ' : ' + cle);
    }

    /* Un autre don ne doit pas accorder de maitrise au passage. */
    const autre = hero({ classes:[{classe:'Wizard',sousClasse:'',niveau:3,customSousClasse:''}], con:14 });
    applyLevelUp(autre, planLevelUp(autre, 'Wizard'),
                 { asiMode:'feat', feat:'Durable', featAbil:'con' });
    eq(autre.saveCon, undefined, 'Durable : aucune maitrise accordee');

    /* Le journal parle la langue de l'interface. */
    ok(r.log.some(x => /^Feat : /.test(x)), 'journal : « Feat », pas « Don »');
    ok(!J.includes('\`Don : \${ch.feat}\`'), 'journal : plus de « Don » en francais');
  }

  /* ── Le bonus de maitrise ne se recalcule plus a cote ── */
  {
    /* Deux copies d'une meme formule finissent par diverger : c'est deja arrive
       trois fois dans ce fichier avec les tables d'emplacements. */
    const plan = J.slice(J.indexOf('const pbLigne'), J.indexOf('const pbLigne') + 200);
    ok(/pb\(totalLv\)/.test(plan), 'onglet plan : le bonus vient de pb()');
    ok(!J.includes('Math.ceil(totalLv / 4) + 1'),
       'onglet plan : plus de formule recopiee');
    /* Et pb() donne bien ce que l'ancienne formule donnait, sur toute la plage. */
    for (let n = 1; n <= 20; n++) {
      eq(pb(n), Math.ceil(n / 4) + 1, 'pb(' + n + ') : identique a l ancienne formule');
    }
  }


  /* ── La sous-classe choisie dans la modal entre dans le plan ── */
  {
    /* Le plan etait calcule a l'ouverture de la modal, donc AVANT le choix de
       sous-classe — et le choix ne le recalculait pas. Un Guerrier qui prend
       Eldritch Knight au niveau 3 devient lanceur de sorts : l'ecran n'en
       disait rien, le message d'apres-coup si. */
    const guerrier = () => hero({ classes:[{classe:'Fighter',sousClasse:'',niveau:2,customSousClasse:''}] });

    const sans = planLevelUp(guerrier(), 'Fighter');
    eq(topSlotLevel(sans.slotsAfter), 0, 'Guerrier 3 sans sous-classe : aucun emplacement');

    const ek = planLevelUp(guerrier(), 'Fighter', { subclass:'Eldritch Knight' });
    eq(topSlotLevel(ek.slotsBefore), 0, 'Eldritch Knight : rien avant la montee');
    eq(topSlotLevel(ek.slotsAfter),  1, 'Eldritch Knight : le niveau 3 ouvre les sorts de niveau 1');
    /* computeMulticlassSlots rend null pour un non-lanceur : lire [0] dessus
       faisait PLANTER le test au lieu de le faire echouer, ce qui masquait
       toutes les assertions suivantes. */
    eq((ek.slotsAfter || [])[0], 2, 'Eldritch Knight : deux emplacements de niveau 1');

    /* Une sous-classe non lanceuse ne doit rien inventer. */
    const champ = planLevelUp(guerrier(), 'Fighter', { subclass:'Champion' });
    eq(topSlotLevel(champ.slotsAfter), 0, 'Champion : toujours pas de sorts');

    /* Le Roublard a le meme mecanisme. */
    const rogue = hero({ classes:[{classe:'Rogue',sousClasse:'',niveau:2,customSousClasse:''}] });
    eq(topSlotLevel(planLevelUp(rogue, 'Rogue', { subclass:'Arcane Trickster' }).slotsAfter), 1,
       'Arcane Trickster : le niveau 3 ouvre les sorts de niveau 1');
    eq(topSlotLevel(planLevelUp(rogue, 'Rogue', { subclass:'Thief' }).slotsAfter), 0,
       'Thief : aucun emplacement');

    /* Les nouveautes de la sous-classe retenue apparaissent dans le plan. */
    ok(!sans.subFeatures.length, 'sans sous-classe : aucune capacite de sous-classe annoncee');
    ok(ek.subFeatures.length > 0, 'Eldritch Knight : ses capacites de niveau 3 sont annoncees');
    ok(ek.subFeatures.every(f => f.source === 'Eldritch Knight'),
       'les capacites de sous-classe portent son nom comme source');
    ok(ek.newFeatures.some(f => f.source === 'Eldritch Knight'),
       'la liste des nouveautes inclut la sous-classe');
    eq(ek.subName, 'Eldritch Knight', 'le plan porte la sous-classe retenue');

    /* Une sous-classe inconnue est ignoree, pas injectee. */
    const faux = planLevelUp(guerrier(), 'Fighter', { subclass:'Bladesinger' });
    eq(faux.subName, '', 'sous-classe etrangere a la classe : ignoree');
    eq(topSlotLevel(faux.slotsAfter), 0, 'sous-classe etrangere : aucun emplacement');

    /* Un personnage qui a DEJA sa sous-classe garde la sienne : le menu n'est
       pas affiche, et une valeur residuelle ne doit pas la remplacer. */
    const deja = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:5,customSousClasse:''}] });
    const p6 = planLevelUp(deja, 'Fighter', { subclass:'Eldritch Knight' });
    eq(p6.subName, 'Champion', 'sous-classe deja posee : le pending ne la remplace pas');
    eq(topSlotLevel(p6.slotsAfter), 0, 'sous-classe deja posee : pas de sorts voles a une autre');

    /* Les capacites a choix de la sous-classe sont proposees. Cas reel : une
       fiche importee sans sous-classe qui monte au niveau 7. */
    const tardif = () => hero({ classes:[{classe:'Fighter',sousClasse:'',niveau:6,customSousClasse:''}] });
    const nom = (p) => (p.featureChoices || []).map(f => f.name);
    ok(!nom(planLevelUp(tardif(), 'Fighter')).includes('Additional Fighting Style'),
       'sans sous-classe : le choix du Champion n est pas propose');
    ok(nom(planLevelUp(tardif(), 'Fighter', { subclass:'Champion' })).includes('Additional Fighting Style'),
       'Champion retenu : son choix de niveau 7 est propose');
  }

  /* ── Le plan annonce exactement ce que la montee produit ── */
  {
    /* C'est l'invariant qui a casse : deux calculs separes des memes
       emplacements, l'un dans la modal et l'autre apres coup, qui se sont
       contredits des qu'une sous-classe est entree en jeu. */
    const cas = [];
    Object.keys(CLASS_DATA).forEach(cls => {
      const subs = Object.keys(SUBCLASS_DATA[cls] || {});
      [1, 2, 4, 9, 16].forEach(niv => {
        cas.push([cls, niv, '']);
        if (niv === 2 && subs.length) subs.forEach(sub => cas.push([cls, niv, sub]));
      });
    });
    /* Plus une feuille portant une entree de classe vide : l'ancien calcul
       indexait la mauvaise classe des qu'il y en avait une. */
    cas.push(['Fighter', 2, 'Eldritch Knight', true]);

    cas.forEach(([cls, niv, sub, vide]) => {
      const c = hero({ classes: (vide ? [{ classe:'', sousClasse:'', niveau:1, customSousClasse:'' }] : [])
        .concat([{ classe:cls, sousClasse:'', niveau:niv, customSousClasse:'' }]) });
      const plan = planLevelUp(c, cls, { subclass: sub });
      if (!plan.ok) return;
      const annonce = plan.slotsAfter;
      applyLevelUp(c, plan, { hp:5, subclass: sub });
      eq(annonce, computeMulticlassSlots(c),
         cls + ' ' + niv + '→' + (niv + 1) + (sub ? ' / ' + sub : '') + (vide ? ' (entree vide)' : '')
         + ' : le plan annonce les emplacements reellement obtenus');
    });
  }

  /* ── L'ecran ne recalcule plus les emplacements dans son coin ── */
  {
    ok(!J.includes('function simulateLevel'),
       'simulateLevel supprimee : le plan porte slotsAfter');
    ok(J.includes('topSlotLevel(plan.slotsAfter)'),
       'la modal lit les emplacements du plan');
    /* Le menu de sous-classe recalcule le plan au lieu d afficher un apercu. */
    const h = J.indexOf("$('lvlup-sub').addEventListener('change'");
    ok(h !== -1, 'le menu de sous-classe a bien un gestionnaire');
    const bloc = J.slice(h, h + 260);
    ok(/refresh\(\)/.test(bloc), 'choisir sa sous-classe recalcule le plan');
  }


  /* ── Niveaux d'acquisition verifies sur les tables 2024 ── */
  {
    /* Chacun de ces paliers etait faux et a ete relu sur dnd2024.wikidot.com et
       AideDD. Ils sont ecrits ici en clair : une table qui derive redevient
       invisible a la lecture, c'est comme ca qu'ils s'etaient installes. */
    const noms = (cls, lvl) => (CLASS_DATA[cls]?.features?.[lvl] || []).map(f => f.name);
    const a = (cls, lvl, nom) => ok(noms(cls, lvl).includes(nom),
      cls + ' ' + lvl + ' : ' + nom + ' attendu — trouve ' + JSON.stringify(noms(cls, lvl)));
    const pas = (cls, lvl, nom) => ok(!noms(cls, lvl).includes(nom),
      cls + ' ' + lvl + ' : ' + nom + ' ne doit pas y etre');

    /* BARDE : Expertise 2 et 9, Countercharm 7. */
    a('Bard', 2, 'Expertise');
    a('Bard', 9, 'Expertise');
    pas('Bard', 7, 'Expertise');
    a('Bard', 7, 'Countercharm');
    pas('Bard', 6, 'Countercharm');
    eq(noms('Bard', 6), ['Subclass Feature'], 'Barde 6 : rien que la sous-classe');
    /* « Superior Bardic Inspiration » au niveau 9 etait un doublon sous un autre
       nom de « Superior Inspiration », qui est au 18 et y est toujours. */
    pas('Bard', 9, 'Superior Bardic Inspiration');
    a('Bard', 18, 'Superior Inspiration');
    eq(expertiseAt('Bard', 2), 2, 'Barde 2 : deux competences');
    eq(expertiseAt('Bard', 9), 2, 'Barde 9 : deux de plus');
    eq(expertiseAt('Bard', 7), 0, 'Barde 7 : aucune');

    /* ROUBLARD : 1 et 6. Ils etaient justes — ne pas les aligner sur le Barde. */
    eq(expertiseAt('Rogue', 1), 2, 'Roublard 1 : deux competences');
    eq(expertiseAt('Rogue', 6), 2, 'Roublard 6 : deux de plus');

    /* RODEUR : aucune Expertise au niveau 1 ; une par Deft Explorer au 2 ;
       deux au 9, soit trois en tout. */
    pas('Ranger', 1, 'Expertise');
    eq(noms('Ranger', 1).sort(), ['Favored Enemy','Spellcasting','Weapon Mastery'],
       'Rodeur 1 : trois capacites, pas d Expertise');
    eq(expertiseAt('Ranger', 1), 0, 'Rodeur 1 : aucune competence en Expertise');
    eq(expertiseAt('Ranger', 2), 1, 'Rodeur 2 : une, par Deft Explorer');
    eq(expertiseAt('Ranger', 9), 2, 'Rodeur 9 : deux de plus');
    {
      const de = (CLASS_DATA.Ranger.features[2] || []).find(f => f.name === 'Deft Explorer');
      ok(de && !/\bCanny\b/i.test(de.desc || ''), 'Deft Explorer : « Canny » n existe plus en 2024');
      ok(de && /languages?/i.test(de.desc || ''), 'Deft Explorer : les deux langues sont dites');
      ok(!FEATURE_CHOICES['Deft Explorer'], 'Deft Explorer n est plus un choix');
      const neuf = (CLASS_DATA.Ranger.features[9] || []).find(f => f.name === 'Expertise');
      ok(neuf && /3 total/.test(neuf.desc || ''), 'Rodeur 9 : trois au total, pas quatre');
    }

    /* MAGICIEN : Scholar, six competences, aucune langue. */
    {
      const sc = (CLASS_DATA.Wizard.features[2] || []).find(f => f.name === 'Scholar');
      ok(sc, 'Magicien 2 : Scholar');
      ok(!/language/i.test(sc.desc || ''), 'Scholar : aucune langue accordee');
      ['Arcana','History','Investigation','Medicine','Nature','Religion'].forEach(k =>
        ok(new RegExp(k).test(sc.desc || ''), 'Scholar : ' + k + ' doit etre proposee'));
      eq(expertiseAt('Wizard', 2), 1, 'Scholar : une competence en Expertise');
    }

    /* ENSORCELEUR : metamagie aux niveaux 2, 10 et 17. */
    a('Sorcerer', 2,  'Metamagic');
    a('Sorcerer', 10, 'Metamagic (2 more)');
    a('Sorcerer', 17, 'Metamagic (2 final)');
    /* Et chacun de ces trois paliers doit REELLEMENT proposer deux options :
       la correspondance se fait par nom exact, un libelle qui ne figure pas
       dans FEATURE_CHOICES n'offrait rien du tout. */
    /* Le || {} n'est pas de la coquetterie : sans lui, un palier qui redevient
       muet fait PLANTER le test au lieu de le faire echouer, et toutes les
       assertions suivantes disparaissent avec lui. */
    [[2,'Metamagic'],[10,'Metamagic (2 more)'],[17,'Metamagic (2 final)']].forEach(([lvl, nom]) => {
      const ch = featureChoicesAt('Sorcerer', null, lvl);
      const c0 = ch[0] || {};
      eq(ch.length, 1, 'Ensorceleur ' + lvl + ' : un bloc de choix');
      eq(c0.name, nom, 'Ensorceleur ' + lvl + ' : ' + nom);
      eq(c0.pick, 2, 'Ensorceleur ' + lvl + ' : deux options a retenir');
      eq((c0.options || []).length, 10, 'Ensorceleur ' + lvl + ' : les dix options');
    });
    /* Les trois paliers portent des noms distincts, sinon leurs choix
       s'ecraseraient : la cle de stockage est « classe::nom ». */
    {
      const trois = [2,10,17].map(l => (featureChoicesAt('Sorcerer', null, l)[0] || {}).name);
      eq(new Set(trois).size, 3, 'metamagie : trois libelles distincts');
    }

    /* Toute capacite qui declare expertise doit declarer un entier positif. */
    Object.entries(CLASS_DATA).forEach(([cls, d]) => {
      Object.entries(d.features || {}).forEach(([lvl, liste]) => {
        (liste || []).forEach(f => {
          if (f.expertise === undefined) return;
          ok(Number.isInteger(f.expertise) && f.expertise > 0,
             cls + ' ' + lvl + ' / ' + f.name + ' : expertise invalide (' + f.expertise + ')');
        });
      });
    });
  }


  /* ── Maitrises 2024 : armes, armure, outils ── */
  {
    /* Les listes etaient celles de 2014. Le piege : isProficientWith ne
       cherchait que les mots « martial » et « simple », si bien que corriger le
       texte du Roublard — « Martial weapons that have the Finesse or Light
       property » — l'aurait rendu maitre de TOUTES les armes de guerre. Le
       defaut aurait change de sens sans qu'on le voie. */
    eq(CLASS_DATA.Bard.weaponProf, 'Simple weapons',
       'Barde : armes courantes seulement en 2024');
    eq(CLASS_DATA.Artificer.weaponProf, 'Simple weapons',
       'Artificier : armes courantes seulement');
    ok(/Finesse or Light/.test(CLASS_DATA.Rogue.weaponProf),
       'Roublard : armes de guerre Finesse ou Legeres');
    ok(/that have the Light property/.test(CLASS_DATA.Monk.weaponProf),
       'Moine : armes de guerre Legeres');
    /* Le Druide : ni armure intermediaire, ni restriction sur le metal — la
       phrase de 2014 sur le metal ne figure plus dans le livre. */
    eq(CLASS_DATA.Druid.armorProf, 'Light armor and Shields',
       'Druide : armure legere et boucliers');
    ok(!/metal/i.test(CLASS_DATA.Druid.armorProf), 'Druide : plus d interdiction du metal');
    ok(!/medium/i.test(CLASS_DATA.Druid.armorProf), 'Druide : pas d armure intermediaire');

    /* Outils accordes par la classe au niveau 1. Les huit autres classes du PHB
       n'en accordent aucun : le champ vide est la bonne reponse chez elles. */
    eq(CLASS_DATA.Rogue.toolProf,  "Thieves' Tools", 'Roublard : outils de voleur');
    eq(CLASS_DATA.Druid.toolProf,  'Herbalism Kit',  'Druide : kit d herboriste');
    ok(/Musical Instrument/.test(CLASS_DATA.Bard.toolProf || ''), 'Barde : des instruments');
    ok(/×3/.test(CLASS_DATA.Bard.toolProf || ''),                 'Barde : trois');
    ok(/Artisan/.test(CLASS_DATA.Monk.toolProf || ''),            'Moine : outils d artisan');
    ok(/or Musical Instrument/.test(CLASS_DATA.Monk.toolProf || ''), 'Moine : ou un instrument');
    ok(/Tinker/.test(CLASS_DATA.Artificer.toolProf || ''),        'Artificier : outils de bricoleur');
    /* Le Clerc avait recu par erreur les outils de l'Artificier, faute d un
       ancrage borne a la bonne classe. */
    ['Barbarian','Cleric','Fighter','Paladin','Ranger','Sorcerer','Warlock','Wizard']
      .forEach(cls => ok(!CLASS_DATA[cls].toolProf,
        cls + ' : aucune maitrise d outils de classe en 2024'));

    /* Les outils de la classe arrivent sur la fiche. Ils y etaient absents :
       cinq classes en accordent au niveau 1 et le createur n en ecrivait aucun. */
    {
      const i = J.indexOf('// Maîtrises : armures + armes');
      ok(i !== -1, 'le bloc des maitrises du createur existe');
      const b = J.slice(i, i + 1400);
      ok(/cd?.toolProf/.test(b), 'createur : les outils de la classe sont lus');
      ok(/Tools: /.test(b), 'createur : ils sont ecrits sur la fiche');
      /* Le doublon classe + historique est signale, pas tranche en silence. */
      ok(/memeOutil/.test(b), 'createur : le doublon d outil est signale');
      ok(b.includes('new Set(outils)'), 'createur : pas de doublon dans la liste');
    }

    /* La maitrise conditionnelle, arme par arme. */
    const h = (cls) => hero({ classes:[{ classe:cls, sousClasse:'', niveau:5, customSousClasse:'' }] });
    const CAS = [
      ['Rogue',  'martial', { finesse:true,  light:false }, true,  'rapiere'],
      ['Rogue',  'martial', { finesse:true,  light:true  }, true,  'epee courte'],
      ['Rogue',  'martial', { finesse:false, light:false }, false, 'epee a deux mains'],
      ['Rogue',  'simple',  { finesse:true,  light:true  }, true,  'dague'],
      ['Monk',   'martial', { finesse:true,  light:true  }, true,  'cimeterre'],
      ['Monk',   'martial', { finesse:true,  light:false }, false, 'rapiere (Finesse sans Legere)'],
      ['Monk',   'martial', { finesse:false, light:false }, false, 'hache d armes'],
      ['Bard',   'martial', { finesse:false, light:false }, false, 'epee longue'],
      ['Bard',   'simple',  { finesse:true,  light:true  }, true,  'dague'],
      ['Fighter','martial', { finesse:false, light:false }, true,  'epee a deux mains'],
      ['Wizard', 'martial', { finesse:false, light:false }, false, 'epee a deux mains'],
      ['Wizard', 'simple',  { finesse:true,  light:true  }, true,  'dague'],
    ];
    CAS.forEach(([cls, cat, props, attendu, quoi]) =>
      eq(isProficientWith(h(cls), cat, props), attendu,
         cls + ' + ' + quoi + ' (' + cat + ')'));

    /* Multiclassage : les maitrises se cumulent, elles ne se melangent pas.
       Un texte concatene aurait fait lire la condition du Roublard a travers
       la liste du Guerrier. */
    const mc = hero({ classes:[{ classe:'Rogue', sousClasse:'', niveau:3, customSousClasse:'' },
                               { classe:'Fighter', sousClasse:'', niveau:2, customSousClasse:'' }] });
    ok(isProficientWith(mc, 'martial', { finesse:false, light:false }),
       'Roublard/Guerrier : le Guerrier donne l epee a deux mains');
    const mc2 = hero({ classes:[{ classe:'Rogue', sousClasse:'', niveau:3, customSousClasse:'' },
                                { classe:'Wizard', sousClasse:'', niveau:2, customSousClasse:'' }] });
    ok(!isProficientWith(mc2, 'martial', { finesse:false, light:false }),
       'Roublard/Magicien : ni l un ni l autre ne la donne');

    /* Propriete inconnue : on ne tranche pas contre le joueur. */
    ok(isProficientWith(h('Rogue'), 'martial', {}),
       'arme de guerre aux proprietes inconnues : pas de malus invente');
    ok(isProficientWith({ classes:[{ classe:'ClasseMaison', niveau:3 }] }, 'martial', { finesse:false }),
       'classe inconnue : pas de malus invente');

    /* La table d'armes porte desormais categorie et propriete Legere : sans
       elles, la maitrise conditionnelle n'a pas de quoi repondre. */
    const W = STARTING_WEAPONS;
    eq(W.Shortsword.cat, 'martial', 'epee courte : arme de guerre');
    eq(W.Dagger.cat,     'simple',  'dague : arme courante');
    ok(W.Scimitar.light,   'cimeterre : Legere');
    ok(W.Shortsword.light, 'epee courte : Legere');
    ok(!W.Longsword.light, 'epee longue : pas Legere');
    ok(!W.Greatsword.light,'epee a deux mains : pas Legere');
    /* La Serpe n'a pas Finesse en 2024 : Simple, Legere, 1d4 tranchant. */
    ok(!W.Sickle.finesse, 'serpe : pas de Finesse en 2024');
    ok(W.Sickle.light,    'serpe : Legere');
    Object.entries(W).forEach(([nom, w]) =>
      ok(w.cat === 'simple' || w.cat === 'martial', nom + ' : categorie manquante ou invalide'));

    /* Et le bout en bout : la ligne d'attaque construite depuis un objet porte
       la bonne maitrise, categorie et propriete venant de la table. */
    [['Rogue','Shortsword',true],['Rogue','Greatsword',false],['Rogue','Dagger',true],
     ['Wizard','Greatsword',false],['Monk','Scimitar',true],['Monk','Greataxe',false],
     ['Bard','Longsword',false],['Fighter','Greatsword',true]].forEach(([cls, nom, attendu]) => {
      const a = attackFromItem({ name:nom }, h(cls));
      ok(a, cls + ' + ' + nom + ' : une attaque est construite');
      eq(a?.prof, attendu, cls + ' + ' + nom + ' : maitrise');
    });
  }


  /* ── Listes, langues et ordres ── */
  {
    /* Le Magicien avait six competences au lieu de sept : Nature manquait. */
    eq(CLASS_DATA.Wizard.skillList.length, 7, 'Magicien : sept competences au choix');
    ok(CLASS_DATA.Wizard.skillList.includes('nature'), 'Magicien : Nature en fait partie');
    eq(CLASS_DATA.Wizard.skillChoices, 2, 'Magicien : deux a retenir');

    /* Les ordres : un bonus egal au modificateur de Sagesse, pas une Expertise
       ni un sort de Nature toujours prepare. */
    {
      const d = FEATURE_CHOICES['Divine Order'].desc;
      ok(!/Expertise/i.test(d.Thaumaturge), 'Thaumaturge : ce n est pas une Expertise');
      ok(/WIS modifier/.test(d.Thaumaturge), 'Thaumaturge : un bonus egal au mod. de SAG');
      ok(/Arcana or Religion/.test(d.Thaumaturge), 'Thaumaturge : Arcanes ou Religion');
      ok(/Heavy armor/.test(d.Protector), 'Protecteur : armures lourdes');
      ok(/Martial weapons/.test(d.Protector), 'Protecteur : armes de guerre');
      const p = FEATURE_CHOICES['Primal Order'].desc;
      ok(!/always prepared/i.test(p.Magician), 'Magicien : aucun sort toujours prepare dans cette option');
      ok(/Druid cantrip/.test(p.Magician), 'Magicien : un sort mineur de Druide');
      ok(/WIS modifier/.test(p.Magician), 'Magicien : un bonus egal au mod. de SAG');
      ok(/Medium armor/.test(p.Warden), 'Gardien : armures intermediaires');
      ok(!/Heavy/.test(p.Warden), 'Gardien : jamais les armures lourdes');
    }

    /* Les langues accordees par la classe. */
    {
      const r = languesDeClasse('Rogue', 1);
      eq(r.accordees, ["Thieves' Cant"], 'Roublard : l argot des voleurs');
      eq(r.choix.length, 1, 'Roublard : une langue de plus a choisir');
      /* Le || {} evite qu une liste vide fasse PLANTER le test au lieu de le
         faire echouer — toutes les assertions suivantes disparaitraient. */
      const rc = r.choix[0] || {};
      eq(rc.nb, 1, 'Roublard : une seule');
      /* « from the language tables in Chapter 2 », au pluriel : c'est
         l'aptitude qui ouvre la table rare, que l'origine interdit. */
      eq((rc.tables || []).slice().sort(), ['rare','standard'], 'Roublard : les DEUX tables');
      eq(rc.source, "Thieves' Cant", 'Roublard : la source est nommee');

      const d = languesDeClasse('Druid', 1);
      eq(d.accordees, ['Druidic'], 'Druide : le druidique');
      eq(d.choix.length, 0, 'Druide : rien a choisir');

      ['Wizard','Fighter','Bard','Cleric'].forEach(c => {
        const l = languesDeClasse(c, 1);
        eq(l.accordees.length, 0, c + ' : aucune langue de classe au niveau 1');
        eq(l.choix.length, 0,     c + ' : aucun choix de langue au niveau 1');
      });

      /* Le niveau borne la lecture, et les bornes tiennent. */
      eq(languesDeClasse('Rogue', 20).accordees, ["Thieves' Cant"], 'Roublard 20 : toujours une seule');
      eq(languesDeClasse('Inconnue', 1).accordees, [], 'classe inconnue : rien, sans planter');
      eq(languesDeClasse('Rogue', 0).accordees, ["Thieves' Cant"], 'niveau 0 : ramene a 1');
      eq(languesDeClasse('Rogue', 99).accordees, ["Thieves' Cant"], 'niveau hors borne : ramene a 20');
    }

    /* Le druidique avait perdu son sort, et le jet n etait pas le bon. */
    {
      const dr = (CLASS_DATA.Druid.features[1] || []).find(f => f.name === 'Druidic');
      ok(/Speak with Animals/.test(dr.desc), 'Druidique : Communication avec les animaux toujours prepare');
      ok(/Investigation/.test(dr.desc), 'Druidique : le jet est une Investigation');
      ok(!/Perception check/.test(dr.desc), 'Druidique : ce n est pas une Perception');
      const tc = (CLASS_DATA.Rogue.features[1] || []).find(f => f.name === "Thieves' Cant");
      ok(/one other language/.test(tc.desc), 'Argot des voleurs : la seconde langue est dite');
    }

    /* L ecran de creation ne puise plus dans la table rare pour l origine.
       « Common plus two languages you roll or choose from the Standard
       Languages table » : la table rare s ouvre par une aptitude. */
    {
      const i = J.indexOf('const langOpts =');
      ok(i !== -1, 'le constructeur des menus de langue existe');
      const bloc = J.slice(i, i + 700);
      ok(/tables \|\| \['standard'\]/.test(bloc),
         'creation : la table standard par defaut, la rare sur demande');
      /* Les deux menus d origine s appellent sans table : donc standard. */
      ok(/selLang1\.innerHTML = langOpts\(\);/.test(J), 'langue 1 : table standard');
      ok(/selLang2\.innerHTML = langOpts\(\);/.test(J), 'langue 2 : table standard');
      /* Et la langue accordee par la classe n est pas reproposee au choix. */
      ok(/langOpts\('', ch\.tables, lg\.accordees\)/.test(J),
         'la langue deja accordee est exclue du choix');
      /* Les langues de classe arrivent sur la fiche. */
      const k = J.indexOf("c.langues = ['Common'");
      ok(k !== -1, 'les langues sont ecrites sur la fiche');
      ok(/lg\.accordees/.test(J.slice(k - 300, k + 300)),
         'la fiche recoit aussi les langues de la classe');
    }
  }


  /* ── Bottes d'arme : les colonnes de progression ── */
  {
    /* Le Barbare et le Guerrier ont une COLONNE « Weapon Mastery » dans leur
       table : le nombre d'armes augmente avec le niveau. Le site le figeait a
       sa valeur du niveau 1 — un Guerrier 16 en maitrisait trois au lieu de six.
       Chiffres releves dans les tables elles-memes, pas dans un resume : le
       premier resume automatique annoncait « 3 puis 4 a partir du niveau 5 »
       pour le Guerrier, ce que la table dement ligne par ligne. */
    const noms = (cls, lvl) => (CLASS_DATA[cls]?.features?.[lvl] || []).map(f => f.name);
    const palier = (cls, lvl, nb) => ok(noms(cls, lvl).includes('Weapon Mastery (' + nb + ' weapons)'),
      cls + ' ' + lvl + ' : ' + nb + ' armes — trouve ' + JSON.stringify(noms(cls, lvl)));

    palier('Barbarian',  4, 3);
    palier('Barbarian', 10, 4);
    palier('Fighter',    4, 4);
    palier('Fighter',   10, 5);
    palier('Fighter',   16, 6);

    /* Et nulle part ailleurs : un palier de trop vaut un palier manquant. */
    const paliersDe = (cls) => Object.entries(CLASS_DATA[cls].features || {})
      .filter(([, l]) => (l || []).some(f => /^Weapon Mastery \(/.test(f.name)))
      .map(([lv]) => +lv).sort((a, b) => a - b);
    eq(paliersDe('Barbarian'), [4, 10],     'Barbare : deux paliers, pas plus');
    eq(paliersDe('Fighter'),   [4, 10, 16], 'Guerrier : trois paliers');
    /* Le Paladin, le Rodeur et le Roublard n'ont pas de colonne : deux armes
       du niveau 1 au niveau 20. */
    ['Paladin','Ranger','Rogue'].forEach(cls =>
      eq(paliersDe(cls), [], cls + ' : aucun palier, le nombre ne bouge pas'));

    /* Les cinq classes qui ont la capacite, et elles seules. */
    const aLaCapacite = Object.keys(CLASS_DATA).filter(cls =>
      (CLASS_DATA[cls].features?.[1] || []).some(f => f.name === 'Weapon Mastery'));
    eq(aLaCapacite.sort(), ['Barbarian','Fighter','Paladin','Ranger','Rogue'],
       'seules ces cinq classes ont des bottes d armes');
    /* Le Barde, le Moine et l'Artificier n'en ont pas — ni dans la classe, ni
       dans leurs sous-classes. */
    ['Bard','Monk','Artificer','Druid','Cleric','Wizard','Sorcerer','Warlock'].forEach(cls =>
      ok(!classeOffreCapacite(cls, 'Weapon Mastery'), cls + ' : aucune botte d arme'));

    /* Les deux libelles qui etaient faux. */
    {
      const wm = (cls) => (CLASS_DATA[cls].features[1] || []).find(f => f.name === 'Weapon Mastery');
      ok(/Melee/.test(wm('Barbarian').desc), 'Barbare : des armes de MELEE');
      ok(!/Finesse or Ranged/.test(wm('Rogue').desc),
         'Roublard : la restriction ne vient pas de la capacite');
      ok(/proficient with/.test(wm('Rogue').desc),
         'Roublard : les armes qu il maitrise');
      ok(/3 kinds/.test(wm('Fighter').desc), 'Guerrier : trois au niveau 1');
    }
  }


  /* ── Les modifications faites hors ligne survivent a la reouverture ── */
  {
    /* La restauration de session chargeait toujours le cloud et ecrasait la
       copie locale : tout ce qui avait ete fait hors ligne disparaissait, sans
       message. Scenario rejoue dans la page reelle avant et apres correction. */
    const f = (rev) => ({ _rev: rev });
    eq(choisirAuDemarrage(f(7), f(5), { base: 5 }), 'local',
       'hors ligne puis reouverture, cloud inchange : on reprend la copie locale');
    eq(choisirAuDemarrage(f(7), f(7), { base: 5 }), 'distant',
       'le cloud a deja recu nos modifs (envoi a la fermeture abouti) : on charge le cloud');
    eq(choisirAuDemarrage(f(7), f(6), { base: 5 }), 'conflit',
       'quelqu un d autre a ecrit entre-temps : conflit, notre version mise de cote');
    eq(choisirAuDemarrage(f(7), f(9), { base: 5 }), 'conflit',
       'le cloud est passe devant : conflit aussi');
    eq(choisirAuDemarrage(f(4), f(5), null), 'distant',
       'rien en attente : le cloud gagne, comme avant');
    eq(choisirAuDemarrage(null, f(5), { base: 5 }), 'distant',
       'pas de copie locale : le cloud');
    /* Premiere sauvegarde d un compte : pas de _rev du tout. */
    eq(choisirAuDemarrage({}, {}, { base: null }), 'distant', 'aucune revision des deux cotes : identiques');
    eq(choisirAuDemarrage(f(1), {}, { base: null }), 'local', 'premiere sauvegarde jamais arrivee : on la reprend');

    /* La base n'est posee qu'au debut d'une serie de sauvegardes restees
       locales : les suivantes gardent la revision ou le cloud etait reste. */
    const memoire = {};
    const precedent = globalThis.localStorage;
    globalThis.localStorage = {
      getItem: k => (k in memoire ? memoire[k] : null),
      setItem: (k, v) => { memoire[k] = String(v); },
      removeItem: k => { delete memoire[k]; },
    };
    try {
      eq(lireAttente('u1'), null, 'au depart, rien en attente');
      eq(marquerAttente('u1', 5), { base: 5 }, 'premiere sauvegarde locale : base 5');
      eq(marquerAttente('u1', 6), { base: 5 }, 'la suivante garde la base 5');
      eq(marquerAttente('u1', 7), { base: 5 }, 'et la suivante aussi');
      eq(lireAttente('u2'), null, 'un autre compte n est pas touche');
      effacerAttente('u1');
      eq(lireAttente('u1'), null, 'effacee une fois le cloud a jour');
      eq(marquerAttente('u1', 8), { base: 8 }, 'une nouvelle serie repart de la revision courante');
      eq(marquerAttente('u3', undefined), { base: null }, 'sans revision : base nulle');
      /* Une cle illisible ne doit pas faire planter la sauvegarde. */
      memoire[attenteKey('u4')] = '{pas du json';
      eq(lireAttente('u4'), null, 'cle illisible : traitee comme absente');
    } finally { globalThis.localStorage = precedent; }

    /* Les chemins de sauvegarde utilisent la base, pas la revision locale. */
    const ts = J.slice(J.indexOf('function triggerSave()'), J.indexOf('function flushPendingSave()'));
    ok(/const attente = marquerAttente\(currentUser, prevRev\);/.test(ts), 'triggerSave marque l attente');
    ok(/sbUpdateDataGuarded\(currentUser, _json, attente\.base\)/.test(ts),
       'triggerSave attend la revision ou le cloud etait reste');
    ok(/_lastSaveAt = Date\.now\(\);\s*\n\s*(?:poserBaseJoueur\(_json\);\s*\n\s*)?effacerAttente\(currentUser\);/.test(ts), 'succes : l attente est effacee');
    ok(/saveConflictSnapshot\(currentUser, _json\);\s*\n\s*effacerAttente\(currentUser\);/.test(ts),
       'conflit : la copie de conflit prend le relais');
    const fl = J.slice(J.indexOf('function flushPendingSave()'), J.indexOf('function flushPendingSave()') + 2600);
    ok(/marquerAttente\(u, prevRev\)/.test(fl), 'fermeture : l attente est marquee');
    /* keepalive est refuse au-dela de 64 Ko : le compte se fait en OCTETS. Une
       chaine de 40 000 « é » fait 80 000 octets — le nombre de caracteres
       l aurait laissee passer. */
    ok(/new TextEncoder\(\)\.encode\(body\)\.length < 64000/.test(fl), 'fermeture : la taille se compte en octets');
    ok(/keepalive: petit/.test(fl), 'fermeture : keepalive seulement sous 64 Ko');
    ok(/rows\.length\) effacerAttente\(u\)/.test(fl), 'fermeture : l attente n est effacee que si le cloud a accepte');

    /* Retour du reseau : plus d ecriture forcee. */
    const on = J.slice(J.indexOf("window.addEventListener('online'"), J.indexOf("window.addEventListener('online'") + 900);
    ok(/if \(lireAttente\(currentUser\)\) triggerSave\(\);/.test(on), 'retour du reseau : par le chemin garde');
    ok(!/sbUpdateData\(currentUser, playerData\)/.test(on), 'retour du reseau : plus d ecriture sans garde');

    /* Deconnexion : la derniere modification part d abord. */
    const lo = J.slice(J.indexOf("getElementById('btn-logout').addEventListener"), J.indexOf("getElementById('btn-logout').addEventListener") + 600);
    const iFlush = lo.indexOf('flushPendingSave();'), iVide = lo.indexOf('playerData = null');
    ok(iFlush !== -1 && iVide !== -1 && iFlush < iVide, 'deconnexion : la sauvegarde en attente part avant de vider la fiche');

    /* Le demarrage passe par la decision. */
    ok(/if \(savedUser\) demarrerSession\(savedUser\);/.test(J), 'la restauration passe par demarrerSession');
    const ds = J.slice(J.indexOf('function demarrerSession(savedUser)'), J.indexOf('function demarrerSession(savedUser)') + 1800);
    ok(/const attenteLue = lireAttente\(savedUser\);\s+const choix = choisirAuDemarrage\(local, row\.data, attenteLue\);/.test(ds), 'demarrerSession consulte la copie locale');
    ok(/if \(choix === 'conflit' && baseAttente\) \{[\s\S]{0,300}playerData = fusionDonnees\(baseAttente, local, row\.data\);/.test(ds), 'reouverture apres une partie hors ligne : fusion avec la base gardee');
    ok(/if \(choix === 'conflit'\) showConflictBanner\(savedUser\);/.test(ds), 'conflit : la banniere s affiche');
  }

  /* ── Ctrl+Z n ecrit plus les PV d un personnage sur un autre ── */
  {
    /* _hpUndo ne savait pas a qui appartenaient les PV memorises : apres un
       changement de personnage, Ctrl+Z ecrivait ceux de l ancien sur le
       nouveau. Rejoue dans la page reelle : Bram reste a 40 PV. */
    const mem = J.slice(J.indexOf('let _hpUndo = null;'), J.indexOf('let _hpUndo = null;') + 700);
    ok(/_hpUndo = \{ user: currentUser, charId: playerData\.activeCharId,/.test(mem),
       'les PV memorises portent leur personnage et leur compte');
    const z = J.slice(J.indexOf("if (e.ctrlKey && e.key === 'z'"), J.indexOf("if (e.ctrlKey && e.key === 'z'") + 700);
    ok(/if \(user !== currentUser \|\| charId !== playerData\.activeCharId\) return;/.test(z),
       'Ctrl+Z ne s applique qu au personnage qui a subi le changement');
    ok(z.indexOf('_hpUndo = null;') < z.indexOf('Object.assign(C(), pv)'), 'l annulation est consommee avant d etre appliquee');
  }

  /* ── L initiative du bandeau ne compte plus deux fois la DEX ── */
  {
    /* c.initiative est le bonus TOTAL ; le bandeau y rajoutait la DEX, et +3
       devenait +6 des le second rendu. Rejoue dans la page : +3 sur trois
       rendus, +5 en manuel. */
    /* La formule vit dans bonusInitiative, partagee par le bandeau et la vue
       partagee : on la teste par ses valeurs. */
    const h = J.slice(J.indexOf('if (initEl) {'), J.indexOf('if (initEl) {') + 900);
    ok(/const total = bonusInitiative\(c\);/.test(h), 'bandeau : passe par bonusInitiative');
    eval(extract(J, 'function modsDe(c, cible)'));
    eval(extract(J, 'function bonusInitiative(c)'));
    eval(extract(J, 'function initiativeAuto(c)'));
    eq(bonusInitiative({ dex:16 }), 3, 'auto : la DEX, une seule fois');
    eq(bonusInitiative({ dex:16, initiative:3 }), 3, 'auto : c.initiative deja ecrit n est pas ajoute a la DEX');
    eq(bonusInitiative({ dex:16, initiative:5, initiativeManuelle:true }), 5, 'manuel : la saisie seule (Alert)');
    eq(bonusInitiative({ dex:8 }), -1, 'auto : DEX negative');
    eq(bonusInitiative({ dex:14, mods:[{ on:true, cible:'init', val:'2' }, { on:false, cible:'init', val:'5' }] }), 4,
       'les mods actifs s ajoutent, les inactifs non');
    eq(bonusInitiative({}), 0, 'fiche vide : +0');
    /* Les imports gardent une initiative qui differe de la DEX (Alert). */
    ok(/initiativeManuelle: initiative !== mod\(stats\.dex\)/.test(J), 'import Roll20 : l initiative importee est gardee');
    ok(/initiativeManuelle: initiative !== dexMod/.test(J), 'import D&D Beyond : l initiative importee est gardee');
  }

  /* ── Jet contre la mort et repos long : les regles 2024 ── */
  {
    /* « Si vous obtenez un 20 sur le d20, vous recuperez 1 point de vie. » La
       fiche ajoutait deux succes et laissait le personnage a 0 PV. Rejoue dans
       la page, des forces : 20 → 1 PV ; 1 → deux echecs ; 12 → un succes. */
    const m = J.slice(J.indexOf("getElementById('death-save-roll-btn')"), J.indexOf("getElementById('death-save-roll-btn')") + 2400);
    ok(/if\s+\(roll === 20\) \{ if \(\(parseInt\(c\.pvActuel\) \|\| 0\) <= 0\) applyHpChange\(1\); succ = 0; fail = 0; \}/.test(m),
       'jet contre la mort : un 20 rend 1 PV');
    ok(!/succ \+ 2/.test(m), 'jet contre la mort : plus de « +2 succes »');
    /* Le de affiche est celui qui compte : plus de second d20 tire a part. */
    ok(/showDamageRoll\('Death Save', \{ total: roll, detail: msg \}/.test(m), 'jet contre la mort : le de affiche est celui qui compte');
    ok(!/showDiceRoll\(/.test(m), 'jet contre la mort : plus de second de, ni d Inspiration consommee');

    /* « Vous recuperez ... tous les des de vie depenses. » La moitie est 2014. */
    const r = J.slice(J.indexOf('function doLongRest()'), J.indexOf('function showToast('));
    ok(/c\.nbDeVieUtilises = 0;/.test(r), 'repos long : tous les des de vie reviennent');
    ok(!/Math\.floor\(totalHd \/ 2\)/.test(r), 'repos long : plus de moitie (regle 2014)');
    /* Le bandeau montre les des restants, plus N/N en permanence. */
    const b = J.slice(J.indexOf("getElementById('vb-hero-hd')"), J.indexOf("getElementById('vb-hero-hd')") + 700);
    ok(/const restants = Math\.max\(0, ndv - \(parseInt\(c\.nbDeVieUtilises\) \|\| 0\)\);/.test(b), 'bandeau : les des restants sur le total');
  }

  /* ── Perception passive et jet de concentration ── */
  {
    /* « Le DD est egal a 10 ou a la moitie des degats subis (arrondir a
       l inferieur) ... jusqu a un DD maximal de 30. » Le site arrondissait au
       superieur et ne plafonnait pas. */
    [[1,10],[19,10],[20,10],[21,10],[22,11],[25,12],[59,29],[60,30],[61,30],[200,30],[0,10]]
      .forEach(([d, dd]) => eq(ddConcentration(d), dd, 'DD de concentration pour ' + d + ' degats'));

    /* Les passives lisent le meme bonus que la liste : Expertise et mods
       compris. Rejoue dans la page : Perception +6 en liste, 16 en passive. */
    const pas = J.slice(J.indexOf('function renderPassiveSkills()'), J.indexOf('function renderPassiveSkills()') + 1400);
    ok(/10 \+ bonusCompetence\(c, p\.key, p\.attr\)/.test(pas), 'passives : 10 + le bonus de la competence');
    ok(/ppEl\.textContent = 10 \+ bonusCompetence\(c, 'perception', 'sag'\)/.test(pas), 'badge PP : meme calcul');
    ok(/const val = bonusCompetence\(c, sk\.key, sk\.attr\);/.test(J), 'la liste des competences lit la meme fonction');
    ok(/const val  = bonusSauvegarde\(c, sv\.key, sv\.attr\);/.test(J), 'la liste des sauvegardes aussi');
    const bc = J.slice(J.indexOf('function bonusCompetence(c, key, attr)'), J.indexOf('function bonusCompetence(c, key, attr)') + 500);
    ok(/bonus \* niveau/.test(bc), 'l Expertise double le bonus de maitrise');

    /* Le jet de concentration : DD partage, bonus de la liste, de affiche tel
       quel, et plus d Inspiration consommee en douce. */
    const cc = J.slice(J.indexOf('Jet de concentration auto'), J.indexOf('Jet de concentration auto') + 2200);
    ok(/const dc = ddConcentration\(dmg\);/.test(cc), 'concentration : le DD de la regle');
    ok(/bonusSauvegarde\(c, 'saveCon', 'con'\)/.test(cc), 'concentration : le bonus de sauvegarde, mods compris');
    ok(!/showDiceRoll\(/.test(cc), 'concentration : plus de showDiceRoll, qui consommait l Inspiration');
    ok(!/maintenue/.test(cc), 'concentration : plus de message en francais');
    /* Les clics −1 / −5 d un meme coup : un seul jet sur le total. A 0 PV, la
       concentration tombe sans jet. */
    const cc2 = J.slice(J.indexOf('Jet de concentration auto'), J.indexOf('Jet de concentration auto') + 3200);
    ok(/const RAFALE_MS = 1200;/.test(cc2) && /cumul \+= Math\.abs\(delta\);/.test(cc2) && /jetConcentration\(dmg\)/.test(cc2), 'concentration : un jet par rafale de degats');
    ok(/if \(\(parseInt\(c\.pvActuel\) \|\| 0\) <= 0\) \{\s+clearTimeout\(minuteur\); minuteur = null; cumul = 0;\s+breakConcentration\(\);/.test(cc2), 'concentration : rompue a 0 PV sans jet');
    /* Fiche : degats a 0 PV et mort instantanee, comme l ecran du MJ. */
    const hp = extract(J, 'function applyHpChange(delta)');
    ok(/resteDegats = -remaining;/.test(hp) && /const excedent = before > 0 \? resteDegats - before : resteDegats;/.test(hp), 'fiche : excedent de degats calcule apres les PV temporaires');
    ok(/if \(excedent >= max\) \{ c\.mortEchecs = 3;/.test(hp) && /else if \(before <= 0\) \{\s+c\.mortEchecs = Math\.min\(3, \(parseInt\(c\.mortEchecs\) \|\| 0\) \+ 1\);/.test(hp), 'fiche : mort instantanee et echec a 0 PV');
  }

  /* ── Sur telephone, les sections qui apparaissent ont leur onglet ── */
  {
    /* La barre de sections n etait construite qu a l ouverture : Classe, Espece
       et Historique, masquees pour un personnage vierge, restaient sans onglet
       apres la creation. Rejoue dans la page a 400 px : les trois onglets
       apparaissent apres la creation, disparaissent au retour sur un vierge. */
    const ra = J.slice(J.indexOf('function renderAll()'), J.indexOf('function renderAll()') + 900);
    ok(/_renderTab\(activeTab\);[\s\S]*buildSecTabBar\(\);\s*\n\}/.test(ra), 'renderAll reconstruit la barre de sections, apres le rendu');
    const bs = J.slice(J.indexOf('function buildSecTabBar()'), J.indexOf('function activateSecTab('));
    ok(/if \(signature === _secTabSignature && bar\.children\.length\) return;/.test(bs),
       'reconstruction seulement si les sections visibles ont change');
    ok(/sections\.some\(s => s\.dataset\.sec === actif\) \? actif/.test(bs), 'l onglet actif reste actif s il existe encore');
    ok(/activateSecTab\(garde, false, premiereFois\)/.test(bs), 'une reconstruction ne fait pas defiler la page');
    /* Une section de classe masquee est videe : l onglet actif forcait son
       affichage avec les capacites du personnage precedent. */
    ok(/section\.style\.display = 'none'; if \(body\) body\.innerHTML = ''; return;/.test(J), 'la section Classe masquee est videe');
  }

  /* ── La vue partagee lit les memes calculs que la fiche ── */
  {
    /* Elle recalculait tout dans son coin, sans les modificateurs : un anneau
       de protection n y changeait ni la CA ni les sauvegardes. Rejoue dans la
       page : CA 16, DEX +7, CON +3, Perception +8, identiques a la fiche. */
    const v = J.slice(J.indexOf('function renderViewSheet('), J.indexOf('function renderViewSheet(') + 9000);
    ok(/const val = bonusSauvegarde\(c, sv\.key, sv\.attr\);/.test(v), 'vue : les sauvegardes de la fiche');
    ok(/const val = bonusCompetence\(c, sk\.key, sk\.attr\);/.test(v), 'vue : les competences de la fiche');
    ok(/\(parseInt\(c\.ca\)\|\|10\) \+ modsDe\(c, 'ac'\)/.test(v), 'vue : la CA avec ses modificateurs');
    ok(/fmtMod\(bonusInitiative\(c\)\)/.test(v), 'vue : l initiative de la fiche');
    ok(/const profBonus = pb\(niveau\);/.test(v), 'vue : le bonus de maitrise de pb()');
    ok(/c\.characterName \|\| slot\?\.name \|\| 'Unnamed'/.test(v), 'vue : le nom du personnage, pas « Unnamed »');
    ok(!/every 30s/.test(v), 'vue : plus de rafraichissement de 30 s annonce a tort');
    /* Les calculs partages lisent le personnage qu on leur passe, pas celui
       qui est connecte : sinon la vue afficherait les mods du visiteur. */
    const bc = J.slice(J.indexOf('function bonusCompetence(c, key, attr)'), J.indexOf('function bonusInitiative(c)'));
    ok(!/abilScore\(|getMod\(/.test(bc), 'les calculs partages ne lisent pas le personnage connecte');
  }


  /* ── Import D&D Beyond : caracteristiques et PV max ── */
  {
    /* Le parseur ne lisait que stats / bonusStats / overrideStats, et prenait
       baseHitPoints — qui n inclut pas la CON — comme PV max. Le calcul suit
       maintenant ddb-importer (Foundry VTT). Ces echantillons sont construits
       d apres sa structure : aucun vrai export n etait disponible. */
    const bonus = (sub, id, value, extra) => Object.assign({ type:'bonus', subType: sub, entityId: id, value, restriction:'' }, extra || {});

    /* 1. Guerrier 5, regles 2024 : l historique accorde l augmentation (don
          « Ability Scores ») ; l espece, ancienne, ne doit donc pas compter. */
    const guerrier = {
      stats: [{id:1,value:15},{id:2,value:12},{id:3,value:14},{id:4,value:8},{id:5,value:10},{id:6,value:13}],
      bonusStats: [], overrideStats: [],
      background: { definition: { grantedFeats: [{ name: 'Ability Scores', featIds: [7001] }] } },
      modifiers: {
        feat: [bonus('strength-score', 1, 2), bonus('constitution-score', 3, 1), bonus('strength-score', 1, 1)],
        race: [bonus('charisma-score', 6, 2)],
        class: [
          bonus('strength-score', 1, 4, { componentId: 120 }),   // capacite du niveau 20 : pas atteinte
        ],
        background: [], item: [{ type:'bonus', subType:'speed', value: 30 }],
      },
      classes: [{ definition: { name: 'Fighter' }, level: 5,
                  classFeatures: [{ definition: { id: 101, requiredLevel: 1 } }, { definition: { id: 120, requiredLevel: 20 } }] }],
      inventory: [
        /* Bottes de vitesse au fond du sac : ne doivent rien donner. */
        { equipped: false, isAttuned: false, definition: { canEquip: true, canAttune: true,
          grantedModifiers: [{ type:'bonus', subType:'speed', value: 30 }] } },
      ],
      baseHitPoints: 34, bonusHitPoints: 0, overrideHitPoints: null, removedHitPoints: 6,
    };
    const mG = ddbModsActifs(guerrier);
    const cG = ddbCaracteristiques(guerrier, mG);
    eq(cG.for, 18, 'D&D Beyond : FOR 15 + 2 (historique) + 1 (ASI) = 18');
    eq(cG.con, 15, 'D&D Beyond : CON 14 + 1 = 15');
    eq(cG.cha, 13, 'D&D Beyond : l espece ancienne ne double pas l augmentation de l historique 2024');
    eq(mG.classe.length, 0, 'D&D Beyond : capacite de classe pas encore atteinte ecartee');
    eq(mG.objets.length, 0, 'D&D Beyond : objet ni equipe ni harmonise sans effet');
    const pG = ddbPointsDeVie(guerrier, cG, 5, mG);
    eq(pG.pvMax, 44, 'D&D Beyond : PV max 34 + CON +2 x 5 = 44');
    eq(pG.pvActuel, 38, 'D&D Beyond : PV actuels = max - degats subis');

    /* 2. Personnage 2014 : l espece donne l augmentation ; don Robuste (+2 par
          niveau total) ; Resilience draconique (+1 par niveau d Ensorceleur). */
    const multi = {
      stats: [{id:1,value:8},{id:2,value:15},{id:3,value:14},{id:4,value:10},{id:5,value:10},{id:6,value:16}],
      bonusStats: [], overrideStats: [],
      background: { definition: { grantedFeats: [] } },
      modifiers: {
        race: [bonus('dexterity-score', 2, 2)],
        feat: [{ type:'bonus', subType:'hit-points-per-level', value: 2, restriction:'', componentId: 999 }],
        class: [{ type:'bonus', subType:'hit-points-per-level', value: 1, restriction:'', componentId: 301 }],
        background: [],
      },
      classes: [
        { definition: { name: 'Rogue' }, level: 2, classFeatures: [{ definition: { id: 201, requiredLevel: 1 } }] },
        { definition: { name: 'Sorcerer' }, level: 3, classFeatures: [{ definition: { id: 301, requiredLevel: 3 } }] },
      ],
      inventory: [], baseHitPoints: 28, removedHitPoints: 0,
    };
    const mM = ddbModsActifs(multi);
    const cM = ddbCaracteristiques(multi, mM);
    eq(cM.dex, 17, 'D&D Beyond 2014 : l espece donne bien +2 DEX');
    const pM = ddbPointsDeVie(multi, cM, 5, mM);
    /* 28 + CON +2 x 5 + Robuste 2 x 5 + Resilience 1 x 3 (niveau d Ensorceleur) */
    eq(pM.pvMax, 51, 'D&D Beyond : Robuste par niveau total, Resilience par niveau de sa classe');

    /* 3. Valeurs forcees sur D&D Beyond. */
    const force = { ...guerrier, overrideStats: [{ id: 1, value: 12 }], overrideHitPoints: 50, bonusHitPoints: 5, removedHitPoints: 10 };
    const mF = ddbModsActifs(force);
    const cF = ddbCaracteristiques(force, mF);
    eq(cF.for, 12, 'D&D Beyond : une valeur forcee remplace tout');
    const pF = ddbPointsDeVie(force, cF, 5, mF);
    eq(pF.pvMax, 55, 'D&D Beyond : PV forces + modificateur de PV max');
    eq(pF.pvActuel, 45, 'D&D Beyond : PV actuels sur le max force');

    /* 4. Gantelets de puissance d ogre : FOR 19 s ils sont harmonises ET portes. */
    const gantelets = (harmonise) => ({
      stats: [{id:1,value:12},{id:2,value:10},{id:3,value:10},{id:4,value:10},{id:5,value:10},{id:6,value:10}],
      modifiers: {}, classes: [], baseHitPoints: 10,
      inventory: [{ equipped: true, isAttuned: harmonise, definition: { canEquip: true, canAttune: true,
        grantedModifiers: [{ type:'set', subType:'strength-score', value: 19, restriction:'' }] } }],
    });
    eq(ddbCaracteristiques(gantelets(true),  ddbModsActifs(gantelets(true))).for, 19, 'D&D Beyond : gantelets harmonises, FOR 19');
    eq(ddbCaracteristiques(gantelets(false), ddbModsActifs(gantelets(false))).for, 12, 'D&D Beyond : gantelets non harmonises, sans effet');

    /* 5. Plafond de 20, et bonusStats qui passe outre. */
    const haut = {
      stats: [{id:1,value:19},{id:2,value:10},{id:3,value:10},{id:4,value:10},{id:5,value:10},{id:6,value:10}],
      bonusStats: [{ id: 2, value: 1 }],
      modifiers: { feat: [bonus('strength-score', 1, 2), bonus('dexterity-score', 2, 10)] },
      classes: [], inventory: [], baseHitPoints: 10,
    };
    const cH = ddbCaracteristiques(haut, ddbModsActifs(haut));
    eq(cH.for, 20, 'D&D Beyond : 19 + 2 plafonne a 20');
    eq(cH.dex, 21, 'D&D Beyond : bonusStats s ajoute au-dela du plafond (20 + 1)');

    /* 6. Fiche quasi vide : rien ne plante, tout vaut 10. */
    const vide = ddbCaracteristiques({}, ddbModsActifs({}));
    eq(vide, { for:10, dex:10, con:10, int:10, sag:10, cha:10 }, 'D&D Beyond : fiche vide, caracteristiques a 10');
    eq(ddbPointsDeVie({}, vide, 1, ddbModsActifs({})).pvMax, 1, 'D&D Beyond : fiche vide, au moins 1 PV');

    /* Le parseur s en sert, et ne lit plus modifiers.item. */
    const p = J.slice(J.indexOf('function parseDnDBeyondJSON(raw)'), J.indexOf('function parseDnDBeyondJSON(raw)') + 8000);
    ok(/const stats = ddbCaracteristiques\(d, modsDDB\);/.test(p), 'parseur : les caracteristiques passent par ddbCaracteristiques');
    ok(/ddbPointsDeVie\(d, stats, level, modsDDB\)/.test(p), 'parseur : les PV passent par ddbPointsDeVie');
    ok(!/d\.modifiers\?\.item/.test(p), 'parseur : plus de modifiers.item, qui donne tous les objets');
    ok(/pvMax: maxHP, pvActuel: currentHP/.test(p), 'parseur : la fiche recoit les PV calcules');
  }


  /* ── Dons d'origine a l'ASI, Robuste et Resilience draconique ── */
  {
    /* « You gain the Ability Score Improvement feat or another feat of your
       choice for which you qualify. » Les dons d origine n ont pas de
       prerequis : ils sont valides a chaque ASI. Le site les refusait. */
    eq(ficheDon('Lucky').origine, true, 'ficheDon : Lucky est un don d origine');
    eq(ficheDon('Lucky').asi, false, 'ficheDon : un don d origine ne donne pas de +1');
    ok(/Luck Points/.test(ficheDon('Lucky').desc), 'ficheDon : la description d un don d origine');
    eq(ficheDon('Resilient').origine, false, 'ficheDon : Resilient est un don general');
    eq(ficheDon('Resilient').asi, true, 'ficheDon : un don general garde son +1');
    eq(ficheDon('Boon of Truesight').epic, true, 'ficheDon : un don epique garde son drapeau');
    eq(ficheDon('Don imaginaire'), null, 'ficheDon : un nom inconnu');
    eq(ficheDon(''), null, 'ficheDon : un nom vide');

    /* Robuste : +2 par niveau ; Resilience draconique : +1 par niveau
       d Ensorceleur, une fois acquise. Regles relues sur dnd2024.wikidot.com. */
    const DRACO = Object.keys(SUBCLASS_DATA.Sorcerer).find(k => /Draconic/.test(k));
    const dur = { customFeatures: [{ name: 'Tough' }] };
    eq(pvBonusParNiveau(dur, 'Fighter', ''), 2, 'Robuste : +2 par niveau');
    eq(pvBonusParNiveau({}, 'Sorcerer', DRACO), 1, 'Resilience draconique : +1 par niveau d Ensorceleur');
    eq(pvBonusParNiveau({}, 'Rogue', DRACO), 0, 'Resilience draconique : rien quand on monte une autre classe');
    eq(pvBonusParNiveau(dur, 'Sorcerer', DRACO), 3, 'les deux se cumulent');
    eq(pvBonusParNiveau({}, 'Fighter', ''), 0, 'sans rien : 0');
    eq(pvBonusAcquisition('Tough', 4), 8, 'Robuste pris au niveau 4 : deux fois le niveau');
    eq(pvBonusAcquisition('Tough', 1), 2, 'Robuste a la creation : +2');
    eq(pvBonusAcquisition(DRACO, 3, 3), 3, 'Resilience draconique acquise au niveau 3 : +3');
    eq(pvBonusAcquisition(DRACO, 7, 5), 5, 'acquise en retard au niveau 5 : rattrape a +5');
    eq(pvBonusAcquisition('Lucky', 4), 0, 'un autre don : rien');

    /* La montee : Robuste deja la, les PV proposes l incluent. */
    const guerrier = (extra) => hero(Object.assign({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:3,customSousClasse:''}], con:14 }, extra || {}));
    const sansDon = planLevelUp(guerrier(), 'Fighter');
    const avecDon = planLevelUp(guerrier({ customFeatures:[{ name:'Tough' }] }), 'Fighter');
    eq(avecDon.featHp, 2, 'montee : Robuste compte dans le plan');
    eq(avecDon.avgHp - sansDon.avgHp, 2, 'montee : la moyenne proposee inclut les +2');
    eq(avecDon.maxHp - sansDon.maxHp, 2, 'montee : le maximum aussi');

    /* Prendre Robuste a l ASI du niveau 4 : +8 d un coup, en plus du niveau. */
    const g = guerrier();
    const avant = g.pvMax;
    const r = applyLevelUp(g, planLevelUp(g, 'Fighter'), { hp: 7, asiMode:'feat', feat:'Tough' });
    ok(r.ok, 'Robuste a l ASI : accepte');
    eq(g.pvMax - avant, 7 + 8, 'Robuste a l ASI : PV du niveau + deux fois le niveau 4');
    /* (r.log || []) : un refus ne renvoie pas de journal, et le test planterait. */
    ok((r.log || []).some(x => /\+8 PV max \(Tough\)/.test(x)), 'Robuste : le journal le dit');

    /* Un don d origine sans effet chiffre : accepte, inscrit, sans +1. */
    const l = guerrier();
    const forAvant = l.for;
    const rl = applyLevelUp(l, planLevelUp(l, 'Fighter'), { hp: 7, asiMode:'feat', feat:'Lucky', featAbil:'for' });
    ok(rl.ok, 'Lucky a l ASI : accepte (« Unknown feat » avant)');
    ok((l.customFeatures || []).some(f => f.name === 'Lucky' && /Luck Points/.test(f.desc)), 'Lucky : inscrit avec sa description');
    eq(l.for, forAvant, 'Lucky : pas de +1, meme si une caracteristique est transmise');

    /* La Resilience draconique acquise au niveau 3 : +3 d un coup. */
    const e = hero({ classes:[{classe:'Sorcerer',sousClasse:'',niveau:2,customSousClasse:''}], con:12 });
    const eAvant = e.pvMax;
    const re = applyLevelUp(e, planLevelUp(e, 'Sorcerer', { subclass: DRACO }), { hp: 5, subclass: DRACO });
    ok(re.ok, 'Ensorceleur 3 draconique : accepte');
    eq(e.pvMax - eAvant, 5 + 3, 'Resilience draconique : +3 a l acquisition');
    /* Puis +1 a chaque niveau d Ensorceleur. */
    eq(planLevelUp(e, 'Sorcerer').featHp, 1, 'Ensorceleur 4 draconique : +1 dans le plan');

    /* Les selecteurs proposent les dons d origine. */
    ok(/<optgroup label="Origin feats">/.test(J.slice(J.indexOf("$('lvlup-feat').innerHTML"), J.indexOf("$('lvlup-feat').innerHTML") + 600)),
       'montee : un groupe « Origin feats »');
    ok(/Origin feats/.test(J.slice(J.indexOf('const featOpts ='), J.indexOf('const featOpts =') + 500)), 'onglet plan : aussi');
    /* Robuste comme don d origine a la creation : +2. */
    ok(/const pv = pvBonusAcquisition\(donBg, 1\);/.test(J), 'creation : Robuste d historique donne +2');
  }

  /* ── Les ordres Protecteur et Gardien accordent leurs maitrises ── */
  {
    /* « Protector ... proficiency with Martial weapons and training with Heavy
       armor. » « Warden ... Martial weapons and training with Medium armor. »
       Le choix s enregistrait et rien ne suivait. */
    const clerc = (ordre) => { const c = hero({ classes:[{ classe:'Cleric', sousClasse:'', niveau:1, customSousClasse:'' }] });
      if (ordre) setFeatureChoice(c, 'Divine Order', 'Cleric', [ordre]); return c; };
    const druide = (ordre) => { const c = hero({ classes:[{ classe:'Druid', sousClasse:'', niveau:1, customSousClasse:'' }] });
      if (ordre) setFeatureChoice(c, 'Primal Order', 'Druid', [ordre]); return c; };
    const hache = { finesse:false, light:false };
    ok(!isProficientWith(clerc(), 'martial', hache), 'Clerc sans ordre : pas d arme de guerre');
    ok(!isProficientWith(clerc('Thaumaturge'), 'martial', hache), 'Clerc Thaumaturge : pas d arme de guerre');
    ok(isProficientWith(clerc('Protector'), 'martial', hache), 'Clerc Protecteur : armes de guerre');
    ok(isProficientWith(druide('Warden'), 'martial', hache), 'Druide Gardien : armes de guerre');
    ok(!isProficientWith(druide('Magician'), 'martial', hache), 'Druide Magicien : pas d arme de guerre');
    eq(maitrisesDeChoix(clerc('Protector'), 'Cleric')?.armure, 'Heavy armor', 'Protecteur : armure lourde');
    eq(maitrisesDeChoix(druide('Warden'), 'Druid')?.armure, 'Medium armor', 'Gardien : armure intermediaire');
    eq(maitrisesDeChoix(clerc('Protector'), 'Druid'), null, 'l ordre d une classe ne vaut pas pour une autre');
    eq(maitrisesDeChoix(hero({}), 'Wizard'), null, 'une classe sans ordre : rien');
    /* Multiclasse : le Protecteur vaut quelle que soit la classe principale. */
    const mc = hero({ classes:[{ classe:'Wizard', sousClasse:'', niveau:3, customSousClasse:'' }, { classe:'Cleric', sousClasse:'', niveau:1, customSousClasse:'' }] });
    setFeatureChoice(mc, 'Divine Order', 'Cleric', ['Protector']);
    ok(isProficientWith(mc, 'martial', hache), 'Magicien / Clerc Protecteur : armes de guerre');
    /* Le panneau de classe et le createur l affichent. */
    ok(/const ordre = maitrisesDeChoix\(c, classe\);/.test(J), 'panneau de classe : lit l ordre');
    ok(/const ordre = maitrisesDeChoix\(c, selClass\.value\);/.test(J), 'createur : lit l ordre');
  }

  /* ── Sous-classes d Ensorceleur et d Occultiste : contenu 2024 ── */
  {
    /* Relu sur dnd2024.wikidot.com. Ces sous-classes portaient leurs noms de
       2014, et une partie de leur contenu aussi. Une ligne par ecart releve. */
    const cap = (cl, sc, lvl) => (SUBCLASS_DATA[cl]?.[sc]?.[lvl] || []);
    const nom = (cl, sc, lvl) => cap(cl, sc, lvl).map(f => f.name);
    const txt = (cl, sc, lvl, n) => (cap(cl, sc, lvl).find(f => f.name === n) || {}).desc || '';
    ok(/10 \+ your DEX and CHA/.test(txt('Sorcerer','Draconic Sorcery',3,'Draconic Resilience')), 'Draconic : CA 10 + DEX + CHA (2014 : 13 + DEX)');
    ok(/increases by 3/.test(txt('Sorcerer','Draconic Sorcery',3,'Draconic Resilience')), 'Draconic : +3 PV au niveau 3');
    ok(nom('Sorcerer','Draconic Sorcery',6).includes('Elemental Affinity'), 'Draconic : Elemental Affinity au niveau 6');
    ok(nom('Sorcerer','Draconic Sorcery',18).includes('Dragon Companion'), 'Draconic : Dragon Companion au 18 (2014 : Draconic Presence)');
    ok(/on a 20/.test(txt('Sorcerer','Wild Magic Sorcery',3,'Wild Magic Surge')), 'Wild Magic : le Surge sur un 20 (2014 : sur un 1)');
    ok(/spend 1 Sorcery Point/.test(txt('Sorcerer','Wild Magic Sorcery',6,'Bend Luck')), 'Wild Magic : Bend Luck a 1 point (2014 : 2)');
    ok(nom('Sorcerer','Wild Magic Sorcery',18).includes('Tamed Surge'), 'Wild Magic : Tamed Surge au 18 (2014 : Spell Bombardment)');
    ok(nom('Sorcerer','Aberrant Sorcery',6).includes('Psychic Defenses'), 'Aberrant : Psychic Defenses au niveau 6');
    ok(/CHA modifier/.test(txt('Sorcerer','Clockwork Sorcery',3,'Restore Balance')), 'Clockwork : Restore Balance au mod. de CHA');
    ok(/d8s/.test(txt('Sorcerer','Clockwork Sorcery',6,'Bastion of Law')), 'Clockwork : Bastion of Law en d8');
    ok(!/Force/.test(txt('Sorcerer','Clockwork Sorcery',18,'Clockwork Cavalcade')), 'Clockwork : Cavalcade n inflige pas de degats');
    ok(/Reaction when you take damage/.test(txt('Warlock','Archfey Patron',6,'Misty Escape')), 'Archfey : Misty Escape est un Misty Step en reaction');
    ok(/about to make a Death Saving Throw/.test(txt('Warlock','Celestial Patron',14,'Searing Vengeance')), 'Celestial : Searing Vengeance se declenche sur un jet contre la mort');
    ok(/CHA modifier \(min 1\) per Long Rest/.test(txt('Warlock','Fiend Patron',6,"Dark One's Own Luck")), 'Fiend : Dark One s Own Luck au mod. de CHA par repos long');
    ok(nom('Warlock','Great Old One Patron',3).includes('Psychic Spells'), 'Grand Ancien : Psychic Spells au niveau 3');
    ok(nom('Warlock','Great Old One Patron',6).includes('Clairvoyant Combatant'), 'Grand Ancien : Clairvoyant Combatant au 6 (2014 : Entropic Ward)');
    ok(nom('Warlock','Great Old One Patron',10).includes('Eldritch Hex'), 'Grand Ancien : Eldritch Hex au niveau 10');
    ok(/Summon Aberration/.test(txt('Warlock','Great Old One Patron',14,'Create Thrall')), 'Grand Ancien : Create Thrall passe par Summon Aberration');
    /* Plus aucune capacite propre a 2014 dans ces sous-classes. */
    const tous = ['Draconic Sorcery','Wild Magic Sorcery','Aberrant Sorcery','Clockwork Sorcery'].flatMap(sc => Object.values(SUBCLASS_DATA.Sorcerer[sc] || {}).flat())
      .concat(['Archfey Patron','Celestial Patron','Fiend Patron','Great Old One Patron'].flatMap(sc => Object.values(SUBCLASS_DATA.Warlock[sc] || {}).flat()));
    ['Spell Bombardment','Draconic Presence','Entropic Ward','Elemental Affinity (Resistance)'].forEach(n =>
      ok(!tous.some(f => f.name === n), n + ' : capacite de 2014, retiree'));
  }


  /* ── CA : Resilience draconique, et recalcul a la montee ── */
  {
    /* « While you aren't wearing armor, your base Armor Class equals 10 plus
       your Dexterity and Charisma modifiers. » La fiche n avait pas ce mode. */
    const DRACO = Object.keys(SUBCLASS_DATA.Sorcerer).find(k => /Draconic/.test(k));
    const sorc = (sc, extra) => hero(Object.assign({ classes:[{ classe:'Sorcerer', sousClasse:sc, niveau:3, customSousClasse:'' }], dex:14, cha:16 }, extra || {}));

    /* Le calcul, mode par mode : la sortie de calcAndSetAC n a pas change. */
    eq(calculerCA(sorc(DRACO, { armorConfig:{ mode:'unarmoredDraco' } })).ca, 15, 'Draconique : 10 + 2 DEX + 3 CHA');
    eq(calculerCA(sorc(DRACO, { armorConfig:{ mode:'unarmoredDraco', shield:true } })).ca, 17, 'Draconique : le bouclier s ajoute');
    ok(/CHA/.test(calculerCA(sorc(DRACO, { armorConfig:{ mode:'unarmoredDraco' } })).formula), 'Draconique : la formule nomme le CHA');
    eq(calculerCA(sorc(DRACO, { armorConfig:{ mode:'unarmored' } })).ca, 12, 'sans armure : 10 + DEX');
    eq(calculerCA(hero({ dex:14, con:16, armorConfig:{ mode:'unarmoredBarb' } })).ca, 15, 'Barbare : 10 + DEX + CON');
    eq(calculerCA(hero({ dex:14, sag:16, armorConfig:{ mode:'unarmoredMonk' } })).ca, 15, 'Moine : 10 + DEX + SAG');
    eq(calculerCA(hero({ dex:18, armorConfig:{ mode:'medium', baseAC:14 } })).ca, 16, 'armure intermediaire : DEX plafonnee a +2');
    eq(calculerCA(hero({ dex:18, armorConfig:{ mode:'heavy', baseAC:18, otherBonus:1 } })).ca, 19, 'armure lourde : sans DEX, bonus compris');
    eq(calculerCA({}).ca, 10, 'fiche vide : 10');

    /* Retrait d armure : on rend la Resilience. */
    eq(defaultArmorConfig(sorc(DRACO)).mode, 'unarmoredDraco', 'retrait d armure : Ensorceleur draconique');
    eq(defaultArmorConfig(sorc('Wild Magic Sorcery')).mode, 'unarmored', 'retrait d armure : autre Ensorceleur');

    /* Pose du mode : seulement depuis « sans armure ». */
    const nu = sorc(DRACO, { armorConfig:{ mode:'unarmored', shield:false, otherBonus:0 } });
    eq(poserCADraconique(nu), true, 'pose : depuis sans armure');
    eq(nu.armorConfig.mode, 'unarmoredDraco', 'pose : le mode');
    eq(nu.ca, 15, 'pose : c.ca suit');
    const mage = sorc(DRACO, { armorConfig:{ mode:'mageArmor' }, ca:15 });
    eq(poserCADraconique(mage), false, 'pose : l Armure du mage reste');
    eq(mage.armorConfig.mode, 'mageArmor', 'pose : mode inchange');
    eq(poserCADraconique(sorc(DRACO, { armorConfig:{ mode:'light', baseAC:11 } })), false, 'pose : une armure portee reste');

    /* Migration d une fiche 2014 : le renommage pose le mode, une fois. */
    const vieux = hero({ classes:[{ classe:'Sorcerer', sousClasse:'Draconic Bloodline', niveau:5, customSousClasse:'' }], dex:14, cha:18, ca:12 });
    eq(migrerNomsSousClasse(vieux), true, 'migration draconique : signalee');
    eq(vieux.classes[0].sousClasse, DRACO, 'migration draconique : nouveau nom');
    eq((vieux.armorConfig || {}).mode, 'unarmoredDraco', 'migration draconique : CA 10 + DEX + CHA');
    eq(vieux.ca, 16, 'migration draconique : c.ca recalculee');
    (vieux.armorConfig = vieux.armorConfig || {}).mode = 'unarmored';
    eq(migrerNomsSousClasse(vieux), false, 'migration draconique : un choix du joueur n est pas repris');
    eq(vieux.armorConfig.mode, 'unarmored', 'migration draconique : le mode choisi reste');
    const vieuxMage = hero({ classes:[{ classe:'Sorcerer', sousClasse:'Draconic Bloodline', niveau:5, customSousClasse:'' }], armorConfig:{ mode:'mageArmor' } });
    migrerNomsSousClasse(vieuxMage);
    eq(vieuxMage.armorConfig.mode, 'mageArmor', 'migration draconique : l Armure du mage reste');

    /* Montee au niveau 3 draconique : le mode est pose et c.ca suit. */
    const e = hero({ classes:[{ classe:'Sorcerer', sousClasse:'', niveau:2, customSousClasse:'' }], dex:14, cha:16, ca:12,
                     armorConfig:{ mode:'unarmored', baseAC:10, armorName:'', shield:false, otherBonus:0 } });
    const re = applyLevelUp(e, planLevelUp(e, 'Sorcerer', { subclass: DRACO }), { hp: 5, subclass: DRACO });
    ok(re.ok, 'Ensorceleur 3 draconique : accepte');
    eq(e.armorConfig.mode, 'unarmoredDraco', 'montee draconique : mode pose');
    eq(e.ca, 15, 'montee draconique : CA 10 + DEX + CHA');
    ok((re.log || []).some(x => /10 \+ DEX \+ CHA/.test(x)), 'montee draconique : le journal le dit');

    /* Un +2 DEX a l ASI : la CA suit tout de suite (elle attendait l onglet Inventaire). */
    const g = hero({ classes:[{ classe:'Fighter', sousClasse:'Champion', niveau:3, customSousClasse:'' }], dex:14, ca:13,
                     armorConfig:{ mode:'light', baseAC:11, armorName:'Leather', shield:false, otherBonus:0 } });
    const rg = applyLevelUp(g, planLevelUp(g, 'Fighter'), { hp: 7, asiMode:'abil', asiA:'dex', asiB:'' });
    ok(rg.ok, 'ASI DEX : accepte');
    eq(g.dex, 16, 'ASI DEX : +2');
    eq(g.ca, 14, 'ASI DEX : la CA suit (11 + 3)');
    /* Une CA « Custom » ne bouge pas. */
    const k = hero({ classes:[{ classe:'Fighter', sousClasse:'Champion', niveau:3, customSousClasse:'' }], dex:14, ca:21,
                     armorConfig:{ mode:'custom', baseAC:21, armorName:'', shield:false, otherBonus:0 } });
    applyLevelUp(k, planLevelUp(k, 'Fighter'), { hp: 7, asiMode:'abil', asiA:'dex', asiB:'' });
    eq(k.ca, 21, 'CA Custom : inchangee');
    /* Sans configuration d armure (vieille fiche, CA saisie a la main) : on n y touche pas. */
    const m = hero({ classes:[{ classe:'Fighter', sousClasse:'Champion', niveau:3, customSousClasse:'' }], dex:14, ca:18 });
    applyLevelUp(m, planLevelUp(m, 'Fighter'), { hp: 7, asiMode:'abil', asiA:'dex', asiB:'' });
    eq(m.ca, 18, 'CA saisie a la main : inchangee');

    /* La carte d armure propose le mode. */
    ok(/v:'unarmoredDraco'/.test(J), 'carte d armure : le mode Draconic Resilience');
  }


  /* ── Createur : +1/+1/+1 d historique, Expertise du Roublard au niveau 1 ── */
  {
    /* « Increase one of these scores by 2 and a different one by 1, or
       increase all three by 1. » Le createur n offrait que +2/+1. */
    eq(bonusHistorique(['for','dex','con'], '21', 'for', 'dex'), { for:2, dex:1 }, 'historique : +2 / +1');
    eq(bonusHistorique(['for','dex','con'], '111'), { for:1, dex:1, con:1 }, 'historique : +1 / +1 / +1 sur les trois');
    eq(bonusHistorique(['for','dex','con'], '111', 'for', 'for'), { for:1, dex:1, con:1 }, 'historique : en +1/+1/+1 les selecteurs +2/+1 ne comptent pas');
    eq(bonusHistorique(['for','dex','con'], '21', 'for', 'for'), null, 'historique : +2 et +1 sur la meme, refuse');
    eq(bonusHistorique(undefined, '21', undefined, undefined), null, 'historique : rien de choisi');
    /* Chaque historique a bien trois caracteristiques a proposer. */
    Object.entries(BACKGROUND_DATA).forEach(([n, d]) =>
      eq(Object.keys(bonusHistorique(d.abilities, '111') || {}).length, 3, n + ' : trois caracteristiques pour le +1/+1/+1'));

    /* Le createur s en sert pour l apercu, la validation et l application. */
    const wiz = J.slice(J.indexOf('function renderBgBonus()'), J.indexOf('function renderBgBonus()') + 4000);
    ok(/data-bgb="mode"/.test(wiz) && /value="111"/.test(wiz), 'createur : le choix +1/+1/+1');
    ok(/bonusHistorique\(d\.abilities, sm\.value/.test(wiz), 'createur : l apercu passe par bonusHistorique');
    ok(/wizBgOk = !!bonus/.test(wiz), 'createur : la validation aussi');
    ok(!/wiz-bgb-warn'\)\.textContent\s*=\s*\n?\s*\S*\s*\?\s*ic\(/.test(wiz) && /wiz-bgb-warn'\)\.innerHTML/.test(wiz), 'createur : l avertissement rend l icone (innerHTML)');
    ok(/const bgBonus = bonusHistorique\(BACKGROUND_DATA\[selBg\.value\]\?\.abilities/.test(J), 'creation : le bonus applique passe par bonusHistorique');

    /* Expertise : sur des competences maitrisees, pas plus que le nombre accorde. */
    eq(expertiseAt('Rogue', 1), 2, 'Roublard 1 : deux Expertises');
    eq(expertiseAt('Fighter', 1), 0, 'Guerrier 1 : aucune');
    const r = { disc:1, acro:1, athl:0, perc:1 };
    eq(appliquerExpertise(r, ['disc','athl','acro'], 2), ['disc'], 'Expertise : une competence non maitrisee est ignoree, et le quota compte les choix');
    eq(r.disc, 2, 'Expertise : posee');
    eq(r.athl, 0, 'Expertise : pas sur une competence non maitrisee');
    eq(r.acro, 1, 'Expertise : au-dela du nombre accorde, rien');
    eq(appliquerExpertise({ disc:1 }, null, 2), [], 'Expertise : aucun choix');

    /* Au createur : proposee a l etape 4, appliquee apres les competences de
       classe ET d historique (sinon une competence d historique serait refusee). */
    ok(/<div class="wiz-skills" id="wiz-expertise"><\/div>/.test(J), 'createur : le bloc Expertise a l etape 4');
    ok(/if \(step === 4\) \{[^}]*renderWizExpertise\(\)/.test(J), 'createur : rendu a l arrivee a l etape 4');
    const iBg = J.indexOf("(bg.skillKeys || []).forEach(k => { c[k] = 1; });");
    const iExp = J.indexOf('appliquerExpertise(c, [...wizExp], expertiseAt(selClass.value, 1))');
    ok(iBg > 0 && iExp > iBg, 'creation : l Expertise s applique apres les competences d historique');
    /* Le monteur de niveau passe par la meme fonction. */
    ok(/appliquerExpertise\(c, ch\.expertise, plan\.expertiseCount\)/.test(J), 'montee : meme fonction');
  }


  /* ── Ressources de classe : tables 2024 ── */
  {
    /* Colonnes relues sur dnd2024.wikidot.com, niveau 1 a 20. */
    const col = (classe, nom, c) => Array.from({ length: 20 }, (_, i) =>
      ((CLASS_RESOURCES[classe](i + 1, c) || []).find(r => r.name === nom) || {}).max ?? '-');
    const T = s => s.split(' ').map(x => x === '-' ? '-' : +x);
    eq(col('Barbarian', 'Rages'), T('2 2 3 3 3 4 4 4 4 4 4 5 5 5 5 5 6 6 6 6'), 'Rages (2024 : 3 au niveau 5, 6 au 20)');
    eq(col('Cleric', 'Channel Divinity'), T('- 2 2 2 2 3 3 3 3 3 3 3 3 3 3 3 3 4 4 4'), 'Conduit divin du Clerc');
    eq(col('Paladin', 'Channel Divinity'), T('- - 2 2 2 2 2 2 2 2 3 3 3 3 3 3 3 3 3 3'), 'Conduit divin du Paladin');
    eq(col('Druid', 'Wild Shape'), T('- 2 2 2 2 3 3 3 3 3 3 3 3 3 3 3 4 4 4 4'), 'Forme sauvage');
    eq(col('Fighter', 'Second Wind'), T('2 2 2 3 3 3 3 3 3 4 4 4 4 4 4 4 4 4 4 4'), 'Second souffle');
    eq(col('Fighter', 'Action Surge'), T('- 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 2 2 2 2'), 'Fougue');
    eq(col('Fighter', 'Indomitable'), T('- - - - - - - - 1 1 1 1 2 2 2 2 3 3 3 3'), 'Inflexible');
    eq(col('Monk', 'Focus Points'), T('- 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20'), 'points de Focus (des le niveau 2)');
    eq(col('Ranger', "Hunter's Mark"), T('2 2 2 2 3 3 3 3 4 4 4 4 5 5 5 5 6 6 6 6'), 'Marque du chasseur gratuite');
    eq(col('Sorcerer', 'Sorcery Points'), T('- 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20'), 'points de sorcellerie (des le niveau 2)');
    /* Les emplacements de pacte sont dans la grille de sorts, plus en ressource. */
    eq(col('Warlock', 'Spell Slots'), T('- - - - - - - - - - - - - - - - - - - -'), 'Occultiste : plus de ressource Spell Slots en double');
    eq(col('Warlock', 'Mystic Arcanum'), T('- - - - - - - - - - 1 1 2 2 3 3 4 4 4 4'), 'Arcanum mystique (plus d entree a 0)');
    eq(col('Sorcerer', 'Innate Sorcery')[0], 2, 'Innate Sorcery : deux fois par repos long');
    eq(col('Rogue', 'Stroke of Luck')[19], 1, 'Roublard 20 : Stroke of Luck');
    /* Ce qui n est pas une ressource. */
    const tousNoms = Object.keys(CLASS_RESOURCES).flatMap(k => Array.from({ length: 20 }, (_, i) => CLASS_RESOURCES[k](i + 1, {})).flat().map(r => r.name));
    ['Uncanny Dodge', 'Evasion', 'Font of Inspiration', 'Beast Spells', 'Discipline Points'].forEach(n =>
      ok(!tousNoms.includes(n), n + ' : pas une ressource en 2024'));
    /* Recharges. */
    const rech = (k, n, l) => (CLASS_RESOURCES[k](l, {}).find(r => r.name === n) || {}).reset;
    ['Barbarian:Rages:5', 'Cleric:Channel Divinity:5', 'Paladin:Channel Divinity:5', 'Druid:Wild Shape:5', 'Fighter:Second Wind:5'].forEach(x => {
      const [k, n, l] = x.split(':');
      eq(rech(k, n, +l), 'short1', n + ' (' + k + ') : une utilisation au repos court');
    });
    eq(rech('Monk', 'Focus Points', 5), 'short', 'Focus : tout au repos court');
    eq(rech('Fighter', 'Action Surge', 5), 'short', 'Fougue : repos court');
    /* Inspiration bardique : mod. de CHA (min 1), repos court des le niveau 5. */
    eq(CLASS_RESOURCES.Bard(4, { cha: 16 })[0].max, 3, 'Inspiration bardique : mod. de CHA');
    eq(CLASS_RESOURCES.Bard(4, { cha: 8 })[0].max, 1, 'Inspiration bardique : minimum 1');
    eq(CLASS_RESOURCES.Bard(4)[0].max, null, 'Inspiration bardique : sans fiche, a saisir');
    eq(CLASS_RESOURCES.Bard(4, {})[0].reset, 'long', 'Inspiration bardique : repos long avant le niveau 5');
    eq(CLASS_RESOURCES.Bard(5, {})[0].reset, 'short', 'Inspiration bardique : Font of Inspiration au niveau 5');

    /* Repos court : 'short' en entier, 'short1' une seule, 'long' rien. */
    const res = [{ name:'Rages', used:2, max:3, reset:'short1' }, { name:'Action Surge', used:1, max:1, reset:'short' },
                 { name:'Indomitable', used:1, max:1, reset:'long' }, { name:'Wild Shape', used:0, max:2, reset:'short1' }];
    eq(reposCourtRessources(res), ['Rages (+1)', 'Action Surge'], 'repos court : ce qui revient');
    eq(res.map(r => r.used), [1, 0, 1, 0], 'repos court : une rage, toute la Fougue, rien d Inflexible');
    ok(/reposCourtRessources\(c2\.resources\)/.test(J), 'fiche : le repos court applique la regle');
    ok(/reposCourtRessources\(\(c\.resources \|\| \[\]\)\.map\(r => \(\{ \.\.\.r \}\)\)\)/.test(J), 'fiche : l apercu travaille sur une copie');
    const D = staged('dm.html');
    ok(/else if \(recharge === 'short1' && \(parseInt\(r\.used\) \|\| 0\) > 0\) \{ r\.used = \(parseInt\(r\.used\) \|\| 0\) - 1; n\+\+; \}/.test(D), 'MJ : le repos court de groupe rend une utilisation');

    /* Migration d une fiche de 2014 : une fois. */
    const bar = { classes:[{ classe:'Barbarian', niveau:5 }], resources:[{ name:'Rages', used:4, max:4, reset:'long' }, { name:'Torche', used:1, max:3, reset:'long' }] };
    eq(migrerRessources2024(bar), true, 'migration : signalee');
    eq(bar.resources[0], { name:'Rages', used:3, max:3, reset:'short1' }, 'migration : Rages 4 → 3 au niveau 5, utilisation plafonnee');
    eq(bar.resources[1], { name:'Torche', used:1, max:3, reset:'long' }, 'migration : une ressource maison reste');
    bar.resources[0].max = 5;
    eq(migrerRessources2024(bar), false, 'migration : une seule fois');
    eq(bar.resources[0].max, 5, 'migration : un maximum retouche ensuite reste');

    const moine = { classes:[{ classe:'Monk', niveau:5 }], resources:[{ name:'Discipline Points', used:2, max:5, reset:'short' }] };
    migrerRessources2024(moine);
    eq(moine.resources.map(r => r.name), ['Focus Points', 'Uncanny Metabolism'], 'migration : Discipline → Focus, Uncanny Metabolism ajoute');
    eq(moine.resources[0].used, 2, 'migration : l utilisation suit le renommage');
    const moine1 = { classes:[{ classe:'Monk', niveau:1 }], resources:[{ name:'Discipline Points', used:0, max:1, reset:'short' }] };
    migrerRessources2024(moine1);
    eq(moine1.resources, [], 'migration : pas de Focus au niveau 1');
    const roub = { classes:[{ classe:'Rogue', niveau:7 }], resources:[{ name:'Uncanny Dodge', used:0, max:1, reset:'short' }, { name:'Evasion', used:0, max:1, reset:'short' }] };
    migrerRessources2024(roub);
    eq(roub.resources, [], 'migration : Esquive instinctive et Derobade retirees');
    const barde = { classes:[{ classe:'Bard', niveau:6 }], cha:18, resources:[{ name:'Bardic Inspiration', used:1, max:null, reset:'short' }, { name:'Font of Inspiration', used:0, max:1, reset:'short' }] };
    migrerRessources2024(barde);
    eq(barde.resources, [{ name:'Bardic Inspiration', used:1, max:4, reset:'short' }], 'migration : Inspiration au mod. de CHA, Font retiree');
    const ens = { classes:[{ classe:'Sorcerer', niveau:5 }], resources:[{ name:'Sorcery Points', used:1, max:5, reset:'long' }] };
    migrerRessources2024(ens);
    eq(ens.resources.map(r => r.name + ':' + r.max), ['Sorcery Points:5', 'Innate Sorcery:2', 'Sorcerous Restoration:1'], 'migration : les ressources 2024 manquantes ajoutees');
    const clerc1 = { classes:[{ classe:'Cleric', niveau:1 }], resources:[{ name:'Channel Divinity', used:0, max:1, reset:'short' }] };
    migrerRessources2024(clerc1);
    eq(clerc1.resources, [], 'migration : pas de Conduit divin au niveau 1');
    /* Multiclasse : la ressource commune reste si une classe la donne encore. */
    const multi = { classes:[{ classe:'Cleric', niveau:1 }, { classe:'Paladin', niveau:3 }], resources:[{ name:'Channel Divinity', used:0, max:1, reset:'short' }] };
    migrerRessources2024(multi);
    eq(multi.resources.map(r => r.name + ':' + r.max), ['Channel Divinity:2', 'Lay on Hands:15'], 'migration multiclasse : Conduit du Paladin 3');
    eq(migrerRessources2024({ classes:[{ classe:'Fighter', niveau:3 }] }), false, 'migration : sans ressources, rien');
    eq(migrerRessources2024(null), false, 'migration : fiche absente');

    /* Les fiches neuves portent le drapeau : la migration ne les touchera pas. */
    ok(/c\.resources = CLASS_RESOURCES\[selClass\.value\]\(1, c\)[^\n]*\n\s*c\.ressources2024 = true;/.test(J), 'creation : drapeau pose');
    /* L editeur admin lit used : il remettait tout a zero en enregistrant. */
    ok(/ae-resource-cur" data-ri="\$\{i\}" value="\$\{r\.used\|\|0\}"/.test(J), 'admin : affiche r.used');
    ok(!/r\.current\|\|0/.test(J), 'admin : plus de r.current');
  }


  /* ── Inspiration heroique (2024) : une relance apres le jet, un seul etat ── */
  {
    /* « Reroll any die immediately after rolling it, and you must use the new roll. » */
    eq(relancerD20('normal', [4], 17), [17], 'relance : le d20 est remplace');
    eq(relancerD20('adv', [3, 15], 9), [9, 15], 'relance en avantage : le plus bas');
    eq(relancerD20('adv', [15, 3], 9), [15, 9], 'relance en avantage : le plus bas, a droite');
    eq(relancerD20('dis', [3, 15], 18), [18, 15], 'relance en desavantage : le plus bas (celui qui compte)');
    eq(relancerD20('dis', [7, 7], 2), [2, 7], 'relance : egalite, un seul de');
    eq(relancerD20('normal', undefined, 5), [5], 'relance : sans des connus');

    /* Un seul etat : c.inspiration. L ancien etat du compte passe au personnage. */
    const c1 = {}, pd1 = { inspiration: true };
    eq(migrerInspiration(pd1, c1), true, 'migration : signalee');
    eq(c1.inspiration, true, 'migration : le personnage actif la recoit');
    eq('inspiration' in pd1, false, 'migration : plus d etat sur le compte');
    const c2 = { inspiration: true }, pd2 = { inspiration: false };
    migrerInspiration(pd2, c2);
    eq(c2.inspiration, true, 'migration : un false du compte n efface pas celle du personnage');
    eq(migrerInspiration({}, {}), false, 'migration : rien a faire');
    eq(migrerInspiration(null, {}), false, 'migration : pas de compte');

    const Jc = J.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    eq((Jc.match(/playerData\??\.inspiration/g) || []).length, 0, 'plus aucune lecture de playerData.inspiration');
    ok(/const active = !!C\(\)\.inspiration;/.test(Jc), 'le bouton lit le personnage');
    ok(/C\(\)\.inspiration = !C\(\)\.inspiration;/.test(Jc), 'le bouton ecrit le personnage');
    ok(!/mode = 'adv';\s*\n\s*label = '✦ '/.test(Jc), 'plus d avantage automatique');
    ok(/id="dice-reroll-btn"/.test(J), 'le toast propose la relance');
    ok(/relancerD20\(d\.mode, d\.des, /.test(Jc), 'la relance passe par relancerD20');
    ok(/window\._dernierD20 = null;\s*\n\s*window\.majRelance\(\);/.test(Jc), 'un jet de degats ne propose pas de relance');
    ok(/#dice-toast\.visible #dice-share-btn, #dice-toast\.visible #dice-reroll-btn \{ pointer-events: auto; \}/.test(J), 'les boutons du toast recoivent les clics');
    ok(/if \(migrerInspiration\(playerData, C\(\)\)\) triggerSave\(\);/.test(Jc), 'la migration passe au rendu');
    /* Le toast de des est en position: fixed ; un style en ligne « relative »
       le jetait au bas du document, hors de l ecran. */
    ok(!/t\.style\.position\s*=/.test(Jc), 'toast de des : pas de position en ligne');
    /* Equipement d historique (PHB 2024) : A ou 50 po. */
    eq(equipementHistorique('Acolyte', 'B', ''), { gold:50, items:[] }, 'historique B : 50 po');
    eq(equipementHistorique('Acolyte', 'A', '').gold, 8, 'Acolyte A : 8 po');
    eq(equipementHistorique('Artisan', 'A', "Smith's Tools").items[0].name, "Smith's Tools", 'same as above : l outil choisi');
    eq(equipementHistorique('Criminal', 'A', '').items[0], { qty:2, name:'Dagger' }, 'Criminal : 2 dagues');
    eq(equipementHistorique('Acolyte', '', ''), null, 'historique : passer');
    eq(fusionnerObjets([{ name:'Dagger', qty:1 }], [{ name:'Dagger', qty:2 }, { name:'Rope', qty:1 }]).map(i => i.name + ':' + i.qty), ['Dagger:3', 'Rope:1'], 'fusion des objets');
    ok(/const bgEq = equipementHistorique\(selBg\.value, selBgEquip\.value, outilHistorique\(\)\);/.test(Jc), 'creation : equipement d historique applique');
    ok(/#dice-toast \{\s*\n\s*position: fixed;/.test(J), 'toast de des : position fixe');
    /* Le jet de PV du plan : le de de vie, pas un d20 a cote. */
    ok(!/showDiceRoll\(\x60Lv \$\{i\+1\} HP/.test(Jc), 'plan de niveau : plus de d20 fantome');
    ok(/showDamageRoll\(\x60Lv \$\{i\+1\} HP/.test(Jc), 'plan de niveau : le de de vie affiche');
  }


  /* ── Sous-classes parues en 2026 : World of Warcraft, Ravenloft, Drops ── */
  {
    const cap = (cl, sc, lvl) => (SUBCLASS_DATA[cl]?.[sc]?.[lvl] || []);
    const nom = (cl, sc, lvl) => cap(cl, sc, lvl).map(f => f.name);
    const txt = (cl, sc, lvl, n) => (cap(cl, sc, lvl).find(f => f.name === n) || {}).desc || '';
    /* Les huit nouvelles existent dans la bonne classe, avec leur livre. */
    const NEUVES = [['Barbarian','Path of the Elements'],['Cleric','Discipline Domain'],['Cleric','Shadow Domain'],['Monk','Warrior of Mystic Brews'],
      ['Paladin','Oath of the Ebon Blade'],['Paladin','Oath of the Holy'],['Ranger','Demon Hunter'],['Fighter','Sorrow Knight']];
    NEUVES.forEach(([cl, sc]) => {
      ok(!!SUBCLASS_DATA[cl]?.[sc], cl + '/' + sc + ' : presente');
      ok(!estUA(sc), sc + ' : pas du playtest');
      ok(livreSource(sc) !== '', sc + ' : le livre est indique');
      ok(titreUA(sc).includes(livreSource(sc)), sc + ' : le livre passe dans l infobulle');
    });
    /* Les huit sorties du playtest, relues sur le texte publie. */
    ['Path of the Spiritual Guardian','Swashbuckler','College of Spirits','Grave Domain','Hollow Warden','Phantom','Shadow Sorcery','Undead Patron','Reanimator'].forEach(sc => {
      ok(!UA_SUBCLASSES[sc], sc + ' : sortie de la table de playtest');
      ok(/World of Warcraft|Ravenloft/.test(livreSource(sc)), sc + ' : livre indique');
    });
    /* Quelques faits du texte publie, un par sous-classe. */
    ok(nom('Barbarian','Path of the Spiritual Guardian',14).includes("Spirits' Fury"), 'Gardien spirituel : Spirits Fury au 14 (ex Vengeful Spirits)');
    ok(nom('Rogue','Swashbuckler',13).includes('Dashing Strikes'), 'Swashbuckler : Dashing Strikes au 13 (ex Elegant Maneuver)');
    ok(/Death Ward/.test(txt('Cleric','Grave Domain',3,'Grave Domain Spells')), 'Grave Domain : Death Ward dans la liste publiee');
    ok(nom('Ranger','Hollow Warden',15).includes('Ancient Might'), 'Hollow Warden : Ancient Might au 15');
    ok(nom('Sorcerer','Shadow Sorcery',3).includes('Power of Shadow'), 'Shadow Sorcery : Power of Shadow au 3');
    ok(nom('Warlock','Undead Patron',6).includes('Grave Touched'), 'Undead Patron : Grave Touched au 6');
    ok(nom('Artificer','Reanimator',9).includes('Macabre Modifications'), 'Reanimator : Macabre Modifications au 9');
    ok(/Shadow Word: Pain/.test(txt('Cleric','Shadow Domain',3,'Shadow Spells')), 'Shadow Domain : Shadow Word: Pain');
    ok(/Elementalism/.test(txt('Barbarian','Path of the Elements',6,'Echo of the Elements')), 'Path of the Elements : Elementalism');
    ok(nom('Fighter','Sorrow Knight',18).includes('Grieving Mantle'), 'Sorrow Knight : Grieving Mantle au 18');

    /* Remplacements : une capacite de sous-classe peut retirer une capacite de classe. */
    eq(cap('Paladin','Oath of the Ebon Blade',1)[0].remplace, 'Lay on Hands', 'Death Coil remplace Lay on Hands');
    eq(cap('Paladin','Oath of the Ebon Blade',2)[0].remplace, "Paladin's Smite", 'Runic Smite remplace Paladin s Smite');
    ok(cap('Paladin','Oath of the Ebon Blade',11).some(f => f.remplace === 'Radiant Strikes'), 'Runic Strikes remplace Radiant Strikes');
    ok(cap('Paladin','Oath of the Ebon Blade',14).some(f => f.remplace === 'Restoring Touch'), 'Improved Death Coil remplace Restoring Touch');
    ok(cap('Ranger','Demon Hunter',18).some(f => f.remplace === 'Feral Senses'), 'Improved Spectral Sight remplace Feral Senses');
    /* Chaque remplace vise une capacite que la classe a vraiment. */
    Object.entries(SUBCLASS_DATA).forEach(([cl, subs]) => Object.entries(subs).forEach(([sc, byLv]) =>
      Object.values(byLv).flat().forEach(f => { if (f.remplace) ok(classeOffreCapacite(cl, f.remplace), cl + '/' + sc + ' : remplace « ' + f.remplace + ' » qui n existe pas'); })));
    eq([...capacitesRemplacees('Paladin', 'Oath of the Ebon Blade', 3)].sort(), ['Lay on Hands', "Paladin's Smite"], 'remplacees au niveau 3');
    eq([...capacitesRemplacees('Paladin', 'Oath of the Ebon Blade', 20)].length, 4, 'remplacees au niveau 20');
    eq([...capacitesRemplacees('Paladin', 'Oath of Devotion', 20)].length, 0, 'un serment ordinaire ne remplace rien');
    eq([...capacitesRemplacees('Paladin', '', 20)].length, 0, 'sans sous-classe : rien');
    ok(/const baseFeats = \(clData\.features\[lvl\] \|\| \[\]\)\.filter\(f => !remplacees\.has\(f\.name\)\)/.test(J), 'fiche : la capacite remplacee disparait');
    /* Montee de niveau : Lay on Hands n est pas annonce a un Paladin de la Lame d ebene. */
    const pal = hero({ classes:[{ classe:'Paladin', sousClasse:'Oath of the Ebon Blade', niveau:10, customSousClasse:'' }], cha:16 });
    const p11 = planLevelUp(pal, 'Paladin');
    ok(p11.ok && !p11.newFeatures.some(f => f.name === 'Radiant Strikes'), 'montee 11 : Radiant Strikes retire');
    ok(p11.ok && p11.newFeatures.some(f => f.name === 'Runic Strikes'), 'montee 11 : Runic Strikes annonce');
    const dev = hero({ classes:[{ classe:'Paladin', sousClasse:'Oath of Devotion', niveau:10, customSousClasse:'' }] });
    ok(planLevelUp(dev, 'Paladin').newFeatures.some(f => f.name === 'Radiant Strikes'), 'montee 11 Devotion : Radiant Strikes garde');

    /* Choix de sous-classe au niveau 1, seulement celles qui y ont une capacite. */
    eq(sousClassesDuNiveau1('Paladin'), ['Oath of the Ebon Blade'], 'niveau 1 : la Lame d ebene');
    eq(sousClassesDuNiveau1('Ranger'), ['Demon Hunter'], 'niveau 1 : le Demon Hunter');
    eq(sousClassesDuNiveau1('Fighter'), [], 'niveau 1 : aucun Guerrier');
    eq(sousClassesDuNiveau1('Classe inconnue'), [], 'niveau 1 : classe inconnue');
    ok(/sousClasse: selSub1\.value \|\| ''/.test(J), 'creation : la sous-classe du niveau 1 est posee');

    /* Death Coil prend la place de Lay on Hands dans les ressources. */
    const ebene = { classes:[{ classe:'Paladin', sousClasse:'Oath of the Ebon Blade', niveau:3 }], cha:16 };
    eq(CLASS_RESOURCES.Paladin(3, ebene)[0], { name:'Death Coil', used:0, max:4, reset:'long', note:'d8s = 1 + CHA mod (min 1)' }, 'ressources : Death Coil 1 + CHA');
    eq(CLASS_RESOURCES.Paladin(3, { classes:[{ classe:'Paladin', sousClasse:'Oath of the Ebon Blade', niveau:3 }], cha:6 })[0].max, 1, 'ressources : Death Coil minimum 1');
    eq(CLASS_RESOURCES.Paladin(3, { classes:[{ classe:'Paladin', sousClasse:'Oath of Devotion', niveau:3 }] })[0].name, 'Lay on Hands', 'ressources : Lay on Hands sinon');
    eq(CLASS_RESOURCES.Paladin(3)[0].name, 'Lay on Hands', 'ressources : sans fiche, Lay on Hands');
    const c1 = { classes:[{ classe:'Paladin', sousClasse:'Oath of the Ebon Blade', niveau:3 }], cha:16, resources:[{ name:'Lay on Hands', used:5, max:15, reset:'long' }] };
    eq(syncRessourceLameEbene(c1), true, 'sync : bascule');
    eq(c1.resources[0].name, 'Death Coil', 'sync : Death Coil en place');
    c1.classes[0].sousClasse = 'Oath of Devotion';
    eq(syncRessourceLameEbene(c1), true, 'sync : retour');
    eq(c1.resources[0], { name:'Lay on Hands', used:0, max:15, reset:'long' }, 'sync : Lay on Hands rendu');
    eq(syncRessourceLameEbene({ classes:[{ classe:'Fighter', niveau:3 }], resources:[{ name:'Second Wind', used:0, max:2, reset:'short1' }] }), false, 'sync : pas de Paladin');
    eq(syncRessourceLameEbene({ classes:[{ classe:'Paladin', niveau:3 }] }), false, 'sync : sans ressources');
    /* La montee de niveau ne garde pas les deux reserves. */
    const e2 = hero({ classes:[{ classe:'Paladin', sousClasse:'', niveau:2, customSousClasse:'' }], cha:16, con:14, resources:[{ name:'Lay on Hands', used:0, max:10, reset:'long' }] });
    const r2 = applyLevelUp(e2, planLevelUp(e2, 'Paladin', { subclass:'Oath of the Ebon Blade' }), { hp:7, subclass:'Oath of the Ebon Blade' });
    ok(r2.ok, 'Paladin 3 Lame d ebene : accepte');
    eq(e2.resources.filter(r => /Lay on Hands|Death Coil/.test(r.name)).map(r => r.name), ['Death Coil'], 'montee : une seule reserve, Death Coil');
    ok(/const lame = syncRessourceLameEbene\(c\);\s+if \(completerRessources\(c\) \|\| lame\) renderResources\(\);/.test(J), 'fiche : changer de sous-classe bascule la ressource');
  }


  /* ── CA saisie a la main : la saisie fait foi ── */
  {
    const base = () => ({ dex:14, armorConfig:{ mode:'unarmored', baseAC:10, armorName:'', shield:false, otherBonus:0 }, ca:12 });
    const c = base();
    eq(poserCAManuelle(c, 17), true, 'CA 17 tapee sur un sans-armure : la configuration bascule');
    eq(c.armorConfig.mode, 'custom', 'CA manuelle : mode Custom');
    eq(c.ca, 17, 'CA manuelle : c.ca');
    eq(calculerCA(c).ca, 17, 'CA manuelle : le calcul la rend telle quelle');
    c.dex = 18;
    eq(calculerCA(c).ca, 17, 'CA manuelle : un +DEX ne l ecrase plus');
    eq(poserCAManuelle(base(), 12), false, 'CA egale au calcul : rien a changer');
    eq(poserCAManuelle(base(), 'abc'), false, 'CA illisible : rien');
    eq(poserCAManuelle({ dex:14, ca:15 }, 15), false, 'sans configuration d armure : rien');
    const b = { dex:14, armorConfig:{ mode:'light', baseAC:11, armorName:'Leather', shield:true, otherBonus:0 }, ca:15 };
    eq(poserCAManuelle(b, 18), true, 'CA tapee par-dessus une armure legere : bascule');
    eq(calculerCA(b).ca, 18, 'CA tapee : 18, sans que le bouclier s ajoute encore');
    ok(/if \(el\.dataset\.f === 'ca'\) poserCAManuelle\(C\(\), C\(\)\.ca\);/.test(J), 'fiche : le champ CA passe par poserCAManuelle');
    ok(/el\.dataset\.f === 'ca'\) poserCAManuelle\(C\(\), C\(\)\.ca\);\n\s*if \(el\.dataset\.f === 'ca' \|\| el\.dataset\.f === 'vitesse'\) renderHero\(\);/.test(J), 'bandeau : aussi');
    ok(/\n\s*poserCAManuelle\(c, c\.ca\);/.test(J), 'admin : aussi');
  }



  /* ── Emplacements de sorts poses par les regles ──
     La fiche n'affichait que les emplacements enregistres ; ni la montee de
     niveau ni le createur ne les ecrivaient : un lanceur cree ici restait a 0. */
  {
    const Z = o => Object.assign({1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0}, o);
    eq(emplacementsTotaux([{ classe:'Wizard', niveau:5 }]), Z({1:4,2:3,3:2}), 'emplacements : Magicien 5');
    eq(emplacementsTotaux([{ classe:'Warlock', niveau:3 }]), Z({2:2}), 'emplacements : Occultiste 3, pacte au niveau 2');
    eq(emplacementsTotaux([{ classe:'Paladin', niveau:7 }, { classe:'Warlock', niveau:3 }]), Z({1:4,2:5}),
       'emplacements : Paladin 7 / Occultiste 3, pacte additionne comme a l import D&D Beyond');
    eq(emplacementsTotaux([{ classe:'Fighter', niveau:5 }]), Z({}), 'emplacements : Guerrier, aucun');
    eq(emplacementsTotaux([{ classe:'Paladin', niveau:1 }]), Z({1:2}), 'emplacements : Paladin 1 (2024)');

    /* Montee de niveau : le Magicien 2 → 3 recoit ses emplacements du niveau 2. */
    const w = hero({ classes:[{ classe:'Wizard', sousClasse:'', niveau:2, customSousClasse:'' }], emplacementsSort: Z({1:3}), emplacementsUtilises: {1:2} });
    const rw = applyLevelUp(w, planLevelUp(w, 'Wizard'), { hp:5, subclass:'Evoker' });
    eq(w.emplacementsSort, Z({1:4,2:2}), 'montee Magicien 3 : 4 × 1er, 2 × 2e');
    eq(w.emplacementsUtilises[1], 2, 'montee : les emplacements depenses restent');
    ok(rw.log.some(l => /^Spell slots : 4 × 1st · 2 × 2nd$/.test(l)), 'montee : le resume annonce les emplacements');
    /* Chevalier occulte : les emplacements arrivent avec la sous-classe. */
    const ek = hero({ classes:[{ classe:'Fighter', sousClasse:'', niveau:2, customSousClasse:'' }] });
    applyLevelUp(ek, planLevelUp(ek, 'Fighter', { subclass:'Eldritch Knight' }), { hp:6, subclass:'Eldritch Knight' });
    eq(ek.emplacementsSort, Z({1:2}), 'montee Chevalier occulte 3 : 2 × 1er');
    /* Les emplacements depenses sont plafonnes au nouveau total. */
    const cap = hero({ classes:[{ classe:'Wizard', sousClasse:'Evoker', niveau:5, customSousClasse:'' }], emplacementsSort: Z({1:9}), emplacementsUtilises: {1:9} });
    poserEmplacements(cap);
    eq(cap.emplacementsUtilises[1], 4, 'emplacements depenses plafonnes au total');
    eq(poserEmplacements(cap), '', 'deja a jour : rien a annoncer');

    /* Fiches restees a zero : remplies une fois ; une saisie a la main reste. */
    const vieux = hero({ classes:[{ classe:'Paladin', sousClasse:'', niveau:3, customSousClasse:'' }], emplacementsSort: Z({}) });
    eq(migrerEmplacements(vieux), true, 'migration : Paladin 3 a zero, rempli');
    eq(vieux.emplacementsSort, Z({1:3}), 'migration : Paladin 3 → 3 × 1er');
    const main = hero({ classes:[{ classe:'Wizard', sousClasse:'', niveau:5, customSousClasse:'' }], emplacementsSort: Z({1:2}) });
    eq(migrerEmplacements(main), false, 'migration : une saisie a la main n est pas touchee');
    eq(migrerEmplacements(hero({ classes:[{ classe:'Fighter', sousClasse:'', niveau:5, customSousClasse:'' }] })), false, 'migration : non-lanceur, rien');

    ok(/poserEmplacements\(c\);\s+\/\/ Paladin, Rodeur/.test(J), 'createur : emplacements poses au niveau 1');
    ok(/if \(migrerEmplacements\(c\)\) migre = true;/.test(J), 'migration branchee au chargement');
    ok(J.includes('id="btn-slots-auto"'), 'fiche : bouton de recalcul des emplacements');
  }

  /* ── Sorts ajoutes automatiquement (classe, sous-classe, espece) ── */
  {
    const L = JSON.parse(staged('spells-2024.json').replace(/^﻿/, ''));
    const perso = (classe, niveau, sousClasse, extra) => hero(Object.assign({ classes:[{ classe, sousClasse: sousClasse || '', niveau, customSousClasse:'' }] }, extra || {}));
    const auto = c => sortsAutomatiques(c, L);
    const toujours = c => auto(c).filter(e => e.always).map(e => e.sort.name).sort();
    const liste = c => auto(c).filter(e => !e.always);

    /* Clerc : toute sa liste des niveaux qu'il peut lancer, non preparee. */
    const c1 = liste(perso('Cleric', 1));
    ok(c1.length > 10 && c1.every(e => e.sort.level === 1 && e.sort.classes.includes('Cleric')), 'Clerc 1 : toute la liste de niveau 1');
    ok(c1.some(e => e.sort.name === 'Bless') && c1.some(e => e.sort.name === 'Cure Wounds'), 'Clerc 1 : Bless, Cure Wounds');
    ok(!c1.some(e => e.sort.ua), 'Clerc 1 : rien du playtest');
    const c3 = liste(perso('Cleric', 3));
    eq(Math.max(...c3.map(e => e.sort.level)), 2, 'Clerc 3 : les sorts de niveau 2 arrivent');
    ok(c3.some(e => e.sort.name === 'Spiritual Weapon'), 'Clerc 3 : Spiritual Weapon');
    eq(Math.max(...liste(perso('Druid', 5)).map(e => e.sort.level)), 3, 'Druide 5 : jusqu au niveau 3');
    eq(liste(perso('Wizard', 5)).length, 0, 'Magicien : pas toute la liste (grimoire)');
    eq(liste(perso('Sorcerer', 5)).length, 0, 'Ensorceleur : pas toute la liste (sorts choisis)');

    /* Domaine : toujours prepares, au rythme des emplacements. */
    eq(toujours(perso('Cleric', 3, 'Life Domain')), ['Aid', 'Bless', 'Cure Wounds', 'Lesser Restoration'], 'Life Domain 3');
    ok(toujours(perso('Cleric', 5, 'Life Domain')).includes('Revivify'), 'Life Domain 5 : Revivify');
    ok(!toujours(perso('Cleric', 4, 'Life Domain')).includes('Revivify'), 'Life Domain 4 : pas encore Revivify');
    const life = auto(perso('Cleric', 3, 'Life Domain'));
    eq((life.find(e => e.sort.name === 'Bless') || {}).always, true, 'Bless du domaine : toujours prepare, pas en double avec la liste');
    eq(life.filter(e => e.sort.name === 'Bless').length, 1, 'Bless une seule fois');

    /* Bilan 2 : domaines et cercles 2024 (dnd2024.wikidot.com). */
    const l7 = toujours(perso('Cleric', 7, 'Life Domain'));
    ok(l7.includes('Aura of Life') && l7.includes('Death Ward') && !l7.includes('Guardian of Faith'), 'Life Domain 7 : Aura of Life et Death Ward, plus Guardian of Faith');
    ok(toujours(perso('Cleric', 3, 'Light Domain')).includes('See Invisibility') && !toujours(perso('Cleric', 3, 'Light Domain')).includes('Flaming Sphere'), 'Light Domain 3 : liste 2024');
    eq(toujours(perso('Druid', 3, 'Circle of the Moon')), ['Cure Wounds', 'Moonbeam', 'Starry Wisp'], 'Circle of the Moon 3 : sorts du cercle');
    ok(toujours(perso('Druid', 7, 'Circle of the Moon')).includes('Fount of Moonlight'), 'Circle of the Moon 7 : Fount of Moonlight');

    /* Serment : Paladin 5 = sorts de niveau 1 et 2, plus Find Steed (Faithful Steed). */
    eq(toujours(perso('Paladin', 5, 'Oath of the Ancients')), ['Divine Smite', 'Ensnaring Strike', 'Find Steed', 'Misty Step', 'Moonbeam', 'Speak with Animals'], 'Oath of the Ancients 5');
    eq(toujours(perso('Paladin', 3, 'Oath of the Ancients')), ['Divine Smite', 'Ensnaring Strike', 'Speak with Animals'], 'Oath of the Ancients 3 (Divine Smite toujours prepare, PHB 2024)');

    /* Ensorceleur : niveaux de classe ecrits « (Sorcerer 3) ; … (5) ». */
    eq(toujours(perso('Sorcerer', 3, 'Draconic Sorcery')), ['Alter Self', 'Chromatic Orb', 'Command', "Dragon's Breath"], 'Draconic Sorcery 3');
    ok(toujours(perso('Sorcerer', 5, 'Draconic Sorcery')).includes('Fly'), 'Draconic Sorcery 5 : Fly');
    ok(toujours(perso('Sorcerer', 3, 'Aberrant Sorcery')).includes('Mind Sliver'), 'Aberrant Sorcery : le sort mineur aussi');
    /* Format « 3: … · 5: … ». */
    eq(toujours(perso('Sorcerer', 3, 'Shadow Sorcery')), ['Bane', 'Darkness', 'Inflict Wounds', 'Pass without Trace'], 'Shadow Sorcery 3');
    /* Patron, et capacite isolee (« Hex is always prepared »). */
    ok(toujours(perso('Warlock', 5, 'Fiend Patron')).includes('Fireball'), 'Fiend Patron 5 : Fireball');
    ok(toujours(perso('Warlock', 10, 'Great Old One Patron')).includes('Hex'), 'Great Old One 10 : Hex');
    ok(!toujours(perso('Warlock', 5, 'Fiend Patron')).includes('Contact Other Plane') && toujours(perso('Warlock', 9, 'Fiend Patron')).includes('Contact Other Plane'), 'Contact Other Plane (niveau 5) : quand le pacte atteint le niveau 5, au niveau 9');
    /* Une liste qui depend d'un choix n'est pas devinee. */
    eq(toujours(perso('Warlock', 3, 'Primordial Patron')), [], 'Primordial Patron : element au choix, rien de devine');
    /* Sous-classe sans emplacements, niveaux ecrits. */
    eq(toujours(perso('Rogue', 5, 'House Agent')), ['Charm Person', 'Suggestion'], 'House Agent 5');
    /* « You always have X and Y prepared ». */
    eq(toujours(perso('Bard', 3, 'College of Glamour')), ['Charm Person', 'Mirror Image'], 'College of Glamour 3');
    /* Format ordinal entre parentheses apres « (scales with level) ». */
    ok(toujours(perso('Artificer', 5, 'Alchemist')).includes('Flaming Sphere'), 'Alchemist 5 : Flaming Sphere');

    /* Especes et lignees. */
    eq(toujours(perso('Fighter', 5, '', { species:'Elf', lineage:'Drow' })), ['Dancing Lights', 'Darkness', 'Faerie Fire'], 'Drow 5');
    eq(toujours(perso('Fighter', 1, '', { species:'Elf', lineage:'Drow' })), ['Dancing Lights'], 'Drow 1 : le sort mineur seulement');
    eq(toujours(perso('Fighter', 3, '', { species:'Tiefling', lineage:'Infernal' })), ['Fire Bolt', 'Hellish Rebuke', 'Thaumaturgy'], 'Tieffelin infernal 3');
    eq(toujours(perso('Fighter', 1, '', { species:'Gnome', lineage:'Rock Gnome' })), ['Mending', 'Prestidigitation'], 'Gnome des roches');
    eq(toujours(perso('Fighter', 1, '', { species:'Aasimar' })), ['Light'], 'Aasimar : Light');
    eq(toujours(perso('Fighter', 5, '', { species:'Elf' })), [], 'Elfe sans lignee : rien');

    /* Ajout sur la fiche : pas de doublon, toujours prepare libre du maximum. */
    const cl = perso('Cleric', 3, 'Life Domain', { species:'Aasimar', spells:[{ level:'1', name:'Bless', prepared:true }] });
    const aj = ajouterSortsAuto(cl, L);
    ok(!aj.includes('Bless'), 'ajout : Bless deja note n est pas duplique');
    eq(cl.spells.filter(sp => sp.name === 'Bless').length, 1, 'ajout : une seule ligne Bless');
    eq((cl.spells.find(sp => sp.name === 'Bless') || {}).always, true, 'ajout : le Bless note devient toujours prepare');
    eq((cl.spells.find(sp => sp.name === 'Aid') || {}).always, true, 'ajout : Aid du domaine, toujours prepare');
    eq((cl.spells.find(sp => sp.name === 'Spiritual Weapon') || {}).prepared, false, 'ajout : sort de la liste, a preparer');
    eq((cl.spells.find(sp => sp.name === 'Light') || {}).prepared, true, 'ajout : sort mineur d espece, utilisable');
    eq(ajouterSortsAuto(cl, L), [], 'ajout : rien de nouveau la seconde fois');
    /* Montee : Clerc 3 → 5, les sorts de niveau 3 arrivent. */
    cl.classes[0].niveau = 5;
    const aj5 = ajouterSortsAuto(cl, L);
    ok(aj5.includes('Revivify') && aj5.includes('Spirit Guardians'), 'Clerc 5 : Revivify (domaine) et Spirit Guardians (liste)');
    ok(aj5.length && aj5.every(n => (L.find(sp => sp.name === n) || {}).level === 3), 'Clerc 5 : seulement des sorts de niveau 3');
    const fs1 = ficheSort(L.find(sp => sp.name === 'Fireball'));
    eq([fs1.level, fs1.degat, fs1.typeDegat], ['3', '8d6', 'Fire'], 'ficheSort : niveau et degats lus');

    /* Branchements. */
    ok(/const sortsAjoutes = await completerSortsAuto\(c, \{ silencieux: true \}\);/.test(J) && J.includes('async function terminerMontee(res, plan, choisis, liste)'), 'montee de niveau : sorts ajoutes');
    ok(/completerSortsAuto\(c, \{ silencieux: true \}\)\.then\(aj => \{?\s+finishCreate\(id/.test(J), 'creation : sorts ajoutes');
    ok(J.includes('id="btn-sorts-auto"'), 'fiche : bouton des sorts de classe et d espece');
  }

  /* ── Chantier : gênes et capacites qui manquaient ── */
  {
    /* Abreviations anglaises partout (les donnees disent FOR et SAG). */
    eq(abilTexte('FOR or DEX'), 'STR or DEX', 'abreviations : FOR devient STR');
    eq(abilTexte('CON or SAG'), 'CON or WIS', 'abreviations : SAG devient WIS');
    eq([abrevAbil('for'), abrevAbil('sag'), abrevAbil('dex')], ['STR', 'WIS', 'DEX'], 'abreviations des cles');

    /* Multiclassage : une classe pas encore prise n'a aucun sort mineur. */
    eq(cantripsAt('Wizard', 0), 0, 'sorts mineurs : niveau 0 = aucun');
    eq(cantripsAt('Wizard', 1), 3, 'sorts mineurs : Magicien 1 = 3');

    /* +2 sur un 19 : le journal dit le plafond. */
    {
      const c = hero({ classes:[{ classe:'Fighter', sousClasse:'Champion', niveau:3, customSousClasse:'' }], for:19 });
      const r = applyLevelUp(c, planLevelUp(c, 'Fighter'), { hp:6, asiMode:'abil', asiA:'for' });
      eq(c.for, 20, '+2 sur 19 : 20');
      ok(r.log.some(l => /^STR 19 → 20 \(capped at 20\)$/.test(l)), '+2 sur 19 : le journal annonce le plafond');
    }

    /* Sorts a choisir pendant la montee. */
    eq(quotaNouveauxSorts('Cleric', 2, 3), 0, 'Clerc : toute la liste, rien a choisir');
    eq(quotaNouveauxSorts('Wizard', 2, 3), 2, 'Magicien : 2 sorts de grimoire par niveau');
    eq(quotaNouveauxSorts('Wizard', 0, 1), 6, 'Magicien en multiclasse : 6 sorts au niveau 1');
    eq(quotaNouveauxSorts('Sorcerer', 1, 2), 2, 'Ensorceleur 1 → 2 : 2 sorts de plus');
    eq(quotaNouveauxSorts('Paladin', 0, 1), 2, 'Paladin en multiclasse : 2 sorts');
    eq(quotaNouveauxSorts('Fighter', 3, 4), 0, 'Guerrier : aucun');
    {
      const L = JSON.parse(staged('spells-2024.json').replace(/^﻿/, ''));
      const c = hero({ classes:[{ classe:'Sorcerer', sousClasse:'', niveau:3, customSousClasse:'' }], spells:[{ level:'1', name:'Shield' }] });
      const o = sortsProposables(c, 'Sorcerer', '', 3, L, false);
      ok(o.options.length > 10, 'sorts proposes : liste de l Ensorceleur');
      ok(o.options.every(n => { const sp = L.find(x => x.name === n); return sp.level >= 1 && sp.level <= 2 && sp.classes.includes('Sorcerer'); }), 'sorts proposes : niveaux 1-2 seulement au niveau 3');
      ok(!o.options.includes('Shield'), 'sorts proposes : pas ceux deja sur la fiche');
      ok(/^Lv 1 · /.test(o.libelle[o.options[0]]), 'sorts proposes : niveau dans le libelle');
      const m = sortsProposables(c, 'Sorcerer', '', 3, L, true);
      ok(m.options.length && m.options.every(n => L.find(x => x.name === n).level === 0), 'sorts mineurs proposes');
    }

    /* Plan de niveaux : les niveaux deja joues sont remplis, la ligne ecrite
       par la montee reste. */
    {
      const rows = Array.from({ length: 20 }, () => ({ cls:'' }));
      rows[4].cls = 'Wizard';
      prerempliPlan(rows, [{ classe:'Fighter', niveau:3 }, { classe:'Wizard', niveau:2 }]);
      eq(rows.slice(0, 6).map(r => r.cls), ['Fighter', 'Fighter', 'Fighter', 'Wizard', 'Wizard', ''], 'plan : multiclasse prerempli, au-dela vide');
    }

    /* Branchements (fiche, createur, montee, editeur MJ). */
    ok(/document\.getElementById\('btn-undo'\)\?\.addEventListener\('click', popUndo\)/.test(J), 'annuler : le bouton est branche');
    ok(/document\.addEventListener\('focusin', e => \{[\s\S]{0,300}pushUndo\(\);/.test(J), 'annuler : photo avant chaque saisie');
    ok(/el\.id === 'lvlup-confirm'/.test(J), 'annuler : la montee de niveau est annulable');
    ok(/closest\('button, input, select, \[role="button"\], \.res-pip, \.death-dot, \.vb-death-pip,/.test(J), 'annuler : une photo par pastille cochee');
    ok(/if \(typeof fondsModauxOuverts === 'function' && fondsModauxOuverts\(\)\.length\) return;\s+popUndo\(\);/.test(J), 'annuler : rien sous une fenetre ouverte');
    ok(/if \(_undoStack\.length && _undoStack\[_undoStack\.length-1\]\.id !== s\.id\) _undoStack\.length = 0;/.test(J), 'annuler : pas de photo d un autre personnage');
    ok(J.includes('role="dialog" aria-modal="true" aria-labelledby="new-char-title"'), 'createur : dialogue accessible');
    ok(J.includes('role="dialog" aria-modal="true" aria-labelledby="lvlup-title"'), 'montee : dialogue accessible');
    ok(/document\.body\.style\.overflow = ouvert \? 'hidden' : ''/.test(J), 'modales : la page ne defile plus derriere');
    ok(/\.wiz-modal \{ width: 460px; max-height: 90vh;[^}]*overflow-y: auto; \}/.test(J), 'createur : hauteur max et defilement');
    ok(/overlay\.addEventListener\('click', e => \{ if \(e\.target === overlay && appuiSurFond\) fermerAvecConfirmation\(\); \}\)/.test(J), 'createur : pas de fermeture sans confirmation');
    ok(/if \(avant !== '' && opts\[\+avant\]\) selEquip\.value = avant;/.test(J), 'createur : equipement garde au retour');
    ok(/abilBox\.querySelectorAll\('\.wiz-abil-total'\)\.forEach\(t => \{ t\.textContent = ''; \}\);/.test(J), 'createur : totaux effaces sans historique');
    ok(/btnOk\.disabled = trous\.length > 0;/.test(J), 'createur : creation bloquee tant qu un choix manque');
    ok(/if \(espece === 'Elf'\) return \{ skill:/.test(J) && /Versatile — Origin feat/.test(J), 'createur : Keen Senses, Skillful, Versatile demandes');
    ok(/doublons\.forEach\(k => wizSkills\.delete\(k\)\);/.test(J), 'createur : competence en double avec l historique rendue');
    ok(J.includes('id="wiz-level"') && /window\._monteeGuidee = \{ id, cible \};/.test(J), 'createur : niveau de depart superieur a 1');
    ok(/const pr = multiclassPrereqCheck\(c, n\);/.test(J), 'montee : prerequis de multiclassage dans la liste');
    ok(/function renderLvlSpells\(\)/.test(J) && /c\.spells\.push\(ficheSort\(it, \{ prepared: !livre \}\)\)/.test(J), 'montee : sorts choisis dans la modale');
    ok(/\$\('lvlup-feat-desc'\)\.innerHTML = '';\s+\$\('lvlup-feat-abil'\)\.innerHTML = '';/.test(J), 'montee : description du don precedent effacee');
    ok(/c\[sel\.dataset\.skill\] = parseInt\(sel\.value\) \|\| 0;/.test(J), 'editeur MJ : l Expertise n est plus effacee');
    ok(/const avgHp = \(i === 0 \? hitDieNum \+ conMod : Math\.floor\(hitDieNum\/2\)\+1\+conMod\) \+ bonusPv;/.test(J), 'plan : PV avec le bonus d espece');
    ok(/const bonusPv   = pvEspece \+ pvBonusParNiveau\(c, cls,/.test(J), 'plan : Robuste et Resilience draconique comptees');
    ok(/Math\.max\(1, rollDiceExpr\(d\.hitDie\)\.total \+ d\.conMod \+ d\.bonusPv\)/.test(J), 'plan : Roll All compte l espece et les dons');
    ['Langue 1', 'Suivant ›', '‹ Retour', 'Tableau standard', "Choisis d\\'a class", 'Outil : ', 'Bourse : ', '— Passer'].forEach(t =>
      ok(!J.includes(t), 'interface anglaise : plus de « ' + t + ' »'));
    ok(!R.includes('const ASI_LEVELS'), 'ASI_LEVELS : constante morte retiree');
  }

  /* ── Bilan de decembre : calculs de la fiche ── */
  {
    /* Des de vie par taille (multiclasse 2024). */
    const gm = { classes:[{ classe:'Fighter', niveau:5 }, { classe:'Wizard', niveau:3 }], nbDeVie:8, nbDeVieUtilises:6 };
    const res = reserveDesDeVie(gm);
    eq(res.map(r => [r.taille, r.total, r.utilises]), [[10, 5, 5], [6, 3, 1]], 'des de vie : une reserve par taille, l ancien total reparti');
    res[1].utilises = 2; poserDesVieUtilises(gm, res);
    eq([gm.desVieUtilises, gm.nbDeVieUtilises], [{ 10: 5, 6: 2 }, 7], 'des de vie : total tenu a jour');
    eq(reserveDesDeVie(gm).map(r => r.utilises), [5, 2], 'des de vie : relus depuis la fiche');

    /* Repos court : seuls les emplacements de pacte reviennent. */
    const mo = { classes:[{ classe:'Wizard', niveau:5 }, { classe:'Warlock', niveau:2 }], emplacementsUtilises:{ 1:6, 2:3, 3:2 } };
    rendreEmplacementsPacte(mo);
    eq(mo.emplacementsUtilises, { 1:4, 2:3, 3:2 }, 'repos court : 2 emplacements de pacte rendus, ceux du Magicien attendent');

    /* CA : Defense et bouclier du Moine. */
    const g = { dex:12, classes:[{ classe:'Fighter', niveau:3 }], armorConfig:{ mode:'heavy', baseAC:16 } };
    setFeatureChoice(g, 'Fighting Style', 'Fighter', ['Defense']);
    eq(calculerCA(g).ca, 17, 'Defense : +1 en armure');
    g.armorConfig = { mode:'unarmored' };
    eq(calculerCA(g).ca, 11, 'Defense : rien sans armure');
    const moine = { dex:16, sag:16, classes:[{ classe:'Monk', niveau:3 }], armorConfig:{ mode:'unarmoredMonk' } };
    eq(calculerCA(moine).ca, 16, 'Moine : 10 + DEX + SAG');
    moine.armorConfig.shield = true;
    eq(calculerCA(moine).ca, 15, 'Moine avec bouclier : 10 + DEX + 2, plus la SAG');

    /* Alert : le bonus de maitrise a l'initiative. */
    eval(extract(J, 'function initiativeAuto(c)'));
    eq(initiativeAuto({ dex:14, classes:[{ classe:'Fighter', niveau:1 }], customFeatures:[{ name:'Alert' }] }), 4, 'Alert : DEX + bonus de maitrise');
    eq(initiativeAuto({ dex:14, classes:[{ classe:'Fighter', niveau:1 }] }), 2, 'sans Alert : DEX seule');
    ok(/if \(String\(e\.target\.value\)\.trim\(\) === ''\) \{\s+c\.initiativeManuelle = false;/.test(J), 'initiative : champ vide = retour a l automatique');

    /* Degats : le modificateur suit la caracteristique. */
    ok(/const expr = degatsAttaque\(C\(\), atk\);/.test(J), 'degats : le jet ajoute le modificateur courant');
    const vieux = { for:16, attaques:[{ fromItem:'Longsword', degats:'1d8+3', atkType:'for' }, { fromItem:'Dagger', degats:'1d4+5', atkType:'for' }] };
    eq(migrerDegatsObjets(vieux), true, 'migration : attaque d objet au modificateur courant');
    eq([vieux.attaques[0].degats, vieux.attaques[0].addMod], ['1d8', true], 'migration : le de seul, modificateur dynamique');
    eq(vieux.attaques[1].degats, '1d4+5', 'migration : une valeur saisie (+5) est gardee');

    /* Epuisement, concentration, CON naturelle. */
    ok(J.includes('(Exhaustion −') && /\(parseInt\(bonus\) \|\| 0\) - 2 \* ex, modeOverride, des\)/.test(J), 'epuisement : −2 par niveau sur les jets de d20');
    ok(J.includes('title="Level 5 — −10 to all d20 Tests · Speed −25 ft"'), 'epuisement : regle 2024 au niveau 5');
    ok(/if \(!succeeded \|\| \(parseInt\(c\.pvActuel\) \|\| 0\) <= 0\) breakConcentration\(\);/.test(J), 'concentration : rompue sur un jet rate ou a 0 PV');
    ok(/\['Incapacitated', 'Stunned', 'Paralyzed', 'Petrified', 'Unconscious'\]\.includes\(cond\)/.test(J), 'concentration : rompue par Incapacitated et ses cousines');
    ok(/const conAvant = Math\.floor\(\(\(parseInt\(scoreBase\(c, 'con'\)\) \|\| 10\) - 10\) \/ 2\);/.test(J), 'PV : rattrapage sur la CON naturelle');
    {
      /* Amulet of Health + ASI de CON : aucun PV max perdu. */
      const m = hero({ classes:[{ classe:'Fighter', sousClasse:'Champion', niveau:7, customSousClasse:'' }], con:14, pvMax:60, pvActuel:60 });
      synchroniserObjets(m, { items:[{ name:'Amulet of Health', attuned:true }] });
      const pvAvant = m.pvMax;
      applyLevelUp(m, planLevelUp(m, 'Fighter'), { hp:10, asiMode:'abil', asiA:'con' });
      eq(m.con, 19, 'Amulet : CON effective toujours 19');
      eq(m.pvMax, pvAvant + 10, 'Amulet + ASI de CON : seulement les PV du niveau, rien de perdu');
      eq(synchroniserObjets(m, { items:[{ name:'Amulet of Health', attuned:false }] }), true, 'amulette retiree');
      /* Sans l'amulette : 60 au niveau 7 (CON 14), niveau 8 = 6 au de + 3 (CON 16), et +1 retroactif sur 7 niveaux = 76. */
      eq(m.pvMax, 76, 'amulette retiree : les PV de la CON naturelle 16, rien de perdu');
    }
  }

  /* ── Bilan de decembre : creation, montee, plan ── */
  {
    /* Tiers-lanceurs 2024 (tables du wiki 2024). */
    const ek = tiersLanceur('Fighter', 'Eldritch Knight');
    ok(!!ek && ek.liste === 'Wizard' && ek.caract === 'INT', 'Chevalier occulte : liste du Magicien, INT');
    eq([3, 4, 7, 10, 13, 20].map(n => ek.prepares[n - 1]), [3, 4, 5, 7, 9, 13], 'Chevalier occulte : sorts prepares (table 2024)');
    eq([ek.mineurs(3), ek.mineurs(10)], [2, 3], 'Chevalier occulte : 2 sorts mineurs, 3 au niveau 10');
    eq([tiersLanceur('Rogue', 'Arcane Trickster').mineurs(3), tiersLanceur('Rogue', 'Arcane Trickster').mineurs(10)], [3, 4], 'Filou arcanique : 3 sorts mineurs (Mage Hand compris), 4 au 10');
    eq(quotaNouveauxSorts('Fighter', 2, 3, 'Eldritch Knight'), 3, 'Chevalier occulte 3 : 3 sorts a choisir');
    eq(quotaNouveauxSorts('Fighter', 6, 7, 'Eldritch Knight'), 1, 'Chevalier occulte 7 : 1 de plus');
    eq(quotaNouveauxSorts('Fighter', 6, 7, 'Champion'), 0, 'Champion : aucun');
    {
      const L = JSON.parse(staged('spells-2024.json').replace(/^﻿/, ''));
      const o = sortsProposables({ spells: [] }, 'Fighter', 'Eldritch Knight', 3, L, false);
      ok(o.options.length > 5 && o.options.every(n => { const sp = L.find(x => x.name === n); return sp.classes.includes('Wizard') && sp.level === 1; }), 'Chevalier occulte 3 : sorts de Magicien de niveau 1');
    }
    {
      /* Caracteristique d'incantation posee a la montee. */
      const c = hero({ classes:[{ classe:'Fighter', sousClasse:'', niveau:2, customSousClasse:'' }], caractSort:'' });
      applyLevelUp(c, planLevelUp(c, 'Fighter', { subclass:'Eldritch Knight' }), { hp:6, subclass:'Eldritch Knight' });
      eq(c.caractSort, 'INT', 'Chevalier occulte : INT posee a la montee');
      const m = hero({ classes:[{ classe:'Fighter', sousClasse:'Champion', niveau:3, customSousClasse:'' }], caractSort:'' });
      applyLevelUp(m, planLevelUp(m, 'Cleric'), { hp:5 });
      eq(m.caractSort, 'SAG', 'Guerrier → Clerc : SAG posee au multiclassage');
    }
    ok(/fcPick = \{\}; fcPrerempli = \{\}; expertisePick = new Set\(\);\s+chosenHp = hpPrevu\(\$\('lvlup-class'\)\.value\);\s+refresh\(\);/.test(J), 'montee : changer de classe vide les choix de l autre classe');
    /* Bilan 2 : la montee lit l onglet plan ; un choix entame et inchange passe. */
    ok(/const ligne = c\.levelPlan\?\.rows\?\.\[getTotalLevel\(c\)\];\s+if \(ligne\?\.cls && /.test(J) && /return ligne && hp > 0 && \(!ligne\.cls \|\| ligne\.cls === classe\) \? hp : null;/.test(J), 'montee : classe et PV prevus dans l onglet plan');
    ok(/return n > 0 && n < f\.pick && !inchange;/.test(J), 'montee : un choix deja entame, laisse tel quel, ne bloque pas');
    ok(/poserHp\(Math\.max\(1, r\.total \+ plan\.conMod \+ plan\.speciesHp \+ \(plan\.featHp \|\| 0\)\)\)/.test(J), 'montee : le jet de PV compte Robuste, minimum 1');
    ok(/const v = parseInt\(scoreBase\(C\(\), k\)\) \|\| 10;   \/\/ le score naturel/.test(J), 'ASI : juge le score naturel, pas celui d un objet');
    ok(/const f = ficheDon\(sel\.value\) \|\| \{\};/.test(J), 'plan : un don d origine ne leve plus d erreur');
    ok(/function renderWizSpells\(\)/.test(J) && /wizSorts\.sorts\.forEach\(n => ajouter\(n, \{ prepared: !livre \}\)\);/.test(J), 'createur : sorts du niveau 1 choisis');
    ok(/if \(d\.don === 'Skilled'\) d\.comp\.forEach/.test(J) && /if \(d\.don === 'Magic Initiate'\)/.test(J), 'createur : choix de Skilled et Magic Initiate appliques');
    ok(/if \(donBg === 'Skilled' \|\| !c\.customFeatures\.some/.test(J), 'createur : Skilled se cumule');
  }

  /* ── Bilan 2 : regles de classe 2024 (dnd2024.wikidot.com, relu le 6 dec.) ── */
  {
    const R2 = staged('js/rules-2024.js');
    const noms = (cls, n) => ((CLASS_DATA[cls]?.features?.[n]) || []).map(f => f.name);
    ok(noms('Cleric', 5).includes('Sear Undead') && !/Smite Undead/.test(R2), 'Clerc 5 : Sear Undead');
    eq((featureChoicesAt('Cleric', '', 7).find(f => f.name === 'Blessed Strikes') || {}).options, ['Divine Strike', 'Potent Spellcasting'], 'Clerc 7 : Blessed Strikes au choix');
    ok(noms('Cleric', 17).includes('Subclass Feature') && !noms('Cleric', 18).includes('Subclass Feature'), 'Clerc : palier de domaine au 17');
    ok(!/Holy Nimbus/.test(R2.slice(R2.indexOf("'Paladin': {"), R2.indexOf("'Paladin': {") + 9000)) && noms('Paladin', 20).includes('Subclass Feature'), 'Paladin 20 : capacite de serment, plus de Holy Nimbus pour tous');
    ok(!noms('Druid', 1).includes('Wild Shape') && noms('Druid', 2).includes('Wild Shape'), 'Druide : Forme sauvage au niveau 2');
    eq([featureChoicesAt('Druid', '', 6).some(f => f.name === 'Elemental Fury'), featureChoicesAt('Druid', '', 7).some(f => f.name === 'Elemental Fury')], [false, true], 'Druide : Elemental Fury au 7');
    ok(noms('Fighter', 5).includes('Tactical Shift') && noms('Fighter', 9).includes('Tactical Master') && noms('Fighter', 13).includes('Indomitable (2/Long Rest)') && noms('Fighter', 17).includes('Indomitable (3/Long Rest)'), 'Guerrier : Tactical Shift 5, Tactical Master 9, Inflexible 2 et 3');
    eq([noms('Bard', 5), noms('Bard', 10), noms('Bard', 15)].map(l => l.find(n => /Bardic Inspiration —/.test(n))), ['Bardic Inspiration — d8', 'Bardic Inspiration — d10', 'Bardic Inspiration — d12'], 'Barde : d8 au 5, d10 au 10, d12 au 15');
    ok(noms('Monk', 10).includes('Self-Restoration') && !noms('Monk', 8).includes('Self-Restoration') && /Flurry of Blows \(1 point\)/.test(R2), 'Moine : Self-Restoration au 10, Flurry a 1 point');
    ok(/3 for 5 \(Sorcerer 5\), 4 for 6 \(Sorcerer 7\), 5 for 7 \(Sorcerer 9\)/.test(R2) && /Twice per Long Rest\./.test(R2), 'Ensorceleur : couts 2/3/5/6/7, Innate Sorcery deux fois');
    ok(/Staggering Blow/.test(R2) && /Brutal Strike deals 2d10/.test(R2) && !/Brutal Strike damage increases to 3d10/.test(R2), 'Barbare : Frappe brutale 2024');
    ok(SUBCLASS_DATA.Cleric['Life Domain'][3].some(f => f.name === 'Preserve Life') && !SUBCLASS_DATA.Cleric['Life Domain'][8], 'Life Domain : Preserve Life, paliers 3/6/17');
    ok(SUBCLASS_DATA.Druid['Circle of the Moon'][10].some(f => f.name === 'Moonlight Step') && /Arid/.test(SUBCLASS_DATA.Druid['Circle of the Land'][3][0].desc), 'Cercles de la Lune et de la Terre 2024');
    /* Sorts mineurs donnes par un choix. */
    const md = new Function(extract(J, 'function mineursDesChoix(className, choix)') + ' return mineursDesChoix;')();
    eq(md('Cleric', { 'Divine Order': ['Thaumaturge'] }), [{ cle: 'mineurs', n: 1, classe: 'Cleric', titre: 'Thaumaturge' }], 'Thaumaturge : un sort mineur de plus');
    eq(md('Paladin', { 'Fighting Style': ['Blessed Warrior'] }).map(x => [x.n, x.classe]), [[2, 'Cleric']], 'Blessed Warrior : deux sorts mineurs de Clerc');
    eq(md('Fighter', { 'Fighting Style': ['Arcane Warrior'] }).map(x => x.classe), ['Wizard'], 'Arcane Warrior : sorts mineurs de Magicien');
    eq(md('Cleric', { 'Divine Order': ['Protector'] }), [], 'Protector : rien');
    ok(/\.\.\.\(sortPick\.bonusMineurs \|\| \[\]\)\]/.test(J) && /\(wizSorts\.bonusMineurs \|\| \[\]\)\.forEach/.test(J), 'montee et createur : ces sorts mineurs sont ecrits');
    ok(/if \(ch\.feat === 'Boon of Fortitude' && /.test(J) && /c\.pvMax = \(parseInt\(c\.pvMax\) \|\| 0\) \+ 40;/.test(J), 'Boon of Fortitude : +40 PV max');
  }

  /* ── Point 5 : l onglet plan prevoit les sorts de tous les lanceurs ── */
  {
    ok(/const hasKnown = KNOWN_SPL_CLS\.includes\(cls\) \|\| !!gainsSorts;/.test(J), 'plan : Spell Picks des qu un niveau apporte des sorts');
    ok(/const gainSorts = quotaNouveauxSorts\(cls, classLv - 1, classLv, sousCl\);/.test(J) && /gainPrep \? `\+\$\{gainPrep\} prepared` : ''/.test(J), 'plan : grimoire, sorts mineurs et sorts prepares comptes');
    eq([quotaNouveauxSorts('Wizard', 4, 5), quotaNouveauxSorts('Cleric', 4, 5), quotaNouveauxSorts('Paladin', 4, 5)], [2, 0, 1], 'gains : Magicien 2 au grimoire, Clerc (liste complete) 0, Paladin 1');
  }

  /* ── Point 4 : dons de style de combat a un ASI ── */
  {
    const R4 = staged('js/rules-2024.js');
    const { ficheDon: fd, donsStyleDisponibles: dsd } = new Function('FEATURE_CHOICES', 'GENERAL_FEATS', 'ORIGIN_FEATS',
      extract(R4, 'function ficheDon(nom)') + extract(R4, 'function donsStyleDisponibles(classes, dejaPris)') + ' return { ficheDon, donsStyleDisponibles };')(
      FEATURE_CHOICES, {}, {});
    ok(fd('Defense') && fd('Defense').style && /\+1 AC/.test(fd('Defense').desc), 'don de style : reconnu (montee acceptee)');
    eq(fd('Blessed Warrior'), null, 'Blessed Warrior : option de classe, pas un don');
    ok(dsd([{ classe: 'Fighter', niveau: 4 }], ['Defense']).includes('Archery') && !dsd([{ classe: 'Fighter', niveau: 4 }], ['Defense']).includes('Defense'), 'Guerrier 4 : styles proposes, sauf celui deja pris');
    eq([dsd([{ classe: 'Wizard', niveau: 8 }], []).length, dsd([{ classe: 'Paladin', niveau: 1 }], []).length, dsd([{ classe: 'Ranger', niveau: 2 }], []).length > 0], [0, 0, true], 'sans la capacite Fighting Style : rien ; Rodeur 2 : oui');
    ok(/\|\| \(c\?\.customFeatures \|\| \[\]\)\.some\(f => f\.name === style && \/\^Feat\\b\/\.test\(f\.source \|\| ''\)\)/.test(J), 'un style pris en don compte pour ses effets');
    ok(/<optgroup label="Fighting Style feats">/.test(J), 'montee et plan : groupe « Fighting Style feats »');
  }

  /* ── Point 3 : un DD de sort par classe lanceuse ── */
  {
    const R3 = staged('js/rules-2024.js');
    const DC = new Function(R3.slice(R3.indexOf('const DND_CLASSES'), R3.indexOf('};', R3.indexOf('const DND_CLASSES')) + 2) + ' return DND_CLASSES;')();
    const perso = { sag: 16, int: 12, cha: 10, classes: [{ classe: 'Cleric', niveau: 3 }, { classe: 'Wizard', niveau: 2 }] };
    const ld = new Function('C', 'pb', 'mod', 'getTotalLevel', 'getClasses', 'DND_CLASSES', 'tiersLanceur', 'getMod',
      extract(J, 'function abilScore(key)') + extract(J, 'function lanceursDuPerso(c)') + ' return lanceursDuPerso;')(
      () => perso, pb, mod, getTotalLevel, getClasses, DC, tiersLanceur, () => 0);
    eq(ld(perso).map(x => [x.classes.join('/'), x.abil, x.dd, x.atk]), [['Cleric', 'SAG', 14, 6], ['Wizard', 'INT', 12, 4]], 'Clerc 3 / Magicien 2 : DD 14 en SAG, DD 12 en INT');
    perso.classes = [{ classe: 'Sorcerer', niveau: 3 }, { classe: 'Warlock', niveau: 2 }];
    eq(ld(perso).map(x => x.classes.join('/')), ['Sorcerer/Warlock'], 'meme caracteristique : un seul DD');
    perso.classes = [{ classe: 'Fighter', sousClasse: 'Eldritch Knight', niveau: 3 }, { classe: 'Cleric', niveau: 1 }];
    eq(ld(perso).map(x => x.abil), ['INT', 'SAG'], 'Eldritch Knight : INT');
    ok(/parClasse\.hidden = l\.length < 2;/.test(J), 'fiche : le detail par classe ne s affiche qu en multiclasse a plusieurs caracteristiques');
  }

  /* ── Bilan 2 : genes de la fiche joueur ── */
  {
    const ac = J.slice(J.indexOf('const ALL_CONDITIONS = ['), J.indexOf('const ALL_CONDITIONS = [') + 300);
    ok(/'Paralyzed','Petrified'/.test(ac) && /Paralyzed:\s+'Incapacitated/.test(J) && /Petrified:\s+'Turned to stone/.test(J), 'conditions : Paralyzed et Petrified sur la fiche');
    ok(/data-ae-cl="\$\{i\}" data-ae-k="niveau"/.test(J) && /c\.classes = classes; syncClassesToLegacy\(c\);/.test(J) && !/id="ae-niveau"/.test(J), 'admin : classes, sous-classes et niveaux dans c.classes');
    ok(/for \(let essai = 0; essai < 4 && baseEnvoi; essai\+\+\)/.test(J), 'sauvegarde : jusqu a 4 essais apres un conflit');
    ok(/baseJson: JSON\.stringify\(base\)/.test(J), 'attente : la base du cloud est gardee pour la reouverture');
    ok(/<button class="mbn-btn" data-tab="aide">/.test(J) && /id="mbn-admin-btn"/.test(J) && /id="btn-logout-settings"/.test(J), 'telephone : Reference, Admin et Log out accessibles');
    ok(!/Loadment|Une mise à jour est|'Vous'|Terminer'|Organiser'|Impossible de joindre le serveur|return 'Hier'/.test(J), 'fiche : plus de libelles francais ni de chaines cassees');
  }

  /* ── Bilan 2 : harmonisation, repos long, monnaie, objet equipe supprime ── */
  {
    const mh = new Function('ATTUNE_MAX', 'getClasses', 'C', extract(J, 'function maxHarmonisation(c)') + '; return maxHarmonisation;')(3, getClasses, () => ({}));
    const art = n => ({ classes: [{ classe: 'Artificer', niveau: n }] });
    eq([mh({ classes: [{ classe: 'Wizard', niveau: 20 }] }), mh(art(9)), mh(art(10)), mh(art(14)), mh(art(18))], [3, 3, 4, 5, 6], 'harmonisation : 3, Artificier 4/5/6 aux niveaux 10/14/18');
    ok(/const limite = maxHarmonisation\(C\(\)\);\s+if \(attunedItems\(inv\)\.length >= limite\)/.test(J), 'harmonisation : la limite du personnage est appliquee');
    const artTxt = staged('js/rules-2024.js');
    ok(!/attune to up to 7/.test(artTxt) && !/Arcane Armament/.test(artTxt) && /name:'Advanced Artifice'/.test(artTxt), 'Artificier : descriptions d harmonisation 2024');
    const lr = J.slice(J.indexOf('// Fin de la concentration active'), J.indexOf('// Fin de la concentration active') + 600);
    ok(/c\.conditions = \(c\.conditions \|\| \[\]\)\.filter\(x => x !== 'Concentrating' && x !== 'Unconscious'\);/.test(lr) && !/c\.conditions = \[\];/.test(lr), 'repos long : les autres conditions restent');
    const cv = new Function('pushUndo', 'fillCurrency', 'triggerSave', 'activeSlot', extract(J, 'function convertCurrency()') + '; return convertCurrency;');
    const inv = { currency: { pp: 2, gp: 150, ep: 1, sp: 57, cp: 3 } };
    cv(() => {}, () => {}, () => {}, () => ({ inventory: inv }))();
    eq(inv.currency, { pp: 2, gp: 156, ep: 0, sp: 2, cp: 3 }, 'Convert : regroupe vers l or, garde le platine, fond l electrum');
    ok(/const equipe = !!INV\(\)\.items\[idxSuppr\]\?\.equipped;\s+if \(equipe\) toggleEquip\(idxSuppr\);/.test(J), 'supprimer un objet equipe le retire d abord');

    /* Pacte en multiclasse : le repos court ne rend que ce que ⚡ a compte. */
    const mw = { classes: [{ classe: 'Wizard', niveau: 5 }, { classe: 'Warlock', niveau: 3 }], emplacementsUtilises: { 2: 2 }, pacteUtilises: 0 };
    eq(infoPacte(mw), { niveau: 2, nb: 2, multi: true }, 'pacte : niveau, nombre, multiclasse');
    rendreEmplacementsPacte(mw);
    eq(mw.emplacementsUtilises[2], 2, 'Magicien 5 / Occultiste 3 : deux emplacements de Magicien depenses ne reviennent pas au repos court');
    mw.pacteUtilises = 1; rendreEmplacementsPacte(mw);
    eq([mw.emplacementsUtilises[2], mw.pacteUtilises], [1, 0], 'un emplacement de pacte depense revient');
    const pur = { classes: [{ classe: 'Warlock', niveau: 5 }], emplacementsUtilises: { 3: 2 }, pacteUtilises: 0 };
    rendreEmplacementsPacte(pur);
    eq([pur.emplacementsUtilises[3], 'pacteUtilises' in pur], [0, false], 'Occultiste pur : tout revient');
    const cs = extract(J, 'function castSpell(i)');
    ok(/if \(castLvl > lvl && !\(surPacte && !pacte\.multi\) && !confirm/.test(cs) && !/Utiliser un emplacement/.test(cs), 'Occultiste : pas de question au niveau du pacte, texte anglais');
    ok(/if \(\/\^Mystic Arcanum\/\.test\(s\.desc \|\| ''\)\) \{/.test(cs) && /res\.used = \(parseInt\(res\.used\) \|\| 0\) \+ 1;/.test(cs), 'arcane : coche la ressource au lieu d un emplacement');

    /* Ressources rattrapees : des de superiorite, plus de Spell Slots en double. */
    const cr = new Function('CLASS_RESOURCES', 'classesReelles', extract(J, 'function completerRessources(c)') + '; return completerRessources;')(CLASS_RESOURCES, c => (c.classes || []).filter(x => x.classe));
    const bm = { classes: [{ classe: 'Fighter', sousClasse: 'Battle Master', niveau: 5 }], resources: [{ name: 'Second Wind', used: 0, max: 3 }] };
    eq([cr(bm), (bm.resources.find(r => r.name === 'Superiority Dice') || {}).max], [true, 4], 'Battle Master existant : des de superiorite ajoutes');
    const wk = { classes: [{ classe: 'Warlock', niveau: 5 }], resources: [{ name: 'Spell Slots', used: 1, max: 2 }, { name: 'Magical Cunning', used: 0, max: 1 }] };
    cr(wk);
    eq(wk.resources.map(r => r.name), ['Magical Cunning'], 'Occultiste : la ressource Spell Slots en double part');
    eq(cr({ classes: [{ classe: 'Fighter', niveau: 5 }], resources: [] }), false, 'classe non suivie : rien d ajoute');
    const af = { intelligence: 16, classes: [{ classe: 'Artificer', niveau: 7 }], resources: [{ name: 'Infuse Item', used: 1, max: 4 }] };
    eq([cr(af), af.resources.map(r => r.name)], [true, ["Tinker's Magic", 'Flash of Genius']], 'Artificer : Infuse Item remplace par les ressources 2024');
  }

  /* ── Invocations, manoeuvres, arcanes mystiques ── */
  {
    const i1 = featureOptions('Eldritch Invocations', 'Warlock', 1);
    eq(i1.pick, 1, 'Occultiste 1 : une invocation');
    ok(i1.options.includes('Pact of the Blade') && i1.options.includes('Armor of Shadows') && !i1.options.includes('Agonizing Blast'), 'Occultiste 1 : seulement les invocations sans niveau requis');
    const i2 = featureOptions('Eldritch Invocations', 'Warlock', 2);
    eq(i2.pick, 3, 'Occultiste 2 : trois invocations');
    ok(i2.options.includes('Agonizing Blast') && !i2.options.includes('Thirsting Blade'), 'Occultiste 2 : Agonizing Blast, pas encore Thirsting Blade');
    ok(/needs Pact of the Blade/.test(featureOptions('Eldritch Invocations', 'Warlock', 5).libelle['Thirsting Blade']), 'prerequis de pacte affiche');
    eq([5, 7, 9, 12, 15, 18].map(n => featureOptions('Eldritch Invocations', 'Warlock', n).pick), [5, 6, 7, 8, 9, 10], 'nombre d invocations (table 2024)');
    ok(featureOptions('Eldritch Invocations', 'Warlock', 12).options.includes('Devouring Blade'), 'Devouring Blade au niveau 12');
    eq(featureOptions('Eldritch Invocations', 'Wizard', 5), null, 'Magicien : pas d invocations');
    eq((featureChoicesAt('Warlock', '', 2).find(f => f.name === 'Eldritch Invocations') || {}).pick, 3, 'montee Occultiste 2 : les invocations a choisir');
    eq(Object.keys(INVOCATIONS).length, 35, '35 invocations (PHB + World of Warcraft)');

    eq([3, 7, 10, 15].map(n => featureOptions('Maneuvers', 'Fighter', n).pick), [3, 5, 7, 9], 'manoeuvres : 3, 5, 7, 9');
    eq((featureChoicesAt('Fighter', 'Battle Master', 3).find(f => f.name === 'Maneuvers') || {}).pick, 3, 'Battle Master 3 : 3 manoeuvres a choisir');
    eq((featureChoicesAt('Fighter', 'Battle Master', 10).find(f => f.name === 'Maneuvers') || {}).pick, 7, 'Battle Master 10 : le palier propose 7 manoeuvres');
    eq(featureChoicesAt('Fighter', 'Champion', 3).filter(f => f.name === 'Maneuvers').length, 0, 'Champion : pas de manoeuvres');
    eq(Object.keys(MANOEUVRES).length, 25, '25 manoeuvres (PHB + World of Warcraft)');

    /* Invocations repetables : prenables deux fois. */
    const i5 = featureOptions('Eldritch Invocations', 'Warlock', 5);
    eq(i5.repetables.sort(), ['Agonizing Blast', 'Eldritch Spear', 'Lessons of the First Ones', 'Repelling Blast'], 'invocations repetables (PHB 2024)');
    eq(choixApresMenu(['Agonizing Blast', ''], { dataset: { fcidx: '1' }, value: 'Agonizing Blast' }, i5.repetables), ['Agonizing Blast', 'Agonizing Blast'], 'Agonizing Blast deux fois');
    eq(choixApresMenu(['Devil\'s Sight', ''], { dataset: { fcidx: '1' }, value: 'Devil\'s Sight' }, i5.repetables), ['Devil\'s Sight'], 'une invocation non repetable : pas de doublon');
    eq(setFeatureChoice({}, 'Eldritch Invocations', 'Warlock', ['Agonizing Blast', 'Agonizing Blast']), ['Agonizing Blast', 'Agonizing Blast'], 'le doublon repetable est enregistre');
    ok(/const rep = new Set\(opt\.repetables \|\| \[\]\);/.test(J) && /opt\.options\.filter\(o => rep\.has\(o\) \|\| !ailleurs\.has\(o\)\)/.test(J), 'menus : une option repetable reste dans chaque menu');

    /* Student of War : une competence du Guerrier, cochee comme maitrise. */
    globalThis.SKILLS = new Function(extract(J, 'const SKILLS = [').replace(/^const SKILLS = /, 'return ').replace(/;\s*$/, ''))();
    try {
      const sw = featureOptions('Student of War', 'Fighter', 3);
      ok(sw && sw.pick === 1 && sw.options.includes('Athletics') && sw.options.includes('Persuasion') && !sw.options.includes('Arcana'), 'Student of War : une competence de la liste du Guerrier');
      eq((featureChoicesAt('Fighter', 'Battle Master', 3).find(f => f.name === 'Student of War') || {}).pick, 1, 'montee Battle Master 3 : la competence a choisir');
      const g = { classes: [{ classe: 'Fighter', sousClasse: 'Battle Master', niveau: 3 }] };
      setFeatureChoice(g, 'Student of War', 'Fighter', ['Insight']);
      eq([synchroniserCompetencesChoisies(g), g.perspicacite], [['Insight'], 1], 'Student of War : la maitrise est cochee');
    } finally { delete globalThis.SKILLS; }

    /* Scores a la main : le bonus d historique s arrete a 20. */
    ok(/c\[k\] = bonus \? Math\.max\(base, Math\.min\(20, base \+ bonus\)\) : base;/.test(J), 'createur : bonus d historique plafonne a 20');
    /* Sorts retires : plus rajoutes par les sorts automatiques. */
    ok(/if \(!gratuit && ecartes\.has\(k\)\) return;/.test(J) && /ec\.add\(normNomSort\(retire\.name\)\);/.test(J), 'sorts retires : ne reviennent pas a la montee');
    const bm = CLASS_RESOURCES.Fighter(7, { classes: [{ classe: 'Fighter', sousClasse: 'Battle Master', niveau: 7 }] }).find(r => r.name === 'Superiority Dice');
    eq(bm && bm.max, 5, 'Battle Master 7 : 5 des de superiorite');

    /* Arcanes : un sort d'Occultiste du bon niveau, ajoute a la liste de sorts. */
    const L = JSON.parse(staged('spells-2024.json').replace(/^﻿/, ''));
    globalThis._sorts2024Cache = L;
    try {
      const a6 = featureOptions('Mystic Arcanum — 6th Level', 'Warlock', 11);
      ok(a6 && a6.pick === 1 && a6.options.length > 3 && a6.options.every(n => { const sp = L.find(x => x.name === n); return sp.level === 6 && sp.classes.includes('Warlock'); }), 'arcane du 6e niveau : sorts d Occultiste de niveau 6');
      eq((featureChoicesAt('Warlock', '', 11).find(f => /Mystic Arcanum/.test(f.name)) || {}).pick, 1, 'montee Occultiste 11 : l arcane a choisir');
      const c = { classes: [{ classe: 'Warlock', niveau: 11 }], spells: [] };
      setFeatureChoice(c, 'Mystic Arcanum — 6th Level', 'Warlock', [a6.options[0]]);
      eq(synchroniserArcanes(c), [a6.options[0]], 'arcane choisi : ajoute a la liste de sorts');
      eq([c.spells[0].always, /^Mystic Arcanum/.test(c.spells[0].desc)], [true, true], 'arcane : toujours pret, note dans la description');
      eq(synchroniserArcanes(c), [], 'arcane : pas de doublon');

      /* Invocations qui donnent un sort ou un don. */
      globalThis.INVOCATION_SORTS = new Function(staged('js/rules-2024.js').slice(staged('js/rules-2024.js').indexOf('const INVOCATION_SORTS'), staged('js/rules-2024.js').indexOf('};', staged('js/rules-2024.js').indexOf('const INVOCATION_SORTS')) + 2) + ' return INVOCATION_SORTS;')();
      try {
        const w = { classes: [{ classe: 'Warlock', niveau: 5 }], spells: [], customFeatures: [] };
        setFeatureChoice(w, 'Eldritch Invocations', 'Warlock', ['Pact of the Chain', 'Armor of Shadows', 'Lessons of the First Ones']);
        synchroniserInvocations(w);
        eq(w.spells.map(sp => sp.name).sort(), ['Find Familiar', 'Mage Armor'], 'invocations : Find Familiar et Mage Armor ajoutes');
        ok(w.spells.every(sp => sp.always && /^Eldritch Invocation \(/.test(sp.desc)), 'invocations : sorts toujours prets, notes');
        const lo = featureOptions('Lessons of the First Ones', 'Warlock', 5, w);
        ok(lo && lo.pick === 1 && lo.options.includes('Alert'), 'Lessons of the First Ones : un don d origine a choisir');
        setFeatureChoice(w, 'Lessons of the First Ones', 'Warlock', ['Alert']);
        synchroniserInvocations(w);
        eq(w.customFeatures.map(f => f.name), ['Alert'], 'Lessons : le don rejoint les capacites');
        setFeatureChoice(w, 'Eldritch Invocations', 'Warlock', ['Pact of the Tome', 'Armor of Shadows']);
        synchroniserInvocations(w);
        eq([w.spells.map(sp => sp.name), w.customFeatures.length], [['Mage Armor'], 0], 'invocation retiree : son sort et son don partent');
        const bc = featureOptions('Book of Shadows — Cantrips', 'Warlock', 5, w), br = featureOptions('Book of Shadows — Rituals', 'Warlock', 5, w);
        ok(bc && bc.pick === 3 && bc.options.includes('Guidance') && br && br.pick === 2 && br.options.includes('Detect Magic') && !br.options.includes('Magic Missile'), 'Pact of the Tome : 3 sorts mineurs et 2 rituels de niveau 1, toutes listes');
        setFeatureChoice(w, 'Book of Shadows — Rituals', 'Warlock', ['Detect Magic', 'Alarm']);
        synchroniserInvocations(w);
        ok(['Alarm', 'Detect Magic'].every(n => w.spells.some(sp => sp.name === n && /^Book of Shadows/.test(sp.desc))), 'Livre des ombres : rituels ajoutes');
        eq(pendingFeatureChoices(w).map(p => p.name).filter(n => /Book of Shadows/.test(n)), ['Book of Shadows — Cantrips'], 'Livre des ombres : les sorts mineurs restent a choisir');
      } finally { delete globalThis.INVOCATION_SORTS; }
      setFeatureChoice(c, 'Mystic Arcanum — 6th Level', 'Warlock', [a6.options[1]]);
      synchroniserArcanes(c);
      eq(c.spells.map(sp => sp.name), [a6.options[1]], 'arcane change : l ancien sort quitte la liste');
    } finally { delete globalThis._sorts2024Cache; }

    /* Createur : scores saisis a la main ; PV a la main bien visibles. */
    ok(/<option value="manual">Manual scores/.test(J) && /class="wiz-abil-sel wiz-abil-inp"/.test(J), 'createur : mode de scores manuels');
    ok(/if \(x\.value && vus\.has\(x\.value\)\) x\.value = '';/.test(J), 'createur : retour au tableau sans doublon');
    ok(/data-hpman="\$\{i\}"/.test(J) && /rows\[\+inp\.dataset\.hpman\]\.hp = /.test(J), 'plan : PV saisis a la main');
    ok(/✎ or enter/.test(J), 'montee : champ de PV manuel signale');
  }

  /* ── Textes des sous-classes publiees, releves sur deux sources 2024 ── */
  {
    const S = (cl, sc, niv) => (SUBCLASS_DATA[cl][sc][niv] || []);
    const noms = (cl, sc) => Object.fromEntries(Object.keys(SUBCLASS_DATA[cl][sc]).map(n => [n, S(cl, sc, n).map(f => f.name).sort()]));
    const txt = (cl, sc, niv, nom) => S(cl, sc, niv).find(f => f.name === nom)?.desc || '';
    eq(noms('Bard', 'College of the Moon'), { 3: ["Moon's Inspiration", 'Primal Lore'], 6: ['Blessing of Moonlight'], 14: ["Eventide's Splendor"] }, 'College of the Moon');
    eq(noms('Paladin', 'Oath of the Noble Genies'), { 3: ['Elemental Smite', 'Genie Spells', "Genie's Splendor"], 7: ['Aura of Elemental Shielding'], 15: ['Elemental Rebuke'], 20: ['Noble Scion'] }, 'Noble Genies');
    eq(noms('Ranger', 'Winter Walker'), { 3: ['Frigid Explorer', "Hunter's Rime", 'Winter Walker Spells'], 7: ['Fortifying Soul'], 11: ['Chilling Retribution'], 15: ['Frozen Haunt'] }, 'Winter Walker');
    eq(noms('Rogue', 'Scion of the Three'), { 3: ['Bloodthirst', 'Dread Allegiance'], 9: ['Strike Fear'], 13: ['Aura of Malevolence'], 17: ['Dread Incarnate'] }, 'Scion of the Three');
    eq(noms('Sorcerer', 'Spellfire Sorcery'), { 3: ['Spellfire Burst', 'Spellfire Spells'], 6: ['Absorb Spells'], 14: ['Honed Spellfire'], 18: ['Crown of Spellfire'] }, 'Spellfire Sorcery');
    eq(noms('Monk', 'Warrior of Shadow'), { 3: ['Shadow Arts'], 6: ['Shadow Step'], 11: ['Improved Shadow Step'], 17: ['Cloak of Shadows'] }, 'Warrior of Shadow');
    eq(noms('Monk', 'Warrior of the Elements'), { 3: ['Elemental Attunement', 'Manipulate Elements'], 6: ['Elemental Burst'], 11: ['Stride of the Elements'], 17: ['Elemental Epitome'] }, 'Warrior of the Elements');
    ['Alchemist', 'Artillerist', 'Battle Smith', 'Cartographer', 'Armorer'].forEach(a =>
      eq([3, 5, 9, 15].filter(n => !S('Artificer', a, n).length), [], a + ' : une capacite a chaque palier, le niveau 5 compris'));
    ok(!/Exhaustion/.test(txt('Barbarian', 'Path of the Berserker', 3, 'Frenzy')), 'Berserker : plus d epuisement (2014)');
    ok(/Advantage on Initiative/.test(txt('Fighter', 'Champion', 3, 'Remarkable Athlete')), 'Champion : avantage a l initiative');
    ok(/instead|replace/.test(txt('Fighter', 'Eldritch Knight', 7, 'War Magic')), 'Eldritch Knight : le sort mineur remplace une attaque');
    ok(/10d12 Force/.test(txt('Monk', 'Warrior of the Open Hand', 17, 'Quivering Palm')), 'Open Hand : 10d12 Force');
    ok(/level 7\+/.test(txt('Wizard', 'Transmuter', 14, 'Master Transmuter')), 'Transmuter : emplacement de niveau 7+');
    ok(!/Modify Memory/.test(txt('Wizard', 'Enchanter', 14, 'Alter Memories')), 'Enchanter : texte du livre, pas du playtest');
    const L = JSON.parse(staged('spells-2024.json').replace(/^\uFEFF/, '')), idx = indexSorts(L);
    /* Chaque liste de sorts se lit en entier, au bon niveau de classe. */
    const paliers = { Paladin: [3, 5, 9, 13, 17], Ranger: [3, 5, 9, 13, 17], Artificer: [3, 5, 9, 13, 17], Druid: [3, 5, 7, 9], Sorcerer: [3, 5, 7, 9] };
    Object.entries(paliers).forEach(([cl, niv]) => Object.entries(SUBCLASS_DATA[cl]).forEach(([sc, pal]) => (pal[3] || [])
      .filter(f => /^Always prepared — <strong>/.test(f.desc) && !FEATURE_CHOICES[f.name] && !/Also prepared/.test(f.desc)).forEach(f => {
        const lus = sortsDansCapacite(f.name, f.desc, idx), ecrits = f.desc.split(/\.(?:\s|$)/)[0].replace(/^.*?—/, '').split(/[·,]/).length;
        eq(lus.length, ecrits, sc + ' : tous les sorts de la liste sont reconnus');
        eq([...new Set(lus.map(e => e.niveau))], niv, sc + ' : paliers de la liste');
      })));
    eq(sortsDansCapacite('Genie Spells', txt('Paladin', 'Oath of the Noble Genies', 3, 'Genie Spells'), idx).length, 11, 'Noble Genies : onze sorts');
  }

  /* ── Choix des sous-classes : competences, sorts, options ── */
  {
    globalThis.SKILLS = new Function(extract(J, 'const SKILLS = [').replace(/^const SKILLS = /, 'return ').replace(/;\s*$/, ''))();
    globalThis._sorts2024Cache = JSON.parse(staged('spells-2024.json').replace(/^\uFEFF/, ''));
    const L = globalThis._sorts2024Cache, idx = indexSorts(L);
    try {
      /* Chaque entree propre aux sous-classes tient a une vraie capacite de sa classe,
         a des competences et a des sorts qui existent. */
      const noms = new Set(), menus = new Set();
      Object.entries(SUBCLASS_DATA).forEach(([cl, subs]) => Object.values(subs).forEach(pal => Object.values(pal).forEach(l => l.forEach(f => noms.add(cl + '::' + f.name)))));
      Object.values(FEATURE_CHOICES).forEach(d => (d.menus || []).forEach(m => menus.add(m)));
      const propres = Object.entries(FEATURE_CHOICES).filter(([, d]) => d.classe);
      ok(propres.length >= 35, 'choix de sous-classe : au moins 35 entrees');
      propres.forEach(([nom, d]) => {
        ok(menus.has(nom) || noms.has(d.classe + '::' + nom), nom + ' : capacite de sous-classe introuvable');
        (d.menus || []).forEach(m => ok(!!FEATURE_CHOICES[m], nom + ' : menu ' + m));
        if (Array.isArray(d.competences)) d.competences.forEach(l => ok(SKILLS.some(s => s.label === l), nom + ' : competence ' + l));
        Object.entries(d.sorts || {}).forEach(([o, t]) => {
          ok(o === '*' || d.options.includes(o), nom + ' : option ' + o);
          t.split('·').forEach(seg => { const m = /^\s*(\d+)\s*:\s*(.+)$/.exec(seg); ok(!!m, nom + ' : palier ' + seg);
            m[2].split(',').forEach(n => eq(trouverSorts(n, idx).length, 1, nom + ' : sort ' + n.trim())); });
        });
        if (!d.menus) {
          const o = featureOptions(nom, d.classe, 20);
          ok(o && o.options.length >= o.pick && o.options.every(x => o.desc[x]), nom + ' : options et descriptions');
          eq(featureOptions(nom, d.classe === 'Bard' ? 'Monk' : 'Bard', 20), null, nom + ' : une autre classe ne l a pas');
        }
      });
      /* Le texte 2024 et le menu disent la meme chose. */
      const at = (c, s, n) => featureChoicesAt(c, s, n).map(f => f.name + ' ' + f.pick);
      eq(at('Ranger', 'Hunter', 3), ["Hunter's Prey 1"], 'Hunter 3');
      eq(featureOptions("Hunter's Prey", 'Ranger').options, ['Colossus Slayer', 'Horde Breaker'], 'Hunter : deux proies en 2024');
      eq(at('Ranger', 'Hunter', 7), ['Defensive Tactics 1'], 'Hunter 7');
      eq([at('Ranger', 'Hunter', 11), at('Ranger', 'Hunter', 15)], [[], []], 'Hunter 11 et 15 : plus de choix en 2024');
      eq(at('Sorcerer', 'Draconic Sorcery', 6), ['Elemental Affinity 1'], 'Draconic 6');
      eq(at('Barbarian', 'Path of the Wild Heart', 6), ['Aspect of the Wilds 1'], 'Wild Heart 6');
      eq(at('Bard', 'College of Lore', 3), ['Bonus Proficiencies 3'], 'Lore 3 : trois competences');
      eq(at('Bard', 'College of Lore', 6), ['Magical Discoveries 2'], 'Lore 6 : deux sorts');
      eq(at('Monk', 'Warrior of Mystic Brews', 3), [], 'Bonus Proficiencies du Moine : pas de menu');
      eq([3, 7, 10, 15, 18].map(n => at('Fighter', 'Arcane Archer', n).filter(x => /^Arcane Shot/.test(x))), [['Arcane Shot 2'], ['Arcane Shot 3'], ['Arcane Shot 4'], ['Arcane Shot 5'], ['Arcane Shot 6']], 'Arcane Shot : un de plus a chaque palier');
      eq([3, 4, 5, 7, 17].map(n => at('Wizard', 'Evoker', n).filter(x => /Savant/.test(x))), [['Evocation Savant 2'], [], ['Evocation Savant 3'], ['Evocation Savant 4'], ['Evocation Savant 9']], 'Savant : un sort par nouveau niveau d emplacements');
      eq(at('Cleric', 'Arcana Domain', 17).filter(x => /Mastery/.test(x)).length, 4, 'Magical Mastery : quatre menus');
      eq(at('Bard', 'College of the Moon', 3), ['Primal Lore — Skill 1', 'Primal Lore — Cantrip 1'], 'College of the Moon : deux menus');
      eq(at('Paladin', 'Oath of the Noble Genies', 3), ["Genie's Splendor 1"], 'Noble Genies : une competence');
      eq(at('Rogue', 'Scion of the Three', 3), ['Dread Allegiance 1'], 'Scion : un des Trois');
      eq(at('Ranger', 'Beast Master', 3), ['Primal Companion 1'], 'Beast Master : un compagnon');
      eq(at('Wizard', 'Bladesinger', 3), ['Training in War and Song 1'], 'Bladesinger : une competence');
      const niv = (n, o) => o.options.map(x => L.find(s => s.name === x));
      ok(niv(0, featureOptions('Evocation Savant', 'Wizard', 3)).every(s => s.school === 'Evocation' && s.level >= 1 && s.level <= 2), 'Savant niveau 3 : sorts de l ecole, niveau 2 au plus');
      ok(niv(0, featureOptions('Magical Discoveries', 'Bard', 6)).every(s => s.level <= 3) && featureOptions('Magical Discoveries', 'Bard', 6).options.includes('Fireball'), 'Magical Discoveries niveau 6 : sorts de niveau 3 au plus');
      ok(featureChoicesAt('Ranger', 'Demon Hunter', 2).find(f => f.name === 'Fighting Style').options.includes('Void Warrior')
        && !featureChoicesAt('Ranger', 'Hunter', 2).find(f => f.name === 'Fighting Style').options.includes('Void Warrior'), 'Void Warrior : au Demon Hunter seulement');

      /* Competences : cochees, puis remises comme avant quand le choix change. */
      const b = { classes: [{ classe: 'Bard', sousClasse: 'College of Lore', niveau: 3 }], histoire: 1 };
      setFeatureChoice(b, 'Bonus Proficiencies', 'Bard', ['Arcana', 'Nature', 'History']);
      eq([synchroniserCompetencesChoisies(b).sort(), b.arcanes, b.nature, b.histoire], [['Arcana', 'Nature'], 1, 1, 1], 'Lore : competences cochees');
      setFeatureChoice(b, 'Bonus Proficiencies', 'Bard', ['Arcana', 'Religion']);
      synchroniserCompetencesChoisies(b);
      eq([b.arcanes, b.nature, b.religion, b.histoire], [1, 0, 1, 1], 'Lore : competence laissee, decochee ; celle du joueur reste');
      b.arcanes = 2;
      b.classes[0].sousClasse = 'College of Valor';
      synchroniserCompetencesChoisies(b);
      eq([b.arcanes, b.religion, b.competencesChoisies], [2, 0, undefined], 'sous-classe changee : les competences partent, sauf une expertise posee depuis');
      const k = { classes: [{ classe: 'Cleric', sousClasse: 'Knowledge Domain', niveau: 3 }], histoire: 1 };
      setFeatureChoice(k, 'Blessings of Knowledge', 'Cleric', ['History', 'Arcana']);
      synchroniserCompetencesChoisies(k);
      eq([k.histoire, k.arcanes], [2, 2], 'Knowledge : expertise');

      /* Sorts : le terrain du Druide, avec sa liste complete deja notee. */
      const d = { classes: [{ classe: 'Druid', sousClasse: 'Circle of the Land', niveau: 5 }], spells: [] };
      ajouterSortsAuto(d, L);
      const avant = d.spells.length, sp = n => d.spells.find(s => s.name === n);
      setFeatureChoice(d, 'Circle of the Land Spells', 'Druid', ['Polar']);
      const prepAvant = sp('Sleet Storm').prepared;
      ok(synchroniserSortsChoisis(d), 'terrain polaire : la liste bouge');
      eq([sp('Sleet Storm').always, sp('Ray of Frost').choix, !!sp('Ice Storm') && !!sp('Ice Storm').always], [true, 'Circle of the Land Spells', false], 'terrain polaire : sorts du niveau atteint');
      eq(synchroniserSortsChoisis(d), false, 'terrain : rien de plus au second passage');
      setFeatureChoice(d, 'Circle of the Land Spells', 'Druid', ['Arid']);
      synchroniserSortsChoisis(d);
      eq([!!sp('Sleet Storm').always, sp('Sleet Storm').prepared, !!sp('Ray of Frost'), sp('Fireball').always], [false, prepAvant, false, true], 'terrain change : anciens sorts rendus, nouveaux poses');
      delete d.featureChoices;
      synchroniserSortsChoisis(d);
      eq(d.spells.length, avant, 'terrain retire : la liste d origine');
      const w = { classes: [{ classe: 'Warlock', sousClasse: 'Vestige Patron', niveau: 5 }], spells: [] };
      setFeatureChoice(w, 'Vestige Spells', 'Warlock', ['Life']);
      synchroniserSortsChoisis(w);
      eq(w.spells.map(s => s.name).sort(), ['Aid', 'Bless', 'Cure Wounds', 'Lesser Restoration', 'Mass Healing Word', 'Revivify'], 'Vestige : table du domaine choisi');
      const m = { classes: [{ classe: 'Wizard', sousClasse: 'Evoker', niveau: 3 }], spells: [] };
      setFeatureChoice(m, 'Evocation Savant', 'Wizard', ['Magic Missile', 'Shatter']);
      synchroniserSortsChoisis(m);
      eq(m.spells.map(s => [s.name, !!s.always]), [['Magic Missile', false], ['Shatter', false]], 'Savant : au grimoire, pas toujours pret');
      eq(pendingFeatureChoices({ classes: [{ classe: 'Wizard', sousClasse: 'Evoker', niveau: 5 }], featureChoices: m.featureChoices }).filter(x => /Savant/.test(x.name)).map(x => [x.pick, x.fait]), [[3, 2]], 'Savant niveau 5 : il en reste un');

      /* La montee de niveau pose le choix et ses effets. */
      const r = { classes: [{ classe: 'Ranger', sousClasse: 'Hunter', niveau: 2 }], con: 10, pvMax: 20, pvActuel: 20, spells: [] };
      const plan = planLevelUp(r, 'Ranger');
      ok(plan.ok && plan.featureChoices.some(f => f.name === "Hunter's Prey"), 'planificateur : Hunter 3 propose la proie');
      applyLevelUp(r, plan, { hp: 6, featureChoices: { "Hunter's Prey": ['Horde Breaker'] } });
      eq(getFeatureChoice(r, "Hunter's Prey", 'Ranger'), ['Horde Breaker'], 'planificateur : le choix est enregistre');
    } finally { delete globalThis.SKILLS; delete globalThis._sorts2024Cache; }
    eq((J.match(/competencesChoisies\?\.\[[kx]\]\?\.avant === 0/g) || []).length, 2, 'quota de competences de la classe : sans celles de la sous-classe');
    ok(/titre: 'Class Options'/.test(staged('js/compendium-page.js')) && !/titre: '(Sorts|Objets|Bestiaire|Dons|Espèces|Historiques)'/.test(staged('js/compendium-page.js')), 'compendium : onglets en anglais');
  }

  /* ── Weapon Mastery : un choix, selon la classe et le niveau ── */
  {
    eq(Object.keys(ARMES_MAITRISE).length, 38, 'Weapon Mastery : 38 armes du PHB 2024');
    ok(Object.values(ARMES_MAITRISE).every(a => PROPRIETES_MAITRISE[a.maitrise]), 'chaque arme a une propriete decrite');
    eq(ARMES_MAITRISE['Greataxe'].maitrise, 'Cleave', 'Greataxe : Cleave');
    eq(ARMES_MAITRISE['Rapier'].maitrise, 'Vex', 'Rapier : Vex');
    eq(ARMES_MAITRISE['Quarterstaff'].maitrise, 'Topple', 'Quarterstaff : Topple');

    eq([1, 3, 4, 9, 10, 16, 20].map(n => featureOptions('Weapon Mastery', 'Fighter', n).pick), [3, 3, 4, 4, 5, 6, 6],
       'Guerrier : 3, puis 4 / 5 / 6 aux niveaux 4, 10, 16');
    eq([1, 4, 10].map(n => featureOptions('Weapon Mastery', 'Barbarian', n).pick), [2, 3, 4], 'Barbare : 2, 3 au niveau 4, 4 au 10');
    eq(featureOptions('Weapon Mastery', 'Paladin', 20).pick, 2, 'Paladin : 2');
    eq(featureOptions('Weapon Mastery', 'Wizard', 5), null, 'Magicien : pas de Weapon Mastery');

    const bar = featureOptions('Weapon Mastery', 'Barbarian', 1).options;
    ok(bar.includes('Greataxe') && !bar.includes('Longbow') && !bar.includes('Shortbow'), 'Barbare : armes de corps a corps seulement');
    const rog = featureOptions('Weapon Mastery', 'Rogue', 1).options;
    ok(rog.includes('Rapier') && rog.includes('Hand Crossbow') && rog.includes('Shortbow') && !rog.includes('Longsword') && !rog.includes('Greatsword'),
       'Roublard : armes courantes, et de guerre finesse ou legere');
    eq(featureOptions('Weapon Mastery', 'Fighter', 1).options.length, 38, 'Guerrier : toutes les armes');
    ok(/^Cleave — Hit with a melee attack/.test(featureOptions('Weapon Mastery', 'Fighter', 1).desc['Greataxe']),
       'description : la propriete de maitrise de l arme');

    /* Les paliers « Weapon Mastery (4 weapons) » rouvrent le choix a la montee. */
    const p4 = featureChoicesAt('Fighter', '', 4).find(f => f.name === 'Weapon Mastery');
    eq(p4 && p4.pick, 4, 'Guerrier niveau 4 : le palier propose une 4e arme');
    eq(featureChoicesAt('Fighter', '', 1).find(f => f.name === 'Weapon Mastery').pick, 3, 'Guerrier niveau 1 : 3 armes');
    const g = hero({ classes:[{ classe:'Fighter', sousClasse:'Champion', niveau:4, customSousClasse:'' }] });
    setFeatureChoice(g, 'Weapon Mastery', 'Fighter', ['Longsword', 'Greatsword', 'Longbow']);
    const att = pendingFeatureChoices(g).filter(p => p.name === 'Weapon Mastery');
    eq(att.map(p => [p.pick, p.fait]), [[4, 3]], 'Guerrier 4 avec 3 armes : une seule attente, 3 sur 4');
    const g3 = hero({ classes:[{ classe:'Fighter', sousClasse:'Champion', niveau:3, customSousClasse:'' }] });
    setFeatureChoice(g3, 'Weapon Mastery', 'Fighter', ['Longsword', 'Greatsword', 'Longbow']);
    const rg = applyLevelUp(g3, planLevelUp(g3, 'Fighter'), { hp:9, featureChoices: { 'Weapon Mastery': ['Longsword', 'Greatsword', 'Longbow', 'Rapier'] } });
    ok(rg.ok, 'montee avec la 4e arme : acceptee');
    eq(getFeatureChoice(g3, 'Weapon Mastery', 'Fighter'), ['Longsword', 'Greatsword', 'Longbow', 'Rapier'], 'montee au niveau 4 : 4 armes retenues');

    /* Un menu change : remplace la position, sans doublon. */
    const sel = (i, v) => ({ dataset: { fcidx: String(i) }, value: v });
    eq(choixApresMenu(['A', 'B', 'C'], sel(1, 'D')), ['A', 'D', 'C'], 'menu : remplace l option a sa position');
    eq(choixApresMenu(['A', 'B'], sel(0, '')), ['B'], 'menu : « Choose » retire l option');
    eq(choixApresMenu(['A', 'B'], sel(1, 'A')), ['A'], 'menu : pas de doublon');

    /* La fiche : le texte generique s'efface une fois tout choisi. */
    ok(/choixComplet\(feat\.name, clName, clLvl\) \? '' :/.test(J), 'fiche : le choix remplace le texte de la capacite');
    ok(!J.includes('function featureChoiceChips'), 'fiche : plus de pastilles, des menus');
  }

  /* ── Effets des objets magiques harmonises ── */
  {
    const inv = (...noms) => ({ items: noms.map(n => (typeof n === 'string' ? { name: n, attuned: true } : n)) });
    const perso = extra => hero(Object.assign({ classes:[{ classe:'Fighter', sousClasse:'', niveau:5, customSousClasse:'' }], species:'Human', con:14, pvMax:44, pvActuel:44 }, extra || {}));

    /* Belt of Dwarvenkind : « Your Constitution increases by 2, to a maximum of 20. » */
    const c = perso();
    eq(synchroniserObjets(c, inv('Belt of Dwarvenkind')), true, 'Belt : la fiche change');
    eq(c.con, 16, 'Belt : CON 14 → 16');
    eq(c.scoresBase, { con: 14 }, 'Belt : le score naturel est garde');
    eq(c.pvMax, 49, 'Belt : +1 de mod. de CON, fois 5 niveaux = +5 PV max');
    eq(c.pvActuel, 49, 'Belt : les PV actuels suivent');
    eq((c.capacitesObjets || []).map(f => f.name), ['Dwarvish', 'Friend of Dwarvenkind', 'Darkvision', 'Poison Resistance'], 'Belt : capacites, dont la resistance au poison');
    eq(synchroniserObjets(c, inv('Belt of Dwarvenkind')), false, 'Belt : idempotent');
    /* Deharmoniser : tout revient. */
    eq(synchroniserObjets(c, inv({ name: 'Belt of Dwarvenkind', attuned: false })), true, 'Belt retiree : la fiche change');
    eq([c.con, c.pvMax, c.scoresBase, c.capacitesObjets], [14, 44, undefined, undefined], 'Belt retiree : CON, PV et capacites reviennent');
    /* Plafond a 20, et nain : pas de Darkvision ni de resistance. */
    const n = perso({ con: 19, species: 'Dwarf' });
    synchroniserObjets(n, inv('Belt of Dwarvenkind'));
    eq(n.con, 20, 'Belt : CON 19 → 20 (maximum 20)');
    eq((n.capacitesObjets || []).map(f => f.name), ['Dwarvish', 'Friend of Dwarvenkind'], 'Belt sur un nain : ni Darkvision ni resistance');
    const v = perso({ con: 20 });
    synchroniserObjets(v, inv('Belt of Dwarvenkind'));
    eq(v.con, 20, 'Belt : rien au-dessus de 20');

    /* Amulet of Health : « Your Constitution is 19… no effect if 19 or higher. » */
    const a = perso({ con: 12 });
    synchroniserObjets(a, inv('Amulet of Health'));
    eq(a.con, 19, 'Amulet of Health : CON 19');
    eq(a.pvMax, 44 + 3 * 5, 'Amulet of Health : +3 de mod., +15 PV a 5 niveaux');
    const a2 = perso({ con: 20 });
    synchroniserObjets(a2, inv('Amulet of Health'));
    eq(a2.pvMax, 44, 'Amulet of Health : sans effet a 20, PV inchanges');
    eq(a2.con, 20, 'Amulet of Health : 20 reste 20');
    const g = perso({ for: 15 });
    synchroniserObjets(g, inv('Belt of Giant Strength (Storm)'));
    eq(g.for, 29, 'Belt of Giant Strength (Storm) : FOR 29');

    /* Ring of Protection : +1 CA et sauvegardes ; Bracers : +2 CA sans armure ni bouclier. */
    const r = perso({ armorConfig:{ mode:'unarmored', shield:false } });
    synchroniserObjets(r, inv('Ring of Protection', 'Bracers of Defense'));
    eq(modsDe(r, 'ac'), 3, 'Ring + Bracers sans armure : +3 CA');
    eq(modsDe(r, 'all_sv'), 1, 'Ring : +1 aux sauvegardes');
    r.armorConfig = { mode:'heavy', baseAC:18, shield:false };
    eq(modsDe(r, 'ac'), 1, 'Bracers en armure lourde : plus rien');
    r.armorConfig = { mode:'unarmored', shield:true };
    eq(modsDe(r, 'ac'), 1, 'Bracers avec un bouclier : plus rien');

    /* Un objet non harmonise ne fait rien ; un objet inconnu non plus. */
    eq(synchroniserObjets(perso(), inv({ name:'Ring of Protection', attuned:false }, 'Bag of Holding')), false, 'non harmonise ou inconnu : rien');

    /* Import D&D Beyond : ses scores comptent deja l'objet. */
    const ddb = perso({ con: 16, objetsDejaComptes: ['Belt of Dwarvenkind'] });
    eq(synchroniserObjets(ddb, inv('Belt of Dwarvenkind')), false, 'import D&D Beyond : pas de double comptage');
    eq(ddb.con, 16, 'import D&D Beyond : CON inchangee');

    /* Rappel d'aube : 50 % de barbe, tire. */
    eq(rappelsAube(perso(), inv('Belt of Dwarvenkind'), () => 37), ['Belt of Dwarvenkind: 50% — d100 = 37, you grow a full beard (or a thicker one)'], 'aube : reussite a 37');
    eq(rappelsAube(perso(), inv('Belt of Dwarvenkind'), () => 80)[0].includes('no change'), true, 'aube : echec a 80');
    eq(rappelsAube(perso(), inv('Ring of Protection')), [], 'aube : rien pour un objet sans effet d aube');

    /* Montee de niveau : l'ASI augmente le score naturel, les PV suivent la CON effective. */
    const m = perso({ classes:[{ classe:'Fighter', sousClasse:'Champion', niveau:3, customSousClasse:'' }], con:14, pvMax:28, pvActuel:28 });
    synchroniserObjets(m, inv('Belt of Dwarvenkind'));
    eq([m.con, m.pvMax], [16, 31], 'niveau 3 avec Belt : CON 16, +3 PV');
    const rm = applyLevelUp(m, planLevelUp(m, 'Fighter'), { hp: 9, asiMode:'abil', asiA:'con', asiB:'' });
    ok(rm.ok, 'ASI CON avec Belt : accepte');
    eq(m.scoresBase, { con: 16 }, 'ASI : le score naturel 14 → 16');
    eq(m.con, 18, 'ASI : CON effective 18 (16 + 2)');
    /* 31 + 9 (dont le +3 de CON effective du niveau 4) + 1 x 4 niveaux (CON 16 → 18 effective). */
    eq(m.pvMax, 31 + 9 + 4, 'ASI : PV du niveau et rattrapage de la CON, sans double comptage');
    eq(synchroniserObjets(m, inv('Belt of Dwarvenkind')), false, 'apres la montee : rien a rattraper');
    /* Montee sans ASI : la part de l'objet pour le nouveau niveau n'est pas comptee deux fois. */
    const q = perso({ classes:[{ classe:'Fighter', sousClasse:'Champion', niveau:4, customSousClasse:'' }], con:14, pvMax:36, pvActuel:36 });
    synchroniserObjets(q, inv('Belt of Dwarvenkind'));
    const avantPv = q.pvMax;
    applyLevelUp(q, planLevelUp(q, 'Fighter'), { hp: 9 });
    eq(q.pvMax, avantPv + 9, 'montee : seulement les PV du niveau');
    eq(synchroniserObjets(q, inv('Belt of Dwarvenkind')), false, 'montee : la part de l objet est deja comptee');

    /* La fiche : score naturel dans le champ, l'effectif a cote ; rappel au repos long. */
    ok(/value="\$\{base\}" min="1" max="30"/.test(J), 'fiche : le champ montre le score naturel');
    ok(/if \(synchroniserObjets\(C\(\), INV\(\)\)\) triggerSave\(\);/.test(J), 'fiche : resynchronisee a chaque rendu');
    ok(/const aube = rappelsAube\(c, INV\(\)\);/.test(J), 'repos long : rappels d aube');
    /* La grille des caracteristiques vit dans le bandeau : son champ saisit le score naturel. */
    const iVb = J.indexOf("document.getElementById('vb-hero')?.addEventListener('input'");
    ok(iVb > 0 && /C\(\)\.scoresBase\[el\.dataset\.f\] = parseInt\(el\.value\) \|\| 10;\s*\n\s*appliquerScoresObjets\(C\(\)\);/.test(J.slice(iVb, iVb + 900)), 'bandeau : le champ saisit le score naturel');
    ok(/objetsDejaComptes: \(d\.inventory \|\| \[\]\)\.filter\(it => it\.isAttuned\)/.test(J), 'import D&D Beyond : objets deja comptes');
  }

  /* ── PV saisis a la main a la montee de niveau ── */
  {
    const auNiveau = (hp) => {
      const c = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:4}], con:14, pvMax:36, pvActuel:36 });
      applyLevelUp(c, planLevelUp(c, 'Fighter'), { hp });
      return c.pvMax - 36;
    };

    /* Le contrat : ce qui est saisi est ce qui est applique. Pas de plafond au
       maximum du de — un MJ qui accorde un forfait a le droit, et le refuser
       obligerait a corriger la fiche juste apres. */
    eq(auNiveau(11), 11, 'PV saisis : 11 appliques tels quels');
    eq(auNiveau(1), 1, 'PV saisis : le minimum de 1 passe');
    eq(auNiveau(99), 99, 'PV saisis : aucun plafond, le MJ decide');

    /* Les valeurs qui ne veulent rien dire retombent sur la moyenne plutot que
       d'offrir un niveau a 1 PV par inadvertance. */
    const moyenne = planLevelUp(
      hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:4}], con:14 }), 'Fighter').avgHp;
    eq(auNiveau(0), moyenne, 'PV saisis : zero retombe sur la moyenne');
    eq(auNiveau(''), moyenne, 'PV saisis : vide retombe sur la moyenne');
    eq(auNiveau(undefined), moyenne, 'PV saisis : absent retombe sur la moyenne');
    eq(auNiveau(-5), 1, 'PV saisis : un negatif ne retire pas de PV');

    /* Les PV courants suivent les PV max : on monte de niveau repose. */
    {
      const c = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:4}], con:14, pvMax:36, pvActuel:30 });
      applyLevelUp(c, planLevelUp(c, 'Fighter'), { hp:11 });
      eq(c.pvMax, 47, 'PV max apres saisie');
      eq(c.pvActuel, 41, 'PV courants suivent le gain');
      eq(c.nbDeVie, 3, 'un de de vie de plus');
    }

    /* Le plan de niveaux garde la trace du nombre saisi : sans ca, rouvrir
       l'onglet plan afficherait une ligne vide pour ce niveau. */
    {
      const c = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:4}], con:14, pvMax:36, pvActuel:36 });
      applyLevelUp(c, planLevelUp(c, 'Fighter'), { hp:11 });
      eq(c.levelPlan.rows[4].hp, 11, 'le plan de niveaux retient les PV saisis');
    }
  }

  /* ── Cablage du champ de PV (lecture du source) ── */
  {
    /* « // Sous-classe » apparait deux fois dans le fichier : on borne la
       recherche de la fin APRES le debut, sinon le bloc ressort vide et toutes
       les assertions qui suivent passent a cote sans rien dire. */
    const debutHp = J.indexOf("$('lvlup-hp-row').innerHTML");
    const bloc = J.slice(debutHp, J.indexOf('// Sous-classe', debutHp));
    ok(/id="lvlup-hp-input"/.test(bloc), 'PV : le champ de saisie existe');
    ok(/type="number"/.test(bloc), 'PV : champ numerique');
    ok(/min="1"/.test(bloc), 'PV : pas de valeur negative au clavier');

    /* La regression exacte deja rencontree : le gestionnaire de frappe doit
       lire le champ sans le reecrire, sinon on ne peut plus l'effacer pour
       retaper — « 12 » passait par un « 1 » aussitot fige. */
    const frappe = bloc.slice(bloc.indexOf("addEventListener('input'"));
    ok(/ecrire:\s*false/.test(frappe.slice(0, 200)),
       'PV : la frappe ne reecrit pas le champ');
    ok(/addEventListener\('blur'/.test(bloc),
       'PV : la sortie du champ remet la derniere valeur valable');

    /* Les deux boutons passent par la meme porte que la frappe : sans ca, deux
       verites concurrentes pour une seule valeur. */
    const poses = bloc.match(/poserHp\(/g) || [];
    ok(poses.length >= 4, 'PV : moyenne, jet, frappe et sortie passent tous par poserHp');
    ok(!/lvlup-hp-pick/.test(bloc), 'PV : plus de valeur figee non modifiable');

    /* L'avertissement de borne doit rester un avertissement : s'il devenait une
       correction, le forfait du MJ serait ecrase en silence. */
    ok(/kept as entered/.test(bloc), 'PV : hors bornes, la valeur est conservee');
  }



  /* ── Le style de combat ne s'ecrase plus en multiclasse ── */
  {
    /* Le scenario d'origine : un Guerrier/Rodeur a deux styles de combat.
       Ranges sous le seul nom de la capacite, le second effacait le premier et
       le joueur perdait un choix sans aucun signe. */
    const gr = { classes: [{ classe:'Fighter', sousClasse:'Champion', niveau:5 },
                           { classe:'Ranger',  sousClasse:'Hunter',   niveau:3 }] };
    setFeatureChoice(gr, 'Fighting Style', 'Fighter', ['Defense']);
    setFeatureChoice(gr, 'Fighting Style', 'Ranger', ['Archery']);
    eq(getFeatureChoice(gr, 'Fighting Style', 'Fighter'), ['Defense'],
       'multiclasse : le Guerrier garde son style');
    eq(getFeatureChoice(gr, 'Fighting Style', 'Ranger'), ['Archery'],
       'multiclasse : le Rodeur garde le sien');

    /* La cle porte la classe : c'est ce qui rend les deux possibles. */
    ok(Object.keys(gr.featureChoices).every(k => k.includes('::')),
       'les cles portent la classe');

    /* Effacer un choix ne doit pas emporter celui de l'autre classe. */
    setFeatureChoice(gr, 'Fighting Style', 'Fighter', []);
    eq(getFeatureChoice(gr, 'Fighting Style', 'Fighter'), [], 'choix du Guerrier efface');
    eq(getFeatureChoice(gr, 'Fighting Style', 'Ranger'), ['Archery'],
       'celui du Rodeur survit a l\'effacement de l\'autre');
  }

  /* ── Les fiches ecrites avant le changement de cle ── */
  {
    /* Une fiche existante range son choix sous le nom nu. Elle doit rester
       lisible AVANT migration : une migration qui ne tourne pas ne doit pas
       faire disparaitre un choix deja fait. */
    const vieux = { classes: [{ classe:'Fighter', sousClasse:'Champion', niveau:5 }],
                    featureChoices: { 'Fighting Style': ['Defense'] } };
    eq(getFeatureChoice(vieux, 'Fighting Style', 'Fighter'), ['Defense'],
       'ancienne cle : encore lue avant migration');

    ok(migrerChoixCapacites(vieux), 'migration : elle a quelque chose a faire');
    eq(getFeatureChoice(vieux, 'Fighting Style', 'Fighter'), ['Defense'],
       'apres migration : le choix est toujours la');
    eq(vieux.featureChoices['Fighter::Fighting Style'], ['Defense'],
       'apres migration : range sous la classe');
    eq(vieux.featureChoices['Fighting Style'], undefined,
       'apres migration : l\'ancienne cle a disparu');
    ok(!migrerChoixCapacites(vieux), 'migration : rien a refaire au second passage');

    /* Une entree qui ne correspond a aucune classe du personnage est laissee
       en place plutot que jetee — on ne detruit pas ce qu'on ne comprend pas. */
    const orphelin = { classes: [{ classe:'Wizard', sousClasse:'', niveau:3 }],
                       featureChoices: { 'Fighting Style': ['Defense'] } };
    migrerChoixCapacites(orphelin);
    eq(orphelin.featureChoices['Fighting Style'], ['Defense'],
       'entree sans classe proprietaire : conservee, pas jetee');
  }

  /* ── Monter la CON releve les PV deja gagnes ── */
  {
    /* Le scenario : un Guerrier 7 passe au 8 et met son ASI en CON.
       Le modificateur passe de +2 a +3, donc chaque niveau deja pris vaut un
       point de vie de plus. Sans rattrapage, huit points disparaissaient. */
    const g = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:7}],
                     con:14, pvMax:60, pvActuel:60 });
    const plan = planLevelUp(g, 'Fighter');
    const gain = plan.avgHp;                 /* calcule avec l'ancien modificateur */
    applyLevelUp(g, plan, { asiMode:'abil', asiA:'con', asiB:'' });
    eq(g.con, 16, 'CON montee de 2');
    /* +gain pour le niveau, puis +1 par niveau du total (le nouveau compris). */
    eq(g.pvMax, 60 + gain + 8, 'PV max : le niveau plus le rattrapage sur 8 niveaux');
    eq(g.pvActuel, 60 + gain + 8, 'PV courants suivent');

    /* Une CON qui monte sans changer de modificateur ne doit rien rattraper :
       14 a 15, c'est toujours +2. */
    const h2 = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:7}],
                      con:14, pvMax:60, pvActuel:60 });
    const p2 = planLevelUp(h2, 'Fighter');
    const g2 = p2.avgHp;
    applyLevelUp(h2, p2, { asiMode:'abil', asiA:'con', asiB:'dex' });
    eq(h2.con, 15, 'CON montee de 1');
    eq(h2.pvMax, 60 + g2, 'modificateur inchange : aucun rattrapage');

    /* Le +1 d'un don compte pareil : c'est le modificateur qui decide, pas le
       chemin par lequel la caracteristique a monte. */
    const h3 = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:7}],
                      con:15, pvMax:60, pvActuel:60 });
    const p3 = planLevelUp(h3, 'Fighter');
    const g3 = p3.avgHp;
    applyLevelUp(h3, p3, { asiMode:'feat', feat:'Durable', featAbil:'con' });
    eq(h3.con, 16, 'don : CON a 16');
    eq(h3.pvMax, 60 + g3 + 8, 'don : rattrapage aussi');

    /* Le journal doit le dire, sinon le joueur voit ses PV bouger sans savoir
       pourquoi. */
    const h4 = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:7}],
                      con:14, pvMax:60, pvActuel:60 });
    const r4 = applyLevelUp(h4, planLevelUp(h4, 'Fighter'),
                            { asiMode:'abil', asiA:'con', asiB:'' });
    ok(r4.log.some(x => /rétroactif/.test(x)), 'le rattrapage est noté dans le journal');
  }

  // PV : moyenne PHB = dé/2 + 1, plus CON, plus le bonus d'espèce
  {
    const c = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:1}], con:14 });
    const p = planLevelUp(c, 'Fighter');
    eq(p.avgHp, 8,  'd10 : moyenne 6 (= 10/2 + 1) + CON 2');
    eq(p.maxHp, 12, 'd10 max 10 + CON 2');
    eq(p.minHp, 3,  'd10 min 1 + CON 2');
  }
  {
    const c = hero({ classes:[{classe:'Wizard',sousClasse:'',niveau:1}], con:14, species:'Dwarf' });
    const p = planLevelUp(c, 'Wizard');
    eq(p.speciesHp, 1, 'Nain : +1 PV/niveau pris en compte');
    eq(p.avgHp, 7, 'd6 moyenne 4 + CON 2 + Nain 1');
  }

  // Sous-classe : requise au niveau 3, et seulement si aucune n'est choisie
  {
    const c2 = hero({ classes:[{classe:'Cleric',sousClasse:'',niveau:2}] });
    ok(planLevelUp(c2, 'Cleric').needsSubclass, 'sous-classe requise en montant au niveau 3');
    const c3 = hero({ classes:[{classe:'Cleric',sousClasse:'Life Domain',niveau:3}] });
    ok(!planLevelUp(c3, 'Cleric').needsSubclass, 'sous-classe déjà choisie : plus demandée');
    const c1 = hero({ classes:[{classe:'Cleric',sousClasse:'',niveau:1}] });
    ok(!planLevelUp(c1, 'Cleric').needsSubclass, 'pas de sous-classe au niveau 2');
  }

  // ASI : lu dans la table de la classe, sur le niveau DE CLASSE
  [3,7,9,11,15].forEach(l => ok(planLevelUp(hero({ classes:[{classe:'Rogue',sousClasse:'Assassin',niveau:l}] }), 'Rogue').isAsi,
    `Roublard : ASI en montant au niveau ${l + 1}`));
  /* 18 a quitte cette liste : le niveau 19 donne un don epique, donc un don.
     L'y laisser verrouillait le defaut — tout correctif echouait au pre-commit. */
  [1,4,5,13].forEach(l => ok(!planLevelUp(hero({ classes:[{classe:'Rogue',sousClasse:'Assassin',niveau:l}] }), 'Rogue').isAsi,
    `Roublard : pas d'ASI en montant au niveau ${l + 1}`));
  // Le Guerrier en a deux de plus (6 et 14) — une liste generique les raterait
  [3,5,7,11,13,15].forEach(l => ok(planLevelUp(hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:l}] }), 'Fighter').isAsi,
    `Guerrier : ASI en montant au niveau ${l + 1}`));
  /* Niveau 19 : un don epique, donc un don — et l'assistant doit le proposer.
     L'assertion inverse figeait le defaut : elle affirmait pour les 14 classes
     que le niveau 19 n'offre rien, ce qui etait vrai du code et faux de la regle. */
  Object.keys(CLASS_DATA).forEach(cls => {
    const p19 = planLevelUp(hero({ classes:[{classe:cls,sousClasse:'',niveau:18}] }), cls);
    ok(p19.isAsi, `${cls} : le niveau 19 propose un don`);
    ok(p19.isEpic, `${cls} : et c'est un don epique`);
    ok(p19.newFeatures.some(f => f.type === 'epic'), `${cls} : don epique au niveau 19`);
    /* Un ASI ordinaire ne doit pas se faire passer pour un don epique. */
    const p4 = planLevelUp(hero({ classes:[{classe:cls,sousClasse:'',niveau:3}] }), cls);
    if (p4.isAsi) ok(!p4.isEpic, `${cls} : le niveau 4 est un ASI, pas un don epique`);
  });

  /* Le plafond depend du don : 30 pour un don epique, 20 sinon. */
  {
    const epique = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:18}], for:20 });
    applyLevelUp(epique, planLevelUp(epique, 'Fighter'),
                 { asiMode:'feat', feat:'Boon of the Iron Mind', featAbil:'for' });
    eq(epique.for, 21, 'don epique : la caracteristique depasse 20');

    const ordinaire = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:3}], for:20 });
    applyLevelUp(ordinaire, planLevelUp(ordinaire, 'Fighter'),
                 { asiMode:'feat', feat:'Durable', featAbil:'for' });
    eq(ordinaire.for, 20, 'don ordinaire : le plafond de 20 tient');
  }
  // Chaque classe a au minimum les ASI de base
  Object.entries(CLASS_DATA).forEach(([cls, d]) => {
    const lv = Object.entries(d.features).filter(([, fs]) => fs.some(f => f.type === 'asi')).map(([l]) => +l);
    [4,8,12,16].forEach(n => ok(lv.includes(n), `${cls} : ASI manquant au niveau ${n}`));
  });
  // Multiclasse : un Guerrier 3 / Magicien 3 qui monte Guerrier 4 a bien son ASI
  ok(planLevelUp(hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:3},{classe:'Wizard',sousClasse:'Evoker',niveau:3}] }), 'Fighter').isAsi,
     'ASI calculé sur le niveau de classe, pas le total');

  // Bornes
  eq(planLevelUp(hero({ classes:[{classe:'Bard',sousClasse:'College of Lore',niveau:20}] }), 'Bard').ok, false, 'niveau 21 refusé');
  eq(planLevelUp(hero({}), 'Sorceror').ok, false, 'classe inconnue refusée');
  eq(planLevelUp(hero({ classes:[{classe:'Bard',sousClasse:'College of Lore',niveau:20}] }), 'Wizard').ok, false,
     'niveau total 20 : plus de multiclassage');

  // Application : niveau, PV, dés de vie, sous-classe
  {
    const c = hero({ classes:[{classe:'Wizard',sousClasse:'',niveau:2}], con:14, pvMax:14, pvActuel:9, nbDeVie:2 });
    const r = applyLevelUp(c, planLevelUp(c, 'Wizard'), { hp:5, subclass:'Evoker' });
    ok(r.ok, 'montée appliquée');
    eq(c.classes[0].niveau, 3, 'niveau de classe incrémenté');
    eq(c.classes[0].sousClasse, 'Evoker', 'sous-classe écrite');
    eq(c.pvMax, 19, 'PV max +5');
    eq(c.pvActuel, 14, 'PV actuels suivent le gain');
    eq(c.nbDeVie, 3, 'dé de vie ajouté');
    eq(c.niveau, 3, 'champ legacy synchronisé');
  }
  // Sans choix de PV, on prend la moyenne
  {
    const c = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:1}], con:14, pvMax:12 });
    applyLevelUp(c, planLevelUp(c, 'Fighter'), {});
    eq(c.pvMax, 20, 'PV : moyenne par défaut (+8)');
  }
  // ASI : +2, ou +1/+1, plafonné à 20
  {
    const c = hero({ classes:[{classe:'Rogue',sousClasse:'Assassin',niveau:3}], dex:16, con:12 });
    applyLevelUp(c, planLevelUp(c, 'Rogue'), { asiMode:'abil', asiA:'dex' });
    eq(c.dex, 18, 'ASI +2');
  }
  {
    const c = hero({ classes:[{classe:'Rogue',sousClasse:'Assassin',niveau:3}], dex:16, con:12 });
    applyLevelUp(c, planLevelUp(c, 'Rogue'), { asiMode:'abil', asiA:'dex', asiB:'con' });
    eq([c.dex, c.con], [17, 13], 'ASI +1/+1');
  }
  {
    const c = hero({ classes:[{classe:'Rogue',sousClasse:'Assassin',niveau:3}], dex:19 });
    applyLevelUp(c, planLevelUp(c, 'Rogue'), { asiMode:'abil', asiA:'dex' });
    eq(c.dex, 20, 'ASI plafonné à 20');
  }
  // Don : enregistré dans les capacités + son +1 de caractéristique
  {
    const c = hero({ classes:[{classe:'Rogue',sousClasse:'Assassin',niveau:3}], dex:16 });
    applyLevelUp(c, planLevelUp(c, 'Rogue'), { asiMode:'feat', feat:'Crossbow Expert', featAbil:'dex' });
    eq(c.dex, 17, 'don : +1 appliqué');
    eq(c.customFeatures.length, 1, 'don enregistré dans les capacités');
    eq(c.customFeatures[0].name, 'Crossbow Expert', 'nom du don');
    ok(/Rogue 4/.test(c.customFeatures[0].source), 'source du don datée du niveau');
  }
  // Multiclassage : nouvelle classe au niveau 1, l'ancienne intacte
  {
    const c = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:5}], int:14, for:15, pvMax:44 });
    const p = planLevelUp(c, 'Wizard');
    ok(p.isNewClass, 'multiclassage détecté');
    eq(p.toLevel, 1, 'la nouvelle classe démarre au niveau 1');
    applyLevelUp(c, p, {});
    eq(c.classes.length, 2, 'deux classes');
    eq(c.classes[0].niveau, 5, 'la classe d\'origine ne bouge pas');
    eq(c.classes[1].niveau, 1, 'la nouvelle est au niveau 1');
    eq(getTotalLevel(c), 6, 'niveau total 6');
  }
  // Prérequis de multiclassage (13 des deux côtés)
  {
    const faible = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:5}], for:15, int:10 });
    const p = planLevelUp(faible, 'Wizard');
    eq(p.prereq.ok, false, 'INT 10 : prérequis Magicien non rempli');
    ok(/Wizard/.test(p.prereq.missing.join(' ')), 'la classe manquante est nommée');
    const fort = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:5}], for:15, int:13 });
    eq(planLevelUp(fort, 'Wizard').prereq.ok, true, 'INT 13 : prérequis rempli');
    // Guerrier : FOR *ou* DEX suffit
    const dexOnly = hero({ classes:[{classe:'Rogue',sousClasse:'Assassin',niveau:3}], for:8, dex:16 });
    eq(planLevelUp(dexOnly, 'Fighter').prereq.ok, true, 'Guerrier : DEX seule suffit');
    // Monter sa propre classe ne déclenche aucune vérification
    eq(planLevelUp(hero({ classes:[{classe:'Wizard',sousClasse:'Evoker',niveau:3}], int:8 }), 'Wizard').prereq, null,
       'pas de prérequis quand on monte sa classe');
  }
  // Toute classe jouable doit avoir des prérequis déclarés
  Object.keys(CLASS_DATA).forEach(cls => {
    ok(!!MULTICLASS_PREREQ[cls], `${cls} : prérequis de multiclassage manquants`);
    (MULTICLASS_PREREQ[cls]?.abils || []).forEach(a =>
      ok(['for','dex','con','int','sag','cha'].includes(a), `${cls} : caractéristique « ${a} » invalide`));
  });
  // Ressources : mises à l'échelle sans oublier ce qui est déjà dépensé
  {
    const c = hero({ classes:[{classe:'Barbarian',sousClasse:'',niveau:2}], con:16,
                     resources:[{name:'Rages',used:1,max:2,reset:'long'}] });
    applyLevelUp(c, planLevelUp(c, 'Barbarian'), { subclass:'Path of the Berserker' });
    eq(c.resources.length, 1, 'une seule entrée Rages');
    eq(c.resources[0].max, 3, 'Rages passent à 3 au niveau 3');
    eq(c.resources[0].used, 1, 'la consommation est préservée');
  }
  // Un nom de sous-classe ou de don invalide est refuse, sans rien ecrire
  {
    const c = hero({ classes:[{classe:'Cleric',sousClasse:'',niveau:2}], pvMax:16 });
    const r = applyLevelUp(c, planLevelUp(c, 'Cleric'), { subclass:'Domaine bidon' });
    eq(r.ok, false, 'sous-classe inconnue refusee');
    eq(c.classes[0].niveau, 2, 'niveau inchange apres un refus');
    eq(c.pvMax, 16, 'PV inchanges apres un refus');
  }
  {
    const c = hero({ classes:[{classe:'Rogue',sousClasse:'Assassin',niveau:3}], pvMax:24 });
    const r = applyLevelUp(c, planLevelUp(c, 'Rogue'), { asiMode:'feat', feat:'Don Inexistant' });
    eq(r.ok, false, 'don inconnu refuse');
    eq(c.pvMax, 24, 'PV inchanges apres un refus de don');
  }
  // Chaque sous-classe proposee par le plan doit exister dans les donnees
  Object.keys(CLASS_DATA).forEach(cls => {
    const c = hero({ classes:[{classe:cls,sousClasse:'',niveau:2}] });
    const p = planLevelUp(c, cls);
    ok(p.subOptions.length >= 2, `${cls} : au moins deux sous-classes proposees`);
    p.subOptions.forEach(s2 => ok(!!SUBCLASS_DATA[cls][s2], `${cls}/${s2} : sous-classe fantome`));
  });

  // Le Level Plan sert de journal : pas de second registre
  {
    const c = hero({ classes:[{classe:'Rogue',sousClasse:'Assassin',niveau:3}], dex:16 });
    applyLevelUp(c, planLevelUp(c, 'Rogue'), { hp:7, asiMode:'abil', asiA:'dex', asiB:'con' });
    eq(c.levelPlan.rows[3].cls, 'Rogue', 'journal : classe du niveau 4');
    eq(c.levelPlan.rows[3].hp, 7, 'journal : PV gagnés');
    eq(c.levelPlan.rows[3].asi, '+1 DEX / +1 CON', 'journal : décision ASI');
  }

  /* ── Level Plan : un niveau prévu s'applique tel quel ── */
  {
    const ligneVide = () => ({ cls:'', hp:null, asi:'', spells:'', notes:'' });
    const plan20 = (over) => Array(20).fill(null).map((x, i) => Object.assign(ligneVide(), (over || {})[i] || {}));

    // ASI : rien de choisi → manque ; +1/+1 choisi → rien ne manque, et c'est ce qui s'applique
    const ro = hero({ classes:[{classe:'Rogue',sousClasse:'Assassin',niveau:3}], dex:16, con:14 });
    const pRo = planLevelUp(ro, 'Rogue');
    ok(manquesLigne(ro, pRo, {}, null).includes('Ability Score Improvement'), 'plan : un ASI vide manque');
    eq(manquesLigne(ro, pRo, { asiMode:'abil', asiA:'dex', asiB:'con' }, null), [], 'plan : ASI choisi, rien ne manque');
    const chRo = choixDepuisLigne(ro, pRo, { hp:6, asiMode:'abil', asiA:'dex', asiB:'con' }, null);
    eq([chRo.hp, chRo.asiA, chRo.asiB], [6, 'dex', 'con'], 'plan : la ligne devient les choix d applyLevelUp');
    applyLevelUp(ro, pRo, chRo);
    eq([ro.dex, ro.con, ro.classes[0].niveau], [17, 15, 4], 'plan : appliqué tel que prévu');
    // Un score déjà à 20 ne peut pas recevoir l'ASI prévu
    const fort = hero({ classes:[{classe:'Fighter',sousClasse:'Champion',niveau:3}], for:20 });
    ok(manquesLigne(fort, planLevelUp(fort, 'Fighter'), { asiMode:'abil', asiA:'for' }, null).includes('Ability Score Improvement'),
       'plan : un +2 sur un score à 20 est signalé');

    // Don : un don à +1 demande sa caractéristique
    const athl = Object.keys(GENERAL_FEATS).find(n => GENERAL_FEATS[n].asi && !GENERAL_FEATS[n].epic && abilKeysFromFeat(GENERAL_FEATS[n].abil).length > 1);
    ok(manquesLigne(ro, planLevelUp(hero({ classes:[{classe:'Rogue',sousClasse:'Assassin',niveau:3}] }), 'Rogue'), { asiMode:'feat', feat: athl }, null).includes('Feat +1 ability'),
       'plan : un don à +1 sans caractéristique manque');
    const r3 = hero({ classes:[{classe:'Rogue',sousClasse:'Assassin',niveau:3}] });
    eq(manquesLigne(r3, planLevelUp(r3, 'Rogue'), { asiMode:'feat', feat: athl, featAbil: abilKeysFromFeat(GENERAL_FEATS[athl].abil)[0] }, null), [],
       'plan : don et caractéristique choisis');

    // Sous-classe : exigée au niveau 3, une sous-classe inconnue est ignorée
    const g2 = hero({ classes:[{classe:'Fighter',sousClasse:'',niveau:2}] });
    ok(manquesLigne(g2, planLevelUp(g2, 'Fighter'), {}, null).includes('Subclass'), 'plan : la sous-classe du niveau 3 manque');
    eq(choixDepuisLigne(g2, planLevelUp(g2, 'Fighter', { subclass:'Bidon' }), { sub:'Bidon' }, null).subclass, '', 'plan : sous-classe inconnue ignorée');

    // Simulation : chaque niveau voit ceux d'avant (sous-classe, ASI), le personnage n'est pas touché
    const sim0 = hero({ classes:[{classe:'Fighter',sousClasse:'',niveau:2}], for:15, pvMax:22 });
    const pBM = planLevelUp(sim0, 'Fighter', { subclass:'Battle Master' });
    const fcBM = {};
    pBM.featureChoices.forEach(f => { fcBM[f.name] = f.options.slice(0, f.pick); });
    const rowsSim = plan20({ 2: { cls:'Fighter', sub:'Battle Master', fc: fcBM }, 3: { cls:'Fighter', asiMode:'abil', asiA:'for' } });
    const sim = simulerPlan(sim0, rowsSim, null);
    ok(sim[0] === null && sim[1] === null, 'simulation : les niveaux atteints sont ignorés');
    eq(sim[2].manques, [], 'simulation : niveau 3 complet (sous-classe et ses choix)');
    eq(sim[3].plan.subName, 'Battle Master', 'simulation : le niveau 4 connaît la sous-classe du 3');
    eq(sim[3].scores.for, 15, 'simulation : scores d avant l ASI au niveau 4');
    eq(sim[4].scores.for, 17, 'simulation : le niveau 5 voit l ASI du 4');
    eq(sim[4].plan.totalBefore, 4, 'simulation : le niveau 5 part du 4');
    eq([sim0.classes[0].niveau, sim0.for, sim0.pvMax, sim0.classes[0].sousClasse], [2, 15, 22, ''], 'simulation : le personnage réel ne bouge pas');
    eq(niveauAtteint(sim0), 2, 'niveau atteint');

    // Sous-classe déjà notée avant son niveau (Paladin 2 + serment) : choisissable au Paladin 3
    const pal = hero({ classes:[{classe:'Paladin',sousClasse:'Oath of Devotion',niveau:2},{classe:'Warlock',sousClasse:'',niveau:1}], pvMax:27 });
    const pPal = planLevelUp(pal, 'Paladin');
    ok(pPal.subclassLevel && !pPal.needsSubclass && !pPal.changeSubclass, 'Paladin 3 : niveau de la sous-classe, déjà notée');
    eq(pPal.subName, 'Oath of Devotion', 'Paladin 3 : la sous-classe notée reste par défaut');
    const pVen = planLevelUp(pal, 'Paladin', { subclass:'Oath of Vengeance' });
    ok(pVen.changeSubclass && pVen.subName === 'Oath of Vengeance', 'Paladin 3 : une autre sous-classe peut être prévue');
    ok(pVen.subFeatures.length > 0 && pVen.subFeatures.every(f => f.source === 'Oath of Vengeance'), 'Paladin 3 : capacités de la nouvelle sous-classe');
    eq(choixDepuisLigne(pal, pVen, { sub:'Oath of Vengeance' }, null).subclass, 'Oath of Vengeance', 'plan : changement de sous-classe retenu');
    const palV = JSON.parse(JSON.stringify(pal));
    const rV = applyLevelUp(palV, planLevelUp(palV, 'Paladin', { subclass:'Oath of Vengeance' }), { subclass:'Oath of Vengeance' });
    ok(rV.ok && palV.classes[0].sousClasse === 'Oath of Vengeance' && palV.classes[0].niveau === 3, 'Paladin 3 : le serment prévu remplace l ancien');
    ok(rV.log.some(l => /was Oath of Devotion/.test(l)), 'Paladin 3 : le journal dit ce qui a été remplacé');
    const palD = JSON.parse(JSON.stringify(pal));
    applyLevelUp(palD, planLevelUp(palD, 'Paladin'), {});
    eq(palD.classes[0].sousClasse, 'Oath of Devotion', 'Paladin 3 : sans changement prévu, la sous-classe reste');
    ok(!planLevelUp(hero({ classes:[{classe:'Paladin',sousClasse:'Oath of Devotion',niveau:3}] }), 'Paladin', { subclass:'Oath of Vengeance' }).changeSubclass,
       'Paladin 4 : pas de changement de sous-classe hors de son niveau');
    // Sous-classe « personnalisée » : la vraie se choisit au niveau 3
    const bard = hero({ classes:[{classe:'Bard',sousClasse:'__custom__',customSousClasse:'',niveau:2}] });
    const pB = planLevelUp(bard, 'Bard', { subclass:'College of Lore' });
    ok(pB.changeSubclass && pB.subName === 'College of Lore', 'Barde 3 : une sous-classe personnalisée peut être remplacée');
    const simSans = simulerPlan(sim0, plan20({}), null);
    ok(simSans[2].manques.includes('Subclass') && simSans[2].sousClasseAuNiveau === null, 'simulation : sous-classe demandée au niveau 3');
    ok(!simSans[3].manques.includes('Subclass') && simSans[3].sousClasseAuNiveau === 3, 'simulation : les niveaux suivants renvoient au niveau 3');
    eq(classePlanParDefaut(sim0), 'Fighter', 'classe par défaut du plan');

    // Expertise : parmi les compétences maîtrisées
    const r5 = hero({ classes:[{classe:'Rogue',sousClasse:'Assassin',niveau:5}], acrobaties:1, animaux:1, arcanes:2 });
    const pR6 = planLevelUp(r5, 'Rogue');
    ok(pR6.expertiseCount > 0, 'Roublard 6 : Expertise');
    eq(competencesExpertisables(r5), ['acrobaties', 'animaux'], 'expertise : seulement les compétences maîtrisées, pas déjà doublées');
    ok(manquesLigne(r5, pR6, { asiMode:'abil', exp:['acrobaties'] }, null).includes('Expertise'), 'plan : expertise incomplète');
    eq(choixDepuisLigne(r5, pR6, { exp:['arcanes', 'acrobaties', 'animaux'] }, null).expertise, ['acrobaties', 'animaux'],
       'plan : une compétence déjà en expertise est écartée');

    // Sorts : grimoire du Magicien, quota, liste absente, ajout non préparé
    const liste = [
      { name:'Shield', level:1, classes:['Wizard'] }, { name:'Sleep', level:1, classes:['Wizard'] },
      { name:'Fireball', level:3, classes:['Wizard'] }, { name:'Fire Bolt', level:0, classes:['Wizard'] },
    ];
    const w1 = hero({ classes:[{classe:'Wizard',sousClasse:'',niveau:1}], spells:[] });
    const pW2 = planLevelUp(w1, 'Wizard');
    const chW = choixDepuisLigne(w1, pW2, {}, liste);
    eq(chW.quotas.sorts, 2, 'Magicien 2 : deux sorts de grimoire');
    eq(chW.optionsSorts.sorts.options, ['Shield', 'Sleep'], 'Magicien 2 : sorts de niveau 1 seulement');
    ok(manquesLigne(w1, pW2, {}, liste).includes('Spellbook'), 'plan : grimoire à remplir');
    ok(manquesLigne(w1, pW2, {}, null).includes('Spells'), 'plan : sans la liste des sorts, on ne peut pas conclure');
    eq(manquesLigne(w1, pW2, { sorts:{ sorts:['Shield','Sleep','Fireball'] } }, liste), [], 'plan : grimoire rempli (un sort hors niveau écarté)');
    eq(ajouterSortsChoisis(w1, ['Shield', 'Inconnu', 'Shield'], 'Wizard', liste), ['Shield'], 'sorts choisis : un seul Shield, l inconnu ignoré');
    eq(w1.spells[0].prepared, false, 'sorts choisis : un sort de grimoire n est pas préparé d office');
  }

  /* Le câblage : le bouton du plan, la fenêtre pré-remplie, un seul chemin d'écriture. */
  {
    ok(/id="lvlp-apply"/.test(J) && /await appliquerNiveauPrevu\(\)/.test(J), 'Level Plan : bouton Apply branché');
    ok(/await terminerMontee\(res, plan,\s+\[\.\.\.\(sortPick\.mineurs/.test(J), 'Level Up : même fin de montée que le bouton du plan');
    ok(J.includes("chosenSub = prevu?.sub || '';") && J.includes('asiPrevu = prevu ?'), 'Level Up : pré-remplie avec le plan');
    ok(J.includes("remettre('lvlup-feat', garde.feat);"), 'Level Up : les menus d ASI gardent leur valeur au rendu suivant');
    ok(J.includes('try { simul = simulerPlan(c, rows, listeSortsPlan); } catch'), 'Level Plan : une simulation en erreur ne vide pas l onglet');
  }

  /* -- Encombrement : capacite, poids des pieces, total de l'inventaire -- */
  eq(carryCapacity({ for:10, species:'Human' }), 150, 'capacite FOR 10');
  eq(carryCapacity({ for:18, species:'Dwarf' }), 270, 'capacite FOR 18');
  eq(carryCapacity({}), 150, 'sans FOR : 10 par defaut');
  eq(carryCapacity({ for:12, species:'EspeceInconnue' }), 180, 'espece inconnue : taille Medium');
  // Toute espece jouable doit donner une capacite exploitable
  Object.keys(SPECIES_DATA).forEach(sp =>
    ok(carryCapacity({ for:10, species:sp }) > 0, `${sp} : capacite de charge invalide`));
  eq(coinWeight({ gp:50 }), 1, '50 pieces = 1 lb');
  eq(coinWeight({ pp:10, gp:20, sp:20 }), 1, 'pieces melangees');
  eq(coinWeight({}), 0, 'aucune piece');
  eq(inventoryWeight({ items:[{ name:'Javelin', qty:4, weight:2 }], currency:{} }).total, 8,
     'le poids est multiplie par la quantite');
  eq(inventoryWeight({ items:[{ name:'X', qty:1 }], currency:{} }),
     { total:0, sansPoids:1, coins:0 }, 'objet sans poids : compte comme non renseigne, pas 0');
  eq(inventoryWeight({ items:[{ name:'Y', weight:2.5 }], currency:{} }).total, 2.5,
     'quantite absente = 1');
  eq(inventoryWeight({ items:[], currency:{ gp:100 } }).total, 2, 'les pieces comptent dans la charge');
  eq(inventoryWeight({ items:[], currency:{} }), { total:0, sansPoids:0, coins:0 }, 'inventaire vide');


  /* -- Choix de capacites : style de combat, ordre divin, metamagie... -- */
  {
    /* En 2024 les styles de combat sont des DONS de categorie « Fighting Style
       Feat », ouverts aux trois classes : « You gain a Fighting Style feat of
       your choice », chez le Guerrier comme chez le Paladin et le Rodeur.
       Les assertions d'origine verrouillaient les listes cloisonnees de 2014 —
       elles affirmaient notamment qu'Archery n'est pas propose au Paladin. */
    const STYLES_PHB = ['Archery','Blind Fighting','Defense','Dueling','Great Weapon Fighting',
                        'Interception','Protection','Thrown Weapon Fighting','Two-Weapon Fighting',
                        'Unarmed Fighting'];
    ['Fighter', 'Paladin', 'Ranger'].forEach(cls => {
      const o = featureOptions('Fighting Style', cls).options;
      STYLES_PHB.forEach(st => ok(o.includes(st), `${cls} : ${st} doit etre propose`));
      /* Arcane Warrior est un don de cette categorie, d'Arcana Unleashed. */
      ok(o.includes('Arcane Warrior'), `${cls} : Arcane Warrior propose`);
      ok(/Arcana Unleashed/.test(livreSource('Arcane Warrior')),
         'Arcane Warrior : son livre doit etre signale');
    });
    /* Blessed Warrior et Druidic Warrior ne sont PAS des dons : ce sont les
       options exclusives de la capacite de classe. Le Guerrier n'en a aucune. */
    eq(featureOptions('Fighting Style', 'Fighter').options.length, 13,
       'Guerrier : les dix styles du PHB plus Arcane Warrior, Pack et Prone Fighting, rien d exclusif');
    eq(featureOptions('Fighting Style', 'Paladin').options.length, 14, 'Paladin : plus Blessed Warrior');
    eq(featureOptions('Fighting Style', 'Ranger').options.length, 14, 'Rodeur : plus Druidic Warrior');
    ok(featureOptions('Fighting Style', 'Paladin').options.includes('Archery'),
       'Archery est desormais ouvert au Paladin');
    ok(featureOptions('Fighting Style', 'Ranger').options.includes('Dueling'),
       'Dueling est desormais ouvert au Rodeur');
    ok(featureOptions('Fighting Style', 'Ranger').options.includes('Druidic Warrior'),
       'Druidic Warrior propre au Rodeur');
    ok(!featureOptions('Fighting Style', 'Paladin').options.includes('Druidic Warrior'),
       'Druidic Warrior reste refuse au Paladin');
    ok(featureOptions('Fighting Style', 'Paladin').options.includes('Blessed Warrior'),
       'Blessed Warrior propre au Paladin');
    ok(!featureOptions('Fighting Style', 'Ranger').options.includes('Blessed Warrior'),
       'Blessed Warrior reste refuse au Rodeur');
    ok(!featureOptions('Fighting Style', 'Fighter').options.includes('Blessed Warrior'),
       'le Guerrier n a aucune option exclusive');
    /* Deux descriptions etaient celles de 2014. */
    {
      const d = FEATURE_CHOICES['Fighting Style'].desc;
      ok(!/reroll/i.test(d['Great Weapon Fighting']),
         'Great Weapon Fighting : plus de relance en 2024');
      ok(/treat any 1 or 2/i.test(d['Great Weapon Fighting']),
         'Great Weapon Fighting : les 1 et les 2 comptent pour 3');
      ok(/all other attack/i.test(d['Protection']),
         'Protection : le Desavantage s etend aux autres attaques contre la cible');
      ok(/Shield/.test(d['Protection']), 'Protection : le bouclier est requis');
    }
    eq(featureOptions('Metamagic', 'Sorcerer').pick, 2, 'Metamagie : deux options a retenir');
    eq(featureOptions('Second Wind', 'Fighter'), null, 'une capacite sans choix ne propose rien');
    eq(featureOptions('Additional Fighting Style', 'Fighter').options.length, 13,
       'Champion : herite de la liste du Guerrier');

    // Chaque option a une description : sans elle l'infobulle serait vide
    Object.entries(FEATURE_CHOICES).forEach(([nom, def]) => {
      const src = def.inherit ? FEATURE_CHOICES[def.inherit] : def;
      const toutes = [].concat(src.options || [], ...Object.values(src.perClassExtra || {}));
      [...new Set(toutes)].forEach(o =>
        ok(!!(src.desc || {})[o], `${nom} / ${o} : description manquante`));
      ok((def.pick || 1) >= 1, `${nom} : nombre a retenir invalide`);
    });

    // Niveaux ou le choix se presente
    eq(featureChoicesAt('Fighter', null, 1).map(f => f.name), ['Fighting Style', 'Weapon Mastery'], 'Guerrier niveau 1');
    eq(featureChoicesAt('Paladin', null, 2).map(f => f.name), ['Fighting Style'], 'Paladin niveau 2');
    eq(featureChoicesAt('Cleric', null, 1).map(f => f.name), ['Divine Order'], 'Clerc niveau 1');
    eq(featureChoicesAt('Druid', null, 1).map(f => f.name), ['Primal Order'], 'Druide niveau 1');
    eq(featureChoicesAt('Sorcerer', null, 2).map(f => f.name), ['Metamagic'], 'Ensorceleur niveau 2');
    /* Deft Explorer a quitte cette liste : en 2024 ses deux benefices sont
       cumules — « you gain the following benefits » — et l'option « Canny »
       n'existe plus. Le seul choix du niveau 2 est le style de combat.
       L'assertion d'origine verrouillait le defaut. */
    eq(featureChoicesAt('Ranger', null, 2).map(f => f.name), ['Fighting Style'],
       'Rodeur niveau 2 : seul le style de combat se choisit');
    eq(featureChoicesAt('Sorcerer', null, 10).map(f => f.name), ['Metamagic (2 more)'],
       'Ensorceleur niveau 10 : deux options de metamagie de plus');
    eq(featureChoicesAt('Sorcerer', null, 17).map(f => f.name), ['Metamagic (2 final)'],
       'Ensorceleur niveau 17 : les deux dernieres');
    eq(featureChoicesAt('Fighter', 'Champion', 7).map(f => f.name), ['Additional Fighting Style'],
       'Champion niveau 7 : un second style');
    eq(featureChoicesAt('Fighter', 'Champion', 3), [], 'aucun choix a ce niveau');

    // Enregistrement : on refuse ce qui n'est pas propose
    {
      const c3 = { classes: [{ classe: 'Fighter', sousClasse: 'Champion', niveau: 7 }] };
      eq(setFeatureChoice(c3, 'Fighting Style', 'Fighter', ['Defense']), ['Defense'], 'choix valide retenu');
      eq(getFeatureChoice(c3, 'Fighting Style', 'Fighter'), ['Defense'], 'choix relu correctement');
      eq(setFeatureChoice(c3, 'Fighting Style', 'Fighter', ['OptionBidon']), [],
         'option inexistante refusee');
      /* Archery est desormais ouvert aux trois classes : l'option qui reste
         refusee au Guerrier est celle qui appartient en propre a une autre
         classe. Blessed Warrior n'est pas un don, c'est l'option exclusive du
         Paladin. */
      eq(setFeatureChoice(c3, 'Fighting Style', 'Fighter', ['Blessed Warrior']), [],
         'option exclusive d une autre classe refusee');
      eq(setFeatureChoice(c3, 'Fighting Style', 'Fighter', ['Druidic Warrior']), [],
         'l option du Rodeur refusee au Guerrier');

      /* classeOffreCapacite repond a « la classe a-t-elle cette capacite »,
         ce que featureOptions ne sait plus faire depuis que les styles de
         combat ont une liste commune aux trois classes. */
      ok(classeOffreCapacite('Fighter', 'Fighting Style'), 'le Guerrier a un style de combat');
      ok(classeOffreCapacite('Paladin', 'Fighting Style'), 'le Paladin aussi');
      ok(classeOffreCapacite('Ranger',  'Fighting Style'), 'le Rodeur aussi');
      ok(!classeOffreCapacite('Wizard', 'Fighting Style'), 'le Magicien, non');
      ok(!classeOffreCapacite('Rogue',  'Metamagic'),      'le Roublard n a pas la metamagie');
      ok(classeOffreCapacite('Sorcerer','Metamagic'),      'l Ensorceleur si');
      /* Une capacite de sous-classe compte pour sa classe. */
      ok(classeOffreCapacite('Fighter', 'Additional Fighting Style'),
         'Additional Fighting Style appartient au Champion, donc au Guerrier');
      ok(!classeOffreCapacite('Paladin', 'Additional Fighting Style'),
         'mais pas au Paladin');
      ok(!classeOffreCapacite('', 'Fighting Style'), 'classe vide : non');
      ok(!classeOffreCapacite('Fighter', ''), 'capacite vide : non');
      eq(setFeatureChoice(c3, 'Metamagic', 'Sorcerer', ['Careful', 'Subtle', 'Twinned']),
         ['Careful', 'Subtle'], 'surplus tronque au nombre autorise');
      eq(getFeatureChoice({}, 'Fighting Style'), [], 'personnage sans choix enregistre');
    }

    // Ce qui reste a decider
    {
      const g = { classes: [{ classe: 'Fighter', sousClasse: 'Champion', niveau: 7 }] };
      eq(pendingFeatureChoices(g).map(x => x.name), ['Fighting Style', 'Weapon Mastery', 'Additional Fighting Style'],
         'Guerrier 7 neuf : trois choix en attente');
      setFeatureChoice(g, 'Fighting Style', 'Fighter', ['Defense']);
      eq(pendingFeatureChoices(g).map(x => x.name), ['Weapon Mastery', 'Additional Fighting Style'],
         'un choix fait, un restant');
      const s3 = { classes: [{ classe: 'Sorcerer', sousClasse: '', niveau: 3 }] };
      setFeatureChoice(s3, 'Metamagic', 'Sorcerer', ['Careful']);
      eq(pendingFeatureChoices(s3)[0], { name: 'Metamagic', classe: 'Sorcerer', niveau: 2, pick: 2, fait: 1 },
         'Metamagie a moitie choisie : signalee');
    }

    // Le monteur de niveau expose bien les choix du niveau vise
    {
      const f2 = { for: 14, dex: 14, con: 14, int: 14, sag: 14, cha: 14, pvMax: 20, nbDeVie: 1,
                   classes: [{ classe: 'Fighter', sousClasse: '', niveau: 1 }] };
      eq(planLevelUp(f2, 'Fighter').featureChoices, [], 'niveau 2 du Guerrier : aucun choix');
      const p2 = { for: 14, dex: 14, con: 14, int: 14, sag: 14, cha: 14, pvMax: 20, nbDeVie: 1,
                   classes: [{ classe: 'Paladin', sousClasse: '', niveau: 1 }] };
      eq(planLevelUp(p2, 'Paladin').featureChoices.map(f => f.name), ['Fighting Style'],
         'niveau 2 du Paladin : style de combat propose');
      // Et applyLevelUp l'enregistre
      const r2 = applyLevelUp(p2, planLevelUp(p2, 'Paladin'),
                              { featureChoices: { 'Fighting Style': ['Dueling'] } });
      eq(getFeatureChoice(p2, 'Fighting Style', 'Paladin'), ['Dueling'], 'choix enregistre a la montee');
      ok(r2.log.some(x => /Fighting Style/.test(x)), 'choix note dans le journal');
    }
  }

  /* -- Gains que le joueur doit choisir : sorts mineurs, Expertise, emplacements -- */
  {
    const CANTRIPS_T = new Function(extract(R, 'const CANTRIPS_KNOWN') + '; return CANTRIPS_KNOWN;')();
    // Chaque lanceur a une table de 20 niveaux, croissante, coherente avec le niveau 1
    Object.entries(STARTING_SPELLS).forEach(([cls, st]) => {
      const tb = CANTRIPS_T[cls];
      ok(!!tb, `${cls} : table de sorts mineurs manquante`);
      eq((tb || []).length, 20, `${cls} : table sur 20 niveaux`);
      eq((tb || [])[0], st.cantrips, `${cls} : niveau 1 coherent avec STARTING_SPELLS`);
      (tb || []).forEach((n, i) => {
        if (i > 0) ok(n >= tb[i - 1], `${cls} niv.${i + 1} : la table ne doit pas decroitre`);
      });
    });
    eq(cantripsAt('Fighter', 5), 0, 'une classe non lanceuse n a pas de sorts mineurs');
    eq(cantripsAt('Bard', 4) - cantripsAt('Bard', 3), 1, 'Barde : un sort mineur de plus au niveau 4');
    eq(cantripsAt('Wizard', 10) - cantripsAt('Wizard', 9), 1, 'Magicien : un de plus au niveau 10');

    // Expertise lue dans la description de la capacite, pas codee en dur
    eq(expertiseAt('Rogue', 1), 2, 'Roublard niveau 1 : deux competences');
    eq(expertiseAt('Rogue', 6), 2, 'Roublard niveau 6 : deux de plus');
    eq(expertiseAt('Rogue', 5), 0, 'Roublard niveau 5 : aucune');
    eq(expertiseAt('Bard', 2), 2, 'Barde niveau 2');
    eq(expertiseAt('Ranger', 9), 2, 'Rodeur niveau 9');
    eq(expertiseAt('Fighter', 6), 0, 'le Guerrier n a pas d Expertise');

    eq(topSlotLevel([4,3,2,0,0,0,0,0,0]), 3, 'plus haut niveau de sort accessible');
    eq(topSlotLevel(null), 0, 'aucun emplacement');
    eq(topSlotLevel([]), 0, 'tableau vide');

    // L'Expertise ne s'applique qu'a une competence deja maitrisee
    const r0 = { for:14, dex:14, con:14, int:14, sag:14, cha:14, pvMax:20, nbDeVie:5,
                 classes:[{ classe:'Rogue', sousClasse:'Assassin', niveau:5 }], discret:1, perception:0 };
    const res0 = applyLevelUp(r0, planLevelUp(r0, 'Rogue'), { expertise:['discret','perception'] });
    eq(r0.discret, 2, 'competence maitrisee : passe en Expertise');
    eq(r0.perception, 0, 'competence non maitrisee : refusee');
    ok(res0.log.some(x => /Expertise/.test(x)), 'Expertise notee dans le journal');
    // Le journal annonce aussi les gains a choisir soi-meme
    const b1 = { for:14, dex:14, con:14, int:14, sag:14, cha:14, pvMax:20, nbDeVie:3,
                 classes:[{ classe:'Bard', sousClasse:'College of Lore', niveau:3 }] };
    ok(applyLevelUp(b1, planLevelUp(b1, 'Bard'), {}).log.some(x => /cantrip/.test(x)),
       'sort mineur gagne : annonce');
  }

  /* -- Valeur du butin -- */
  eq(purseValue({ gp:100 }), 100, 'bourse en po');
  eq(purseValue({ pp:1, gp:1, ep:1, sp:1, cp:1 }), 11.61, 'toutes les denominations');
  eq(purseValue({}), 0, 'bourse vide');
  eq(itemsValue([{ name:'A', cost:15, qty:2 }]), { total:30, sansPrix:0 }, 'prix multiplie par la quantite');
  /* Une quantite 0 (objet epuise) vaut 0, comme dans le poids : la valeur la
     comptait pour 1, et la fiche l affichait « 1 ». */
  eq(itemsValue([{ name:'A', cost:15, qty:0 }]), { total:0, sansPrix:0 }, 'quantite 0 : ne vaut rien');
  eq(itemsValue([{ name:'A', cost:15 }]), { total:15, sansPrix:0 }, 'quantite absente : 1 par defaut');
  eq(itemsValue([{ name:'A', cost:15, qty:'' }]), { total:15, sansPrix:0 }, 'quantite vide : 1 par defaut');
  /* Recherche litterale : une regex mal echappee ($ non protege) laissait
     passer le defaut au controle negatif. */
  eq(J.split('value="${item.qty||1}"').length - 1, 0, 'plus aucun champ de quantite n affiche 1 pour 0');
  eq(J.split('value="${item.qty ?? 1}"').length - 1, 2, 'les deux champs de quantite affichent 0 tel quel');
  eq(itemsValue([{ name:'A', cost:15 }, { name:'B' }]), { total:15, sansPrix:1 },
     'objet sans prix signale, pas compte a zero');
  eq(itemsValue([{ name:'A', cost:2.5 }]), { total:2.5, sansPrix:0 }, 'quantite absente = 1');
  eq(itemsValue([]), { total:0, sansPrix:0 }, 'inventaire vide');
  eq(fmtGp(15), '15', 'pas de decimale inutile');
  eq(fmtGp(0.5), '0.5', 'decimale conservee');
  eq(fmtGp(15.006), '15.01', 'arrondi au centieme');

  /* -- Notes : markdown leger et liens wiki -- */
  {
    const idx = buildWikiIndex([{ title:'Ouestvir', url:'ayakan/ouestvir.html' }]);
    const r = t2 => renderNoteMarkdown(t2, idx);
    eq(r('# Session 4'), '<h3 class="note-h">Session 4</h3>', 'titre de niveau 1');
    eq(r('### Detail'), '<h5 class="note-h">Detail</h5>', 'titre de niveau 3');
    eq(r('du **texte** ici'), '<p>du <strong>texte</strong> ici</p>', 'gras');
    eq(r('du *texte* ici'), '<p>du <em>texte</em> ici</p>', 'italique');
    { const NL = String.fromCharCode(10);
      eq(r('- un' + NL + '- deux'), '<ul>' + NL + '<li>un</li>' + NL + '<li>deux</li>' + NL + '</ul>', 'liste a puces'); }
    eq(r('> parole'), '<blockquote>parole</blockquote>', 'citation');
    eq(r('---'), '<hr>', 'separateur');
    eq(r('[[Ouestvir]]'), '<p><a class="note-wiki" href="ayakan/ouestvir.html">Ouestvir</a></p>',
       'lien vers une page du wiki');
    eq(r('[[Ouestvir|la cite]]'), '<p><a class="note-wiki" href="ayakan/ouestvir.html">la cite</a></p>',
       'lien avec libelle personnalise');
    ok(/note-wiki missing/.test(r('[[Zorglub]]')), 'page inconnue : signalee, pas de lien mort');
    ok(r('[[OUESTVIR]]').includes('ayakan/ouestvir.html'), 'recherche de page insensible a la casse');
    // Echappement : les notes sont aussi affichees dans la vue MJ
    eq(r('<script>alert(1)</script>'), '<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>', 'HTML echappe');
    ok(r('[[<b>x</b>]]').includes('&lt;b&gt;'), 'HTML echappe aussi dans un lien wiki');
    eq(r('Bram & Elara'), '<p>Bram &amp; Elara</p>', 'esperluette echappee');
    eq(r(''), '', 'texte vide');
    eq(r(null), '', 'texte absent');
    eq(buildWikiIndex(null).size, 0, 'index absent');
    eq(buildWikiIndex([{ title:'X' }]).size, 0, 'entree sans url ignoree');
  }

  /* -- Filet de securite sur conflit : ce que le local avait en plus -- */
  {
    const mk = (nom, notes) => ({ characters:{ c1:{ character:{ characterName:nom }, notes } } });
    eq(diffNotes(mk('Thorin', [{ content:'aaa' }, { content:'bbb' }]), mk('Thorin', [{ content:'aaa' }])),
       [{ nom:'Thorin', pagesEnPlus:1, caracteresEnPlus:3 }], 'page en plus cote local');
    eq(diffNotes(mk('Thorin', [{ content:'aaaaa' }]), mk('Thorin', [{ content:'aaa' }])),
       [{ nom:'Thorin', pagesEnPlus:0, caracteresEnPlus:2 }], 'texte en plus cote local');
    eq(diffNotes(mk('Thorin', [{ content:'aaa' }]), mk('Thorin', [{ content:'aaa' }])), [],
       'versions identiques : rien a signaler');
    eq(diffNotes(mk('Thorin', [{ content:'a' }]), mk('Thorin', [{ content:'aaaa' }])), [],
       'distant plus riche : on ne reclame rien');
    eq(diffNotes(mk('Thorin', [{ content:'aaa' }]), { characters:{} }),
       [{ nom:'Thorin', pagesEnPlus:1, caracteresEnPlus:3 }], 'personnage absent du distant');
    eq(diffNotes({}, {}), [], 'donnees vides');
    eq(diffNotes(mk('Thorin', null), mk('Thorin', null)), [], 'notes absentes');
  }

  /* -- Recherche dans les notes -- */
  {
    const pages = [
      { name:'Session 1', content:'Nous avons rencontre Elara a Ouestvir. Elara nous a parle du culte.' },
      { name:'PNJ',       content:'Elara — pretresse. Bram — forgeron.' },
      { name:'Elara',     content:'Rien ici.' },
      { name:'Vide',      content:'' },
    ];
    const r = searchNotes(pages, 'elara');
    eq(r.length, 3, 'trois pages concernees');
    eq(r[0].total, 2, 'occurrences comptees dans la page');
    eq(r[0].hits[0].motif, 'Elara', 'la casse d origine est conservee dans l extrait');
    eq(r[2].dansTitre, true, 'trouve dans le titre seul');
    eq(r[2].hits.length, 0, 'titre seul : aucun extrait');
    eq(searchNotes(pages, 'e'), [], 'requete d un seul caractere ignoree');
    eq(searchNotes(pages, ''), [], 'requete vide');
    eq(searchNotes(pages, 'dragon'), [], 'aucun resultat');
    eq(searchNotes(pages, 'ELARA').length, 3, 'recherche insensible a la casse');
    eq(searchNotes(null, 'test'), [], 'pages absentes');
    eq(searchNotes(pages, '  elara  ').length, 3, 'espaces autour de la requete ignores');
    const many = searchNotes([{ name:'X', content:'orc orc orc orc orc' }], 'orc');
    eq(many[0].hits.length, 3, 'au plus trois extraits affiches');
    eq(many[0].total, 5, 'mais le total reste exact');
  }

  /* -- Une arme equipee devient une ligne d'attaque -- */
  {
    const guerrier = { for:16, dex:12, classes:[{ classe:'Fighter', niveau:5 }] };
    const magicien = { for:8,  dex:14, classes:[{ classe:'Wizard',  niveau:5 }] };
    const roublard = { for:10, dex:18, classes:[{ classe:'Rogue',   niveau:5 }] };
    eq(attackFromItem({ name:'Longsword', dmg:'1d8', dmgType:'Slashing', weaponCat:'martial' }, guerrier),
       { name:'Longsword', degats:'1d8', addMod:true, ranged:false, typeDegat:'Slashing', atkType:'for', prof:true, bonus:'', fromItem:'Longsword' },
       'arme du compendium -> ligne d attaque');
    eq(attackFromItem({ name:'Rapier', dmg:'1d8', finesse:true }, roublard).atkType, 'dex',
       'finesse : la meilleure des deux caracteristiques');
    eq(attackFromItem({ name:'Rapier', dmg:'1d8', finesse:true }, guerrier).atkType, 'for',
       'finesse : FOR quand elle est meilleure');
    eq(attackFromItem({ name:'Longbow', dmg:'1d8', ranged:true }, guerrier).atkType, 'dex',
       'arme a distance : toujours DEX');
    // Maitrise deduite de la classe : un magicien n'est pas maitre d'une arme martiale
    eq(attackFromItem({ name:'Greataxe', dmg:'1d12', weaponCat:'martial' }, magicien).prof, false,
       'magicien : pas maitre des armes martiales');
    eq(attackFromItem({ name:'Dagger', dmg:'1d4', weaponCat:'simple' }, magicien).prof, true,
       'magicien : maitre des armes simples');
    eq(isProficientWith({ classes:[{ classe:'ClasseInconnue' }] }, 'martial'), true,
       'classe inconnue : aucun malus invente');
    // Repli sur STARTING_WEAPONS quand l'objet n'a pas ete importe du compendium
    eq(attackFromItem({ name:'Greataxe' }, guerrier).degats, '1d12',
       'arme saisie a la main : repli sur les armes connues');
    eq(attackFromItem({ name:'Rope, Hempen' }, guerrier), null, 'un objet quelconque ne cree pas d attaque');
    eq(attackFromItem({ name:'Chain Mail' }, guerrier), null, 'une armure ne cree pas d attaque');
    // Ajout / retrait sans toucher aux lignes saisies a la main
    const c2 = { for:16, dex:12, classes:[{ classe:'Fighter', niveau:5 }],
                 attaques:[{ name:'Poing', degats:'1', atkType:'for' }] };
    syncAttackForItem(c2, { name:'Longsword', dmg:'1d8' }, true);
    eq(c2.attaques.length, 2, 'attaque ajoutee a l equipement');
    syncAttackForItem(c2, { name:'Longsword', dmg:'1d8' }, true);
    eq(c2.attaques.length, 2, 'pas de doublon si deja presente');
    syncAttackForItem(c2, { name:'Longsword', dmg:'1d8' }, false);
    eq(c2.attaques.length, 1, 'attaque retiree au deshabillage');
    eq(c2.attaques[0].name, 'Poing', 'les attaques saisies a la main sont preservees');
    eq(syncAttackForItem(c2, { name:'Rope' }, true), null, 'un objet non-arme ne touche a rien');
  }

  /* -- Lien magique : migration des anciens emplacements, plafond de 3 -- */
  const ATTUNE_MAX_T = new Function(extract(J, 'const ATTUNE_MAX') + '; return ATTUNE_MAX;')();
  eq(ATTUNE_MAX_T, 3, 'trois liens au maximum');
  eq(isAttunable({ name:'X', attune:true }), true, 'objet du compendium liable');
  eq(isAttunable({ name:'X', cat:'magique' }), true, 'objet magique liable');
  eq(isAttunable({ name:'Rope', cat:'equipement' }), false, 'objet ordinaire non liable');
  {
    // L'ancien format (3 champs texte) doit se transferer sans rien perdre
    const inv = { items:[{ name:'Cloak of Protection', cat:'magique' }],
                  attunement:[{ name:'Cloak of Protection', active:true },
                              { name:'Ring of Jumping', active:false },
                              { name:'', active:false }] };
    eq(migrateAttunement(inv), 2, 'deux emplacements nommes repris');
    eq(inv.items[0].attuned, true, 'objet existant : lien conserve');
    eq(inv.items.length, 2, 'objet absent de l inventaire : cree');
    eq(inv.items[1].name, 'Ring of Jumping', 'nom repris tel quel');
    eq('attunement' in inv, false, 'ancienne cle supprimee');
    eq(migrateAttunement(inv), 0, 'migration idempotente');
  }
  eq(migrateAttunement({ items:[] }), 0, 'inventaire sans ancien format');
  eq(migrateAttunement(null), 0, 'inventaire absent');
  eq(attunedItems({ items:[{ attuned:true }, {}, { attuned:true }] }).length, 2, 'comptage des liens');

  /* -- Objets equipes : l'inventaire pilote la CA -- */
  const ARMOR_PRESETS_T = new Function(extract(J, 'const ARMOR_PRESETS') + '; return ARMOR_PRESETS;')();
  eq(isShieldItem({ name:'Shield' }), true, 'bouclier reconnu');
  eq(isShieldItem({ name:'Shield, +1' }), true, 'bouclier magique reconnu');
  eq(isShieldItem({ name:'Bouclier' }), true, 'bouclier en francais');
  eq(isShieldItem({ name:'Shielded Boots' }), false, 'pas de faux positif sur un mot compose');
  eq(isShieldItem({ name:'Longsword' }), false, 'une arme n est pas un bouclier');
  eq(isShieldItem({ name:'Pavois', shield:true }), true, 'donnee du compendium prioritaire');
  // Resolution d'une armure : compendium, puis tables connues, puis rien
  eq(armorFromItem({ name:'Elven Chain', armorType:'medium', ac:13 }),
     { mode:'medium', baseAC:13, armorName:'Elven Chain' }, 'armure du compendium');
  eq(armorFromItem({ name:'Chain Mail' }),
     { mode:'heavy', baseAC:16, armorName:'Chain Mail' }, 'armure connue par son nom');
  eq(armorFromItem({ name:'Studded Leather Armor' }),
     { mode:'light', baseAC:12, armorName:'Studded Leather' }, 'armure reconnue par contenu');
  eq(armorFromItem({ name:'Shield' }), null, 'un bouclier n est pas une armure');
  eq(armorFromItem({ name:'Rope' }), null, 'un objet quelconque n est pas une armure');
  // Toute armure de depart doit se resoudre, sinon l'equipement ne ferait rien
  Object.keys(STARTING_ARMOR).forEach(n =>
    ok(!!armorFromItem({ name:n }), `${n} : armure de depart non resolue`));
  // Tous les presets de la fiche aussi
  ['light','medium','heavy'].forEach(m => ARMOR_PRESETS_T[m].forEach(p2 =>
    eq(armorFromItem({ name:p2.name })?.mode, m, `${p2.name} : type d armure attendu ${m}`)));
  // Retrait : on rend a la classe sa defense sans armure
  eq(defaultArmorConfig({ classes:[{ classe:'Barbarian', niveau:3 }] }).mode, 'unarmoredBarb',
     'barbare : defense sans armure');
  eq(defaultArmorConfig({ classes:[{ classe:'Monk', niveau:3 }] }).mode, 'unarmoredMonk',
     'moine : defense sans armure');
  eq(defaultArmorConfig({ classes:[{ classe:'Fighter', niveau:3 }] }).mode, 'unarmored',
     'guerrier : simplement sans armure');
  // Incoherence entre l'armure configuree et ce qui est reellement porte
  eq(equippedArmorMismatch({ armorConfig:{ mode:'heavy', armorName:'Plate' } }, { items:[] }), 'Plate',
     'armure portee sans objet correspondant : signalee');
  eq(equippedArmorMismatch({ armorConfig:{ mode:'heavy', armorName:'Chain Mail' } },
     { items:[{ name:'Chain Mail', equipped:true }] }), null, 'armure equipee : rien a signaler');
  eq(equippedArmorMismatch({ armorConfig:{ mode:'unarmored' } }, { items:[] }), null,
     'sans armure : rien a signaler');
  eq(isEquippable({ name:'Rope', cat:'equipement' }), false, 'une corde ne s equipe pas');
  ok(isEquippable({ name:'Longsword', cat:'arme' }), 'une arme s equipe');
  ok(isEquippable({ name:'Chain Mail' }), 'une armure s equipe');

  /* ── Sorts à choisir après création (startingSpellHint) ── */
  eq(startingSpellHint('Fighter'), null, 'Guerrier : aucun sort à choisir');
  eq(startingSpellHint('Rogue'),   null, 'Roublard : aucun sort à choisir');
  ok(/3<\/strong> cantrips/.test(startingSpellHint('Wizard')), 'Magicien : 3 sorts mineurs');
  ok(/6<\/strong> level-1 spells for your spellbook/.test(startingSpellHint('Wizard')), 'Magicien : grimoire de 6');
  ok(/4<\/strong> prepared/.test(startingSpellHint('Wizard')), 'Magicien : 4 préparés');
  ok(/3<\/strong> cantrips/.test(startingSpellHint('Cleric')), 'Clerc : 3 sorts mineurs');
  ok(!/spellbook/.test(startingSpellHint('Cleric')), 'Clerc : pas de grimoire');
  // Demi-lanceurs 2024 : pas de sorts mineurs, mais des sorts préparés dès le niveau 1
  ok(!/cantrip/.test(startingSpellHint('Paladin')), 'Paladin : aucun sort mineur');
  ok(/2<\/strong> level-1 spells to prepare/.test(startingSpellHint('Paladin')), 'Paladin : 2 sorts préparés');
  ok(/2<\/strong> level-1 spells to prepare/.test(startingSpellHint('Ranger')), 'Rôdeur : lanceur dès le niveau 1 (2024)');
  // Tout lanceur doit déclarer ses sorts mineurs, sinon la fiche sort sans indication
  Object.keys(PREPARED_SPELLS).forEach(cls => {
    ok(!!STARTING_SPELLS[cls], `${cls} : sorts de départ non déclarés`);
    ok(Number.isInteger(STARTING_SPELLS[cls].cantrips), `${cls} : nombre de sorts mineurs invalide`);
    ok(!!startingSpellHint(cls), `${cls} : lanceur sans rappel de sorts à choisir`);
  });
  eq(Object.entries(STARTING_SPELLS).filter(([, s]) => s.spellbook).map(([c]) => c).join(','),
     'Wizard', 'seul le Magicien démarre avec un grimoire');

  /* ── Langues et outils au choix ── */
  ok(LANGUAGES.standard.length >= 8 && LANGUAGES.rare.length >= 8, 'listes de langues fournies');
  ok(!LANGUAGES.standard.includes('Common'), 'le Commun est automatique, pas au choix');
  ok(!LANGUAGES.rare.includes('Common'), 'le Commun n\'est pas une langue rare');
  {
    const all = [...LANGUAGES.standard, ...LANGUAGES.rare];
    eq(new Set(all).size, all.length, 'aucune langue en double');
  }
  // Chaque outil « (choice) » d'un background doit proposer une liste
  Object.entries(BACKGROUND_DATA).forEach(([bg, d]) => {
    if (/\(choice\)/.test(d.tool))
      ok((TOOL_CHOICES[d.tool] || []).length >= 2, `${bg} : « ${d.tool} » sans liste de choix`);
  });
  Object.entries(TOOL_CHOICES).forEach(([k, list]) => {
    eq(new Set(list).size, list.length, `${k} : doublon dans la liste`);
    ok(list.every(t => !/\(choice\)/.test(t)), `${k} : un choix ne peut pas rester « (choice) »`);
  });

  // Les descriptions d'incantation ne doivent plus porter la formule 2014
  // (« mod + niveau ») : depuis 2024 le nombre vient de la table de classe.
  Object.entries(CLASS_DATA).forEach(([cls, d]) => {
    Object.values(d.features).flat().forEach(f => {
      if (!/Spellcasting|Pact Magic/i.test(f.name)) return;
      ok(!/modifier \+ (half your |your )?\w+ level/i.test(f.desc),
         `${cls} : description d'incantation encore en formule 2014`);
    });
  });

  // Sorts préparés : 20 niveaux, croissance monotone, classe connue
  Object.entries(PREPARED_SPELLS).forEach(([cls, table]) => {
    ok(!!CLASS_DATA[cls], `PREPARED_SPELLS : « ${cls} » n'est pas une classe connue`);
    eq(table.length, 20, `${cls} : table de sorts préparés sur 20 niveaux`);
    table.forEach((n, i) => {
      ok(Number.isInteger(n) && n > 0, `${cls} niv.${i + 1} : valeur invalide (${n})`);
      if (i > 0) ok(n >= table[i - 1], `${cls} niv.${i + 1} : la table doit croître (${table[i-1]} → ${n})`);
    });
  });
  // Tout lanceur (présent dans DND_CLASSES avec une caractéristique d'incantation)
  // doit avoir une table de préparation — sinon le compteur disparaît en silence.
  Object.entries(DND_CLASSES).forEach(([cls, info]) => {
    if (info.sort) ok(!!PREPARED_SPELLS[cls], `${cls} : lanceur sans table de sorts préparés`);
  });

  // Style de préparation : chaque lanceur déclare quand il peut échanger ses sorts.
  // Sans entrée, la fiche n'affiche aucune indication et le 📖 du grimoire disparaît.
  Object.entries(PREPARED_SPELLS).forEach(([cls]) => {
    ok(!!SPELL_PREP_STYLE[cls], `${cls} : lanceur sans style de préparation déclaré`);
  });
  Object.entries(SPELL_PREP_STYLE).forEach(([cls, st]) => {
    ok(!!CLASS_DATA[cls], `SPELL_PREP_STYLE : « ${cls} » n'est pas une classe connue`);
    ok(st.swap === 'long' || st.swap === 'level', `${cls} : swap invalide (${st.swap})`);
    ok(typeof st.book === 'boolean', `${cls} : book doit être un booléen`);
  });
  // Le grimoire est propre au Magicien (PHB 2024)
  eq(Object.entries(SPELL_PREP_STYLE).filter(([, s]) => s.book).map(([c]) => c).join(','),
     'Wizard', 'seul le Magicien a un grimoire');

  /* ── Psion — « Psion Update » (2 octobre 2025) ──
     Les chiffres viennent de la table Psion Features du document. Ils sont
     figés ici parce qu'une classe de playtest se fait rééditer : le jour où
     une table bouge, l'écart doit se voir tout de suite. */
  {
    const p = CLASS_DATA.Psion;
    eq(p.uaSource, 'Psion Update (Oct. 2025)', 'Psion : document de référence');

    // Table des capacités, niveau par niveau
    const attendu = {
      1: ['Psionic Power', 'Spellcasting', 'Subtle Telekinesis'],
      2: ['Psionic Discipline'],
      3: ['Psion Subclass'],
      4: ['Ability Score Improvement'],
      5: ['Psionic Discipline', 'Psionic Restoration'],
      6: ['Subclass Feature'],
      7: ['Psionic Surge'],
      8: ['Ability Score Improvement'],
      10: ['Psionic Discipline', 'Subclass Feature'],
      12: ['Ability Score Improvement'],
      13: ['Psionic Discipline'],
      14: ['Subclass Feature'],
      16: ['Ability Score Improvement'],
      17: ['Psionic Discipline'],
      18: ['Psionic Reserves'],
      19: ['Epic Boon'],
      20: ['Enkindled Life Force'],
    };
    eq(Object.keys(p.features).map(Number).sort((a, b) => a - b),
       Object.keys(attendu).map(Number).sort((a, b) => a - b),
       'Psion : niveaux qui donnent une capacité');
    Object.entries(attendu).forEach(([lvl, noms]) =>
      eq((p.features[lvl] || []).map(f => f.name), noms, `Psion niveau ${lvl}`));

    // Les Modes Psioniques ont été retirés de la classe par la mise à jour
    const tousNoms = Object.values(p.features).flat().map(f => f.name);
    ok(!tousNoms.includes('Psionic Modes'), 'Psion : Psionic Modes retiré');
    ok(!JSON.stringify(SUBCLASS_DATA.Psion.Metamorph).includes('Attack Mode'),
       'Metamorph : ne renvoie plus aux Modes Psioniques');
    ok(!JSON.stringify(SUBCLASS_DATA.Psion.Telepath).includes('Defense Mode'),
       'Telepath : ne renvoie plus aux Modes Psioniques');

    // Sorts mineurs : 2 au niveau 1, 3 au 4, 4 au 10
    eq(CANTRIPS_KNOWN.Psion[0], 2, 'Psion : 2 sorts mineurs au niveau 1');
    eq(CANTRIPS_KNOWN.Psion[3], 3, 'Psion : 3 sorts mineurs au niveau 4');
    eq(CANTRIPS_KNOWN.Psion[9], 4, 'Psion : 4 sorts mineurs au niveau 10');
    eq(CANTRIPS_KNOWN.Psion[2], 2, 'Psion : encore 2 au niveau 3');
    eq(CANTRIPS_KNOWN.Psion[8], 3, 'Psion : encore 3 au niveau 9');

    // Sorts préparés : table de lanceur complet standard
    eq(PREPARED_SPELLS.Psion, [4,5,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22],
       'Psion : table des sorts préparés');

    // Dés d'Énergie Psionique : 4 / 6 / 8 / 10 / 12 par tranches de quatre niveaux
    const des = lvl => CLASS_RESOURCES.Psion(lvl)[0].max;
    [[1,4],[4,4],[5,6],[8,6],[9,8],[12,8],[13,10],[16,10],[17,12],[20,12]].forEach(([lvl, n]) =>
      eq(des(lvl), n, `Psion : ${n} dés d'énergie au niveau ${lvl}`));
    eq(CLASS_RESOURCES.Psion(5).length, 1, 'Psion : une seule ressource (plus de Modes)');

    // Quatre sous-classes : le Psi Warper n'est pas réimprimé dans la mise à
    // jour, mais le document dit qu'il n'a pas besoin d'un autre playtest.
    eq(Object.keys(SUBCLASS_DATA.Psion).sort(),
       ['Metamorph', 'Psi Warper', 'Psykinetic', 'Telepath'], 'Psion : quatre sous-classes');
    ['Metamorph', 'Psykinetic', 'Telepath'].forEach(sc => {
      const f = SUBCLASS_DATA.Psion[sc];
      eq(Object.keys(f).map(Number).sort((a, b) => a - b), [3, 6, 10, 14], `${sc} : paliers 3/6/10/14`);
    });
    ok(SUBCLASS_DATA.Psion.Metamorph[3].some(f => f.name === 'Mutable Form'),
       'Metamorph : Mutable Form (ex-Extend Limbs) au niveau 3');
    ok(SUBCLASS_DATA.Psion.Metamorph[6].some(f => f.name === 'Flesh Weaver'),
       'Metamorph : Flesh Weaver, capacité neuve au niveau 6');
    ok(SUBCLASS_DATA.Psion.Psykinetic[3].some(f => f.name === 'Stronger Telekinesis'),
       'Psykinetic : Stronger Telekinesis, capacité neuve au niveau 3');
    ok(SUBCLASS_DATA.Psion.Telepath[3].some(f => f.name === 'Telepathic Distraction'),
       'Telepath : Telepathic Distraction remplace Telepathic Hub');
  }

  // Liste fixe (échange au niveau) : Barde, Rôdeur, Ensorceleur, Occultiste —
  // et le Psion depuis « Psion Update » (oct. 2025), qui l'a fait passer de
  // l'échange au repos long à l'échange en montant de niveau.
  eq(Object.entries(SPELL_PREP_STYLE).filter(([, s]) => s.swap === 'level').map(([c]) => c).sort().join(','),
     'Bard,Psion,Ranger,Sorcerer,Warlock', 'classes à liste fixe');

  // La premiere capacite d'une sous-classe tombe au niveau 3 (PHB 2024).
  // Un reliquat 2014 (niveau 2 pour Druide/Magicien) laisserait le joueur sans
  // aucune capacite entre le niveau 3 et le niveau 6.
  /* Deux sous-classes de D&D: World of Warcraft (2026) derogent de source :
     leurs premieres capacites remplacent ou ajustent des capacites de classe
     des les niveaux 1 et 2 (Death Coil remplace Lay on Hands ; Spellcasting,
     Deft Explorer et Fighting Style du Demon Hunter). Exception nommee, pas
     une regle : toute autre sous-classe doit toujours commencer au niveau 3. */
  const HORS_NORME = { 'Oath of the Ebon Blade': [1, 2, 3, 5, 7, 11, 14, 15, 20], 'Demon Hunter': [1, 2, 3, 7, 11, 15, 18] };
  Object.entries(SUBCLASS_DATA).forEach(([cls, subs]) => {
    Object.entries(subs).forEach(([sub, byLevel]) => {
      const levels = Object.keys(byLevel).map(Number).filter(n => !isNaN(n)).sort((a, b) => a - b);
      if (!levels.length) return;
      if (HORS_NORME[sub]) { eq(levels, HORS_NORME[sub], `${cls}/${sub} : paliers de la source`); return; }
      eq(levels[0], 3, `${cls}/${sub} : premiere capacite au niveau ${levels[0]} au lieu de 3`);
    });
  });


  /* ── Sous-classes Unearthed Arcana ──
     Elles ne peuvent pas porter le drapeau sur elles-mêmes : SUBCLASS_DATA est
     indexé par niveau, une clé de métadonnée s'y ferait passer pour un palier.
     D'où UA_SUBCLASSES à côté — et d'où ces tests, qui sont ce qui l'empêche de
     dériver silencieusement. */
  {
    // Le nom de sous-classe est la clé de UA_SUBCLASSES : il doit être unique
    // toutes classes confondues, sinon deux sous-classes se partagent une source.
    const parNom = new Map();
    Object.entries(SUBCLASS_DATA).forEach(([cls, subs]) =>
      Object.keys(subs).forEach(sub => {
        ok(!parNom.has(sub), `« ${sub} » existe dans ${parNom.get(sub)} et ${cls} — nom de sous-classe non unique`);
        parNom.set(sub, cls);
      }));

    // Ni une espèce ni une classe ne doit porter un nom de sous-classe :
    // estUA() interroge les trois tables sans savoir de quoi il s'agit.
    parNom.forEach((cls, sub) => {
      ok(!SPECIES_DATA[sub], `« ${sub} » est à la fois une sous-classe et une espèce`);
      ok(!CLASS_DATA[sub], `« ${sub} » est à la fois une sous-classe et une classe`);
    });

    // Aucune entrée orpheline dans un sens ni dans l'autre
    Object.keys(UA_SUBCLASSES).forEach(sub =>
      ok(parNom.has(sub), `UA_SUBCLASSES : « ${sub} » n'existe dans aucune classe`));
    Object.entries(UA_SUBCLASSES).forEach(([sub, src]) =>
      ok(typeof src === 'string' && src.length > 10, `${sub} : document d'origine manquant`));

    // Étiquetage
    Object.keys(UA_SUBCLASSES).forEach(sub => {
      ok(estUA(sub), `${sub} : reconnue comme playtest`);
      eq(nomUA(sub), '(UA) ' + sub, `${sub} : préfixe « (UA) »`);
      ok(infoUA(sub).includes('Unearthed Arcana'), `${sub} : infobulle de playtest`);
    });
    ['Champion', 'Life Domain', 'Bladesinger', 'Thief'].forEach(sub => {
      ok(!estUA(sub), `${sub} : officielle, pas de drapeau`);
      eq(nomUA(sub), sub, `${sub} : nom inchangé`);
      eq(infoUA(sub), '', `${sub} : aucune infobulle`);
    });

    // Paliers de sous-classe du PHB 2024 : ils varient d'une classe à l'autre.
    // Un palier hors liste veut dire qu'on a recopié la table d'une autre classe.
    const PALIERS = {
      Barbarian: [3, 6, 10, 14],    Bard:    [3, 6, 14],         Cleric:  [3, 6, 8, 17],
      Druid:     [3, 6, 10, 14],    Fighter: [3, 7, 10, 15, 18], Monk:    [3, 6, 11, 17],
      Paladin:   [3, 7, 15, 20],    Ranger:  [3, 7, 11, 15],     Rogue:   [3, 9, 13, 17],
      Sorcerer:  [3, 6, 14, 18],    Warlock: [3, 6, 10, 14],     Wizard:  [3, 6, 10, 14],
      Artificer: [3, 5, 9, 15],     Psion:   [3, 6, 10, 14],
    };
    Object.entries(SUBCLASS_DATA).forEach(([cls, subs]) => {
      const permis = PALIERS[cls];
      ok(!!permis, `${cls} : paliers de sous-classe non documentés dans les tests`);
      if (!permis) return;
      Object.entries(subs).forEach(([sub, byLevel]) =>
        Object.keys(byLevel).map(Number).forEach(lvl =>
          ok(permis.includes(lvl) || (HORS_NORME[sub] || []).includes(lvl), `${cls}/${sub} : palier ${lvl} hors de ${permis.join('/')}`)));
    });

    /* ── Barde ──
       Cinq collèges portaient un palier 10 qui n'existe pas chez le Barde : leur
       capacité de niveau 14 y avait glissé, et le niveau 14 portait un nom
       qu'aucun livre ne contient (« Unmatched Lore », « Valor's Triumph »…).
       Relu dans le PHB 2024, collège par collège. Ces relevés sont ce qui
       empêche la dérive de revenir. */
    {
      const attendu = {
        'College of Dance':    { 3: ['Dazzling Footwork'], 6: ['Inspiring Movement', 'Tandem Footwork'], 14: ['Leading Evasion'] },
        'College of Glamour':  { 3: ['Beguiling Magic', 'Mantle of Inspiration'], 6: ['Mantle of Majesty'], 14: ['Unbreakable Majesty'] },
        'College of Lore':     { 3: ['Bonus Proficiencies', 'Cutting Words'], 6: ['Magical Discoveries'], 14: ['Peerless Skill'] },
        'College of Valor':    { 3: ['Combat Inspiration', 'Martial Training'], 6: ['Extra Attack'], 14: ['Battle Magic'] },
        // Xanathar's Guide (2014) : le seul que le PHB 2024 n'a pas réédité
        'College of Whispers': { 3: ['Psychic Blades', 'Words of Terror'], 6: ['Mantle of Whispers'], 14: ['Shadow Lore'] },
      };
      Object.entries(attendu).forEach(([college, paliers]) => {
        const d = SUBCLASS_DATA.Bard[college];
        ok(!!d, `${college} : présent`);
        if (!d) return;
        eq(Object.keys(d).map(Number).sort((a, b) => a - b),
           Object.keys(paliers).map(Number).sort((a, b) => a - b), `${college} : paliers`);
        Object.entries(paliers).forEach(([lvl, noms]) =>
          eq((d[lvl] || []).map(f => f.name), noms, `${college} niveau ${lvl}`));
      });
      // Aucun collège ne doit porter de palier 10 : le Barde n'en a pas
      eq(Object.entries(SUBCLASS_DATA.Bard).filter(([, d]) => d[10]).map(([n]) => n), [],
         'Barde : plus aucun palier 10');
      // Les capstones inventées ne doivent pas revenir
      const tout = JSON.stringify(SUBCLASS_DATA.Bard);
      ['Unmatched Lore', "Valor's Triumph", 'Mantle of Dreams', 'Master of Intrigue',
       'Irresistible Dance'].forEach(faux =>
        ok(!tout.includes(faux), `Barde : « ${faux} » n'existe dans aucun livre`));
    }

    // Toute sous-classe commence au niveau 3 — c'est la règle 2024, sans exception
    Object.entries(SUBCLASS_DATA).forEach(([cls, subs]) =>
      Object.entries(subs).forEach(([sub, byLevel]) =>
        ok(!!byLevel[3], `${cls}/${sub} : rien au niveau 3`)));

    /* Les huit sous-classes d'Arcana Unleashed sont parues le 15 septembre 2026.
       Elles ne sont plus du playtest — mais elles ne sont pas dans le Manuel des
       joueurs pour autant : il faut posseder le livre. L'infobulle passe donc de
       l'avertissement de playtest a la mention du livre, et c'est cette bascule
       que le test surveille, dans les deux sens. */
    const PARUES = ['Arcana Domain', 'Arcane Archer', 'Warrior of the Mystic Arts',
                    'Vestige Patron', 'Conjurer', 'Enchanter', 'Necromancer', 'Transmuter'];
    PARUES.forEach(sub => {
      ok(!UA_SUBCLASSES[sub], `${sub} : sortie de la table de playtest`);
      ok(!estUA(sub), `${sub} : plus reconnue comme playtest`);
      eq(nomUA(sub), sub, `${sub} : plus de prefixe « (UA) »`);
      eq(infoUA(sub), '', `${sub} : plus d'avertissement de playtest`);
      eq(livreSource(sub), 'Arcana Unleashed (2026)', `${sub} : le livre a posseder est indique`);
      ok(titreUA(sub).includes('Arcana Unleashed'), `${sub} : le livre passe dans l'infobulle`);
    });
    // Les huit existent bien dans la classe annoncee : les officialiser ne sert a
    // rien si le nom a derive au passage.
    [['Cleric', 'Arcana Domain'], ['Fighter', 'Arcane Archer'],
     ['Monk', 'Warrior of the Mystic Arts'], ['Warlock', 'Vestige Patron'],
     ['Wizard', 'Conjurer'], ['Wizard', 'Enchanter'],
     ['Wizard', 'Necromancer'], ['Wizard', 'Transmuter']].forEach(([cls, sub]) =>
      ok(!!SUBCLASS_DATA[cls]?.[sub], `${sub} : presente chez le ${cls}`));

    /* Capacites renommees entre le playtest et le livre. Le fichier contenait la
       version playtest ; ces noms-la sont ceux du livre, releves sur les pages
       de dnd2024.wikidot.com qui citent « Arcana Unleashed » comme source. */
    [['Cleric', 'Arcana Domain', 3, 'Student of Arcana', 'Arcane Initiate'],
     ['Cleric', 'Arcana Domain', 17, 'Magical Mastery', 'Arcane Mastery'],
     ['Fighter', 'Arcane Archer', 15, 'Indomitable Teleport', 'Arcane Burst'],
     ['Monk', 'Warrior of the Mystic Arts', 11, 'Focused Strike', 'Centered Focus'],
     ['Warlock', 'Vestige Patron', 6, 'Vestige Power', null],
     ['Warlock', 'Vestige Patron', 10, 'Vestige Recovery', 'Aura of Power'],
     ['Wizard', 'Transmuter', 10, 'Shape-Shifter', 'Shapechanger'],
    ].forEach(([cls, sub, lvl, publie, playtest]) => {
      const noms = (SUBCLASS_DATA[cls][sub][lvl] || []).map(f => f.name);
      ok(noms.includes(publie), `${sub} niv.${lvl} : « ${publie} » (version publiee)`);
      if (playtest) ok(!JSON.stringify(SUBCLASS_DATA[cls][sub]).includes(`"${playtest}"`),
                       `${sub} : « ${playtest} » etait le nom de playtest`);
    });

    // Quelques relevés de contenu, pour attraper une extraction qui aurait glissé
    eq(SUBCLASS_DATA.Artificer.Reanimator && Object.keys(SUBCLASS_DATA.Artificer.Reanimator).map(Number).sort((a, b) => a - b),
       [3, 5, 9, 15], 'Reanimator : paliers d\'Artificier');
    eq(Object.keys(SUBCLASS_DATA.Paladin.Oathbreaker).map(Number).sort((a, b) => a - b),
       [3, 7, 15, 20], 'Oathbreaker : paliers de Paladin');
    eq(Object.keys(SUBCLASS_DATA.Bard['College of Spirits']).map(Number).sort((a, b) => a - b),
       [3, 6, 14], 'College of Spirits : le Barde n\'a que trois paliers');
    ok(SUBCLASS_DATA.Fighter['Hell Knight'][3].some(f => f.name === 'Infernal Wound'),
       'Hell Knight : Infernal Wound au niveau 3');
    ok(SUBCLASS_DATA.Cleric['Freedom Domain'][3].some(f => f.name === 'Unencumbered Grace'),
       'Freedom Domain : Unencumbered Grace au niveau 3');
    ok(SUBCLASS_DATA.Wizard.Imaskarcanist[14].some(f => f.name === 'Doom of Unlight'),
       'Imaskarcanist : Doom of Unlight au niveau 14');
    /* 34 moins les huit parues en livre en 2026 (Ravenloft : The Horrors
       Within ; D&D: World of Warcraft pour le Gardien spirituel). */
    eq(Object.keys(UA_SUBCLASSES).length, 26, '26 sous-classes encore en playtest');

    /* ── Magicien ──
       Les huit « School of … » venaient de 2014. Quatre ont une version 2024
       dans le PHB sous un autre nom, quatre n'en ont une que dans les documents
       de playtest. Relu école par école, et le Bladesinger avec. */
    {
      const attendu = {
        Abjurer:     { 3: ['Abjuration Savant', 'Arcane Ward'],      6: ['Projected Ward'],      10: ['Spell Breaker'],       14: ['Spell Resistance'] },
        Diviner:     { 3: ['Divination Savant', 'Portent'],          6: ['Expert Divination'],   10: ['The Third Eye'],       14: ['Greater Portent'] },
        Evoker:      { 3: ['Evocation Savant', 'Potent Cantrip'],    6: ['Sculpt Spells'],       10: ['Empowered Evocation'], 14: ['Overchannel'] },
        Illusionist: { 3: ['Illusion Savant', 'Improved Illusions'], 6: ['Phantasmal Creatures'],10: ['Illusory Self'],       14: ['Illusory Reality'] },
        // Forgotten Realms (2025), pas le PHB — mais bien du contenu 2024
        Bladesinger: { 3: ['Bladesong', 'Training in War and Song'], 6: ['Extra Attack'],        10: ['Song of Defense'],     14: ['Song of Victory'] },
      };
      Object.entries(attendu).forEach(([ecole, paliers]) => {
        const d = SUBCLASS_DATA.Wizard[ecole];
        ok(!!d, `${ecole} : présent`);
        if (!d) return;
        eq(Object.keys(d).map(Number).sort((a, b) => a - b),
           Object.keys(paliers).map(Number).sort((a, b) => a - b), `${ecole} : paliers`);
        Object.entries(paliers).forEach(([lvl, noms]) =>
          eq((d[lvl] || []).map(f => f.name), noms, `${ecole} niveau ${lvl}`));
      });

      // Plus aucune « School of … » : c'était la marque du contenu 2014
      eq(Object.keys(SUBCLASS_DATA.Wizard).filter(n => /^School of /.test(n)), [],
         'Magicien : plus aucune école au nom de 2014');

      // Le Savant 2024 donne des sorts ; celui de 2014 réduisait le coût de copie
      ['Abjurer', 'Diviner', 'Evoker', 'Illusionist'].forEach(ecole => {
        const savant = SUBCLASS_DATA.Wizard[ecole][3].find(f => /Savant$/.test(f.name));
        ok(/spellbook for free/.test(savant.desc), `${ecole} : Savant version 2024`);
        ok(!/half/.test(savant.desc), `${ecole} : Savant ne parle plus de coût de copie`);
      });

      // Évocateur : Potent Cantrip au 3 et Sculpt Spells au 6 — l'ordre inverse
      // de 2014, et l'erreur exacte qu'on vient de corriger
      ok(SUBCLASS_DATA.Wizard.Evoker[3].some(f => f.name === 'Potent Cantrip'),
         'Évocateur : Potent Cantrip au niveau 3, pas au 6');
      ok(SUBCLASS_DATA.Wizard.Evoker[6].some(f => f.name === 'Sculpt Spells'),
         'Évocateur : Sculpt Spells au niveau 6, pas au 3');

      // Capacités de 2014 qui ne doivent pas revenir
      const tout = JSON.stringify(SUBCLASS_DATA.Wizard);
      ['Improved Abjuration', 'Improved Minor Illusion', 'Malleable Illusions',
       'Minor Conjuration', 'Hypnotic Gaze', 'Minor Alchemy'].forEach(vieux =>
        ok(!tout.includes(vieux), `Magicien : « ${vieux} » est du contenu 2014`));
    }

    /* ── Renommages ──
       La sous-classe est stockée par son nom : sans cette table, les fiches
       existantes perdraient la leur. Chaque ancien nom doit avoir disparu de
       SUBCLASS_DATA, chaque nouveau doit y être. */
    {
      const parNomTout = new Set(Object.values(SUBCLASS_DATA).flatMap(s => Object.keys(s)));
      Object.entries(SUBCLASS_RENOMMEES).forEach(([ancien, neuf]) => {
        ok(!parNomTout.has(ancien), `renommage : « ${ancien} » existe encore comme sous-classe`);
        ok(parNomTout.has(neuf), `renommage : « ${neuf} » n'existe pas`);
      });
      /* Huit écoles de magie, puis onze sous-classes restées sous leur nom de
         2014 : Ensorceleur, Occultiste, et trois noms approchants. */
      eq(Object.keys(SUBCLASS_RENOMMEES).length, 19, 'dix-neuf sous-classes renommées');
      [['Draconic Bloodline','Draconic Sorcery'],['Wild Magic','Wild Magic Sorcery'],
       ['Aberrant Mind','Aberrant Sorcery'],['Clockwork Soul','Clockwork Sorcery'],
       ['The Archfey','Archfey Patron'],['The Celestial','Celestial Patron'],
       ['The Fiend','Fiend Patron'],['The Great Old One','Great Old One Patron'],
       ['Circle of Stars','Circle of the Stars'],['Warrior of the Four Elements','Warrior of the Elements'],
       ['Oath of Ancients','Oath of the Ancients']]
        .forEach(([a, b]) => eq(SUBCLASS_RENOMMEES[a], b, 'renommage 2024 : ' + a + ' → ' + b));
      /* Une fiche d Occultiste 2014 suit au premier rendu. */
      const occ = { classes: [{ classe: 'Warlock', sousClasse: 'The Fiend', niveau: 5 }] };
      eq(migrerNomsSousClasse(occ), true, 'migration : un Occultiste de 2014 change de nom');
      eq(occ.classes[0].sousClasse, 'Fiend Patron', 'migration : The Fiend → Fiend Patron');

      // La migration réécrit les deux endroits où le nom est stocké
      const fiche = {
        sousClasse: 'School of Evocation',
        classes: [{ classe: 'Wizard', sousClasse: 'School of Evocation', niveau: 5 },
                  { classe: 'Rogue',  sousClasse: 'Thief',               niveau: 2 }],
      };
      eq(migrerNomsSousClasse(fiche), true, 'migration : signale le changement');
      eq(fiche.classes[0].sousClasse, 'Evoker', 'migration : multiclassage réécrit');
      eq(fiche.classes[1].sousClasse, 'Thief', 'migration : une sous-classe à jour est laissée seule');
      eq(fiche.sousClasse, 'Evoker', 'migration : champ hérité réécrit');
      // Idempotente : un second passage ne trouve plus rien
      eq(migrerNomsSousClasse(fiche), false, 'migration : rien à faire au second passage');
      eq(migrerNomsSousClasse({ classes: [{ classe: 'Wizard', sousClasse: 'Abjurer' }] }), false,
         'migration : un nom déjà à jour ne bouge pas');
      eq(migrerNomsSousClasse(null), false, 'migration : fiche absente');
      eq(migrerNomsSousClasse({}), false, 'migration : fiche vide');
    }

  }

  // Sous-classes : structure SUBCLASS_DATA[classe][sous-classe][niveau] = [features].
  // Attrape une sous-classe mal imbriquée (elle apparaîtrait comme une fausse classe).
  Object.entries(SUBCLASS_DATA).forEach(([cls, subs]) => {
    ok(!!CLASS_DATA[cls], `SUBCLASS_DATA : « ${cls} » n'est pas une classe connue`);
    Object.entries(subs).forEach(([sub, byLevel]) => {
      if (/^\d+$/.test(sub)) {
        // Un nom de sous-classe numérique = un niveau d'imbrication perdu
        ok(false, `${cls} : « ${sub} » est un niveau, pas une sous-classe — imbrication cassée`);
        return;
      }
      Object.entries(byLevel).forEach(([lvl, feats]) => {
        ok(/^\d+$/.test(lvl) && +lvl >= 1 && +lvl <= 20, `${cls}/${sub} : niveau « ${lvl} » invalide`);
        if (!Array.isArray(feats)) { ok(false, `${cls}/${sub} niv.${lvl} : liste de capacités attendue`); return; }
        ok(feats.length > 0, `${cls}/${sub} niv.${lvl} : liste non vide`);
        feats.forEach(f => ok(f && f.name && f.desc, `${cls}/${sub} niv.${lvl} : nom + description`));
      });
    });
  });
}

/* ══════════ Page Compendium ══════════ */
{
  const P = staged('js/compendium-page.js'), Cj = staged('js/compendium.js'), Rj = staged('js/rules-2024.js');
  const g = new Function('localStorage', 'document', 'window',
    Rj + '\n;' + P.replace(/demarrerCompendium\(\);\s*$/, '') + '; return { cpLivre, cpObjetsOpen5e, cpSlug, cpPlier, cpLireAncre, cpFiltrer, cpComptes, cpLivres, cpRegrouperVariantes, fichesSorts, fichesObjets, fichesDons, fichesClasses, fichesEspeces, fichesHistoriques, fichesOptions, cpRegles, cpDetail, cpIncantation, CP_FICHIERS_OBJETS, CP_ONGLETS };')(
    { getItem: () => null }, { getElementById: () => null, addEventListener() {} }, {});
  ok(/demarrerCompendium\(\);\s*$/.test(P), 'compendium : démarrage en dernière ligne (retiré par les tests)');
  const norm = s => s.split('\n').map(l => l.trim()).filter(Boolean).join('\n');
  eq(norm(extract(P, 'function _famille')), norm(extract(Cj, 'function _famille')), 'compendium : mêmes familles d objets magiques que la fiche');
  const fichiersPerso = (staged('js/compendium-perso.js').match(/FICHIERS_OBJETS = \[([\s\S]*?)\]/)[1].match(/'[^']+'/g) || []).map(s => s.slice(1, -1));
  eq(g.CP_FICHIERS_OBJETS.map(x => x[0]), fichiersPerso, 'compendium : mêmes fichiers d objets que le compendium maison');
  eq(['World of Warcraft', 'D&D: World of Warcraft (2026)', 'Arcana Unleashed (2026)', 'D&D Beyond Drops (Sept. 2026)', 'D&D Beyond Drops (Oct. 2026)', 'D&D Beyond Drops: June 2026', 'Eberron', 'Netheril\'s Fall'].map(g.cpLivre),
     ['D&D: World of Warcraft (2026)', 'D&D: World of Warcraft (2026)', 'Arcana Unleashed', 'D&D Beyond Drops: September 2026', 'D&D Beyond Drops: October 2026', 'D&D Beyond Drops: June 2026', 'Eberron: Forge of the Artificer', 'Netheril\'s Fall'],
     'compendium : un seul nom par livre');
  eq([g.cpSlug("Melf's Acid Arrow"), g.cpSlug('Féasach Ünder'), g.cpSlug('')], ['melf-s-acid-arrow', 'feasach-under', 'x'], 'compendium : identifiants d URL');
  eq([g.cpLireAncre('#bestiaire/adult-red-dragon'), g.cpLireAncre('#zzz/x'), g.cpLireAncre('')], [{ onglet: 'bestiaire', id: 'adult-red-dragon' }, { onglet: 'sorts', id: 'x' }, { onglet: 'sorts', id: '' }], 'compendium : lecture de l ancre');
  eq(g.cpIncantation({ castingTime: '1 minute or R' }), '1 minute', 'compendium : rituel affiché à part');
  const sorts = g.fichesSorts([
    { name: 'Fireball', level: 3, school: 'Evocation', classes: ['Sorcerer', 'Wizard'], castingTime: 'Action', desc: 'x' },
    { name: 'Alarm', level: 1, school: 'Abjuration', classes: ['Ranger', 'Wizard'], castingTime: '1 minute or R', desc: 'x' },
    { name: 'Fel Fire', level: 0, school: 'Evocation', classes: ['Warlock'], source: 'World of Warcraft', desc: 'x' },
    { name: 'Fireball', level: 3, school: 'Evocation', desc: 'maison', _perso: 'correction', _mj: 'dm', _joueurs: false }]);
  eq(sorts.map(f => f.id), ['alarm', 'fel-fire', 'fireball', 'fireball-2'], 'compendium : identifiants uniques dans un onglet');
  eq([sorts[0].badge, sorts[1].badge, sorts[1].livre, sorts[0].livre], ['1', 'C', 'D&D: World of Warcraft (2026)', "Player's Handbook (2024)"], 'compendium : niveau et livre (nom de livre unifié)');
  ok(sorts[3].perso && sorts[3].cache && sorts[3].livre === 'Revu par le MJ (dm)', 'compendium : entrée maison marquée, cachée aux joueurs');
  eq(g.cpFiltrer(sorts, 'sorts', { q: 'fire', niveau: '3' }).map(f => f.id), ['fireball', 'fireball-2'], 'compendium : recherche + niveau');
  eq(g.cpFiltrer(sorts, 'sorts', { classe: 'Wizard' }).length, 2, 'compendium : filtre de classe');
  eq(g.cpFiltrer(sorts, 'sorts', { livre: 'D&D: World of Warcraft (2026)' }).map(f => f.nom), ['Fel Fire'], 'compendium : filtre de livre');
  eq(g.cpFiltrer(sorts, 'sorts', { q: 'FÏRE ball' }).length, 2, 'compendium : recherche sans casse ni accents, mots dans le désordre');
  eq(g.cpLivres(sorts)[0], ["Player's Handbook (2024)", 2], 'compendium : livres du plus fourni au moins fourni');
  eq(g.cpLivres(sorts).pop()[0], 'Revu par le MJ (dm)', 'compendium : entrées maison en dernier');
  eq(g.cpComptes({ sorts, dons: [] }, 'fire'), { sorts: 3, dons: 0 }, 'compendium : compte par onglet');
  const fam = g.cpRegrouperVariantes([
    { name: 'Flame Tongue Longsword', weapon: { name: 'Longsword' }, rarity: 'Rare' },
    { name: 'Flame Tongue Scimitar', weapon: { name: 'Scimitar' }, rarity: 'Rare' },
    { name: 'Bag of Holding' }]);
  eq(fam.map(o => o.name + ':' + (o.variantes || []).join('/')).sort(), ['Bag of Holding:', 'Flame Tongue:Longsword/Scimitar'], 'compendium : variantes regroupées');
  const R = g.cpRegles();
  const cl = g.fichesClasses(R);
  eq(cl.filter(f => !f.sousClasse).length, Object.keys(R.CLASS_DATA).length, 'compendium : toutes les classes');
  eq(cl.filter(f => f.sousClasse).length, Object.values(R.SUBCLASS_DATA).reduce((s, o) => s + Object.keys(o).length, 0), 'compendium : toutes les sous-classes');
  eq([cl.find(f => f.nom === 'Artificer').livre, cl.find(f => f.nom === 'Battle Smith').livre, cl.find(f => f.nom === 'Reanimator').livre, cl.find(f => f.nom === 'Psion').livre],
     ['Eberron: Forge of the Artificer', 'Eberron: Forge of the Artificer', 'Ravenloft: The Horrors Within (2026)', 'Unearthed Arcana'], 'compendium : livres des classes');
  const berserk = g.cpDetail(cl.find(f => f.nom === 'Path of the Berserker'), R);
  ok(/Frenzy/.test(berserk) && /cp-ct-feat sous/.test(berserk) && /href="#classes\/barbarian"/.test(berserk), 'compendium : sous-classe avec sa table et le lien vers sa classe');
  const toutes = [g.fichesEspeces(R), g.fichesHistoriques(R), g.fichesOptions(R)];
  eq(toutes.map(l => l.length), [Object.keys(R.SPECIES_DATA).length, Object.keys(R.BACKGROUND_DATA).length, Object.keys(R.INVOCATIONS).length + Object.keys(R.MANOEUVRES).length + R.FEATURE_CHOICES.Metamagic.options.length], 'compendium : espèces, historiques, options');
  ok(toutes.flat().every(f => g.cpDetail(f, R).length > 150), 'compendium : chaque règle a une fiche');
  ok(/href="#dons\/magic-initiate"/.test(g.cpDetail(toutes[1].find(f => f.nom === 'Acolyte'), R)), 'compendium : historique → son don');
  /* Livres des dons : tous ceux qu'a ajoutés le livre Arcana Unleashed le disent. */
  const AU_DONS = ['Arcane Artist', 'Arcane Eloquence', 'Arcane Infiltrator', 'Arcane Omens', 'Arcane Overload', 'Arcane Safeguard', 'Arcane Undertaker',
    'Familiar Friend', 'Portal Jumper', 'Transmuted Anatomy', 'Abjuration Adept', 'Conjuration Adept', 'Divination Adept', 'Enchantment Adept',
    'Evocation Adept', 'Illusion Adept', 'Necromancy Adept', 'Transmutation Adept', 'Elemental Familiar', 'Otherworldly Familiar',
    'Soothing Familiar', 'Warlike Familiar', 'Magic Connoisseur', 'Spell Resistant', 'Spell Subterfuge'];
  AU_DONS.forEach(d => eq(R.livreSource(d), 'Arcana Unleashed (2026)', d + ' : livre indiqué'));
  ok(['Alert', 'Tough', 'Sentinel', 'War Caster'].every(d => R.livreSource(d) === ''), 'dons du PHB : aucun livre à signaler');
  ok(/'monsters-faerun-heroes\.json',\s*'Forgotten Realms: Heroes of Faerûn'/.test(staged('js/monsters.js')) && /'monsters-faerun-adventures\.json',\s*'Forgotten Realms: Adventures in Faerûn'/.test(staged('js/monsters.js')),
     'bestiaire : les deux livres de Faerûn séparés');
  const P2 = staged('compendium.html');
  ok(['js/rules-2024.js', 'js/monsters.js', 'js/compendium-perso.js', 'js/compendium-page.js'].every(s => P2.includes('src="' + s + '"')) && P2.indexOf('compendium-page.js') > P2.indexOf('compendium-perso.js'), 'compendium : scripts chargés dans l ordre');
  ok(staged('js/components.js').includes('compendium.html') && ['compendium.html', 'css/compendium.css', 'js/compendium-page.js'].every(f => staged('service-worker.js').includes("'" + f + "'")), 'compendium : dans le menu et le cache');
}

/* ══════════ Page Campagne + Bastions ══════════ */
{
  const P = staged('js/campagne.js'), B = staged('js/bastions.js'), K = staged('js/calendrier-kaleysur.js');
  // Calendrier de Kaleysur : mêmes tables que calendrier.html
  const k = new Function(K + '; return { KAL_MOIS, KAL_SEMAINE, KAL_LUNES, KAL_JOURS_AN, kalMois, kalDepuis, kalDetail, kalFormat, kalAjouter, kalEcart, kalRelatif, kalPhase, kalNomPhase };')();
  const Cal = staged('calendrier.html');
  const moisCal = [...extract(Cal, 'const MONTHS').matchAll(/name: '([^']+)',\s*days: (\d+)/g)].map(m => m[1] + ':' + m[2]);
  eq(k.KAL_MOIS.map(m => m.nom + ':' + m.jours), moisCal, 'calendrier : mêmes mois et durées que calendrier.html');
  eq(k.KAL_SEMAINE, [...extract(Cal, 'const WEEK_DAYS').matchAll(/name: '([^']+)'/g)].map(m => m[1]), 'calendrier : mêmes jours de semaine');
  eq(k.KAL_LUNES.map(l => l.cycle), [...extract(Cal, 'const MOONS').matchAll(/cycle: (\d+)/g)].map(m => +m[1]), 'calendrier : mêmes cycles lunaires');
  eq(k.KAL_JOURS_AN, 333, 'calendrier : 333 jours');
  eq([k.kalFormat(1, 3), k.kalFormat(42, 3), k.kalFormat(190, 3), k.kalFormat(333, 3)], ['1 Réolta — An 3 EdT', '1 Togail — An 3 EdT', '3 Soillse — An 3 EdT', '39 Sealbh — An 3 EdT'], 'calendrier : format (Zénith = 3 Soillse)');
  eq(k.kalAjouter(330, 3, 7), { jour: 4, annee: 4 }, 'calendrier : +7 jours passe à l année suivante');
  eq(k.kalAjouter(2, 4, -3), { jour: 332, annee: 3 }, 'calendrier : −3 jours revient à l année d avant');
  eq(k.kalEcart({ jour: 330, annee: 3 }, { jour: 4, annee: 4 }), 7, 'calendrier : écart entre deux années');
  eq(k.kalDepuis(1, 50), 78, 'calendrier : quantième borné au mois (Togail a 37 jours)');
  eq(k.kalDetail(10, 1).semaine, 'Precia', 'calendrier : semaine de 9 jours');
  eq([k.kalRelatif(0), k.kalRelatif(3), k.kalRelatif(-2)], ["aujourd'hui", 'dans 3 jours', 'il y a 2 jours'], 'calendrier : dates relatives');
  const b = new Function(B + '; return { BASTION_SPECIALES, bastionNbSpeciales, bastionSpecialesPour, bastionEvenement, bastionResumeTour, BASTION_ESPACES };')();
  const BR = staged('js/bastions-regles.js');
  const t = new Function(BR + B + `; return { BASTION_SPECIALES, BASTION_LIVRE_BASE, BASTION_FICHES, BASTION_ESPACES, BASTION_ORDRES, BASTION_ORDRES_TEXTE, BASTION_EVENEMENTS, BASTION_EVENEMENTS_TEXTE,
    BASTION_TRESORS, BASTION_HANTISES, BASTION_PLANS, bastionOptions, bastionCapacite, bastionJetOrdre, bastionDetailEvenement, bastionPreparerTour, bastionAppliquerTour, bastionTirerHantise, bastionTirerEvenement };`)();
  eq([b.BASTION_SPECIALES.length, b.BASTION_SPECIALES.filter(f => f.livre === t.BASTION_LIVRE_BASE).length], [64, 29], 'bastion : 64 installations spéciales, dont les 29 du DMG');
  eq(new Set(b.BASTION_SPECIALES.map(f => f.nom)).size, 64, 'bastion : pas de doublon');
  eq(Object.keys(t.BASTION_FICHES).sort(), b.BASTION_SPECIALES.map(f => f.nom).sort(), 'bastion : une fiche par installation, sans fiche orpheline');
  b.BASTION_SPECIALES.forEach(f => {
    const r = t.BASTION_FICHES[f.nom];
    ok([5, 9, 13, 17].includes(f.niveau) && f.espace in b.BASTION_ESPACES && t.BASTION_ORDRES.includes(f.ordre) && f.employes > 0, 'bastion : données de ' + f.nom);
    ok((r.o || []).length > 0 && r.o.every(o => o[0] && typeof o[1] === 'number' && o[2] && o[3]), 'bastion : ordres de ' + f.nom);
    ok(!r.a || (r.a[0] in b.BASTION_ESPACES && r.a[1] > 0), 'bastion : agrandissement de ' + f.nom);
    ok(!r.c || ((r.c.n2 || r.c.n) > 0 && r.c.o.length >= r.c.n), 'bastion : choix de ' + f.nom);
  });
  ok(t.BASTION_EVENEMENTS.every(([, n]) => t.BASTION_EVENEMENTS_TEXTE[n]) && t.BASTION_ORDRES.every(o => t.BASTION_ORDRES_TEXTE[o]), 'bastion : chaque événement et chaque ordre expliqué');
  eq([t.BASTION_TRESORS.at(-1)[0], t.BASTION_HANTISES.at(-1)[0], t.BASTION_PLANS.length], [100, 100, 25], 'bastion : tables complètes jusqu à 100');
  // Des truques : chaque valeur est le resultat voulu / faces
  const pipe = (...l) => () => { const [v, faces] = l.shift(); return (v - 0.5) / faces; };
  const caserne = { id: 'c', type: 'Barrack', proprietaire: 'a', ordre: '' }, armurerie = { id: 'm', type: 'Armory', proprietaire: 'a', ordre: '', garnie: true };
  const att = (x, ...d) => t.bastionDetailEvenement('Attack', 52, { siennes: x.speciales, ...x, bastion: x }, pipe(...d));
  eq(att({ defenseurs: 5, speciales: [caserne] }, [1, 6], [2, 6], [1, 6], [4, 6], [5, 6], [6, 6]).pertes, 2, 'attaque : 6d6, un mort par 1');
  const a8 = att({ defenseurs: 5, enceinte: true, speciales: [caserne, armurerie] }, [1, 8], [2, 8], [3, 8], [8, 8]);
  eq([a8.pertes, a8.vide], [1, ['m']], 'attaque : 4d8 avec mur complet et armurerie garnie, stock épuisé');
  eq(att({ defenseurs: 0, speciales: [caserne] }, [1, 1]).ferme, 'c', 'attaque sans défenseur : une installation ferme');
  eq(att({ defenseurs: 1, speciales: [] }, [1, 6], [1, 6], [1, 6], [1, 6], [1, 6], [1, 6]).pertes, 1, 'attaque : jamais plus de morts que de défenseurs');
  eq(t.bastionAppliquerTour.length, 2, 'bastion : appliquer un tour');
  // Un tour complet : recrutement borne, armurerie, travail long
  const bas = { tour: 3, defenseurs: 10, journal: [], speciales: [
    { ...caserne, ordre: 'Recruit', option: t.BASTION_FICHES.Barrack.o.find(o => o[4] && o[4].fait === 'recruter')[0] },
    { ...armurerie, garnie: false, ordre: 'Trade', option: t.BASTION_FICHES.Armory.o[0][0] },
    { id: 'th', type: 'Theater', proprietaire: 'a', ordre: 'Empower', option: t.BASTION_FICHES.Theater.o[0][0] }] };
  const avant = JSON.stringify(bas), prep = t.bastionPreparerTour(bas, ['a']);
  eq(JSON.stringify(bas), avant, 'bastion : préparer un tour ne change rien');
  t.bastionAppliquerTour(bas, JSON.parse(JSON.stringify(prep)));
  eq([bas.tour, bas.defenseurs, bas.speciales[1].garnie, bas.speciales.map(s => s.ordre)], [4, 12, true, ['', '', '']], 'bastion : 2 recrues seulement (12 places), armurerie garnie, ordres remis à zéro');
  eq(bas.speciales[2].encours.fin, 3 + Math.ceil(t.BASTION_FICHES.Theater.o[0][1] / 7), 'bastion : un travail de plus de 7 jours continue');
  eq(t.bastionPreparerTour({ ...bas, speciales: [{ ...bas.speciales[2], ordre: 'Empower' }] }, ['a'])[0].ordres.length, 0, 'bastion : pas de nouvel ordre pendant un travail');
  // Vieilles donnees : ordre sans option, sans les nouveaux champs
  const vieux = { tour: 1, defenseurs: 2, speciales: [{ id: 'x', type: 'Smithy', proprietaire: 'a', ordre: 'Craft', notes: 'n' }] };
  eq(t.bastionAppliquerTour(vieux, t.bastionPreparerTour(vieux, ['a'])).a, ['Smithy → Craft'], 'bastion : un ordre noté avant cette version passe encore');
  eq(t.bastionPreparerTour({ hantises: false, speciales: [{ id: 'x', type: 'Spirit Vault', proprietaire: 'a' }] }, ['a'])[0].hantise, null, 'bastion : pas de hantise sans l option');
  eq(t.bastionTirerHantise({ siennes: [] }, pipe([2, 6])), null, 'hantise : seulement sur un 1');
  ok(Array.from({ length: 300 }, () => t.bastionTirerEvenement({ siennes: [] }, Math.random, 'Extraordinary Opportunity')).every(e => e.nom !== 'Extraordinary Opportunity' && e.texte && !/undefined|NaN|\{or\}/.test(e.texte)), 'événements : tous ont un texte complet, l occasion acceptée ne revient pas');
  ok(/bastions-regles\.js[\s\S]*bastions\.js/.test(staged('bastion.html')) && /'js\/bastions-regles\.js'/.test(staged('service-worker.js')), 'bastion : règles chargées avant le moteur et dans le cache');
  eq([4, 5, 8, 9, 12, 13, 16, 17, 20].map(b.bastionNbSpeciales), [0, 2, 2, 4, 4, 5, 5, 6, 6], 'bastion : installations par niveau (2/4/5/6)');
  eq(b.bastionSpecialesPour(9).filter(f => f.livre === t.BASTION_LIVRE_BASE).length, 19, 'bastion : 19 installations du DMG au niveau 9');
  ok(b.bastionSpecialesPour(5).every(f => f.niveau === 5), 'bastion : niveau 5, seulement les installations de niveau 5');
  eq([1, 50, 51, 55, 56, 72, 76, 91, 98, 99, 100].map(b.bastionEvenement),
     ['All Is Well', 'All Is Well', 'Attack', 'Attack', 'Criminal Hireling', 'Friendly Visitors', 'Guest', 'Refugees', 'Request for Aid', 'Treasure', 'Treasure'], 'bastion : table d événements d100');
  eq([b.BASTION_ESPACES.Cramped.cases, b.BASTION_ESPACES.Roomy.cases, b.BASTION_ESPACES.Vast.cases], [4, 16, 36], 'bastion : surfaces');
  const sp = [{ type: 'Smithy', proprietaire: 'a::1', ordre: 'Craft' }, { type: 'Garden', proprietaire: 'a::1', ordre: '' }, { type: 'Library', proprietaire: 'b::2', ordre: '' }];
  eq(b.bastionResumeTour(sp, ['a::1', 'b::2']).map(x => [x.proprietaire, x.maintain, x.ordres.length]), [['a::1', false, 1], ['b::2', true, 0]], 'bastion : sans ordre, Maintain pour tout son bastion');
  // Fonctions pures de la page
  const js = P.replace(/demarrer\(\);\s*$/, '');
  ok(js.length > 1000 && /demarrer\(\);\s*$/.test(P), 'campagne : code commun trouvé');
  const g = new Function('localStorage', 'document', 'ic', 'bastionNbSpeciales',
    K + js + '; return { idPartage, partageNormal, campagnesVisibles, peutEcrire, infoMembre, DROITS_DEFAUT, LISTES, etat, estDatee };')(
    { getItem: () => null }, { addEventListener() {}, getElementById: () => null }, () => '', b.bastionNbSpeciales);
  // Dates à suivre : à venir d abord (le plus proche), puis le passé (le plus récent)
  g.etat.partage = g.partageNormal({ date: { jour: 100, annee: 2 } });
  const dts = [{ titre: 'passé loin', jour: 10, annee: 2 }, { titre: 'bientôt', jour: 103, annee: 2 }, { titre: 'hier', jour: 99, annee: 2 }, { titre: 'an prochain', jour: 5, annee: 3 }, { titre: 'sans date' }];
  eq(dts.slice().sort(g.LISTES.dates.ordre).map(e => e.titre), ['bientôt', 'an prochain', 'sans date', 'hier', 'passé loin'], 'campagne : tri des dates');
  const jr = [{ titre: 'a', jour: 5, annee: 2, cree: 1 }, { titre: 'b', jour: 50, annee: 2, cree: 2 }, { titre: 'c', date: 'texte libre', cree: 3 }];
  eq(jr.slice().sort(g.LISTES.journal.ordre).map(e => e.titre), ['b', 'a', 'c'], 'campagne : journal du plus récent en jeu au plus ancien');
  ok(g.LISTES.dates.sous(dts[1]).includes('dans 3 jours') && g.LISTES.dates.sous(dts[2]).includes('hier'), 'campagne : date relative à la date en jeu');
  eq(g.partageNormal({ date: { jour: 'x' } }).date, null, 'campagne : date invalide ignorée');
  eq(g.idPartage('dm', 'c1'), '__campagne__dm__c1', 'campagne : ligne partagée à part');
  const n = g.partageNormal({ droits: { pnj: 'mj' } });
  ok(Array.isArray(n.journal) && Array.isArray(n.bastion.speciales) && n.bastion.tour === 0, 'campagne : données complétées');
  eq([n.droits.pnj, n.droits.journal, n.droits.resume], ['mj', 'tous', 'mj'], 'campagne : droits par défaut, réglage du MJ gardé');
  const lignes = [
    { username: 'dm', campagnes: { liste: { c1: { nom: 'Ombres', membres: ['alek::x', 'lune::y'] }, c2: { nom: 'Autre', membres: ['zed::z'] } } } },
    { username: 'mj2', campagnes: { liste: { c3: { nom: 'Mers', membres: ['alek::w'] } } } }];
  eq(g.campagnesVisibles(lignes, 'alek', '').map(c => c.mj + '/' + c.id + ':' + c.role).sort(), ['dm/c1:joueur', 'mj2/c3:joueur'],
     'campagne : un joueur voit les campagnes où il a un personnage');
  eq(g.campagnesVisibles(lignes, 'alek', '').length, 2, 'campagne : deux campagnes pour alek');
  eq(g.campagnesVisibles(lignes, '', 'dm').map(c => c.id + ':' + c.role).sort(), ['c1:mj', 'c2:mj'], 'campagne : le MJ voit ses campagnes');
  eq(g.campagnesVisibles(lignes, 'alekx', '').length, 0, 'campagne : préfixe de nom sans collision');
  const camp = { role: 'joueur' };
  ok(g.peutEcrire(camp, n, 'journal') && !g.peutEcrire(camp, n, 'pnj') && !g.peutEcrire(camp, n, 'resume'), 'campagne : droits du joueur selon la section');
  ok(g.peutEcrire({ role: 'mj' }, n, 'pnj'), 'campagne : le MJ écrit partout');
  const m = g.infoMembre('alek::x', { alek: { x: { name: 'Ambroise', character: { classes: [{ classe: 'Paladin', niveau: 4 }, { classe: 'Warlock', niveau: 1 }] } } } });
  eq([m.nom, m.niveau, m.classes], ['Ambroise', 5, 'Paladin 4 / Warlock 1'], 'campagne : membre lu sur sa fiche');
  ok(/&data->>_rev=\$\{cond\}/.test(P), 'campagne : écriture conditionnée à la révision');
  ok(/\(enSaisie \|\| etat\.edition\) && !etat\.forcer/.test(P), 'campagne : pas de rendu sous une saisie ou un formulaire ouvert');
  ok(staged('js/components.js').includes('campagne.html') && /'campagne\.html'/.test(staged('service-worker.js')) && /'js\/bastions\.js'/.test(staged('service-worker.js')), 'campagne : dans le menu et le cache');
  ok(/startsWith\('__'\)/.test(extract(staged('joueurs.html'), 'async function renderAdminPanel') || staged('joueurs.html')), 'admin : les lignes partagées ne sont pas des joueurs');
}

/* ══════════ Tables de classe 2024 ══════════ */
{
  const R2 = staged('js/rules-2024.js');
  const g = new Function(R2 + ';return {tableClasse, CLASS_TABLE_COLS, CLASS_RESOURCES, INVOCATIONS_PAR_NIVEAU, CLASS_DATA};')();
  const t = g.tableClasse('Barbarian');
  eq(t.cols, ['Level', 'Proficiency Bonus', 'Features', 'Rages', 'Rage Damage', 'Weapon Mastery'], 'table Barbare : colonnes');
  eq(t.rows[8].slice(0, 2).concat(t.rows[8].slice(3)), [9, '+4', 4, '+3', 3], 'table Barbare : niveau 9');
  const w = g.tableClasse('Wizard');
  eq(w.rows[19].slice(3), [5, 25, 4, 3, 3, 3, 3, 2, 2, 1, 1], 'table Magicien : niveau 20 (sorts et emplacements officiels)');
  ok(w.rows[0][2].some(f => f.name === 'Ritual Adept'), 'table Magicien : Ritual Adept au niveau 1');
  const wl = g.tableClasse('Warlock');
  eq(wl.cols.slice(-4), ['Cantrips', 'Prepared Spells', 'Spell Slots', 'Slot Level'], 'table Occultiste : colonnes de pacte');
  eq(wl.rows[10].slice(3), [7, 4, 11, 3, 5], 'table Occultiste : niveau 11');
  ok(wl.rows[8][2].some(f => f.name === 'Contact Patron'), 'table Occultiste : Contact Patron au niveau 9');
  eq(g.tableClasse('Paladin').cols.includes('Cantrips'), false, 'table Paladin : pas de colonne de sorts mineurs');
  const ek = g.tableClasse('Fighter', 'Eldritch Knight');
  ok(ek.cols.includes('Cantrips') && ek.cols.includes('4th') && !ek.cols.includes('5th'), 'table Eldritch Knight : colonnes de tiers lanceur');
  ok(ek.rows[2][2].some(f => f.sous), 'table : les capacites de sous-classe s ajoutent');
  eq(g.tableClasse('Monk').rows[0].slice(3), ['1d6', '—', '—'], 'table Moine : niveau 1');
  // Les colonnes de ressources restent d accord avec les compteurs de la fiche
  const res = { Barbarian: 'Rages', Cleric: 'Channel Divinity', Druid: 'Wild Shape', Fighter: 'Second Wind', Monk: 'Focus Points', Paladin: 'Channel Divinity', Sorcerer: 'Sorcery Points' };
  for (const [cls, nom] of Object.entries(res)) {
    const col = g.CLASS_TABLE_COLS[cls][nom === 'Channel Divinity' ? 'Channel Divinity' : nom];
    const fiche = Array.from({ length: 20 }, (_, i) => (g.CLASS_RESOURCES[cls](i + 1, { cha: 14, classes: [] }).find(x => x.name === nom) || {}).max || '');
    eq(col.map(v => v === '' ? '' : v), fiche, `table ${cls} : ${nom} = compteur de la fiche`);
  }
  eq(g.CLASS_TABLE_COLS.Warlock['Eldritch Invocations'], g.INVOCATIONS_PAR_NIVEAU, 'table Occultiste : invocations = INVOCATIONS_PAR_NIVEAU');
  for (const cls of Object.keys(g.CLASS_DATA)) ok(g.tableClasse(cls).rows.length === 20, `table ${cls} : 20 niveaux`);
  const Jt = staged('joueurs.html');
  ok(/aide:\s+\(\) => \{ renderClassTables\(\); \}/.test(Jt) && Jt.includes('id="class-tables"'), 'table : section dans l onglet Reference');
}

/* ══════════ Demande d'initiative MJ → joueurs ══════════ */
{
  const D = staged('dm.html'), Jx = staged('joueurs.html');
  eval(extract(D, 'function reponseInitiative(c, id)'));
  eval(extract(Jx, 'function demandesInitEnAttente(data, maintenant)'));
  const t0 = 1700000000000;
  eq(reponseInitiative({ demandeInit: { id: 'a', ts: t0 } }, 'a'), null, 'initiative : pas encore de reponse');
  eq(reponseInitiative({ demandeInit: { id: 'a', ts: t0, total: 17 } }, 'a'), 17, 'initiative : reponse lue');
  eq(reponseInitiative({ demandeInit: { id: 'a', ts: t0, total: 0 } }, 'a'), 0, 'initiative : un total de 0 compte');
  eq(reponseInitiative({ demandeInit: { id: 'a', ts: t0, total: 12 } }, 'b'), null, 'initiative : reponse a une ancienne demande ignoree');
  const data = { characters: {
    x: { name: 'Ambroise', character: { demandeInit: { id: 'a', ts: t0 } } },
    y: { name: 'Lune', character: { demandeInit: { id: 'a', ts: t0, total: 9 } } },
    z: { name: 'Vieux', character: { demandeInit: { id: 'o', ts: t0 - 2 * 3600000 } } },
    w: { name: 'Rien', character: {} } } };
  eq(demandesInitEnAttente(data, t0 + 60000).map(x => x.nom), ['Ambroise'], 'initiative : seule la demande ouverte et recente attend');
  eq(demandesInitEnAttente(data, t0 + 3600001).length, 0, 'initiative : une demande de plus d une heure est perimee');
  ok(/getElementById\('init-roll-all'\)[\s\S]{0,200}demanderInitiatives\(initState\.combatants\)/.test(D), 'initiative : « Lancer tous » envoie la demande');
  ok(/enumerateOpenCombatants\(true, existing\);[\s\S]{0,80}demanderInitiatives\(added\)/.test(D), 'initiative : « Nouveaux » aussi');
  ok(/getElementById\('init-clear'\)[\s\S]{0,120}annulerDemandesInitiative/.test(D), 'initiative : « Effacer » retire les demandes');
  ok(/reponseInitiative\(c, ct\.attente\)/.test(D), 'initiative : les chips lisent la reponse');
  ok((Jx.match(/verifierDemandesInit\(\)/g) || []).length >= 3, 'initiative : la fiche verifie la demande a la synchro, au retour de veille et au chargement');
}

/* ══════════ dm.html ══════════ */
{
  const D = staged('dm.html');
  eval([
    extract(D, 'const DM_SKILLS'),
    extract(D, 'const DM_SAVES'),
    extract(D, 'function dmMod(score)'),
    extract(D, 'function dmFmt(n)'),
    extract(D, 'function dmSansArmure(c)'),
    extract(D, 'function dmModsDe(c, cible)'),
    extract(D, 'function dmClassesTexte(c)'),
    extract(D, 'function dmCalc(c)'),
  ].join('\n'));

  /* Bilan de decembre : le MJ voit les modificateurs et les objets. */
  {
    const avecCape = { niveau: 5, dex: 14, sag: 12, ca: 16, initiative: 2, saveDex: true,
      modsObjets: [{ cible: 'ac', val: 1 }, { cible: 'all_sv', val: 1 }], mods: [{ on: true, cible: 'init', val: '1' }] };
    const k = dmCalc(avecCape);
    eq(k.ac, 17, 'MJ : CA avec le Cloak of Protection');
    eq(k.save({ key: 'saveDex', attr: 'dex' }).val, 2 + 3 + 1, 'MJ : sauvegarde avec l objet');
    eq(k.init, 3, 'MJ : initiative avec les mods');
    eq(dmCalc({ niveau: 5, ca: 12, modsObjets: [{ cible: 'ac', val: 2, sansArmure: true }], armorConfig: { mode: 'heavy' } }).ac, 12, 'MJ : Bracers en armure lourde, rien');
    eq(dmClassesTexte({ classes: [{ classe: 'Fighter', niveau: 3 }, { classe: 'Wizard', niveau: 2 }] }), 'Fighter 3 / Wizard 2', 'MJ : toutes les classes');
  }
  {
    const PACTE_OCCULTISTE = new Function(extract(D, 'const PACTE_OCCULTISTE') + ' return PACTE_OCCULTISTE;')();
    eval(extract(D, 'function reposLongCommun(c)'));
    const c = { nbDeVieUtilises: 4, desVieUtilises: { 10: 4 }, exhaustion: 2, concentration: 'Bless', conditions: ['Concentrating', 'Poisoned'] };
    reposLongCommun(c);
    eq([c.nbDeVieUtilises, c.exhaustion, c.concentration, c.conditions], [0, 1, '', ['Poisoned']], 'MJ : repos long rend les des de vie, un epuisement, finit la concentration');
    eq([PACTE_OCCULTISTE[1], PACTE_OCCULTISTE[4], PACTE_OCCULTISTE[10], PACTE_OCCULTISTE[16]], [[2, 1], [2, 3], [3, 5], [4, 5]], 'MJ : magie de pacte 2024');
    ok(/c\.emplacementsUtilises\[niv\] = Math\.max\(0, \(parseInt\(c\.emplacementsUtilises\[niv\]\) \|\| 0\) - rendus\);/.test(D)
       && /const rendus = c\.pacteUtilises !== undefined \? Math\.min\(nb, parseInt\(c\.pacteUtilises\) \|\| 0\) : nb;/.test(D),
       'MJ : repos court, seuls les emplacements de pacte (comptes par la fiche en multiclasse)');
    ok(/const r = applyDamageWithTemp\(\{ hp: avant, temp: c\.pvTemp \}, -delta\);/.test(D), 'MJ : les PV temporaires absorbent les degats du panneau');
    ok((D.match(/suivreInconscience\(c, (avant|pvAvant)\);/g) || []).length >= 3, 'MJ : la regle des 0 PV suit panneau, actions de groupe et tiroir');
    ok(/function trierCombattants\(\)/.test(D) && (D.match(/trierCombattants\(\);/g) || []).length >= 5, 'MJ : ajouter un combattant garde le tour');
    ok(/initState\.round = 1;\s+initState\.currentIdx = initState\.combatants\.length \? 0 : -1;/.test(D), 'MJ : Lancer tous demarre un combat neuf');
    ok(!/saveLocalState/.test(D), 'MJ : les actions de groupe sur les monstres sont enregistrees');
    ok(/const slot = persoRepresentatif\(p\)\[1\];/.test(D), 'MJ : le butin va au personnage de la campagne affichee');
    ok(/async function changerVueTiroir\(changer\)/.test(D) && (D.match(/changerVueTiroir\(\(\) =>/g) || []).length === 3, 'MJ : changer de vue dans le tiroir enregistre d abord');
    ok(/data-field="species"/.test(D) && /data-field="historique"/.test(D) && /data-field="traits"/.test(D) && !/data-field="race"/.test(D), 'MJ : champs du tiroir branches sur ceux de la fiche');
    ok(/if \(Array\.isArray\(_chatRooms\) && !_chatRooms\.includes\(salon\)\) return;/.test(D), 'MJ : non-lus seulement pour les salons affiches');
    ok(/#player-drawer\.open, \.modal-overlay\.open, #but-overlay\.open'\)\) return;/.test(D), 'MJ : pas de tour suivant derriere une fenetre');
  }

  // Rogue niv 5 : DEX 16, SAG 13, expertise Perception, prof Discrétion, save DEX
  const rogue = { niveau: 5, for: 8, dex: 16, con: 14, int: 13, sag: 13, cha: 10,
                  saveDex: true, perception: 2, discret: 1 };
  const dc = dmCalc(rogue);
  eq(dc.pb, 3, 'dmCalc PB niv5');
  eq(dc.passivePerc, 17, 'dmCalc perception passive (10 + mod SAG 1 + expertise 6)');
  eq(dc.save({ key: 'saveDex', attr: 'dex' }), { prof: true, val: 6 }, 'dmCalc save DEX maîtrisé');
  eq(dc.save({ key: 'saveFor', attr: 'for' }), { prof: false, val: -1 }, 'dmCalc save FOR');
  const stealth = dc.profSkills.find(x => x.sk.key === 'discret');
  eq(stealth && stealth.val, 6, 'dmCalc Stealth +6');
  const perc = dc.profSkills.find(x => x.sk.key === 'perception');
  eq(perc && perc.prof, 2, 'dmCalc Perception expertise');


  /* ── Le pointeur de tour survit au retrait d'un combattant ── */
  {
    eval(extract(D, 'function indiceApresRetrait(avant, apres, currentIdx)'));
    const A = { id:'A' }, B = { id:'B' }, Cc = { id:'C' }, Dd = { id:'D' };
    const ordre = [A, B, Cc, Dd];
    const sans = (x) => ordre.filter(c => c !== x);

    /* Supprimer une creature deja passee : le tour reste a C. L'ancien code
       gardait l'indice 2, qui designait alors D — C perdait son tour. */
    eq(indiceApresRetrait(ordre, sans(A), 2), 1, 'retrait de A pendant le tour de C : C garde la main');
    /* Supprimer une creature qui n'a pas encore joue : le tour ne bouge pas. */
    eq(indiceApresRetrait(ordre, sans(Dd), 2), 2, 'retrait de D pendant le tour de C : C garde la main');
    /* Supprimer l'actif lui-meme : la main passe a celui qui le suivait. */
    eq(indiceApresRetrait(ordre, sans(B), 1), 1, 'retrait de B pendant son tour : la main passe a C');
    /* L'actif etait le dernier : on se place sur le nouveau dernier, et
       « Tour suivant » bouclera en comptant le round. */
    eq(indiceApresRetrait(ordre, sans(Dd), 3), 2, 'retrait du dernier pendant son tour : on reste en fin de round');
    /* Plus personne. */
    eq(indiceApresRetrait([A], [], 0), -1, 'liste videe : aucun tour');
    /* Combat pas encore commence. */
    eq(indiceApresRetrait(ordre, sans(A), -1), -1, 'avant le premier tour : toujours aucun tour');

    /* Le rechargement retire les joueurs : meme calcul. Aria > B > Bram > C > D,
       tour de C (indice 3). L'ancien code sauvegardait 3, hors de la liste
       restante B > C > D. */
    const Aria = { id:'Aria', type:'player' }, Bram = { id:'Bram', type:'player' };
    const B2 = { id:'B', type:'monster' }, C2 = { id:'C', type:'monster' }, D2 = { id:'D', type:'monster' };
    const avant = [Aria, B2, Bram, C2, D2];
    const restants = avant.filter(c => c.type !== 'player');
    eq(indiceApresRetrait(avant, restants, 3), 1, 'rechargement pendant le tour de C : C garde la main');
    /* Pendant le tour d'un joueur : la main passe au monstre qui le suivait. */
    eq(indiceApresRetrait(avant, restants, 2), 1, 'rechargement pendant le tour de Bram : la main passe a C');

    /* Les deux chemins passent bien par la fonction. */
    const rm = D.slice(D.indexOf('function removeInitCombatant(key)'), D.indexOf('function removeInitCombatant(key)') + 400);
    ok(/indiceApresRetrait\(/.test(rm), 'la suppression recalcule le tour');
    ok(/saveDmState\(\)/.test(rm), 'la suppression est sauvegardee');
    const sv = D.slice(D.indexOf('function saveDmState'), D.indexOf('function restoreDmState'));
    ok(/indiceApresRetrait\(initState\.combatants, restants/.test(sv), 'la sauvegarde recalcule le tour');
    ok(/type !== 'player'/.test(sv), 'les joueurs restent hors de la sauvegarde (choix du 20 mai)');

    /* Corriger une initiative ne deplace pas le tour sur le combattant corrige. */
    const ch = D.slice(D.indexOf(".init-chip-inp').addEventListener('change'"),
                       D.indexOf(".init-chip-inp').addEventListener('change'") + 900);
    ok(/const curId = initState\.combatants\[initState\.currentIdx\]\?\.id;/.test(ch),
       'saisie d initiative : l actif est memorise avant le tri');
    ok(!/findIndex\(x => x\.id === ct\.id\)/.test(ch),
       'saisie d initiative : le tour ne saute plus sur le combattant corrige');
  }

  /* ── Espace n'avance que d'un tour ── */
  {
    /* Deux ecouteurs traitaient Espace : un appui faisait sauter un combattant.
       Seul celui de l'initiative, qui a ses garde-fous, doit le traiter. */
    const ecouteurs = D.split("document.addEventListener('keydown'").slice(1)
      .map(b => b.slice(0, 900))
      .filter(b => /e\.key === ' '/.test(b) && /init-next/.test(b));
    eq(ecouteurs.length, 1, 'un seul ecouteur fait avancer le tour sur Espace');
    ok(/initState\.open/.test(ecouteurs[0] || ''), 'et c est celui qui verifie que l initiative est ouverte');
  }

  /* ── Les conditions du MJ ── */
  {
    /* Un const declare dans un eval direct ne fuit pas : on le fait renvoyer. */
    const ALL_CONDITIONS = new Function(extract(D, 'const ALL_CONDITIONS') + ' return ALL_CONDITIONS;')();
    const desc = D.slice(D.indexOf('const CONDITION_DESC'), D.indexOf('};', D.indexOf('const CONDITION_DESC')));
    const decrites = (desc.match(/'([A-Z][a-zA-Z]+)'\s*:/g) || []).map(x => x.replace(/[':\s]/g, ''));
    ok(decrites.length >= 15, 'CONDITION_DESC lue : ' + decrites.length + ' conditions');
    /* Toute condition decrite est dans le menu, sauf Exhaustion qui va par
       niveaux. Paralyzed et Petrified manquaient : Hold Person et Flesh to
       Stone ne pouvaient pas se noter sur un monstre. */
    decrites.filter(c => c !== 'Exhaustion').forEach(c =>
      ok(ALL_CONDITIONS.includes(c), 'menu des conditions du MJ : ' + c));
    ALL_CONDITIONS.forEach(c => ok(decrites.includes(c), c + ' : a une description'));
    eq(new Set(ALL_CONDITIONS).size, ALL_CONDITIONS.length, 'aucune condition en double');
  }

  /* ── Les ressources de classe sur le panneau joueur ── */
  {
    /* Le panneau lisait c.ressources et r.actuel, que la fiche n'ecrit jamais.
       Le repos long testait r.recharge === 'long', une cle qui n'existe pas. */
    /* Sur le code seul : les commentaires citent les anciens noms pour
       expliquer le correctif, ils ne doivent pas faire echouer le test. */
    const code = D.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
    ok(!/c\.ressources/.test(code), 'plus aucune lecture de c.ressources');
    ok(!/\.actuel\b/.test(code), 'plus aucune lecture de r.actuel');
    ok(!/r\.recharge === 'long'/.test(code), 'le repos long ne teste plus une cle inexistante');
    ok(/c\.resources\.map\(\(r,ri\)/.test(D), 'le panneau parcourt c.resources');
    const pips = D.slice(D.indexOf(".res-pip').forEach"), D.indexOf(".res-pip').forEach") + 700);
    ok(/res\.used = \(pi < cur\) \? pi : pi \+ 1;/.test(pips), 'clic sur une case : meme geste que la fiche');
  }


  /* ── Le tiroir « Fiches » n'ecrase plus la fiche avec des valeurs perimees ── */
  {
    /* La sauvegarde relisait TOUS les champs du formulaire. Le temps reel
       remplace l'objet du joueur sans redessiner le tiroir : corriger un seul
       champ renvoyait les PV de l'ouverture et effacait les degats subis
       depuis. Le scenario a ete rejoue dans la page reelle avant correction.
       Ces assertions portent sur la forme du code, le DOM n'etant pas
       disponible ici. */
    const debut = D.indexOf('async function commitDrawerSave()');
    const cds = D.slice(debut, D.indexOf('\n}\n', debut));
    ok(debut !== -1, 'commitDrawerSave existe');
    ok(/\[data-field\]\[data-modifie\]/.test(cds), 'fiche : seuls les champs modifies sont ecrits');
    ok(/\[data-inv-currency\]\[data-modifie\]/.test(cds), 'bourse : seules les pieces modifiees sont ecrites');
    ok(/\[data-inv-k\]\[data-modifie\]/.test(cds), 'inventaire : seuls les champs modifies sont ecrits');
    ok(!/querySelectorAll\('\[data-field\]'\)\.forEach/.test(cds),
       'fiche : plus de relecture de tous les champs');
    /* Chaque ligne d'inventaire verifie que l'objet est toujours celui affiche :
       sinon une suppression faite par le joueur decalait toutes les lignes. */
    ok(/row\.dataset\.invNom/.test(cds), 'inventaire : la ligne verifie l identite de son objet');
    ok(/decale = true/.test(cds), 'inventaire : une ligne decalee est refusee, pas ecrite');
    ok(/delete el\.dataset\.modifie/.test(cds), 'apres ecriture, les champs redeviennent neutres');
    /* L'avertissement doit rester visible : place avant le statut, il etait
       recouvert aussitot par « Sauvegarde ✓ ». */
    const iStatut = cds.indexOf("dot.className = 'save-dot saved'");
    const iNote = cds.indexOf('showDrawerNote(');
    ok(iStatut !== -1 && iNote > iStatut, 'l avertissement de ligne refusee vient apres le statut');

    /* Les lignes portent le nom de leur objet. */
    ok(/<tr data-inv-row="\$\{i\}" data-inv-nom="\$\{esc\(it\.name\|\|''\)\}">/.test(D),
       'chaque ligne d inventaire porte l identite de son objet');
    /* Une quantite 0 reste 0. */
    ok(/data-inv-k="qty" value="\$\{it\.qty \?\? 1\}"/.test(D), 'une quantite 0 s affiche 0, pas 1');

    /* Ajouter / Supprimer agissent sur l'objet relu, et la suppression verifie
       la ligne. */
    const del = D.slice(D.indexOf("body.querySelectorAll('[data-del-inv]')"), D.indexOf("body.querySelectorAll('[data-del-inv]')") + 900);
    ok(/drawerSlotFrais\(\)/.test(del), 'supprimer : sur l objet relu');
    ok(/dataset\.invNom/.test(del), 'supprimer : la ligne doit toujours designer le meme objet');
    const add = D.slice(D.indexOf("getElementById('ds-btn-add-item')"), D.indexOf("getElementById('ds-btn-add-item')") + 500);
    ok(/drawerSlotFrais\(\)/.test(add), 'ajouter : sur l objet relu');

    /* Les trois saisies marquent ce qu'elles touchent. */
    eq((D.match(/el\.dataset\.modifie = '1'; scheduleDrawerSave\(\);/g) || []).length, 5,
       'les cinq ecouteurs de saisie marquent le champ touche');

    /* Le temps reel redessine le tiroir ouvert sur ce joueur, sauf saisie en cours. */
    const rt = D.slice(D.indexOf("table: 'players'"), D.indexOf("table: 'players'") + 4200);
    /* La condition exacte, suivie du redessin : chercher la seule sous-chaine
       laissait passer un « false && » glisse devant (controle negatif). */
    ok(/if \(row\.username === _drawerPlayer\s*\n\s*&& document\.getElementById\('player-drawer'\)[\s\S]{0,500}if \(!enCours\) renderDrawerBody\(\);/.test(rt),
       'temps reel : le tiroir ouvert sur ce joueur suit sa fiche');
    ok(/querySelector\('\[data-modifie\]'\)/.test(rt), 'temps reel : pas de redessin pendant une saisie du MJ');
  }

  /* ── Sur telephone, la barre du MJ tient dans l ecran ── */
  {
    /* Sur une seule ligne, la moitie des boutons etaient hors de l ecran a
       400 px (Groupe, Butin, Fiches, ↺, Deco.). Mesure dans la page avant et
       apres, a 320, 360, 400 et 1024 px. */
    const i = D.indexOf('@media(max-width:900px){\n  :root{--dm-nav-h:104px;}');
    ok(i !== -1, 'telephone : un bloc ≤900px reserve deux lignes a la barre');
    const m = D.slice(i, i + 400);
    ok(/#dm-nav\{height:auto;[^}]*flex-wrap:wrap/.test(m), 'telephone : la barre passe a la ligne');
    /* Apres le bloc ≤768px, qui reimposerait sinon son remplissage. */
    ok(i > D.indexOf('Petite tablette / phablet'), 'le bloc telephone vient apres le bloc ≤768px');
    const js = D.slice(D.indexOf('(function suivreHauteurNav()'), D.indexOf('(function suivreHauteurNav()') + 1400);
    ok(/matchMedia\('\(max-width:1500px\)'\)/.test(js), '--dm-nav-h suit la barre tant qu elle peut passer sur deux lignes');
    /* Sur ordinateur la barre est dimensionnee par --nav-h : la faire suivre sa
       propre hauteur bouclerait. Et a 0 px la barre est cachee avant la
       connexion : on ne l ecrit pas. */
    ok(/telephone\.matches && nav\.offsetHeight > 0/.test(js), 'une barre cachee (0 px) n impose pas sa hauteur');
    ok(/removeProperty\('--dm-nav-h'\)/.test(js), 'hors telephone, la valeur du CSS revient');
    /* Bilan 2 : ecran du MJ qui suit les joueurs, saisies gardees, non-lus. */
    ok(/event: '\*',/.test(D) && /if \(sigAvant !== signature\(row\.data\)\) \{\s+renderSidebar\(\);\s+renderChatRoomTabs\(\);/.test(D), 'MJ : nouveau personnage, renommage, montee et inscription redessinent la barre');
    ok(/if \(--_envoisEnCours\[username\] <= 0\) delete _envoisEnCours\[username\];/.test(D), 'MJ : envois simultanes comptes');
    ok(/if \(saisie && document\.getElementById\('panel-' \+ k\)\?\.contains\(ae\)\) _rendusDiffs\.panneaux\.add\(k\);/.test(D), 'MJ : le rafraichissement de secours garde la saisie');
    ok(/const barreCachee = window\.innerWidth <= 900/.test(D) && /menu\.classList\.toggle\('a-non-lus', total > 0\)/.test(D), 'MJ : non-lus comptes et visibles barre fermee');
    ok(/_pendingSaves\[u\] = true;\s+clearTimeout\(saveTimers\[u\]\);\s+saveTimers\[u\] = setTimeout\(\(\) => _commitPlayerSave\(u\), 4000\);/.test(D), 'MJ : un echec du tiroir est reessaye');
    ok(/const dc = 8 \+ pb \+ statMod \+ dmModsDe\(c, 'sort_dc'\);/.test(D), 'MJ : DD de sorts du tiroir avec les modificateurs');
    ok(/persosVisibles\(p\)\.some\(\(\[, sl\]\) => \(sl\?\.name \|\| ''\)\.toLowerCase\(\)\.includes\(q\)\)/.test(D), 'MJ : recherche par nom de personnage');
    ok(/Vitesse \(ft\)/.test(D) && !/Or legacy/.test(D), 'MJ : tiroir en pieds, sans or fantome');
    /* Bilan 2 : focus limite au grand ecran, chat au-dessus de la bulle. */
    ok(/@media\(min-width:901px\)\{\s+body\.focus-mode #dm-sidebar\{display:none;\}/.test(D) && /document\.body\.classList\.remove\('focus-mode'\);/.test(D), 'MJ : Focus limite au grand ecran, retire a la rotation');
    const Jc = staged('joueurs.html');
    ok(/#chat-panel \{ bottom: calc\(68px \+ 46px \+ 8px/.test(Jc) && /if \(_chatOpen\) loadRooms\(\);\s+\/\*[\s\S]{0,220}\*\/\s+else showRoomList\(\);/.test(Jc), 'chat telephone : panneau au-dessus de la bulle, fermer par la bulle revient a la liste');
    /* --nav-h est la hauteur de la barre du wiki (style.css) : la redefinir ici
       etirait cette barre sur telephone, et elle cachait la 1re ligne du MJ. */
    ok(!/--nav-h\s*:/.test(D) && !/setProperty\('--nav-h'/.test(D), 'le MJ ne redefinit pas --nav-h (barre du wiki)');
  }

  /* -- Actions de groupe : degats avec PV temporaires, soins, sauvegardes -- */
  eval([
    extract(D, 'function applyDamageWithTemp(cible, degats)'),
    extract(D, 'function applyHealing(cible, soin)'),
    extract(D, 'function rollGroupSave(cibles, dc)'),
  ].join('\n'));

  // Les PV temporaires absorbent en premier (regle 2024)
  eq(applyDamageWithTemp({ hp:30, temp:0 }, 12), { hp:18, temp:0, absorbe:0, applique:12 },
     'degats sans PV temporaires');
  eq(applyDamageWithTemp({ hp:30, temp:15 }, 12), { hp:30, temp:3, absorbe:12, applique:0 },
     'PV temporaires absorbent tout');
  eq(applyDamageWithTemp({ hp:30, temp:5 }, 12), { hp:23, temp:0, absorbe:5, applique:7 },
     'absorption partielle');
  eq(applyDamageWithTemp({ hp:5, temp:0 }, 50), { hp:0, temp:0, absorbe:0, applique:50 },
     'les PV ne passent jamais sous zero');
  eq(applyDamageWithTemp({ hp:30, temp:5 }, 0), { hp:30, temp:5, absorbe:0, applique:0 },
     'degats nuls : rien ne bouge');
  eq(applyDamageWithTemp({ hp:30, temp:0 }, -5), { hp:30, temp:0, absorbe:0, applique:0 },
     'degats negatifs ignores');

  /* Suites des degats sur un joueur (panneau et groupe) : jets de mort,
     mort instantanee, concentration. */
  {
    eval(extract(D, 'function suitesDegatsJoueur(c, avant, degats, r)'));
    const coup = (c, avant, d) => { const r = applyDamageWithTemp({ hp: avant, temp: c.pvTemp }, d); return [suitesDegatsJoueur(c, avant, d, r), r]; };
    let c = { pvMax: 20, mortEchecs: 1 };
    coup(c, 0, 4);
    eq(c.mortEchecs, 2, 'MJ : degats a 0 PV, un echec');
    c = { pvMax: 20, mortEchecs: 0, pvTemp: 5 };
    coup(c, 0, 4);
    eq(c.mortEchecs, 0, 'MJ : a 0 PV, des degats absorbes par les PV temporaires ne donnent pas d echec');
    c = { pvMax: 20, mortEchecs: 0 };
    const [m1] = coup(c, 8, 30);
    eq([c.mortEchecs, /mort instantan/.test(m1.join())], [3, true], 'MJ : 8 PV, 30 degats sur 20 max : mort instantanee');
    c = { pvMax: 20, mortEchecs: 0 };
    coup(c, 8, 27);
    eq(c.mortEchecs, 0, 'MJ : excedent 19 sur 20 max : pas de mort instantanee');
    c = { pvMax: 20, concentration: 'Hold Person', conditions: ['Concentrating', 'Poisoned'] };
    const [m2] = coup(c, 8, 12);
    eq([c.concentration, c.conditions, /concentration rompue/.test(m2.join())], ['', ['Poisoned'], true], 'MJ : tomber a 0 PV met fin a la concentration');
    c = { pvMax: 40, concentration: 'Bless', conditions: ['Concentrating'], pvTemp: 10 };
    const [m3] = coup(c, 30, 8);
    ok(/DD 10/.test(m3.join()) && c.concentration === 'Bless', 'MJ : degats absorbes par les PV temporaires : jet de concentration quand meme');
    c = { pvMax: 40, concentration: 'Bless', conditions: ['Concentrating'] };
    ok(/DD 15/.test(coup(c, 40, 31)[0].join()), 'MJ : 31 degats, DD 15');
    ok(/const suites = t\.char \? suitesDegatsJoueur\(t\.char, t\.hp, n, r\) : \[\];/.test(D)
       && /const suites = t\.char && degats > 0 \? suitesDegatsJoueur\(t\.char, t\.hp, degats, res\) : \[\];/.test(D),
       'MJ : les degats de groupe ont les memes suites');
    ok(/if \(!add && cond === 'Concentrating'\) c\.concentration = '';/.test(D)
       && /if \(!add && cond === 'Concentrating' && kind === 'p'\) cible\.concentration = '';/.test(D),
       'MJ : retirer Concentrating met fin au sort maintenu');
    /* Le repos long du panneau citait charName, qui n existe que dans
       renderPlayerPanel : ReferenceError, rien ne se passait. */
    const ev = extract(D, 'function attachPlayerPanelEvents(panel, key, username, charId)');
    ok(!/\$\{charName\}/.test(ev) && /const nomPerso = allPlayers\.find/.test(ev), 'MJ : le repos long du panneau ne cite plus une variable absente');
  }

  // Soins plafonnes au maximum
  eq(applyHealing({ hp:20, hpMax:30 }, 25), { hp:30, rendu:10 }, 'soin plafonne au maximum');
  eq(applyHealing({ hp:10, hpMax:30 }, 8), { hp:18, rendu:8 }, 'soin normal');
  eq(applyHealing({ hp:30, hpMax:30 }, 10), { hp:30, rendu:0 }, 'deja au maximum');
  eq(applyHealing({ hp:0, hpMax:30 }, 5), { hp:5, rendu:5 }, 'un personnage a terre remonte');

  // Sauvegardes de groupe
  {
    const res = rollGroupSave([{ id:'a', label:'Thorin', mod:5 }, { id:'b', label:'Elara', mod:-1 }], 15);
    eq(res.length, 2, 'un resultat par cible');
    ok(res.every(r => r.total === r.de + r.mod), 'total = de + modificateur');
    ok(res.every(r => r.de >= 1 && r.de <= 20), 'le de reste dans ses bornes');
    ok(res.every(r => r.reussi === (r.total >= 15)), 'reussite evaluee sur le DD');
    eq(rollGroupSave([], 15), [], 'aucune cible');
    eq(rollGroupSave(null, 15), [], 'cibles absentes');
    // Un DD de 1 est toujours reussi, un DD de 30 avec mod 0 jamais
    ok(rollGroupSave([{ id:'x', mod:0 }], 1)[0].reussi, 'DD 1 toujours reussi');
    ok(!rollGroupSave([{ id:'x', mod:0 }], 30)[0].reussi, 'DD 30 sans modificateur : impossible');

    /* Bilan 2 : echecs automatiques, epuisement, bonus des monstres. */
    const fns = new Function(extract(D, 'function dmMalusEpuisement(c)') + extract(D, 'function echecAutoSauvegarde(conditions, attr)') + '; return [dmMalusEpuisement, echecAutoSauvegarde];')();
    const [malus, echecAuto] = fns;
    ok(!rollGroupSave([{ id:'x', mod:0, echecAuto:true }], 1)[0].reussi, 'echec automatique : rate meme au DD 1');
    eq([echecAuto(['Paralyzed'], 'dex'), echecAuto(['Stunned'], 'for'), echecAuto(['Paralyzed'], 'sag'), echecAuto(['Poisoned'], 'dex')], [true, true, false, false], 'echec auto : FOR et DEX, conditions qui neutralisent');
    eq([malus({ exhaustion: 2 }), malus({ exhaustion: 9 }), malus({})], [4, 10, 0], 'epuisement : −2 par niveau');
    ok(/fiche\.saves\?\.\[parts\[1\]\] \?\? fiche\.mods\?\.\[parts\[1\]\]/.test(D), 'sauvegardes de groupe : bonus du bestiaire pour les monstres');
    ok(/initVal: rollInit\(dmCalc\(c\)\.init - dmMalusEpuisement\(c\)\)/.test(D), 'initiative du MJ : l epuisement compte');
    /* Combat : morts sans tour, corbeille confirmee, rencontres et campagnes. */
    ok(/function combattantHorsJeu\(cb\)/.test(D) && /while \(combattantHorsJeu\(initState\.combatants\[next\]\)/.test(D), 'initiative : les monstres a 0 PV n ont plus de tour');
    ok(/if \(\(blesse \|\| enCombat\) && !confirm\(/.test(D), 'corbeille d un monstre blesse ou en combat : confirmation');
    ok(/\.\.\.\(e\.statKey \? \{ statKey: e\.statKey \} : \{\}\)/.test(D) && /Object\.values\(encounters \|\| \{\}\)\.flatMap/.test(D), 'rencontre : la fiche du bestiaire suit et n est pas purgee');
    ok(/if \(!persoVisible\(u, cid\)\) \{ closePanel\(k\); removeInitCombatant\(k\); \}/.test(D), 'changer de campagne : panneaux fermes, absents retires de l initiative');
  }

  // Multiclasse + Jack of All Trades
  eq(dmCalc({ classes: [{ niveau: 3 }, { niveau: 2 }] }).totalLevel, 5, 'dmCalc niveau total multiclasse');
  const bard = dmCalc({ niveau: 4, dex: 10, jackOfAllTrades: true });
  eq(bard.skill({ key: 'acrobaties', attr: 'dex' }).val, 1, 'dmCalc Jack of All Trades (demi-PB)');

  eq(dmFmt(3), '+3', 'dmFmt positif');
  eq(dmFmt(-1), '-1', 'dmFmt négatif');
  eq(dmMod(14), 2, 'dmMod');
}

/* ══════════ js/monsters.js — bestiaire ══════════ */
{
  /* Le module est une IIFE sur window : on l'exécute avec un faux global pour
     récupérer l'API publique, plutôt que d'extraire fonction par fonction. */
  const src = staged('js/monsters.js');
  const faux = {};
  new Function('window', src)(faux);
  const B = faux.Bestiaire;

  ok(!!B, 'Bestiaire exposé');

  // Facteur de puissance : fractions, valeurs, libellés
  eq(B.crValue('1/2'), 0.5, 'FP 1/2 en valeur');
  eq(B.crValue('1/8'), 0.125, 'FP 1/8 en valeur');
  eq(B.crValue(7), 7, 'FP numérique inchangé');
  eq(B.crValue(null), 0, 'FP absent = 0');
  eq(B.crLabel(0.25), '1/4', 'FP 0,25 affiché en fraction');
  eq(B.crLabel(12), '12', 'FP entier affiché tel quel');

  // Bonus de maîtrise : +2 jusqu'à FP 4, puis +1 tous les 4 FP
  eq(B.pbFromCr(0), 2, 'PB au FP 0');
  eq(B.pbFromCr(4), 2, 'PB au FP 4');
  eq(B.pbFromCr(5), 3, 'PB au FP 5');
  eq(B.pbFromCr(8), 3, 'PB au FP 8');
  eq(B.pbFromCr(9), 4, 'PB au FP 9');
  eq(B.pbFromCr(17), 6, 'PB au FP 17');
  eq(B.pbFromCr(21), 7, 'PB au FP 21');
  eq(B.pbFromCr('1/2'), 2, 'PB au FP fractionnaire');

  // Expérience
  eq(B.xpFromCr('1/4'), 50, 'PX au FP 1/4');
  eq(B.xpFromCr(10), 5900, 'PX au FP 10');
  eq(B.xpFromCr(30), 155000, 'PX au FP 30');
  eq(B.xpFromCr(99), 0, 'FP hors table : pas de PX inventés');

  // Moyenne des dés de vie
  eq(B.avgHitDice('20d10 + 40'), 150, 'PV moyens 20d10+40');
  eq(B.avgHitDice('6d6+6'), 27, 'PV moyens 6d6+6');
  eq(B.avgHitDice('2d6'), 7, 'PV moyens 2d6');
  eq(B.avgHitDice('4d8 - 4'), 14, 'PV moyens avec bonus négatif');
  eq(B.avgHitDice(''), 0, 'dés de vie absents');
  eq(B.avgHitDice('nawak'), 0, 'dés de vie illisibles');

  eq(B.mod(21), 5, 'modificateur de 21');
  eq(B.mod(9), -1, 'modificateur de 9');

  /* Normalisation — schéma local (champs à plat, valeurs en texte) */
  const local = {
    name: 'Sbire', size: 'Small', type: 'Humanoid', subtype: 'Halfling',
    alignment: 'Neutral Evil', armor_class: 13, armor_desc: 'studded leather',
    hit_points: 27, hit_dice: '6d6+6', speed: { walk: '40 ft.' },
    strength: 10, dexterity: 15, constitution: 12,
    intelligence: 12, wisdom: 10, charisma: 14,
    saving_throws: { dexterity: '+4' }, skills: { stealth: '+5' },
    damage_resistances: ['poison'], damage_immunities: [], condition_immunities: [],
    senses: 'passive Perception 12', languages: 'Common', challenge_rating: '1/2', cr: 0.5,
    special_abilities: [{ name: 'Hustle', desc: 'Bonus Action.' }],
    actions: [{ name: 'Shortsword', desc: '+4, 5 (1d6+2).' }],
    bonus_actions: [{ name: 'Hustle', desc: 'Move.' }]
  };
  const n1 = B.normaliser(local, 'Eberron');
  eq(n1.name, 'Sbire', 'nom conservé');
  eq(n1.source, 'Eberron', 'source du supplément');
  eq(n1.ac, 13, 'CA locale');
  eq(n1.hp, 27, 'PV locaux');
  eq(n1.speed.walk, 40, 'vitesse « 40 ft. » convertie en nombre');
  eq(n1.scores.dex, 15, 'score de DEX à plat');
  eq(n1.mods.dex, 2, 'modificateur calculé faute de source');
  eq(n1.saves.dex, 4, 'sauvegarde « +4 » convertie');
  eq(n1.skills.stealth, 5, 'compétence convertie');
  eq(n1.sens.pp, 12, 'Perception passive extraite du texte');
  eq(n1.resistances, ['poison'], 'résistances locales');
  eq(n1.pb, 2, 'PB déduit du FP');
  eq(n1.xp, 100, 'PX déduits du FP');
  eq(n1.traits.length, 1, 'special_abilities lus comme traits');
  eq(n1.actions.length, 1, 'actions locales');
  eq(n1.bonusActions.length, 1, 'actions bonus locales');
  eq(n1.reactions, [], 'réactions absentes');

  /* Normalisation — schéma API v2 (objets imbriqués, valeurs numériques) */
  const api = {
    key: 'srd-2024_truc', name: 'Truc',
    size: { name: 'Large' }, type: { name: 'Aberration' }, alignment: 'lawful evil',
    challenge_rating: 10, armor_class: 17, armor_detail: 'natural armor',
    hit_points: 150, hit_dice: '20d10 + 40', speed: { walk: 10, swim: 40, unit: 'feet' },
    ability_scores: { strength: 21, dexterity: 9, constitution: 15, intelligence: 18, wisdom: 15, charisma: 18 },
    modifiers: { strength: 5, dexterity: -1, constitution: 2, intelligence: 4, wisdom: 2, charisma: 4 },
    saving_throws: { strength: 5, dexterity: 3, constitution: 6, intelligence: 8, wisdom: 6, charisma: 4 },
    skill_bonuses: { history: 12, perception: 10 },
    resistances_and_immunities: { damage_immunities_display: 'psychic', damage_resistances: [], condition_immunities: [], damage_vulnerabilities: [] },
    darkvision_range: 120, passive_perception: 20,
    languages: { as_string: 'Deep Speech' }, initiative_bonus: 7,
    traits: [{ name: 'Amphibious', desc: 'Respire.' }],
    actions: [
      { name: 'Multiattack', desc: 'Trois attaques.', action_type: 'ACTION', order_in_statblock: 1 },
      { name: 'Lash', desc: 'Réaction légendaire.', action_type: 'LEGENDARY_ACTION', order_in_statblock: 2 },
      { name: 'Esquive', desc: 'Réaction.', action_type: 'REACTION', order_in_statblock: 3 }
    ]
  };
  const n2 = B.normaliser(api, 'SRD 2024');
  eq(n2.size, 'Large', 'taille désimbriquée');
  eq(n2.type, 'Aberration', 'type désimbriqué');
  eq(n2.speed.swim, 40, 'vitesse de nage');
  eq(n2.mods.for, 5, 'modificateur fourni par l API');
  /* L'API donne les six sauvegardes ; seules celles qui dépassent le
     modificateur sont des maîtrises. */
  eq(n2.saves.for, undefined, 'FOR non maîtrisée : écartée');
  eq(n2.saves.int, 8, 'INT maîtrisée : conservée');
  eq(Object.keys(n2.saves).length, 4, 'quatre sauvegardes maîtrisées');
  eq(n2.immunites, ['psychic'], 'immunités lues depuis le champ d affichage');
  eq(n2.sens.pp, 20, 'Perception passive de l API');
  ok(n2.sens.texte.includes('darkvision 120'), 'portée de vision dans le noir présente');
  ok(n2.sens.texte.includes('passive Perception 20'), 'Perception passive dans le texte des sens');
  eq(n2.initiative, 7, 'initiative fournie par l API');
  eq(n2.actions.length, 1, 'seules les ACTION dans actions');
  eq(n2.legendaires.length, 1, 'actions légendaires triées à part');
  eq(n2.reactions.length, 1, 'réactions triées à part');
  eq(n2.traits.length, 1, 'traits v2');
  eq(B.normaliser(null), null, 'entrée nulle refusée');
  eq(B.normaliser({}), null, 'entrée sans nom refusée');

  /* Tranches de FP du filtre */
  ok(B.dansTrancheCr(0, '0'), 'FP 0 dans la tranche 0');
  ok(!B.dansTrancheCr(1, '0'), 'FP 1 hors de la tranche « moins de 1 »');
  ok(B.dansTrancheCr('1/2', '0'), 'FP 1/2 dans la tranche « moins de 1 »');
  ok(!B.dansTrancheCr('1/2', '5'), 'FP 1/2 hors de la tranche 1-5');
  ok(B.dansTrancheCr(5, '5'), 'FP 5 borne haute incluse');
  ok(!B.dansTrancheCr(6, '5'), 'FP 6 hors tranche 1-5');
  ok(B.dansTrancheCr(10, '10'), 'FP 10 dans 6-10');
  ok(B.dansTrancheCr(25, '21'), 'FP 25 dans 21+');
  ok(B.dansTrancheCr(3, ''), 'filtre vide : tout passe');

  /* Recherche */
  const catalogue = [n1, n2];
  eq(B.filtrer(catalogue, { q: 'sbi' }).length, 1, 'recherche par nom');
  eq(B.filtrer(catalogue, { q: 'aberration' }).length, 1, 'recherche par type');
  eq(B.filtrer(catalogue, { q: 'zzz' }).length, 0, 'recherche sans résultat');
  eq(B.filtrer(catalogue, { type: 'Humanoid' }).length, 1, 'filtre de type');
  eq(B.filtrer(catalogue, { cr: '10' }).length, 1, 'filtre de FP');
  eq(B.filtrer(catalogue, {}).length, 2, 'aucun filtre');
  eq(B.filtrer(null, {}), [], 'liste absente');

  /* Tri : FP croissant puis nom */
  const tri = B.trier([{ name: 'B', cr: 5 }, { name: 'A', cr: 5 }, { name: 'C', cr: 1 }]);
  eq(tri.map(m => m.name), ['C', 'A', 'B'], 'tri par FP puis par nom');

  eq(B.typesConnus(catalogue), ['Aberration', 'Humanoid'], 'types du catalogue');

  /* Rendu : la fiche doit contenir les repères que le MJ cherche */
  const html = B.ficheHtml(n2);
  ok(html.includes('CA</b> 17'), 'fiche : CA');
  ok(html.includes('150'), 'fiche : PV');
  ok(html.includes('FP</b> 10'), 'fiche : FP');
  ok(html.includes('Actions légendaires'), 'fiche : section légendaire');
  ok(html.includes('Amphibious'), 'fiche : trait');
  eq(B.ficheHtml(null), '', 'fiche vide sans monstre');

  /* Échappement : un nom hostile ne doit pas produire de balise */
  const mechant = B.normaliser({ name: '<img src=x onerror=alert(1)>', armor_class: 1, hit_points: 1 }, 'x');
  ok(!B.ficheHtml(mechant).includes('<img'), 'fiche : nom échappé');

  eq(B.vitesseTexte({ walk: 30, fly: 60 }), '30 ft, vol 60 ft', 'vitesses en texte');
  eq(B.vitesseTexte({}), '—', 'aucune vitesse');

  /* Monster Manual 2024 hors SRD : fiches abrégées (nom, CA, PV, initiative,
     FP, page). Les PV relus doivent tomber sur la moyenne des dés. */
  ok(src.includes("'monsters-mm2024.json'"), 'bestiaire : fichier MM 2024 déclaré');
  const mm = JSON.parse(staged('monsters-mm2024.json'));
  eq(mm.length, 171, 'MM 2024 : 171 créatures hors SRD');
  eq(new Set(mm.map(m => m.name)).size, mm.length, 'MM 2024 : pas de doublon');
  const XPS = new Set([0, 0.125, 0.25, 0.5, ...Array.from({ length: 30 }, (_, i) => i + 1)]);
  mm.forEach(m => {
    ok(m.partielle === true && Number.isInteger(m.page) && m.page > 0, `MM 2024 ${m.name} : abrégée, avec page`);
    ok(Number.isInteger(m.armor_class) && m.armor_class >= 5 && m.armor_class <= 25, `MM 2024 ${m.name} : CA`);
    ok(Number.isInteger(m.initiative_bonus), `MM 2024 ${m.name} : initiative`);
    ok(XPS.has(m.cr) && B.crLabel(m.cr) === m.challenge_rating, `MM 2024 ${m.name} : FP`);
    eq(B.avgHitDice(m.hit_dice), m.hit_points, `MM 2024 ${m.name} : PV = moyenne des dés`);
    ok(!('actions' in m) && !('strength' in m), `MM 2024 ${m.name} : rien d'autre que l'essentiel`);
  });
  ['monsters-arcana-unleashed.json', 'monsters-eberron.json', 'monsters-faerun-heroes.json',
   'monsters-faerun-adventures.json'].forEach(f => {
    const noms = new Set(JSON.parse(staged(f)).map(m => m.name.toLowerCase()));
    ok(!mm.some(m => noms.has(m.name.toLowerCase())), `MM 2024 : aucun homonyme dans ${f}`);
  });

  const beh = B.normaliser(mm.find(m => m.name === 'Beholder'), 'Monster Manual 2024');
  ok(beh.partielle && beh.page === 36, 'MM 2024 : la fiche normalisée garde son statut et sa page');
  eq(beh.initiative, 12, 'MM 2024 : initiative lue');
  eq(beh.xp, 10000, 'MM 2024 : PX depuis le FP');
  const hBeh = B.ficheHtml(beh);
  ok(hBeh.includes('<b>CA</b> 18') && hBeh.includes('190') && hBeh.includes('<b>Initiative</b> +12'), 'fiche abrégée : CA, PV, initiative');
  ok(hBeh.includes('p. 36'), 'fiche abrégée : renvoie à la page du livre');
  ok(!hBeh.includes('mst-abils') && !hBeh.includes('Sauvegardes'), 'fiche abrégée : pas de caractéristiques inventées');

  const Dm = staged('dm.html');
  ok(Dm.includes('else if (fiche && !fiche.partielle)'), 'jets de groupe : une fiche abrégée lance sans modificateur');
  ok(staged('js/compendium.js').includes('if (trouve && !trouve.partielle) return trouve;'),
     'compagnons : une fiche abrégée ne remplace pas la fiche complète de l API');
  ok(staged('service-worker.js').includes("'monsters-mm2024.json'"), 'service worker : MM 2024 en précache');
}

/* ══════════ Compendium maison (js/compendium-perso.js) ══════════ */
{
  const fauxB = {};
  new Function('window', staged('js/monsters.js'))(fauxB);
  const B = fauxB.Bestiaire;
  const faux = {};
  new Function('window', staged('js/compendium-perso.js'))(faux);
  const P = faux.CompendiumPerso;
  ok(!!P, 'compendium maison : module exposé');
  eq(P.ONGLETS.join(','), 'monsters,equipment,spells,feats', 'compendium maison : quatre onglets');

  /* Stock : un objet par identifiant, jamais un tableau. */
  const cp = {};
  const T0 = Date.UTC(2026, 0, 1);
  const idG = P.poser(cp, 'monsters', { name: 'Goblin', armor_class: 16, hit_points: 9 }, T0);
  const idB = P.poser(cp, 'monsters', { name: 'Bog Hag', armor_class: 14, hit_points: 60 }, T0 + 1);
  ok(idG !== idB && cp.monsters[idG] && cp.monsters[idB], 'compendium maison : deux identifiants distincts');
  ok(!Array.isArray(cp.monsters), 'compendium maison : un objet par identifiant (fusion du DM screen entrée par entrée)');
  eq(cp.monsters[idG]._joueurs, false, 'compendium maison : un monstre est caché des joueurs par défaut');
  P.poser(cp, 'spells', { name: 'Zap', level: 1 }, T0);
  eq(P.entrees(cp, 'spells')[0]._joueurs, true, 'compendium maison : un sort est visible par défaut');
  eq(P.entrees(cp, 'monsters').map(e => e.name).join(','), 'Bog Hag,Goblin', 'compendium maison : entrées triées par nom');
  eq(P.entrees(cp, 'monsters', { joueur: true }).length, 0, 'compendium maison : les joueurs ne voient pas les entrées cachées');
  ok(P.doublon(cp, 'monsters', ' goblin ', 'autre') && !P.doublon(cp, 'monsters', 'Goblin', idG), 'compendium maison : doublon par nom, sauf soi-même');
  P.poser(cp, 'monsters', Object.assign({}, cp.monsters[idG], { hit_points: 12 }), T0 + 5);
  eq(Object.keys(cp.monsters).length, 2, 'compendium maison : réenregistrer garde le même identifiant');
  eq(cp.monsters[idG].hit_points, 12, 'compendium maison : la modification est prise');
  ok(P.retirer(cp, 'monsters', idB) && !cp.monsters[idB], 'compendium maison : suppression');
  let err = ''; try { P.poser(cp, 'monsters', { name: '  ' }); } catch (e) { err = e.message; }
  ok(/nom/.test(err), 'compendium maison : un nom est obligatoire');
  eq(Object.keys(P.stock({ monsters: [1, 2] }).monsters).length, 0, 'compendium maison : un tableau corrompu est ignoré');

  /* Fusion : un ajout en plus, une correction à la place de l'officielle. */
  const off = [{ name: 'Goblin', hit_points: 7 }, { name: 'Orc', hit_points: 15 }];
  const fus = P.fusionner(off, [{ name: 'goblin', hit_points: 12 }, { name: 'Swamp Thing', hit_points: 30 }]);
  eq(fus.length, 3, 'fusion : un ajout, une correction, rien de doublé');
  eq(fus.filter(e => e.name.toLowerCase() === 'goblin').length, 1, 'fusion : la correction remplace l officielle');
  eq(fus.find(e => e.name.toLowerCase() === 'goblin').hit_points, 12, 'fusion : la version du MJ gagne');
  eq(fus.find(e => e.name === 'goblin')._perso, 'correction', 'fusion : correction marquée');
  eq(fus.find(e => e.name === 'Swamp Thing')._perso, 'ajout', 'fusion : ajout marqué');
  ok(!('_perso' in fus.find(e => e.name === 'Orc')), 'fusion : l officielle reste intacte');
  eq(off[0].hit_points, 7, 'fusion : la liste officielle n est pas modifiée');
  eq(P.sourcePour({ _perso: 'ajout', _mj: 'dm' }), 'Homebrew (dm)', 'source : homebrew');
  eq(P.sourcePour({ _perso: 'correction' }), 'Revised by the DM', 'source : correction');

  /* Côté joueur : seulement les MJ dont une campagne le contient. */
  const camp = membres => ({ liste: { c1: { nom: 'A', membres } } });
  ok(P.mjVisible(camp(['alice::c1']), 'alice'), 'joueur : membre d une campagne du MJ');
  ok(!P.mjVisible(camp(['bob::c1']), 'alice'), 'joueur : pas membre, pas de compendium');
  ok(!P.mjVisible(camp(['alicette::c1']), 'alice'), 'joueur : préfixe exact « nom:: »');
  ok(P.mjVisible(null, 'alice') && P.mjVisible({ liste: {} }, 'alice'), 'joueur : un MJ sans campagne partage avec tous');
  const lignes = [
    { username: 'zoe', campagnes: camp(['alice::x']), perso: { spells: { a: { _id: 'a', name: 'Bolt', _joueurs: true } } } },
    { username: 'dm', campagnes: camp(['alice::x']), perso: { spells: { a: { _id: 'a', name: 'Bolt', _joueurs: true }, b: { _id: 'b', name: 'Hush', _joueurs: false } } } },
    { username: 'max', campagnes: camp(['bob::x']), perso: { spells: { c: { _id: 'c', name: 'Nope', _joueurs: true } } } },
  ];
  const pj = P.pourJoueur(lignes, 'alice');
  const sorts = P.entrees(pj, 'spells');
  eq(sorts.map(s => s.name).join(','), 'Bolt,Bolt', 'joueur : entrées visibles de ses MJ seulement');
  ok(!sorts.some(s => s.name === 'Hush'), 'joueur : une entrée cachée ne sort pas');
  ok(sorts.every(s => s._mj === 'dm' || s._mj === 'zoe'), 'joueur : chaque entrée garde son MJ');
  eq(P.fusionner([], sorts).length, 1, 'joueur : deux MJ, même nom → une seule ligne');
  eq(P.fusionner([], P.entrees(pj, 'spells'))[0]._mj, 'zoe', 'joueur : à nom égal, le dernier MJ (alphabétique, après dm) gagne');

  /* Textes du formulaire ↔ schéma local. */
  eq(JSON.stringify(P.lireSauvegardes('DEX +5, wis 3, SAG -1, bidule')), JSON.stringify({ dexterity: '+5', wisdom: '-1' }), 'formulaire : sauvegardes');
  eq(P.ecrireSauvegardes({ dexterity: '+5', wisdom: '3' }), 'DEX +5, WIS +3', 'formulaire : sauvegardes écrites');
  eq(JSON.stringify(P.lireCompetences('Perception +5, Sleight of Hand +4')), JSON.stringify({ perception: '+5', sleight_of_hand: '+4' }), 'formulaire : compétences');
  eq(P.ecrireCompetences({ sleight_of_hand: '+4' }), 'Sleight Of Hand +4', 'formulaire : compétences écrites');
  eq(JSON.stringify(P.lireVitesse('30 ft., fly 60 ft. (hover), swim 20 ft.')), JSON.stringify({ walk: '30 ft.', hover: true, fly: '60 ft.', swim: '20 ft.' }), 'formulaire : vitesse');
  eq(P.ecrireVitesse({ walk: 30, fly: 60, hover: true }), '30 ft., fly 60 ft. (hover)', 'formulaire : vitesse écrite');
  const blocs = P.lireBlocs('Bite. Melee Attack: +4, reach 5 ft.\n\nPack Tactics. Advantage when an ally is near.');
  eq(blocs.length, 2, 'formulaire : deux blocs');
  eq(blocs[0].name + '|' + blocs[0].desc, 'Bite|Melee Attack: +4, reach 5 ft.', 'formulaire : nom et description');
  eq(P.ecrireBlocs(blocs), 'Bite. Melee Attack: +4, reach 5 ft.\n\nPack Tactics. Advantage when an ally is near.', 'formulaire : blocs réécrits à l identique');
  eq(P.crNombre('1/4'), 0.25, 'FP : fraction'); eq(P.crTexte(0.5), '1/2', 'FP : texte');

  /* Aller-retour complet d'un monstre de l'API, puis rendu par le bestiaire. */
  const api = B.normaliser({
    key: 'srd-2024_goblin-warrior', name: 'Goblin Warrior', size: { name: 'Small' }, type: { name: 'Fey' },
    armor_class: 15, hit_points: 10, hit_dice: '3d6', challenge_rating: 0.25,
    ability_scores: { strength: 8, dexterity: 15, constitution: 10, intelligence: 10, wisdom: 8, charisma: 8 },
    speed: { walk: 30 }, skill_bonuses: { stealth: 6 }, initiative_bonus: 2,
    actions: [{ name: 'Scimitar', desc: 'Melee Attack Roll: +4', action_type: 'ACTION' },
              { name: 'Nimble Escape', desc: 'Disengage or Hide.', action_type: 'BONUS_ACTION' }],
  }, 'SRD 2024');
  const plat = P.monstrePlat(api);
  ok(!plat.scores && plat.dexterity === 15 && plat.armor_class === 15, 'monstre officiel → schéma local');
  const form = P.versFormulaire('monsters', plat);
  eq(form._vitesse, '30 ft.', 'monstre : vitesse dans le formulaire');
  ok(form._actions.includes('Scimitar. Melee Attack Roll: +4') && form._bonus.startsWith('Nimble Escape.'), 'monstre : actions et actions bonus séparées');
  form.hit_points = '14'; form.challenge_rating = '1/2';
  const retour = P.depuisFormulaire('monsters', form);
  eq(retour.hit_points, 14, 'monstre : PV corrigés');
  eq(retour.cr, 0.5, 'monstre : FP relu');
  const n = B.normaliser(Object.assign({}, retour, { key: 'perso-x' }), 'Corrigé (MJ)');
  eq(n.scores.dex, 15, 'monstre corrigé : caractéristiques gardées');
  eq(n.skills.stealth, 6, 'monstre corrigé : compétences gardées');
  eq(n.initiative, 2, 'monstre corrigé : initiative gardée');
  eq(n.bonusActions.length, 1, 'monstre corrigé : action bonus gardée');
  ok(!n.partielle && B.ficheHtml(n).includes('mst-abils'), 'monstre corrigé : fiche complète');
  /* Sans caractéristiques : fiche abrégée, pas des 10 partout. */
  const abr = P.depuisFormulaire('monsters', { name: 'Shade', armor_class: '13', hit_points: '22', initiative_bonus: '3', challenge_rating: '2', page: 12 });
  ok(abr.partielle === true && abr.page === 12, 'monstre maison sans caractéristiques : abrégé');
  ok(!B.ficheHtml(B.normaliser(abr, 'Maison')).includes('mst-abils'), 'monstre maison abrégé : pas de caractéristiques inventées');
  /* MM 2024 corrigé : reste abrégé, garde sa page. */
  const mm1 = JSON.parse(staged('monsters-mm2024.json'))[0];
  const mmF = P.versFormulaire('monsters', P.monstrePlat(B.normaliser(mm1, 'Monster Manual 2024')));
  mmF.page = mm1.page;
  const mmR = P.depuisFormulaire('monsters', mmF);
  ok(mmR.partielle && mmR.page === mm1.page && mmR.hit_points === mm1.hit_points && mmR.armor_class === mm1.armor_class,
     'MM 2024 corrigé : reste abrégé, garde page, CA et PV');

  /* Sort et objet : le schéma lu par le compendium des joueurs. */
  const sp = P.depuisFormulaire('spells', { name: 'Ember', level: '12', school: 'Evocation', _classes: 'Wizard, Sorcerer', concentration: true, desc: 'Fire.' });
  eq(sp.level, 9, 'sort : niveau borné à 9');
  eq(sp.classes.join('|'), 'Wizard|Sorcerer', 'sort : classes en tableau');
  ok(sp.concentration === true && sp.ritual === false && sp.castingTime === '', 'sort : champs attendus présents');
  const ob = P.depuisFormulaire('equipment', { name: 'Fang', category: 'Weapon', damage_dice: '1d6', damage_type: 'piercing', _proprietes: 'Finesse, Light', weight: '2', requires_attunement: false });
  ok(ob.category === 'Weapon' && ob.properties.join() === 'Finesse,Light' && ob.weight === 2 && !('requires_attunement' in ob), 'objet : schéma local');
  const v2 = { name: 'Longsword', category: { name: 'Weapon' }, cost: '15.00', weight: '3.000',
               weapon: { damage_dice: '1d8', damage_type: { name: 'Slashing' }, properties: [{ property: { name: 'Versatile' } }] } };
  const o2 = P.objetPlat(v2);
  ok(o2.category === 'Weapon' && o2.cost === '15 gp' && o2.weight === 3 && o2.damage_type === 'Slashing' && o2.properties[0] === 'Versatile',
     'objet Open5e → schéma local');
  const ft = P.depuisFormulaire('feats', { name: 'Grit' });
  ok(ft.cat === 'General' && ft.desc === '' && ft.prereq === '', 'don : catégorie et champs par défaut');

  /* Formulaire HTML : valeurs échappées, rien d'injecté. */
  const h = P.formulaireHtml('feats', { name: '"><img src=x onerror=alert(1)>', cat: 'Origin', desc: '</textarea><b>x' });
  ok(!h.includes('<img') && !h.includes('</textarea><b>'), 'formulaire : valeurs échappées');
  ok(h.includes('<option value="Origin" selected>'), 'formulaire : liste déroulante préremplie');

  /* Les dons du DM screen = ceux du compendium des joueurs. */
  const Rx = staged('js/rules-2024.js');
  const Cp = staged('js/compendium.js');
  const R = new Function(Rx + ';return { ORIGIN_FEATS, AUTRES_DONS, GENERAL_FEATS, FEATURE_CHOICES, livreSource };')();
  const { _dons } = new Function(Rx + ';' + extract(Cp, 'const CATS_DONS') + extract(Cp, 'function _dons()') + ' return { _dons };')();
  eq(JSON.stringify(P.donsDepuisRegles(R)), JSON.stringify(_dons()), 'dons : même liste dans l éditeur du MJ et chez les joueurs');
  const listeObj = (Cp.match(/const ITEMS_LOCAUX = (\[[^\]]*\])/) || [])[1];
  eq(JSON.stringify(eval(listeObj)), JSON.stringify(P.FICHIERS_OBJETS), 'objets : mêmes fichiers locaux des deux côtés');

  /* Branchements. */
  const Dm = staged('dm.html'), Jx = staged('joueurs.html'), Sw = staged('service-worker.js');
  ok(Dm.includes('<script src="js/compendium-perso.js"></script>') && Jx.includes('<script src="js/compendium-perso.js"></script>'),
     'compendium maison : chargé par les deux pages');
  ok(Dm.indexOf('js/monsters.js') < Dm.indexOf('js/compendium-perso.js'), 'DM screen : après le bestiaire');
  ok(Sw.includes("'js/compendium-perso.js'"), 'service worker : compendium maison en précache');
  ok(Dm.includes('id="cpe-overlay"') && Dm.includes('id="btn-compendium-mj"') && Dm.includes('id="best-edit"'), 'DM screen : éditeur, bouton, « Modifier » dans le bestiaire');
  ok(/_bestListe = bestiaireAvecPerso\(await Bestiaire\.charger\(\)\)/.test(Dm), 'DM screen : le bestiaire inclut les monstres maison');
  ok(Dm.includes("await sauverJoueurMJ(moi());") && Dm.includes('d.compendiumPerso = {}'), 'DM screen : rangé sur la fiche du MJ');
  ok(Cp.includes('await _poserListe(tab, liste);') && Cp.includes('await _poserListe(tab, persisted);')
     && Cp.includes('await _poserListe(tab, _cache[tab]);') && Cp.includes('await _poserListe(tab, _cache.feats);'),
     'compendium joueur : les quatre chemins de chargement passent par la fusion');
  eq((Cp.match(/_allItems = /g) || []).length, 1, 'compendium joueur : une seule affectation de la liste, dans _poserListe');
  ok(Cp.includes('if (cached && cached.partielle)'), 'compendium joueur : une fiche abrégée ne s importe pas en compagnon');

  /* La fusion du DM screen traite chaque entrée à part : deux entrées
     ajoutées depuis deux onglets ne s'écrasent pas. */
  const fus2 = new Function(Dm.slice(Dm.indexOf('const _baseMJ = {};'), Dm.indexOf('function poserBase(')) + ' return fusionMJ;')();
  const base = { compendiumPerso: { monsters: { a: { _id: 'a', name: 'A' } } } };
  const mine = JSON.parse(JSON.stringify(base)); mine.compendiumPerso.monsters.b = { _id: 'b', name: 'B' };
  const serv = JSON.parse(JSON.stringify(base)); serv.compendiumPerso.monsters.c = { _id: 'c', name: 'C' };
  eq(Object.keys(fus2(base, mine, serv).compendiumPerso.monsters).sort().join(','), 'a,b,c', 'DM screen : deux ajouts simultanés gardés');

  /* Le joueur relit les entrées de son MJ à chaque ouverture du compendium. */
  ok(Cp.includes('_persoPret(true);') && !/Date\.now\(\) - _persoTs/.test(Cp), 'compendium joueur : relu à chaque ouverture, sans délai d une minute');

  /* L'éditeur prépare sorts et dons dès son ouverture, une seule lecture par onglet. */
  ok(Dm.includes("['spells', 'feats'].forEach(cpeChargerOfficiels);"), 'DM screen : sorts et dons préchargés à l ouverture de l éditeur');
  {
    let appels = 0, resoudre;
    const charger = new Function('CompendiumPerso', 'Bestiaire', '_cpeOfficiels', '_cpeOnglet', 'cpeRenderListe', 'cpeMajBoutons', 'dmToast',
      extract(Dm, 'function cpeChargerOfficiels(onglet)') + ' return cpeChargerOfficiels;')(
      { officiels: () => { appels++; return new Promise(r => { resoudre = r; }); } }, {}, {}, 'monsters', () => {}, () => {}, () => {});
    charger('feats'); charger('feats');
    eq(appels, 1, 'DM screen : un onglet en cours de chargement n est pas relu une deuxième fois');
  }

  /* Aperçu en direct sous le formulaire de monstre. */
  ok(Dm.includes('id="cpe-apercu"') && /addEventListener\('input', \(\) => \{ clearTimeout\(ta\); ta = setTimeout\(cpeApercu/.test(Dm), 'DM screen : aperçu du monstre mis à jour pendant la saisie');

  /* Les créatures déjà en jeu suivent la fiche corrigée, sans toucher à leurs PV. */
  const majF = new Function('CompendiumPerso', 'Bestiaire', 'bestiaireAvecPerso', 'monsterStats', 'refreshOpenPanels', 'saveDmState',
    extract(Dm, 'async function majFichesEnJeu(noms)') + ' return majFichesEnJeu;');
  const stats = { 'goblin': { key: 'goblin', name: 'Goblin', hp: 7 }, 'perso-x': { key: 'perso-x', name: 'Goblin', hp: 7 }, 'orc': { key: 'orc', name: 'Orc', hp: 15 } };
  const enJeu = { m1: { hp: 3, hpMax: 7, statKey: 'goblin' } };
  let rafr = 0, sauv = 0;
  const majFiches = majF(P, { charger: async () => [] },
    () => [{ key: 'perso-x', name: 'Goblin', hp: 12 }, { key: 'orc', name: 'Orc', hp: 15 }], stats, () => rafr++, () => sauv++);
  globalThis.__testMJ = Promise.resolve(globalThis.__testMJ).then(async () => {
    const n = await majFiches(['goblin']);
    eq(n, 2, 'DM screen : les deux fiches « Goblin » en jeu suivent la correction');
    eq(stats.goblin.hp, 12, 'DM screen : la fiche en jeu prend la version corrigée');
    eq(stats.goblin.key, 'goblin', 'DM screen : la fiche garde sa clé (les créatures la retrouvent)');
    eq(stats.orc.hp, 15, 'DM screen : les autres fiches ne bougent pas');
    eq(enJeu.m1.hp, 3, 'DM screen : les PV en jeu ne bougent pas');
    ok(rafr === 1 && sauv === 1, 'DM screen : panneaux redessinés et état sauvegardé');
    eq(await majFiches(['Personne']), 0, 'DM screen : rien en jeu, rien à faire');
  });
}

/* ══════════ Modificateur de dégâts ══════════ */
{
  const J = staged('joueurs.html');
  eval(extract(J, 'function getDmgMod('));
  eval(extract(J, 'function dmgModLabel('));

  /* getDmgMod lit le personnage courant : on lui en fournit un. */
  let _perso = { mods: [] };
  C = () => _perso;

  eq(getDmgMod(), '', 'aucun modificateur');

  _perso.mods = [{ name:'Divine Favor', cible:'dmg', val:'1d4', on:true }];
  eq(getDmgMod(), '+1d4', 'signe ajoute a un de sans signe');
  eq(dmgModLabel(), ' (Divine Favor)', 'nom de la source');

  _perso.mods[0].on = false;
  eq(getDmgMod(), '', 'modificateur desactive : ignore');

  _perso.mods = [{ cible:'dmg', val:'+1d6', on:true }];
  eq(getDmgMod(), '+1d6', 'signe deja present : conserve');

  _perso.mods = [{ cible:'dmg', val:'-2', on:true }];
  eq(getDmgMod(), '-2', 'malus conserve');

  _perso.mods = [
    { name:'Divine Favor', cible:'dmg', val:'1d4', on:true },
    { name:'Rage',         cible:'dmg', val:'2',   on:true }
  ];
  eq(getDmgMod(), '+1d4+2', 'deux bonus se cumulent dans l expression');
  eq(dmgModLabel(), ' (Divine Favor, Rage)', 'les deux sources nommees');

  /* Une valeur vide ne doit pas produire un « + » orphelin qui casserait le jet */
  _perso.mods = [{ name:'Vide', cible:'dmg', val:'', on:true },
                 { name:'Bon',  cible:'dmg', val:'1d4', on:true }];
  eq(getDmgMod(), '+1d4', 'valeur vide ignoree');
  eq(dmgModLabel(), ' (Bon)', 'source vide non nommee');

  /* Les autres cibles ne polluent pas les degats */
  _perso.mods = [{ cible:'atk', val:2, on:true }, { cible:'ac', val:1, on:true }];
  eq(getDmgMod(), '', 'seules les cibles dmg comptent');
}







/* ══════════ Couleurs avancées (surcharges de thème) ══════════ */
{
  /* Les couleurs avancées sont des SURCHARGES posées par-dessus le thème, pas
     une palette parallèle. La nuance est tout le bug : le thème dérive les
     mêmes variables et applyTheme() est rejoué à chaque changement de
     personnage, donc une surcharge appliquée une seule fois au chargement se
     faisait effacer juste après — elle ne survivait pas à un rafraîchissement. */
  const J = staged('joueurs.html');

  var playerData = null;
  // extract() cherche une accolade : une const de chaine simple lui echappe.
  var PALETTE_KEY = 'kaleysur_palette';
  eq(J.includes("const PALETTE_KEY = 'kaleysur_palette'"), true, 'cle de stockage des couleurs avancees');
  eval([
    extract(J, 'const PALETTE_VARS'),
    extract(J, 'const PALETTE_DEFAULTS'),
    extract(J, 'function loadPalette()'),
  ].join('\n'));

  // Aucune surcharge : loadPalette rend null, et applyPalette(null) ne touche
  // à rien. C'est ce qui laisse le thème décider pour tout le monde.
  playerData = null;
  global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
  eq(loadPalette(), null, 'aucune surcharge : rien à appliquer');

  global.localStorage = { getItem: () => '{}', setItem: () => {}, removeItem: () => {} };
  eq(loadPalette(), null, 'objet vide : ce n\'est pas une surcharge');

  global.localStorage = { getItem: () => 'pas du json', setItem: () => {}, removeItem: () => {} };
  eq(loadPalette(), null, 'JSON illisible : traité comme absent');

  const surcharge = { panel: '#1a3a2a', input: '#0a1a12', border: '#2f7a4a', text: '#d0f0e0' };
  global.localStorage = { getItem: () => JSON.stringify(surcharge), setItem: () => {}, removeItem: () => {} };
  eq(loadPalette(), surcharge, 'surcharge enregistrée : relue telle quelle');

  // Une surcharge partielle reste une surcharge : les autres variables
  // continuent de suivre le thème.
  global.localStorage = { getItem: () => JSON.stringify({ panel: '#1a3a2a' }), setItem: () => {}, removeItem: () => {} };
  eq(loadPalette(), { panel: '#1a3a2a' }, 'surcharge partielle acceptée');

  // La fiche du joueur prime sur le stockage local
  playerData = { palette: { text: '#ffffff' } };
  eq(loadPalette(), { text: '#ffffff' }, 'la fiche prime sur le stockage local');
  delete global.localStorage;

  /* ── Le câblage, sans lequel rien de tout ça ne sert ── */
  // applyTheme doit rejouer les surcharges APRÈS avoir dérivé la palette :
  // c'est la ligne qui manquait.
  const corps = J.slice(J.indexOf('function applyTheme(id)'),
                        J.indexOf('function buildThemeSwatches'));
  const iDerive = corps.indexOf('KaleysurTheme.appliquerPalette');
  const iSurcharge = corps.indexOf('applyPalette(loadPalette())');
  ok(iDerive !== -1, 'applyTheme dérive la palette du thème');
  ok(iSurcharge !== -1, 'applyTheme rejoue les couleurs avancées');
  ok(iSurcharge > iDerive,
     'applyTheme : les surcharges passent APRÈS la dérivation, sinon elles sont effacées');

  // applyPalette ne doit rien poser quand il n'y a pas de surcharge
  const ap = extract(J, 'function applyPalette(p)');
  ok(/if \(!p\) return/.test(ap), 'applyPalette : sans surcharge, il ne touche à rien');
  ok(!/PALETTE_DEFAULTS\.panel/.test(ap),
     'applyPalette : ne retombe plus sur l\'ancienne palette dorée');

  // « Reset » efface la surcharge au lieu d'écrire les anciennes valeurs
  const reset = J.slice(J.indexOf("getElementById('btn-reset-palette')"),
                        J.indexOf("getElementById('btn-reset-palette')") + 900);
  ok(/savePalette\(null\)/.test(reset), 'Reset : efface la surcharge');
  ok(/removeProperty\('--j-panel'\)/.test(reset), 'Reset : retire la variable posée en ligne');
  ok(/applyCharTheme\(\)/.test(reset), 'Reset : rend la main au thème');
  ok(!/\{ \.\.\.PALETTE_DEFAULTS \}/.test(reset),
     'Reset : ne réécrit pas l\'ancienne palette dorée par-dessus le thème');

  // savePalette(null) doit vraiment nettoyer les deux côtés
  const sp = extract(J, 'function savePalette(p)');
  ok(/removeItem\(PALETTE_KEY\)/.test(sp), 'savePalette(null) : vide le stockage local');
  ok(/delete playerData\.palette/.test(sp), 'savePalette(null) : vide aussi la fiche');

  // Les quatre variables surchargeables sont celles que le thème dérive :
  // si les deux listes divergent, une couleur devient impossible à surcharger.
  const vars = extract(J, 'const PALETTE_VARS');
  ['--j-panel', '--j-input', '--j-border-col', '--j-text'].forEach(v =>
    ok(vars.includes(v), `PALETTE_VARS : ${v} surchargeable`));
  const theme = staged('js/theme.js');
  ['--j-panel', '--j-input', '--j-border-col', '--j-text'].forEach(v =>
    ok(theme.includes("'" + v + "'"), `js/theme.js : ${v} dérivé du thème`));
}

/* ══════════ Lisibilité du texte ══════════ */
{
  /* Les fonds de la fiche descendent à 3,5 % de clarté. Un texte sous ~50 %
     de clarté y disparaît — c'est ce qui rendait la moitié des libellés
     invisibles sur un thème violet sombre. La rampe garde la teinte du thème
     mais plancherise la clarté ; ces tests la vérifient sur des accents de
     toutes les teintes, y compris les plus sombres. */
  const J = staged('joueurs.html');
  /* La dérivation vit dans js/theme.js, chargé par toutes les pages. On
     exécute le module dans un faux navigateur et on prend ce qu'il expose. */
  const fauxWindow = {};
  new Function('window', 'localStorage', 'document', staged('js/theme.js'))(
    fauxWindow,
    { getItem: () => null, setItem: () => {} },
    { documentElement: { style: { setProperty: () => {} } } }
  );
  const { hexToHsl, hslToHex, rampeTexte, paletteTheme } = fauxWindow.KaleysurTheme;

  /* Luminance relative et contraste WCAG. */
  const lum = hex => {
    const v = i => parseInt(hex.slice(i, i + 2), 16) / 255;
    const f = x => x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    return 0.2126 * f(v(1)) + 0.7152 * f(v(3)) + 0.0722 * f(v(5));
  };
  const contraste = (a, b) => {
    const L1 = lum(a), L2 = lum(b);
    return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
  };

  /* Le fond le plus clair que le thème produise : --bg-card, à 8,5 %. C'est le
     pire cas pour un texte, donc celui qu'on teste. */
  const fondLePlusClair = gold => {
    const [h, sa] = hexToHsl(gold);
    return hslToHex(h, Math.min(sa * 0.65, 40) + 4, 8.5);
  };

  const ACCENTS = [
    ['or (défaut)', '#c9a227'], ['violet', '#a06ad0'], ['sang', '#a33a3a'],
    ['forêt', '#2f7a4a'], ['glace', '#6aa8d0'], ['très sombre', '#2a1e0a'],
    ['presque noir', '#141414'], ['très clair', '#f0e0b0'], ['saturé', '#ff0000'],
    ['désaturé', '#808080'],
  ];

  ACCENTS.forEach(([nom, accent]) => {
    const r = rampeTexte(accent);
    const fond = fondLePlusClair(accent);
    // AA demande 4,5:1 pour le petit texte. Les libellés sont le plancher.
    ok(contraste(r.label, fond) >= 4.5,
       `rampe ${nom} : libellés à ${contraste(r.label, fond).toFixed(2)}:1 (min 4,5)`);
    ok(contraste(r.dim, fond) >= 4.5,
       `rampe ${nom} : texte secondaire à ${contraste(r.dim, fond).toFixed(2)}:1`);
    ok(contraste(r.text, fond) >= 7,
       `rampe ${nom} : texte courant à ${contraste(r.text, fond).toFixed(2)}:1 (min 7)`);
    ok(contraste(r.gold, fond) >= 4.5,
       `rampe ${nom} : accent lisible à ${contraste(r.gold, fond).toFixed(2)}:1`);
    // Une rampe cohérente : du plus sombre au plus clair
    ok(lum(r.label) <= lum(r.dim) && lum(r.dim) <= lum(r.text),
       `rampe ${nom} : libellé ≤ secondaire ≤ courant`);
    [r.text, r.dim, r.label, r.gold].forEach(c =>
      ok(/^#[0-9a-f]{6}$/i.test(c), `rampe ${nom} : « ${c} » est une couleur hex`));
  });

  /* L'accent lisible RELÈVE la clarté, il ne la baisse jamais : un thème clair
     choisi par un joueur ne doit pas être terni au passage. */
  [['#f0e0b0', 88], ['#ffffff', 100], ['#a06ad0', 62]].forEach(([accent, clarte]) => {
    const r = rampeTexte(accent);
    ok(hexToHsl(r.gold)[2] >= Math.min(clarte, 62) - 2,
       `accent clair ${accent} : gardé clair (${hexToHsl(r.gold)[2]} %)`);
  });
  ok(hexToHsl(rampeTexte('#141414').gold)[2] >= 60, 'accent presque noir : relevé au-dessus de 60 %');

  /* La teinte est préservée — la rampe reste dans le thème */
  [['#a06ad0', 271], ['#2f7a4a', 145], ['#c9a227', 46]].forEach(([accent, teinte]) => {
    const h = hexToHsl(rampeTexte(accent).gold)[0];
    ok(Math.abs(h - teinte) <= 4, `${accent} : teinte conservée (${h}° pour ${teinte}°)`);
  });

  /* ── Le CSS ne doit plus court-circuiter la rampe ── */
  // Les gris codés en dur descendaient à 1,6:1. Ils passent tous par la rampe.
  ['#333', '#444', '#555', '#666', '#777', '#888'].forEach(g => {
    // Le délimiteur en tête évite d'attraper border-color, outline-color…
    // — c'est exactement l'erreur commise en écrivant ce correctif.
    const re = new RegExp('(?:^|[;{\\s])color:\\s*' + g + '(?![0-9a-fA-F])', 'g');
    eq((J.match(re) || []).length, 0, `aucun ${g} codé en dur comme couleur de texte`);
  });

  // --gold-dark est une bordure : à 20-25 % de clarté, illisible en texte.
  const C = staged('css/style.css');
  [['joueurs.html', J], ['css/style.css', C]].forEach(([nom, src]) => {
    const txt = [...src.matchAll(/([a-z-]*color):\s*var\(--gold-dark\)/g)].filter(m => m[1] === 'color');
    eq(txt.length, 0, `${nom} : --gold-dark n'est plus une couleur de texte`);
    // …et réciproquement, --gold-text ne doit pas servir de bordure
    const bord = [...src.matchAll(/([a-z-]+color):\s*var\(--gold-text\)/g)].map(m => m[1]).filter(p => p !== 'color');
    eq(bord.length, 0, `${nom} : --gold-text ne sert qu'au texte (${[...new Set(bord)].join(',')})`);
  });

  // Les variables existent avant le premier applyTheme(), et ailleurs que sur la fiche
  ['--text-dim', '--text-label', '--gold-text'].forEach(v =>
    ok(new RegExp(v + ':\\s*#').test(J), `joueurs.html : ${v} a une valeur de repli`));
  ok(/--gold-text:\s*#/.test(C), 'css/style.css : --gold-text défini pour les autres pages');
  eq((C.match(/var\(--gold-text\)/g) || []).length > 0, true, 'css/style.css : la rampe y est utilisée');

  // Une variable ne peut pas se définir par elle-même : la déclaration devient
  // invalide et la variable n'existe plus. C'était le cas de --j-text.
  ok(!/--j-text:\s*var\(--j-text/.test(J), '--j-text ne se référence plus lui-même');

  /* ── Le thème couvre tout le site ──
     La palette doit fournir TOUTES les variables que les deux feuilles
     utilisent. Une variable oubliée, et la page garde l'or d'origine à cet
     endroit : c'est le genre d'écart qu'on ne voit qu'en naviguant. */
  {
    const C2 = staged('css/style.css');
    const p = paletteTheme('#a06ad0', '#6a4090');

    // Toutes les variables déclarées dans le :root de la feuille partagée,
    // hors celles qui ne sont pas des couleurs.
    const racine = C2.slice(C2.indexOf(':root'), C2.indexOf('}', C2.indexOf(':root')));
    /* Hors du theme : les unites, les polices, et les couleurs SEMANTIQUES.
       Un avertissement rouge ne doit pas virer au violet parce que le joueur
       a choisi cet accent — le rouge veut dire quelque chose. */
    const HORS_COULEUR = ['--radius', '--transition', '--sidebar-w', '--nav-h', '--shadow',
                          '--font-ui', '--font-body', '--font-display', '--font-title',
                          '--red', '--red-dark'];
    const declarees = [...racine.matchAll(/(--[a-z-]+):/g)].map(m => m[1])
      .filter(v => !HORS_COULEUR.includes(v));
    declarees.forEach(v =>
      ok(v in p, `palette : ${v} manque — cette page resterait dorée`));

    // …et les variables propres à la fiche
    ['--j-panel', '--j-input', '--j-border-col', '--j-text', '--text-dim', '--text-label']
      .forEach(v => ok(v in p, `palette : ${v} manque pour la fiche`));

    // Toute valeur est une couleur exploitable
    Object.entries(p).forEach(([nom, val]) =>
      ok(/^#[0-9a-f]{6}$/i.test(val) || /^rgba?\(/.test(val),
         `palette : ${nom} = « ${val} » n'est pas une couleur`));

    // L'accent demandé ressort tel quel : on ne corrige pas le choix du joueur
    eq(p['--gold'], '#a06ad0', 'palette : l\'accent choisi est conservé');
    eq(p['--gold-dark'], '#6a4090', 'palette : la nuance sombre fournie est conservée');
    // …et se déduit si elle manque
    ok(/^#[0-9a-f]{6}$/i.test(paletteTheme('#a06ad0')['--gold-dark']),
       'palette : nuance sombre déduite quand elle n\'est pas fournie');

    // Les fonds restent des fonds : sombres, quelle que soit la teinte choisie
    ['#ffffff', '#f0e0b0', '#a06ad0', '#141414'].forEach(accent => {
      const q = paletteTheme(accent);
      const clarte = v => hexToHsl(q[v])[2];
      ok(clarte('--bg-primary') <= 8, `${accent} : --bg-primary reste sombre (${clarte('--bg-primary')} %)`);
      ok(clarte('--bg-card') <= 16, `${accent} : --bg-card reste sombre (${clarte('--bg-card')} %)`);
      ok(clarte('--text-primary') >= 80, `${accent} : --text-primary reste clair`);
      // --text-muted valait #6e5530 : 2,5:1, sous le seuil. Il suit la rampe.
      ok(clarte('--text-muted') >= 45, `${accent} : --text-muted lisible (${clarte('--text-muted')} %)`);
    });

    // js/theme.js est chargé par toutes les pages, et dans le <head>
    const pages = ['index.html', 'joueurs.html', 'dm.html', 'carte.html', 'chronologie.html'];
    pages.forEach(f => {
      let src; try { src = staged(f); } catch { return; }
      ok(/<script src="[^"]*js\/theme\.js"><\/script>/.test(src), `${f} : charge js/theme.js`);
      const tete = src.slice(0, src.indexOf('</head>'));
      ok(tete.includes('js/theme.js'),
         `${f} : js/theme.js est dans le <head>, sinon la couleur clignote`);
    });
  }
}

/* ══════════ Import Roll20 (joueurs.html) ══════════ */
{
  /* Roll20 n'exporte rien nativement : le JSON vient de l'extension VTT
     Enhancement Suite, et c'est une liste plate d'attributs dont les noms
     varient d'une feuille à l'autre. Le parseur est volontairement tolérant —
     ces tests fixent ce qu'il doit savoir lire, y compris les pièges :
     PV max rangé dans la colonne `max`, expertise notée « 2 », multiclassage
     éclaté sur des attributs séparés, sections répétables à identifiant. */
  const J = staged('joueurs.html');
  eval(extract(J, 'function parseRoll20JSON(raw)'));

  const at = (name, current, max) => ({ name, current, max: max === undefined ? '' : max });
  const fiche = { schema_version: 3, name: 'Brannor', attribs: [
    at('character_name', 'Brannor'),
    at('strength', '10'), at('dexterity', '18'), at('constitution', '14'),
    at('intelligence', '12'), at('wisdom', '13'), at('charisma', '8'),
    at('hp', '27', '34'), at('ac', '16'), at('speed', '30 ft'),
    at('initiative_bonus', '6'), at('hp_temp', '5'), at('hitdietype', 'd8'),
    at('class', 'Rogue'), at('base_level', '5'), at('subclass', 'Assassin'),
    at('race', 'Wood Elf'), at('background', 'Criminal'), at('alignment', 'Chaotic Neutral'),
    at('experience', '6500'),
    at('dexterity_save_prof', '1'), at('intelligence_save_prof', '1'),
    at('stealth_prof', '2'), at('acrobatics_prof', '1'), at('deception_prof', '0'),
    at('multiclass1_flag', '1'), at('multiclass1', 'Fighter'), at('multiclass1_lvl', '2'),
    at('pp', '2'), at('gp', '140'), at('sp', '12'), at('cp', '7'),
    at('personality_traits', 'Je parle peu.'), at('ideals', 'La liberté.'),
    at('repeating_attack_-abc_atkname', 'Rapière'),
    at('repeating_attack_-abc_atkbonus', '+7'),
    at('repeating_attack_-abc_dmgbase', '1d8'),
    at('repeating_attack_-abc_dmgattr', '4'),
    at('repeating_attack_-abc_dmgtype', 'Piercing'),
    at('repeating_inventory_-i1_itemname', 'Potion of Healing'),
    at('repeating_inventory_-i1_itemcount', '3'),
    at('repeating_inventory_-i2_itemname', 'Thieves Tools'),
    at('repeating_spell-cantrip_-s1_spellname', 'Minor Illusion'),
    at('repeating_spell-1_-s2_spellname', 'Shield'),
    at('repeating_spell-2_-s3_spellname', 'Misty Step'),
    at('repeating_spell-2_-s3_spellduration', 'Concentration, up to 1 minute'),
    at('lvl1_slots_total', '', '4'), at('lvl2_slots_total', '', '2'),
    at('repeating_traits_-t1_name', 'Sneak Attack'),
    at('repeating_proficiencies_-p1_name', 'Simple weapons'),
  ] };

  const r = parseRoll20JSON(fiche);
  const c = r.character;

  eq(c.characterName, 'Brannor', 'Roll20 : nom');
  eq(c.species, 'Wood Elf', 'Roll20 : espèce');
  eq(c.background, 'Criminal', 'Roll20 : historique');
  eq(c.xp, 6500, 'Roll20 : expérience');
  eq([c.for, c.dex, c.con, c.int, c.sag, c.cha], [10, 18, 14, 12, 13, 8], 'Roll20 : caractéristiques');

  // Roll20 range les PV courants dans `current` et le maximum dans `max`
  eq(c.pvMax, 34, 'Roll20 : PV max lus dans la colonne max');
  eq(c.pvActuel, 27, 'Roll20 : PV courants');
  eq(c.pvTemp, 5, 'Roll20 : PV temporaires');
  eq(c.ca, 16, 'Roll20 : CA');
  eq(c.vitesse, 30, 'Roll20 : « 30 ft » devient 30');
  eq(c.initiative, 6, 'Roll20 : initiative');
  eq(c.deVie, '7d8', 'Roll20 : dés de vie au niveau total');

  // Le multiclassage vit dans des attributs séparés, pas dans une liste
  eq(c.classes.map(x => x.classe + ' ' + x.niveau), ['Rogue 5', 'Fighter 2'], 'Roll20 : multiclassage');
  eq(c.niveau, 7, 'Roll20 : niveau total');
  eq(c.sousClasse, 'Assassin', 'Roll20 : sous-classe');

  eq([c.saveDex, c.saveInt], [true, true], 'Roll20 : sauvegardes maîtrisées');
  eq(c.saveFor, undefined, 'Roll20 : une sauvegarde non maîtrisée reste absente');
  eq(c.discret, 2, 'Roll20 : « 2 » vaut expertise');
  eq(c.acrobaties, 1, 'Roll20 : « 1 » vaut maîtrise');
  eq(c.duperie, undefined, 'Roll20 : « 0 » ne vaut rien');

  // Les sections répétables sont regroupées par identifiant de ligne
  /* name/degats : la forme que la fiche lit. Les imports ecrivaient nom/degat,
     et les attaques importees s'affichaient vides. */
  eq(c.attaques.map(x => x.name), ['Rapière'], 'Roll20 : attaques');
  /* Renommer la construction sans renommer le filtre final vidait toute la
     liste : sans ce garde, les assertions suivantes plantaient au lieu de le
     dire, et masquaient tout ce qui venait apres. */
  const atk0 = c.attaques[0] || {};
  ok(c.attaques.length === 1, 'Roll20 : une attaque, pas une liste vidée par le filtre');
  eq(atk0.nom, undefined, 'Roll20 : plus de champ nom sur une attaque');
  eq(atk0.degats, '1d8 + 4', 'Roll20 : dégâts recomposés');
  eq(atk0.degat, undefined, 'Roll20 : plus de champ degat sur une attaque');
  eq(atk0.bonus, '+7', 'Roll20 : bonus d\'attaque conservé tel quel');
  eq(atk0.atkType, '', 'Roll20 : caractéristique laissée vide — calcAtkBonus garde le bonus');
  eq(c.spells.map(x => x.name + '@' + x.level),
     ['Minor Illusion@0', 'Shield@1', 'Misty Step@2'], 'Roll20 : sorts, cantrip au niveau 0');
  ok(c.spells[2].conc, 'Roll20 : concentration déduite de la durée');
  eq([c.emplacementsSort[1], c.emplacementsSort[2]], [4, 2], 'Roll20 : emplacements de sorts');
  eq(r.inventory.map(i => i.qty + 'x' + i.name), ['3xPotion of Healing', '1xThieves Tools'], 'Roll20 : inventaire');
  eq(r.currency, { pp: 2, gp: 140, ep: 0, sp: 12, cp: 7 }, 'Roll20 : bourse');
  eq(c.customFeatures.map(f => f.name), ['Sneak Attack'], 'Roll20 : capacités');
  eq(c.maitrises, 'Simple weapons', 'Roll20 : maîtrises');
  eq(c.traits, 'Je parle peu.', 'Roll20 : personnalité');

  // La modale d'aperçu est partagée avec l'import D&D Beyond : même forme attendue
  ['character', 'inventory', 'currency', '_meta'].forEach(k =>
    ok(k in r, `Roll20 : la sortie porte « ${k} », comme l'import D&D Beyond`));
  eq(r._meta.source, 'Roll20', 'Roll20 : la modale saura quoi annoncer');
  ok(r._meta.multiclass, 'Roll20 : multiclassage signalé dans l\'aperçu');

  /* ── Robustesse ── */
  let leve = false;
  try { parseRoll20JSON({ name: 'x' }); } catch { leve = true; }
  ok(leve, 'Roll20 : un JSON sans attributs est refusé, pas importé à moitié');

  const vide = parseRoll20JSON({ attribs: [] });
  eq(vide.character.for, 10, 'Roll20 : fiche vide — caractéristique par défaut');
  eq(vide.character.pvMax, 1, 'Roll20 : fiche vide — jamais 0 PV');
  eq(vide.character.spells.length, 0, 'Roll20 : fiche vide — aucun sort inventé');
  eq(vide.character.attaques.length, 0, 'Roll20 : fiche vide — aucune attaque inventée');

  // Les deux enveloppes rencontrées dans la nature
  eq(parseRoll20JSON({ character: fiche })._meta.name, 'Brannor', 'Roll20 : enveloppe { character: … }');
  eq(parseRoll20JSON({ attributes: fiche.attribs })._meta.name, 'Brannor', 'Roll20 : clé « attributes »');

  /* L'interface doit exister, sinon le parseur n'est atteignable par personne */
  ['r20-dropzone', 'r20-import-file', 'r20-paste-area', 'r20-paste-btn', 'ddb-modal-title'].forEach(id =>
    ok(J.includes('id="' + id + '"'), `Roll20 : l'élément #${id} est dans la page`));
  ok(/estRoll20 \? parseRoll20JSON\(raw\) : parseDnDBeyondJSON\(raw\)/.test(J),
     'Roll20 : le handler reconnaît la provenance au lieu d\'exiger la bonne zone');
}

/* ══════════ Service worker ══════════ */
{
  /* On exécute vraiment le service worker dans un faux environnement et on lui
     soumet des requêtes, plutôt que de relire son source à la grep. Ce qui
     compte n'est pas ce qu'il écrit, c'est la branche qu'il prend :
       .html et .json → réseau d'abord. Ce sont des données : leur contenu
                        change sans que leur URL bouge, donc un cache-first les
                        fige jusqu'au prochain roulement de service worker.
       le reste       → cache d'abord, dans le cache de LA version courante.
     Les sorts du Psion sont restés invisibles pour l'avoir oublié.

     Le test est synchrone : les deux stratégies se distinguent à l'appel, avant
     toute attente — network-first appelle fetch() tout de suite, cache-first
     interroge caches.match() tout de suite. */
  const src = staged('service-worker.js');

  const ecouteurs = {};
  const faux = {
    addEventListener: (type, fn) => { (ecouteurs[type] = ecouteurs[type] || []).push(fn); },
    location: { hostname: 'kaleysur.github.io' },
    skipWaiting: () => {},
    clients: { claim: () => {} },
  };
  let cacheInterroge;
  const fauxCaches = {
    open: async () => ({ put: () => {}, add: async () => {}, match: async () => null }),
    keys: async () => [],
    match: (req, opts) => { cacheInterroge = opts && opts.cacheName; return Promise.resolve(null); },
    delete: async () => true,
  };
  let reseauAppele;
  const fauxFetch = () => { reseauAppele = true; return Promise.resolve(null); };

  new Function('self', 'caches', 'fetch', 'URL', src)(faux, fauxCaches, fauxFetch, URL);

  const surFetch = (ecouteurs.fetch || [])[0];
  ok(typeof surFetch === 'function', 'service worker : un gestionnaire de fetch');

  /* Soumet une requête et dit qui a été consulté en premier. */
  const strategie = (chemin, destination) => {
    reseauAppele = false; cacheInterroge = undefined;
    let repondu = false;
    surFetch({
      request: { method: 'GET', url: 'https://kaleysur.github.io' + chemin, destination: destination || '' },
      respondWith: p => { repondu = true; if (p && p.catch) p.catch(() => {}); },
    });
    if (!repondu) return 'ignoree';
    return reseauAppele ? 'reseau' : (cacheInterroge !== undefined ? 'cache' : 'ignoree');
  };

  /* Données : le réseau d'abord */
  ['/spells-2024.json', '/search-index.json', '/monsters-eberron.json',
   '/items-faerun-heroes.json', '/manifest.json'].forEach(f =>
    eq(strategie(f), 'reseau', `${f} : servi depuis le réseau, pas depuis le cache`));

  /* Pages : le réseau d'abord, comme avant */
  eq(strategie('/joueurs.html', 'document'), 'reseau', 'joueurs.html : réseau d\'abord');
  eq(strategie('/'), 'reseau', 'racine : réseau d\'abord');
  eq(strategie('/lore/ayakan.html'), 'reseau', 'une page de lore : réseau d\'abord');

  /* Le reste : le cache d'abord, et dans le cache de la version courante */
  ['/css/style.css', '/js/rules-2024.js', '/js/compendium.js', '/img/carte.jpg'].forEach(f => {
    eq(strategie(f), 'cache', `${f} : servi depuis le cache`);
    ok(/^kaleysur-v\d+$/.test(cacheInterroge || ''),
       `${f} : la recherche vise le cache de la version (${cacheInterroge})`);
  });

  /* Les fichiers de données restent pré-chargés, pour le hors-ligne */
  const assets = extract(src, 'const ASSETS');
  ['spells-2024.json', 'search-index.json', 'joueurs.html', 'dm.html',
   'js/theme.js', 'js/components.js'].forEach(f =>
    ok(assets.includes(f), `ASSETS : ${f} pré-chargé pour le hors-ligne`));

  ok(/const CACHE_NAME = 'kaleysur-v\d+';/.test(src), 'service worker : nom de cache versionné');
  ok(/self\.skipWaiting\(\)/.test(src) && /self\.clients\.claim\(\)/.test(src),
     'service worker : la nouvelle version prend la main sans attendre');
}

/* ══════════ Sorts (spells-2024.json) ══════════ */
{
  /* Le fichier porte une marque d'ordre d'octets : JSON.parse s'y casse les
     dents si on ne l'enlève pas. C'est déjà arrivé une fois. */
  const brut = staged('spells-2024.json').replace(/^\uFEFF/, '');
  let sorts = null;
  try { sorts = JSON.parse(brut); } catch (e) { ok(false, 'spells-2024.json : JSON invalide — ' + e.message); }

  if (sorts) {
    ok(Array.isArray(sorts) && sorts.length > 400, `spells-2024.json : ${sorts.length} sorts`);

    const CLASSES = ['Artificer', 'Bard', 'Cleric', 'Druid', 'Paladin', 'Psion',
                     'Ranger', 'Sorcerer', 'Warlock', 'Wizard'];
    const vus = new Set();
    sorts.forEach(sp => {
      ok(typeof sp.name === 'string' && sp.name.length > 0, 'sort sans nom');
      ok(!vus.has(sp.name), `${sp.name} : sort en double`);
      vus.add(sp.name);
      ok(Number.isInteger(sp.level) && sp.level >= 0 && sp.level <= 9, `${sp.name} : niveau ${sp.level}`);
      ok(typeof sp.school === 'string' && sp.school.length > 2, `${sp.name} : école manquante`);
      ok(typeof sp.desc === 'string' && sp.desc.length > 20, `${sp.name} : description trop courte`);
      ok(Array.isArray(sp.classes) && sp.classes.length > 0, `${sp.name} : aucune classe`);
      (sp.classes || []).forEach(c =>
        ok(CLASSES.includes(c), `${sp.name} : classe « ${c} » inconnue`));
      // Le filtre du compendium lit ce champ : un booléen ou rien, jamais une chaîne
      if (sp.concentration !== undefined)
        ok(typeof sp.concentration === 'boolean', `${sp.name} : concentration doit être un booléen`);
    });

    /* ── La liste du Psion, relevée dans « Psion Update » (oct. 2025) ──
       143 sorts. Le compte est figé : un sort qui disparaît de la liste est une
       régression, un sort qui s'y ajoute demande de mettre ce test à jour. */
    const duPsion = sorts.filter(sp => sp.classes.includes('Psion'));
    eq(duPsion.length, 143, 'liste de sorts du Psion');
    eq(duPsion.filter(sp => sp.level === 0).length, 12, 'Psion : 12 sorts mineurs');

    // Les 17 sorts qui n'existent que dans le document de playtest
    const playtest = sorts.filter(sp => sp.ua);
    eq(playtest.length, 17, '17 sorts de playtest');
    playtest.forEach(sp =>
      ok(sp.classes.includes('Psion'), `${sp.name} : sort de playtest hors liste du Psion`));
    ['Telekinetic Fling', 'Life Siphon', 'Ego Whip', 'Telekinetic Crush', 'Intellect Fortress',
     'Thought Form', 'Psychic Scream', 'Summon Astral Entity'].forEach(n => {
      const sp = sorts.find(x => x.name === n);
      ok(!!sp, `${n} : présent`);
      ok(sp && sp.ua === true, `${n} : marqué playtest`);
    });

    // Crown of Madness vient du PHB 2024, pas du playtest : il manquait au fichier
    const crown = sorts.find(sp => sp.name === 'Crown of Madness');
    ok(!!crown, 'Crown of Madness : présent');
    ok(crown && !crown.ua, 'Crown of Madness : officiel, pas du playtest');
    eq(crown && crown.level, 2, 'Crown of Madness : niveau 2');

    // Quelques niveaux relevés dans la table du document
    [['Telekinetic Fling', 0], ['Life Siphon', 1], ['Ego Whip', 2], ['Intellect Fortress', 3],
     ["Raulothim's Psychic Lance", 4], ['Psionic Blast', 6], ["Abi-Dalzim's Horrid Wilting", 8],
     ['Psychic Scream', 9]].forEach(([n, lvl]) => {
      const sp = sorts.find(x => x.name === n);
      eq(sp && sp.level, lvl, `${n} : niveau ${lvl}`);
    });


    /* ── Sorts parus en 2026 : World of Warcraft et D&D Beyond Drops ──
       Champs releves sur dnd2024.wikidot.com ; descriptions condensees. */
    {
      const wow = sorts.filter(sp => sp.source === 'World of Warcraft');
      eq(wow.length, 69, 'World of Warcraft : 69 sorts');
      eq(sorts.filter(sp => /^D&D Beyond Drops/.test(sp.source || '')).length, 10, 'Drops de juin, septembre et décembre 2026 : 10 sorts');
      /* Les sorts que citent les nouvelles sous-classes existent. */
      ['Rune Strike', 'Death Grip', 'Chains of Ice', 'Throw Glaive', 'Sigil of Flame', 'Metamorphosis',
       'Shadow Word: Pain', 'Void Eruption', 'Prayer of Mending', 'Guardian of Faith', 'Psychic Horror']
        .forEach(n => ok(sorts.some(sp => sp.name === n), n + ' : present'));
      /* Reserves a une sous-classe : la classe reste, la sous-classe existe. */
      const reserves = sorts.filter(sp => sp.sousClasse);
      eq(reserves.length, 23, '23 sorts reserves a une sous-classe (13 Demon Hunter, 10 Lame d ebene)');
      reserves.forEach(sp => ok(['Oath of the Ebon Blade', 'Demon Hunter'].includes(sp.sousClasse), sp.name + ' : sous-classe connue'));
      eq(sorts.find(sp => sp.name === 'Rune Strike')?.classes, ['Paladin'], 'Rune Strike : Paladin');
      eq(sorts.find(sp => sp.name === 'Throw Glaive')?.sousClasse, 'Demon Hunter', 'Throw Glaive : Demon Hunter');
      eq(sorts.filter(sp => sp.especes).map(sp => sp.name).sort(), ['Arcane Pulse', 'Entropic Embrace'], 'sorts ouverts a une espece');
      /* La concentration se lit des deux cotes. */
      [...wow, ...sorts.filter(sp => /^D&D Beyond Drops/.test(sp.source || ''))].forEach(sp => {
        eq(sp.concentration, /^C, /.test(sp.duration), sp.name + ' : concentration coherente avec la duree');
        ok(!/Concentration/.test(sp.duration), sp.name + ' : duree au format du fichier');
        ok(!/^\s*$/.test(sp.desc) && sp.desc.length < 1600, sp.name + ' : description condensee');
      });
      /* Le fichier reste trie par niveau puis par nom. */
      ok(sorts.every((sp, i) => !i || sorts[i - 1].level < sp.level || (sorts[i - 1].level === sp.level && sorts[i - 1].name.localeCompare(sp.name) <= 0)), 'spells-2024.json : trie par niveau puis nom');
      /* Le compendium affiche la reserve de sous-classe et les especes. */
      const Cp = staged('js/compendium.js');
      ok(/function _lanceurs\(item\)/.test(Cp) && /const classes  = _lanceurs\(item\);/.test(Cp), 'compendium : sous-classe et especes affichees');
    }

    // Le filtre du compendium doit proposer le Psion, avec la valeur que porte la donnée
    const J = staged('joueurs.html');
    const filtre = J.slice(J.indexOf('id="comp-filter-class"'), J.indexOf('id="comp-filter-class"') + 900);
    ok(/<option value="Psion">/.test(filtre), 'compendium : le filtre propose le Psion');
    ok(/<option value="Psion">\(UA\) Psion<\/option>/.test(filtre),
       'compendium : le Psion est annoncé comme playtest');
    CLASSES.forEach(c =>
      ok(filtre.includes(`value="${c}"`), `compendium : le filtre propose ${c}`));
  }
}

/* ══════════ Compendium : onglet des dons ══════════ */
{
  const Cp = staged('js/compendium.js');
  const Jx = staged('joueurs.html');
  const Rx = staged('js/rules-2024.js');
  const { _dons, livreSource } = new Function(Rx + ';' + extract(Cp, 'const CATS_DONS') + extract(Cp, 'function _dons()') + ' return { _dons, livreSource };')();
  const dons = _dons();
  const cat = c => dons.filter(d => d.cat === c);
  const nom = n => dons.find(d => d.name === n) || {};
  eq(cat('Origin').length, 38, 'dons : 38 dons d origine');
  eq(cat('Epic Boon').length, 32, 'dons : 32 dons epiques');
  eq(cat('General').length, 113, 'dons : 113 dons generaux');
  ok(cat('Fighting Style').length >= 11, 'dons : styles de combat');
  ok(dons.every(d => d.name && d.desc && d.source), 'dons : nom, description et livre partout');
  eq(nom('Alert').prereq, '', 'Alert : sans prerequis');
  eq(nom('Actor').prereq, 'Level 4+, CHA 13+', 'Actor : niveau 4 et CHA 13');
  eq(nom('Actor').abil, 'CHA', 'Actor : +1 CHA');
  eq(nom('Boon of Fate').prereq, 'Level 19+', 'Boon of Fate : niveau 19');
  eq(nom('Boon of Fate').abil, 'any', 'Boon of Fate : +1 au choix');
  eq(nom('Boon of the Iron Mind').source, livreSource('Boon of the Iron Mind'), 'don d Arcana Unleashed : son livre');
  eq(nom('Defense').cat, 'Fighting Style', 'Defense : style de combat');
  ok(/Paladin/.test(nom('Blessed Warrior').prereq), 'Blessed Warrior : reserve au Paladin');
  eq([cat('Dragonmark').length, cat('Dark Gift').length, cat('Planar Pact').length], [13, 9, 4], 'dons : marques, dons sombres et pactes');
  const ORDRE = ['Origin', 'Dragonmark', 'Dark Gift', 'Planar Pact', 'General', 'Fighting Style', 'Epic Boon'];
  ok(dons.every((d, i) => ORDRE.includes(d.cat) && (!i || ORDRE.indexOf(dons[i-1].cat) <= ORDRE.indexOf(d.cat))), 'dons : groupes par categorie');
  ok(Jx.includes('data-comp-tab="feats"') && Jx.includes('id="comp-filter-feat"'), 'compendium : onglet et filtre des dons');
  ok(/if \(e\.target\.id === 'btn-open-compendium-feat'\)\s+openCompendium\('feats'\);/.test(Jx), 'fiche : bouton des dons pres de Features & Traits');
  ok(/if \(type === 'feat'\) \{ if \(!_addFeat\(item\)\) return; \}/.test(Cp), 'compendium : + Add d un don');
  ok(/c\.customFeatures\.push\(\{ name: item\.name/.test(Cp), 'don ajoute a Features & Traits');
  /* Quitter l'onglet Monstres relancait leur chargement, qui ecrasait la liste
     de l'onglet ouvert (sorts, objets, dons) a son arrivee. */
  ok(/if \(_activeTab === 'monsters'\) _loadTab\('monsters'\);/.test(Cp), 'compendium : les monstres ne se chargent que sur leur onglet');
  ok(/_cache\[tab\] = liste;[\s\S]{0,120}await _poserListe\(tab, liste\);/.test(Cp)
     && /const liste = await _avecPerso\(tab, officielles\);\s+if \(_activeTab !== tab\) return false;/.test(Cp),
     'compendium : un chargement fini en retard n ecrase pas l onglet ouvert');
}

/* ══════════ Compendium : objets magiques du SRD ══════════ */
{
  const Cp = staged('js/compendium.js');
  /* Les objets magiques du SRD sont dans /v2/magicitems/ : l'onglet ne lisait
     que /v2/items/ (203 objets ordinaires) et n'en montrait aucun. */
  ok(/\/v2\/magicitems\/\?document__key__in=\$\{DOC\}/.test(Cp), 'compendium : objets magiques charges');
  ok(/const sources = tab === 'equipment' \? \['magicitems', \.\.\.locaux\]/.test(Cp), 'compendium : la cle du cache change avec les objets magiques');
  /* Regroupement des variantes, sur un echantillon a la forme d'Open5e. */
  const R = new Function(extract(Cp, 'const NOMS_FAMILLES') + extract(Cp, 'function _famille(it)') + extract(Cp, 'function _regrouperVariantes(liste)') + ' return { _regrouperVariantes };')();
  const arme = (n, b) => ({ name: n, category: { name: 'Weapon' }, rarity: { name: 'Rare' }, weapon: { name: b }, desc: 'd' });
  const armure = (n, b) => ({ name: n, category: { name: 'Armor' }, rarity: { name: 'Uncommon' }, armor: { name: b }, desc: 'd' });
  const g = R._regrouperVariantes([
    arme('Flame Tongue Battleaxe', 'Battleaxe'), arme('Flame Tongue Longsword', 'Longsword'),
    { name: 'Defender', category: { name: 'Weapon' }, desc: 'generique' }, arme('Defender (Glaive)', 'Glaive'), arme('Defender (Longsword)', 'Longsword'),
    arme('Battleaxe (+1)', 'Battleaxe'), arme('Longsword (+1)', 'Longsword'), armure('Breastplate (+1)', 'Breastplate'), armure('Plate Armor (+1)', 'Plate Armor'),
    armure('Adamantine Armor (Half Plate)', 'Half Plate Armor'), armure('Adamantine Armor (Breastplate)', 'Breastplate'),
    arme('Glaive of Wounding', 'Glaive'), arme('Greatsword of Wounding', 'Greatsword'),
    { name: 'Bag of Holding', category: { name: 'Wondrous Item' }, desc: 'sac' },
  ]);
  const nom = n => g.find(x => x.name === n) || { variantes: [] };   // absent : le test echoue au lieu de planter
  eq(g.map(x => x.name), ['Adamantine Armor', 'Armor, +1', 'Bag of Holding', 'Defender', 'Flame Tongue', 'Sword of Wounding', 'Weapon, +1'], 'regroupement : une ligne par objet');
  eq(nom('Flame Tongue').variantes.map(v => v._variante), ['Battleaxe', 'Longsword'], 'regroupement : Flame Tongue et ses armes');
  eq(nom('Defender').variantes.length, 2, 'regroupement : l entree generique de Defender cede la place a la famille');
  eq(nom('Weapon, +1').variantes.map(v => v._variante), ['Battleaxe', 'Longsword'], 'regroupement : armes +1 sans les armures');
  eq(nom('Armor, +1').variantes.map(v => v._variante), ['Breastplate', 'Plate Armor'], 'regroupement : armures +1 a part');
  eq(nom('Adamantine Armor').variantes.length, 2, 'regroupement : « Half Plate » reconnu pour « Half Plate Armor »');
  ok(g.some(x => x.name === 'Bag of Holding') && !nom('Bag of Holding').variantes, 'regroupement : un objet seul reste seul');
  /* Ajout : la variante choisie, la rarete lisible, les categories magiques. */
  ok(/item = item\.variantes\[j\] \|\| item\.variantes\[0\];/.test(Cp), 'ajout : la variante choisie');
  ok(/if \(_rarete\(item\)\) entry\.rarity = _rarete\(item\);/.test(Cp), 'ajout : rarete en texte (Open5e la donne en objet)');
  ok(/'Wondrous Item':'magique'/.test(Cp) && /Potion:'consommable'/.test(Cp), 'ajout : Wondrous Item, Potion reconnus');
  /* Prix et poids nuls masques : « 0 gp · 0 lb » laissait croire a un objet gratuit. */
  ok(/parseFloat\(rawCost\) > 0 \? parseFloat\(rawCost\) \+ ' gp' : ''/.test(Cp), 'compendium : prix nul masque');
  ok(/if \(gp != null && gp > 0\) entry\.cost = gp;/.test(Cp), 'ajout : prix nul non enregistre');
  /* La description d'une ligne se deplie au clic. */
  ok(/info\.closest\('\.comp-item'\)\.classList\.toggle\('ouvert'\)/.test(Cp), 'compendium : description depliable');
}

/* ══════════ Lisibilite de la fiche en partie ══════════ */
{
  const J = staged('joueurs.html');
  /* Les noms et champs de texte des lignes passent a la ligne : un <input>
     coupait le nom d'un sort a 36 px sur un ecran de 1024. */
  [['data-feat', 'fk', 'name'], ['data-feat', 'fk', 'source'],
   ['data-spell', 'sk', 'name'], ['data-spell', 'sk', 'typeDegat'], ['data-spell', 'sk', 'portee'], ['data-spell', 'sk', 'action'],
   ['data-atk', 'ak', 'name'], ['data-atk', 'ak', 'typeDegat']].forEach(([cle, k, champ]) => {
    ok(new RegExp('<textarea class="atk-inp nom-souple" rows="1" ' + cle + '="\\$\\{i\\}" data-' + k + '="' + champ + '"').test(J), 'lisibilite : ' + cle + ' ' + champ + ' passe a la ligne');
    ok(!new RegExp('<input class="atk-inp" ' + cle + '="\\$\\{i\\}" data-' + k + '="' + champ + '"').test(J), 'lisibilite : plus d input pour ' + cle + ' ' + champ);
  });
  ok(/<textarea class="res-card-name-inp nom-souple" rows="1" data-ri=/.test(J), 'lisibilite : nom de ressource');
  /* Hauteur au contenu, sans boucle d'observateur ; Entree et sauts colles. */
  ok(/function ajusterHauteur\(ta\)/.test(J), 'lisibilite : ajusterHauteur');
  ok(/requestAnimationFrame\(\(\) => ajusterHauteur\(en\.target\)\)/.test(J), 'lisibilite : ajustement hors du rappel du ResizeObserver');
  ok(/t\.value\.replace\(\/\\n\+\/g, ' '\)/.test(J), 'lisibilite : un saut colle devient une espace');
  ok(/e\.key === 'Enter' && !e\.shiftKey && e\.target\.matches\?\.\('textarea\.nom-souple'\)/.test(J), 'lisibilite : Entree valide le nom');
  /* Une description ouverte fait au moins cinq lignes (51 px avant). */
  ok(/\.exp-desc-area \{ min-height:6\.5rem; max-height:70vh;/.test(J), 'lisibilite : description a hauteur de son texte');
}

/* ══════════ Barre du MJ : onglets ══════════ */
{
  const D = staged('dm.html');
  /* Cinq onglets, chacun avec son panneau, et chaque section dans le bon. */
  const onglets = [...D.matchAll(/class="dm-side-tab" role="tab" data-side="([a-z]+)"/g)].map(m => m[1]);
  eq(onglets, ['joueurs', 'chat', 'creatures', 'rencontres', 'ref'], 'barre MJ : cinq onglets');
  onglets.forEach(o => ok(D.includes('<div class="dm-side-panel" data-side="' + o + '" role="tabpanel">'), 'barre MJ : panneau ' + o));
  const panneau = o => { const i = D.indexOf('<div class="dm-side-panel" data-side="' + o + '"'); const j = D.indexOf('<div class="dm-side-panel"', i + 10); return D.slice(i, j < 0 ? D.indexOf('<!-- Main -->', i) : j); };
  ok(/id="player-list"/.test(panneau('joueurs')), 'barre MJ : la liste des joueurs est sous Joueurs');
  ok(/id="chat-section"/.test(panneau('chat')) && /id="dm-chat-input"/.test(panneau('chat')), 'barre MJ : le chat est sous Chat');
  ok(/id="monster-section"/.test(panneau('creatures')) && /id="friendly-section"/.test(panneau('creatures')), 'barre MJ : monstres et PNJ allies sous Creatures');
  ok(/id="encounter-section"/.test(panneau('rencontres')), 'barre MJ : rencontres');
  ok(/id="ref-cond-grid"/.test(panneau('ref')), 'barre MJ : references');
  /* Les panneaux defilent seuls : c'est ce qui ecrasait la liste des joueurs. */
  ok(/\.dm-side-panel\{display:none;flex:1;min-height:0;flex-direction:column;overflow-y:auto;\}/.test(D), 'barre MJ : chaque panneau defile');
  /* Le badge de non-lus vit sur l'onglet, et plus aucun code ne vise l'ancien en-tete repliable. */
  ok(/data-side="chat"[^>]*>[\s\S]{0,200}id="chat-unread-badge"/.test(D), 'barre MJ : non-lus sur l onglet Chat');
  ok(!/getElementById\('chat-section-header'\)|getElementById\('ref-section-header'\)/.test(D), 'barre MJ : plus de reference aux en-tetes supprimes');
  ok(!/getElementById\('chat-section'\)\.classList\.contains\('collapsed'\)/.test(D), 'barre MJ : le chat hors vue se lit par l onglet');
  /* Ordre : l'initialisation lit les variables du chat ; placee avant leur
     declaration, l'onglet Chat retenu faisait planter tout le script. */
  ok(D.indexOf('let _chatUnread') > 0 && D.indexOf('let _chatUnread') < D.indexOf('(function initOngletsLateraux'), 'barre MJ : initialisation apres les variables du chat');
  /* Relecture : les fleches sur un onglet n'avancent plus le tour, « / » ouvre
     l'onglet Joueurs, les non-lus se comptent par salon. */
  ok(/if \(el && el\.getAttribute\('role'\) === 'tab'\) return;/.test(D), 'barre MJ : fleches sur un onglet hors du tour d initiative');
  ok(/activerOngletLateral\('joueurs'\);\s*\n\s*if \(window\.innerWidth <= 900\) openSidebar\(\);\s*\n\s*document\.getElementById\('player-search'\)\?\.focus\(\);/.test(D), 'barre MJ : « / » ouvre l onglet Joueurs avant le focus');
  ok(/\.dm-side-panel #player-list\{flex:1;min-height:160px;\}/.test(D), 'barre MJ : la liste des joueurs garde une hauteur minimale');
  ok(/compterNonLu\(m\.room\);/.test(D) && /viderNonLus\(_chatRoom\);/.test(D), 'barre MJ : non-lus par salon');
  ok(/class="tab-unread\$\{n \? ' visible' : ''\}"/.test(D), 'barre MJ : pastille de non-lus sur le salon');
}

/* ══════════ Bilan 2 : wiki, recherche, carte, chat du wiki, SW, sorts ══════════ */
{
  const W = staged('js/wiki.js');
  const idx = JSON.parse(staged('search-index.json'));
  /* Chaque ancre de l'index existe dans sa page (les dieux menaient a des
     Trinites disparues). */
  const mortes = idx.filter(e => e.url.includes('#')).filter(e => {
    const [page, ancre] = e.url.split('#');
    try { return !staged(page).includes('id="' + ancre + '"'); } catch { return true; }
  }).map(e => e.url);
  eq(mortes, [], 'recherche : aucune ancre morte dans search-index.json');
  /* Chaque fiche d'organisation ou de personnage est trouvable. */
  ['lore/organisations.html', 'lore/personnages.html'].forEach(p => {
    const ids = [...staged(p).matchAll(/class="char-sheet" id="([^"]+)"/g)].map(m => m[1]);
    eq(ids.filter(id => !idx.some(e => e.url === p + '#' + id)), [], 'recherche : toutes les fiches de ' + p + ' indexees');
  });
  ok(idx.some(e => e.title === 'Mathair' && e.url === 'lore/dieux.html#trinite-nature'), 'recherche : Mathair dans la Trinite de la Nature');
  ok(!/_SEARCH_INDEX_FALLBACK = \[/.test(W), 'recherche : plus de copie de secours perimee');
  const sa = new Function(/const sansAccents = (t => [^;]+);/.exec(W)[0] + ' return sansAccents;')();
  eq([sa('Éllirhom'), sa('Narkûn'), sa('Cïaaïn')], ['ellirhom', 'narkun', 'ciaain'], 'recherche : sans accents');
  ok(/e\.key === 'Enter'[\s\S]{0,120}window\.location\.href = \(liens\[i\] \|\| liens\[0\]\)\.href;/.test(W), 'recherche : Entree ouvre le resultat');
  ok(/\.then\(data => \{ SEARCH_INDEX = data; if \(typeof window\._initRandomPageBtn === 'function'\) window\._initRandomPageBtn\(\); document\.dispatchEvent\(new Event\('index-wiki'\)\); \}\)/.test(W), 'Page Aleatoire : creee quand l index arrive');
  ok(/html \{ scroll-padding-top: calc\(var\(--nav-h\) \+ 1rem\); \}/.test(staged('css/style.css')), 'ancres : titre sous la barre fixe');
  ok(/touch-action: none;/.test(staged('css/style.css')), 'carte : la page ne defile plus sous le doigt');
  const carte = staged('carte.html');
  ok(/if \(deplace > 5 \|\| \(tactile && toucheDeplace > 10\)\) \{ deplace = 0; return; \}/.test(carte) && /zoomVers\(scale \* nouvel \/ ecartPince, cx, cy\);/.test(carte), 'carte : glisser n ouvre pas de page, pincement pour zoomer');
  ok(/if \(tactile && zoneTactile !== zone\)/.test(carte), 'carte tactile : premier toucher = fiche de la zone');
  const sw = staged('service-worker.js');
  ok(/const delai = setTimeout\(\(\) => depuisCache\(\)\.then\(servir\), 3000\);/.test(sw), 'SW : reseau d abord, cache apres 3 s');
  const ch = staged('js/chat.js');
  ok((ch.match(/Object\.assign\(dmConvs, frais\)/g) || []).length === 2, 'chat du wiki : conversations remplacees, pas dupliquees');
  ok(/\.then\(r => \{ if \(!r \|\| !r\.ok\) echec\(\); \}\)/.test(ch), 'chat du wiki : echec d envoi prive signale');
  const sorts = JSON.parse(staged('spells-2024.json').replace(/^﻿/, ''));
  eq(sorts.filter(s => /^crown of madness$/i.test(s.name)).length, 1, 'sorts : Crown of Madness une seule fois');
  /* Rituels : la convention du fichier (« or R ») est lue par la fiche et le compendium. */
  ok(/\(item\.ritual \|\| \/ or R\$\/\.test\(item\.castingTime \|\| ''\)\) \? ' · Ritual'/.test(staged('js/compendium.js')), 'compendium : rituel reconnu');
  eq(ficheSort({ name: 'Detect Magic', level: 1, castingTime: 'Action or R', desc: '' }).action, 'Action (Ritual)', 'fiche : rituel reconnu dans le temps d incantation');
}

/* ══════════ Campagnes (dm.html) ══════════ */
{
  const D = staged('dm.html');
  /* Les fonctions de filtre lisent `campagnes` et `allPlayers` dans leur portée.
     On les déclare ici en `var` : les déclarations de fonction d'un eval sloppy
     fuient vers cette portée, et leurs variables libres s'y résolvent. */
  var ADMIN_USER = 'dm';
  var currentUser = 'dm';
  var campagnes = { actif: '', liste: {} };
  var allPlayers = [];
  eval([
    extract(D, 'function moi()'),
    extract(D, 'function clePerso(username, charId)'),
    extract(D, 'function campagnesTriees()'),
    extract(D, 'function campagneActive()'),
    extract(D, 'function persoVisible(username, charId)'),
    extract(D, 'function persosVisibles(player)'),
    extract(D, 'function joueursVisibles()'),
    extract(D, 'function persoRepresentatif(player)'),
  ].join('\n'));

  const perso = nom => ({ name: nom, character: { classe: 'Bard', niveau: 3 } });
  allPlayers = [
    { username: 'dm',    data: {} },
    { username: 'alice', data: { activeCharId: 'c1', characters: { c1: perso('Lyra'), c2: perso('Nym') } } },
    { username: 'bob',   data: { activeCharId: 'c1', characters: { c1: perso('Thorn') } } },
    { username: 'clara', data: { activeCharId: 'c1', characters: { c1: perso('Sable') } } },
  ];

  eq(clePerso('alice', 'c1'), 'alice::c1', 'clé d\'un personnage');

  /* ── Un MJ sans campagne ne voit personne : il ne voit que SES tables ── */
  eq(campagneActive(), null, 'aucune campagne active par défaut');
  eq(joueursVisibles().map(p => p.username), [], 'sans campagne : personne, pas tout le site');
  ok(!persoVisible('clara', 'c1'), 'sans campagne : un personnage du site reste masqué');

  /* ── Une campagne choisie : seuls ses personnages ── */
  campagnes = {
    actif: 'a',
    liste: {
      a: { nom: 'Les Cendres', membres: ['alice::c1', 'bob::c1'] },
      b: { nom: 'Ayakan',      membres: ['alice::c2', 'clara::c1'] },
    },
  };
  eq(campagneActive().nom, 'Les Cendres', 'campagne active résolue');
  eq(joueursVisibles().map(p => p.username), ['alice', 'bob'],
     'un joueur sans personnage dans la campagne disparaît');
  eq(persosVisibles(allPlayers[1]).map(([cid]) => cid), ['c1'],
     'un joueur ne montre que le personnage de la campagne');
  ok(!persoVisible('alice', 'c2'), 'un personnage d\'une autre campagne est masqué');
  ok(!persoVisible('clara', 'c1'), 'un personnage hors campagne est masqué');

  campagnes.actif = 'b';
  eq(joueursVisibles().map(p => p.username), ['alice', 'clara'], 'changer de campagne change la table');
  campagnes.actif = '';
  eq(joueursVisibles().map(p => p.username), ['alice', 'bob', 'clara'], 'toutes MES campagnes : leurs joueurs, jamais le MJ');
  campagnes.liste.b.membres = ['alice::c2'];
  eq(joueursVisibles().map(p => p.username), ['alice', 'bob'], 'un joueur hors de mes campagnes reste masqué');
  ok(!persoVisible('clara', 'c1'), 'toutes mes campagnes : clara hors table');
  currentUser = 'alice';
  eq(joueursVisibles().map(p => p.username), ['bob'], 'un autre MJ ne se voit pas lui-même');
  currentUser = 'dm';
  campagnes.liste.b.membres = ['alice::c2', 'clara::c1'];
  campagnes.actif = 'b';
  eq(persosVisibles(allPlayers[1]).map(([cid]) => cid), ['c2'], 'le même joueur, l\'autre personnage');

  /* ── Le personnage représentatif suit le filtre ──
     Sans ça, la barre de vie d'alice montrerait Lyra alors qu'on joue Ayakan. */
  eq(persoRepresentatif(allPlayers[1])[0], 'c2',
     'personnage représentatif : l\'actif est hors campagne, on prend le visible');
  campagnes.actif = 'a';
  eq(persoRepresentatif(allPlayers[1])[0], 'c1',
     'personnage représentatif : l\'actif passe le filtre, on le garde');
  campagnes.actif = '';
  eq(persoRepresentatif(allPlayers[1])[0], 'c1', 'sans filtre : le personnage actif');
  eq(persoRepresentatif({ username: 'vide', data: {} })[0], null, 'joueur sans personnage');
  eq(persoRepresentatif(null)[0], null, 'joueur absent');

  /* ── Tri et robustesse ── */
  campagnes = { actif: '', liste: { z: { nom: 'Ayakan' }, a: { nom: 'Les Cendres' } } };
  eq(campagnesTriees().map(([, c]) => c.nom), ['Ayakan', 'Les Cendres'], 'campagnes triées par nom');
  campagnes = { actif: 'fantome', liste: { a: { nom: 'Les Cendres', membres: ['alice::c1', 'bob::c1', 'clara::c1'] } } };
  eq(campagneActive(), null, 'un identifiant inconnu ne filtre rien');
  eq(joueursVisibles().map(p => p.username), ['alice', 'bob', 'clara'],
     'un identifiant inconnu : toutes les campagnes du MJ');
  campagnes = { actif: 'a', liste: { a: { nom: 'Vide' } } };
  eq(joueursVisibles(), [], 'une campagne sans membres ne montre personne');

  /* Comptes MJ : chacun son ecran, les joueurs refuses. */
  {
    let lu = null;
    const est = new Function('ADMIN_USER', 'sbGetPlayer', extract(D, 'async function estCompteMJ(user)') + ' return estCompteMJ;')(
      'dm', async u => { lu = u; return { data: { comptesMJ: ['alice'] } }; });
    globalThis.__testMJ = Promise.resolve(globalThis.__testMJ).then(async () => {
      eq([await est('dm'), await est('alice'), await est('bob')], [true, true, false], 'comptes MJ : dm et ceux qu il designe, pas les joueurs');
      eq(lu, 'dm', 'comptes MJ : la liste est lue sur la fiche de dm');
    });
    ok(/if \(!\(await estCompteMJ\(user\)\)\) throw new Error/.test(D) && /if \(row && await estCompteMJ\(saved\)\) enterDM\(\);/.test(D), 'connexion et session : seulement les comptes MJ');
    ok(/localStorage\.setItem\(cleEtatMJ\(\)/.test(D) && /localStorage\.getItem\(cleEtatMJ\(\)\)/.test(D) && /moi\(\) === ADMIN_USER \? DM_STATE_KEY : DM_STATE_KEY \+ ':' \+ moi\(\)/.test(D), 'etat local par MJ, dm garde le sien');
    ok(/await sauverJoueurMJ\(moi\(\)\);/.test(D) && /return allPlayers\.find\(p => p\.username === moi\(\)\)\?\.data/.test(D), 'campagnes rangees sur la fiche du MJ connecte');
    ok(/'private:' \+ \[moi\(\), joueur\]/.test(D) && /username: moi\(\), message: msg/.test(D), 'chat : les salons du MJ connecte');
    ok(!/ADMIN_USER, joueur|username: ADMIN_USER/.test(D), 'chat : plus rien au nom de dm pour un autre MJ');
  }
}

/* ══════════ Butin (dm.html) ══════════ */
{
  const D = staged('dm.html');
  /* Un `const` declare dans un eval ne fuit pas vers la portee appelante :
     on redeclare la liste en global, en verifiant qu.elle suit la source. */
  BUT_MONNAIES = ['pp', 'gp', 'ep', 'sp', 'cp'];
  ok(extract(D, 'const BUT_MONNAIES').includes("'pp', 'gp', 'ep', 'sp', 'cp'"),
     'liste des monnaies inchangee dans la source');
  eval(extract(D, 'function partagerButin('));
  eval(extract(D, 'function lireLigneObjet('));
  eval(extract(D, 'function lireObjets('));

  /* Partage a parts egales, denomination par denomination */
  const a = partagerButin({ gp: 100 }, 4);
  eq(a.part.gp, 25, '100 po pour 4 : 25 chacun');
  eq(a.reste.gp, 0, 'pas de reste');

  const b = partagerButin({ gp: 7 }, 3);
  eq(b.part.gp, 2, '7 po pour 3 : 2 chacun');
  eq(b.reste.gp, 1, 'le reste est annonce, pas converti');

  const c = partagerButin({ pp: 3, gp: 25, sp: 11 }, 2);
  eq([c.part.pp, c.part.gp, c.part.sp], [1, 12, 5], 'chaque denomination se partage separement');
  eq([c.reste.pp, c.reste.gp, c.reste.sp], [1, 1, 1], 'restes par denomination');

  /* Sans beneficiaire, rien ne se distribue et tout reste */
  const d = partagerButin({ gp: 10 }, 0);
  eq(d.part.gp, 0, 'aucun beneficiaire : aucune part');
  eq(d.reste.gp, 10, 'aucun beneficiaire : tout reste');

  /* Valeurs absurdes : on ne distribue pas de dette */
  const e = partagerButin({ gp: -5, sp: 'x' }, 2);
  eq(e.part.gp, 0, 'montant negatif ramene a zero');
  eq(e.part.sp, 0, 'montant illisible ramene a zero');

  /* Lecture des objets */
  eq(lireLigneObjet('Potion'), { qty: 1, name: 'Potion' }, 'objet simple');
  eq(lireLigneObjet('2x Torch'), { qty: 2, name: 'Torch' }, 'quantite avec x');
  eq(lireLigneObjet('3 × Arrow'), { qty: 3, name: 'Arrow' }, 'quantite avec le signe multiplier');
  eq(lireLigneObjet('  '), null, 'ligne vide ignoree');
  eq(lireLigneObjet('0x Rien'), { qty: 1, name: 'Rien' }, 'quantite nulle ramenee a un');
  eq(lireObjets('Potion' + "\n" + "\n" + '2x Torch').length, 2, 'lignes vides sautees');
  eq(lireObjets('').length, 0, 'texte vide');
}

/* ══════════ Arcana Unleashed (15 septembre 2026) ══════════ */
{
  /* Ce que le livre annonce, et qui sert de reference a tout ce bloc.
     Le bestiaire fait exception : sur ses 19 creatures, quatre seulement ont un
     bloc complet hors du livre. Les quinze autres sont volontairement absentes —
     les inventer donnerait un compendium qui a l'air complet et qui ment a la
     table. Le compte de 4 est donc un choix, pas un oubli, et le test le fige
     pour qu'on s'en souvienne le jour ou quelqu'un voudra "completer". */
  const LIVRE = 'Arcana Unleashed';

  const R = staged('js/rules-2024.js');
  const R2 = new Function(R + '; return { BACKGROUND_DATA, ORIGIN_FEATS, GENERAL_FEATS,'
    + ' SUBCLASS_DATA, FEATURE_CHOICES, SOURCE_LIVRE, livreSource, donsDisponibles };')();
  /* Les cles de competence sont celles de la fiche : un historique qui en nomme
     une autre passerait la relecture et ne cocherait rien a l'ecran. */
  const CLES_COMP = extract(staged('joueurs.html'), 'const SKILLS = [')
    .match(/key:'([a-z]+)'/g).map(x => x.slice(5, -1));

  /* ── Les 33 sorts ── */
  {
    const sorts = JSON.parse(staged('spells-2024.json').replace(/^﻿/, ''));
    const au = sorts.filter(sp => sp.source === LIVRE);
    eq(au.length, 33, '33 sorts du livre');

    /* Sept des 33 sont des reprises d'anciens livres, les 26 autres sont
       inedits. Si ce partage derive, c'est qu'une entree a ete mal rattachee. */
    const REPRISES = ['Wither and Bloom', 'Catnap', 'Enervation', 'Negative Energy Flood',
                      'Power Word Pain', 'Illusory Dragon', 'Invulnerability'];
    const noms = new Set(au.map(sp => sp.name));
    REPRISES.forEach(n => ok(noms.has(n), 'sort repris : ' + n));

    /* Onze sorts de niveau 7 ou plus : « plus de la moitie » des 33 sont de
       niveau 5+, ce qui est la promesse du livre. */
    ok(au.filter(sp => sp.level >= 5).length > au.length / 2,
       'plus de la moitie des sorts sont de niveau 5+');

    au.forEach(sp => {
      ok(Number.isInteger(sp.level) && sp.level >= 0 && sp.level <= 9, sp.name + ' : niveau');
      ok(!!sp.school, sp.name + ' : ecole');
      ok(Array.isArray(sp.classes) && sp.classes.length > 0, sp.name + ' : au moins une classe');
      /* Invulnerability tient en une phrase de 53 signes : le seuil attrape une
         description vide ou tronquee, il n'exige pas une longueur. */
      ok((sp.desc || '').length > 40, sp.name + ' : description');
      ok(!!sp.castingTime && !!sp.range && !!sp.duration, sp.name + ' : en-tete complet');
      /* L'en-tete vit dans les champs structures. Le recopier en tete du texte
         casse l'apercu du compendium, qui affiche la premiere ligne : on y
         lisait « Casting Time: Action » a la place du sort. */
      ok(!/^(Casting Time|Range|Components|Duration|Level|School)\s*:/i.test(sp.desc),
         sp.name + ' : pas d\'en-tete recopie dans la description');
      /* La concentration se lit dans la duree : les deux doivent s'accorder,
         sinon la fiche affiche un sort concentre qui n'en est pas un. */
      eq(sp.concentration, /^C[,\s]/.test(sp.duration), sp.name + ' : concentration coherente');
      /* Le rituel s'ecrit « … or R » dans le temps d'incantation, comme partout
         ailleurs dans le fichier — pas dans le drapeau. */
      eq(sp.ritual, false, sp.name + ' : le rituel se note dans castingTime');
      ok(/^[a-z0-9-]+$/.test(sp.slug), sp.name + ' : slug');
    });
    /* Dueling Ground est le seul rituel du lot : c'est ce qui verifie que la
       convention « or R » a bien ete appliquee au lieu du drapeau. */
    ok(/ or R$/.test((au.find(sp => sp.name === 'Dueling Ground') || {}).castingTime || ''),
       'Dueling Ground : rituel note dans le temps d\'incantation');
  }

  /* ── Les 10 historiques et les 10 dons d'origine ── */
  {
    const HISTORIQUES = ['Agent of the Ninth Quill', 'Bejeweled Conclave Spy',
      'Cosmic Dawn Experiment', 'Covenant of the Grave Recruit', 'Crucible Storm Chaser',
      'Familiar Trainer', 'Horizon Weaver Initiate', 'Phantasmic Circus Trouper',
      'Seer Apprentice', 'Ward of the Sheltering Hands'];
    eq(HISTORIQUES.filter(h => R2.BACKGROUND_DATA[h]).length, 10, '10 historiques du livre');

    /* Chaque historique donne le don de sa faction, un pour un. Cette bijection
       est ce qui a servi a recouper deux listes trouvees separement : si elle
       casse, c'est qu'un don ou un historique a ete mal recopie. */
    const dons = HISTORIQUES.map(h => R2.BACKGROUND_DATA[h].feat);
    eq(new Set(dons).size, 10, 'un don d\'origine distinct par historique');
    dons.forEach(d => ok(!!R2.ORIGIN_FEATS[d], 'don d\'origine defini : ' + d));

    HISTORIQUES.forEach(h => {
      const b = R2.BACKGROUND_DATA[h];
      eq(b.abilities.length, 3, h + ' : trois caracteristiques');
      eq(b.skillKeys.length, 2, h + ' : deux competences');
      b.skillKeys.forEach(k => ok(CLES_COMP.includes(k), h + ' : competence connue — ' + k));
      ok(!!b.tool, h + ' : un outil');
      eq(R2.livreSource(h), 'Arcana Unleashed (2026)', h + ' : livre indique');
    });
  }

  /* ── Dons generaux, dons epiques, style de combat ── */
  {
    const ADEPTES = ['Abjuration', 'Conjuration', 'Divination', 'Enchantment',
                     'Evocation', 'Illusion', 'Necromancy', 'Transmutation'];
    ADEPTES.forEach(ecole =>
      ok(!!R2.GENERAL_FEATS[ecole + ' Adept'], 'don d\'ecole : ' + ecole + ' Adept'));

    ['Elemental Familiar', 'Otherworldly Familiar', 'Soothing Familiar', 'Warlike Familiar']
      .forEach(d => {
        ok(!!R2.GENERAL_FEATS[d], 'don de familier : ' + d);
        ok(/Familiar Friend/.test(R2.GENERAL_FEATS[d].prereq),
           d + ' : prerequis Familiar Friend');
      });

    /* Les dons epiques sont reserves au niveau 19. Les lister plus tot revient
       a proposer un choix que la regle refuse — c'est precisement ce qui
       arrivait tant que GENERAL_FEATS etait affiche tel quel.

       Les douze du Player's Handbook 2024, verifies sur aidedd.org et
       dnd2024.wikidot.com : les deux listes concordent exactement. Le site n'en
       avait que trois, et les trois viennent d'un autre livre — le niveau 19 ne
       proposait donc aucun don du livre de base. */
    const EPIQUES_PHB = [
      'Boon of Combat Prowess', 'Boon of Dimensional Travel', 'Boon of Energy Resistance',
      'Boon of Fate', 'Boon of Fortitude', 'Boon of Irresistible Offense',
      'Boon of Recovery', 'Boon of Skill', 'Boon of Speed', 'Boon of Spell Recall',
      'Boon of the Night Spirit', 'Boon of Truesight',
    ];
    /* Ceux-la viennent d'Arcana Unleashed : ils restent, et l'infobulle doit le
       dire maintenant que la liste melange deux livres. */
    const EPIQUES_AU = ['Boon of Erupting Spellpower', 'Boon of Magic School Mastery',
                        'Boon of the Iron Mind'];
    /* Heroes of Faerûn, Astarion's Book of Hungers, Forge of the Artificer. */
    const EPIQUES_AUTRES = ['Boon of Bloodshed', 'Boon of Bountiful Health', 'Boon of Communication',
      'Boon of Desperate Resilience', 'Boon of Exquisite Radiance', 'Boon of Fluid Forms', "Boon of Fortune's Favor",
      'Boon of Poison Mastery', 'Boon of Revelry', 'Boon of Terror', 'Boon of the Bright Sun', 'Boon of the Furious Storm',
      'Boon of the Soul Drinker', 'Boon of Blazing Dawn', 'Boon of Looming Shadows', 'Boon of Misty Escape', 'Boon of Siberys'];
    EPIQUES_AUTRES.forEach(d => ok(!!R2.livreSource(d), d + ' : livre indique'));
    const EPIQUES = [...EPIQUES_PHB, ...EPIQUES_AU, ...EPIQUES_AUTRES];
    EPIQUES.forEach(d => {
      ok(R2.GENERAL_FEATS[d] && R2.GENERAL_FEATS[d].epic === true, d + ' : marque epique');
      ok(R2.GENERAL_FEATS[d] && R2.GENERAL_FEATS[d].asi === true, d + ' : porte un +1');
      ok(/^Level 19\+/.test(R2.GENERAL_FEATS[d]?.prereq || ''), d + ' : prerequis niveau 19');
      ok(/\b30\b/.test(R2.GENERAL_FEATS[d]?.desc || ''), d + ' : le plafond de 30 est dit');
      ok(!R2.donsDisponibles(4).includes(d), d + ' : absent au niveau 4');
      ok(!R2.donsDisponibles(18).includes(d), d + ' : absent au niveau 18');
      ok(R2.donsDisponibles(19).includes(d), d + ' : propose au niveau 19');
    });
    EPIQUES_PHB.forEach(d => eq(R2.livreSource(d), '', d + ' : du PHB, aucun livre a signaler'));
    EPIQUES_AU.forEach(d => ok(/Arcana Unleashed/.test(R2.livreSource(d)),
       d + ' : vient d Arcana Unleashed et doit le dire'));
    /* Aucun autre don ne doit porter le drapeau epique : un don ordinaire
       marque epic disparaitrait de la liste avant le niveau 19. */
    eq(Object.keys(R2.GENERAL_FEATS).filter(d => R2.GENERAL_FEATS[d].epic).sort(),
       [...EPIQUES].sort(), 'la liste des dons epiques est exactement celle-la');
    eq(R2.donsDisponibles(19).length - R2.donsDisponibles(4).length, EPIQUES.length,
       'les dons epiques s\'ajoutent au niveau 19, et rien d\'autre');
    /* Un appel sans niveau ne doit pas ouvrir les dons epiques par accident. */
    ok(!R2.donsDisponibles().some(d => EPIQUES.includes(d)),
       'sans niveau connu, pas de don epique');

    /* Tout don doit dire ce qu'il fait : une entree vide passerait inapercue au
       milieu de soixante. Le seuil est bas expres — « Gain proficiency with Heavy
       armor. » est une description complete, et elle fait trente signes. */
    Object.entries(R2.GENERAL_FEATS).forEach(([nom, f]) =>
      ok((f.desc || '').length > 25, 'don decrit : ' + nom));
    Object.entries(R2.ORIGIN_FEATS).forEach(([nom, d]) =>
      ok(String(d).length > 25, 'don d\'origine decrit : ' + nom));
  }

  /* ── Objets magiques ── */
  {
    const objets = JSON.parse(staged('items-arcana-unleashed.json'));
    eq(objets.length, 52, '52 objets magiques');

    /* La repartition par rarete est le releve du livre. Elle sert de controle :
       un objet mal classe ou perdu se voit tout de suite ici. */
    const parRarete = {};
    objets.forEach(o => { parRarete[o.rarity] = (parRarete[o.rarity] || 0) + 1; });
    /* Compare des paires triees : eq() compare cle a cle dans l'ordre, et celui
       des raretes depend de l'ordre alphabetique des objets. */
    eq(Object.entries(parRarete).sort(),
       [['Artifact', 2], ['Common', 9], ['Legendary', 3], ['Rare', 15],
        ['Uncommon', 20], ['Very Rare', 3]],
       'repartition des raretes');

    /* Le filtre de categories du compendium se construit a partir des donnees :
       une categorie inedite par objet donnerait un menu illisible. */
    const CATS = ['Wondrous Items', 'Magic Items', 'Weapon', 'Armor'];
    const vus = new Set();
    objets.forEach(o => {
      ok(CATS.includes(o.category), o.name + ' : categorie du filtre — ' + o.category);
      ok((o.desc || '').length > 80, o.name + ' : description');
      eq(o.source, LIVRE, o.name + ' : livre d\'origine');
      eq(typeof o.requires_attunement, 'boolean', o.name + ' : attunement booleen');
      ok(!vus.has(o.name), o.name + ' : objet en double');
      vus.add(o.name);
      /* L'en-tete reprend rarete et type, comme dans items-eberron.json. */
      ok(o.desc.startsWith(o.rarity), o.name + ' : en-tete commence par la rarete');
    });
  }

  /* ── Bestiaire ── */
  {
    const monstres = JSON.parse(staged('monsters-arcana-unleashed.json'));
    eq(monstres.length, 4, '4 blocs de monstres publiquement disponibles sur 19');
    eq(monstres.map(m => m.name).sort(),
       ['Living Vitriolic Sphere', 'Spellguard', 'Taisus', 'Venger'],
       'les quatre blocs complets');

    monstres.forEach(m => {
      ok(m.armor_class > 0, m.name + ' : CA');
      ok(m.hit_points > 0, m.name + ' : points de vie');
      ok(!!m.hit_dice, m.name + ' : des de vie');
      ok(typeof m.cr === 'number' && m.cr > 0, m.name + ' : facteur de puissance');
      ok(m.actions.length > 0, m.name + ' : au moins une action');
      ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma']
        .forEach(c => ok(m[c] > 0, m.name + ' : ' + c));
      ok(Object.keys(m.speed).length > 0, m.name + ' : vitesse');
      eq(m.source, LIVRE, m.name + ' : livre d\'origine');
      /* Chaque action porte un nom ET un texte : un decoupage rate produit des
         entrees a moitie vides, et c'est arrive — les actions legendaires de
         Venger avaient atterri dans ses reactions. */
      ['special_abilities', 'actions', 'bonus_actions', 'reactions', 'legendary_actions']
        .forEach(k => (m[k] || []).forEach(a => {
          ok(!!a.name && a.desc.length > 10, m.name + ' : ' + k + ' — ' + a.name);
        }));
    });
    /* Venger : le decoupage en sections a deja echoue ici, parce que son intitule
       porte un suffixe (« LEGENDARY ACTIONS (4 uses in Lair) »). */
    const venger = monstres.find(m => m.name === 'Venger');
    eq(venger.reactions.length, 1, 'Venger : une seule reaction');
    eq(venger.legendary_actions.map(a => a.name),
       ['Booming Censure', 'Crimson Strike', 'Magic-Binding Chains'],
       'Venger : ses trois actions legendaires, pas ailleurs');
  }

  /* ── Les fichiers sont effectivement charges ──
     Un fichier de donnees present dans le depot et absent des chargeurs est du
     contenu invisible : le depot grossit, l'application ne change pas. */
  {
    const C = staged('js/compendium.js');
    ok(C.includes('items-arcana-unleashed.json'), 'compendium : objets charges');
    ok(C.includes('monsters-arcana-unleashed.json'), 'compendium : monstres charges');
    ok(/item\.source \? /.test(C) || /_livre\(item\)/.test(C),
       'compendium : le livre d\'origine est affiche');

    /* Le cache persistant du compendium garde objets et monstres 24 h et
       survit aux bumps du service worker. Si sa cle ne depend pas des
       suppplements charges, ajouter un fichier ne change rien a l'ecran
       pendant une journee — on livre 52 objets que personne ne voit. */
    const cle = new Function(
      C.slice(C.indexOf('const ITEMS_LOCAUX'), C.indexOf('async function _persistGet'))
      + '; return _cleCache;')();
    ok(cle('equipment').includes('items-arcana-unleashed.json'),
       'cache compendium : la cle des objets porte les suppplements');
    ok(cle('monsters').includes('monsters-arcana-unleashed.json'),
       'cache compendium : la cle des monstres porte les suppplements');
    ok(cle('equipment') !== cle('monsters'), 'cache compendium : une cle par onglet');
    eq(cle('spells'), '__comp__spells',
       'cache compendium : les sorts sont un fichier local, pas de supplement dans la cle');

    const M = staged('js/monsters.js');
    ok(M.includes('monsters-arcana-unleashed.json'), 'bestiaire : fichier declare');

    const SW = staged('service-worker.js');
    ['items-arcana-unleashed.json', 'monsters-arcana-unleashed.json'].forEach(f =>
      ok(SW.includes(f), 'service worker : ' + f + ' pre-cache'));
  }
}

/* ══════════ Objets magiques 2024 hors SRD (items-hors-srd-2024.json) ══════════ */
{
  const objets = JSON.parse(staged('items-hors-srd-2024.json'));
  eq(objets.length, 196, 'objets hors SRD : 196');
  const CATS = ['Armor', 'Weapon', 'Wondrous Item', 'Rod', 'Potion', 'Ring', 'Staff', 'Wand', 'Scroll'];
  const RAR = /^(Common|Uncommon|Rare|Very Rare|Legendary|Artifact)( – (Uncommon|Rare|Very Rare|Legendary))?$/;
  const autres = new Set(['items-arcana-unleashed.json', 'items-eberron.json', 'items-faerun-heroes.json', 'items-faerun-adventures.json']
    .flatMap(f => JSON.parse(staged(f).replace(/^﻿/, '')).map(o => o.name.toLowerCase())));
  const vus = new Set();
  objets.forEach(o => {
    ok(CATS.includes(o.category), o.name + ' : categorie d Open5e — ' + o.category);
    ok(RAR.test(o.rarity), o.name + ' : rarete lisible — ' + o.rarity);
    ok(o.desc.startsWith(o.rarity + ' '), o.name + ' : en-tete commence par la rarete');
    ok(o.desc.split('\n\n')[1] && o.desc.split('\n\n')[1].length > 20, o.name + ' : description');
    ok(!!o.source && !/^Source:|^DND /.test(o.source), o.name + ' : livre d origine propre — ' + o.source);
    eq(typeof o.requires_attunement, 'boolean', o.name + ' : attunement booleen');
    ok(!/\d,\d{3}/.test(o.cost), o.name + ' : cout sans separateur de milliers (le compendium lit parseFloat)');
    ok(!vus.has(o.name), o.name + ' : en double');
    ok(!autres.has(o.name.toLowerCase()), o.name + ' : deja dans un autre fichier local');
    vus.add(o.name);
  });
  const nom = n => objets.find(o => o.name === n) || {};
  eq([nom('Book of Vile Darkness').rarity, nom('Book of Vile Darkness').source], ['Artifact', "Dungeon Master's Guide (2024)"], 'Book of Vile Darkness');
  /* Deja dans le SRD sous un nom generique : pas de doublon, mais trouvable
     sous le nom usuel. */
  ['Deck of Many Things', "Heward's Handy Haversack", "Quaal's Feather Token", 'Orb of Dragonkind'].forEach(n =>
    ok(!objets.some(o => o.name === n), n + ' : pas en double avec le SRD'));
  const Cp = staged('js/compendium.js');
  const nomUsuel = new Function(Cp.slice(Cp.indexOf('const NOMS_USUELS'), Cp.indexOf('const NOMS_FAMILLES')) + ' return nomUsuel;')();
  eq(nomUsuel('Mysterious Deck'), 'Deck of Many Things', 'recherche : Mysterious Deck sous son nom usuel');
  eq(nomUsuel('Feather Token (Anchor)'), "Quaal's Feather Token", 'recherche : variantes de Feather Token');
  ok(/nomUsuel\(i\.name\)\.toLowerCase\(\)\.includes\(query\)/.test(Cp), 'recherche : le nom usuel est cherche');
  eq(nom('Moonblade').requires_attunement, true, 'Moonblade : harmonisation');
  eq(nom('Frostmourne').category, 'Weapon', 'Frostmourne : arme');
  eq(nom('Potion of Mana').rarity, 'Common – Rare', 'Potion of Mana : trois puissances');
  /* Branchement. */
  ok(staged('js/compendium.js').includes("'items-hors-srd-2024.json'"), 'compendium : objets hors SRD charges');
  ok(staged('service-worker.js').includes("'items-hors-srd-2024.json'"), 'service worker : objets hors SRD pre-caches');
}

/* ══════════ Synchro joueur ↔ MJ : fusion a trois versions ══════════ */
{
  const Dm = staged('dm.html');
  const Jx = staged('joueurs.html');
  const bout = (src, debut, fin) => src.slice(src.indexOf(debut), src.indexOf(fin));
  /* Le moteur cote joueur. */
  const { fusionDonnees, cheminsModifies } = new Function(
    bout(Jx, 'function _estObjet(v)', 'function poserBaseJoueur(')
    + ' return { fusionDonnees, cheminsModifies };')();
  const base = { _rev: 4, characters: { a: { character: { pvActuel: 30, conditions: [], notes: 'x' }, inventory: { items: [1] } } } };
  const joueur = JSON.parse(JSON.stringify(base)); joueur.characters.a.character.notes = 'nouvelle note'; joueur.characters.a.inventory.items.push(2);
  const mj = JSON.parse(JSON.stringify(base)); mj._rev = 5; mj.characters.a.character.pvActuel = 18; mj.characters.a.character.conditions = ['Poisoned'];
  const f = fusionDonnees(base, joueur, mj);
  eq(f.characters.a.character.pvActuel, 18, 'fusion : les degats du MJ restent');
  eq(f.characters.a.character.conditions, ['Poisoned'], 'fusion : la condition du MJ reste');
  eq(f.characters.a.character.notes, 'nouvelle note', 'fusion : la note du joueur reste');
  eq(f.characters.a.inventory.items, [1, 2], 'fusion : l objet ajoute par le joueur reste');
  eq(f._rev, 5, 'fusion : la revision est celle du serveur');
  const sansCle = JSON.parse(JSON.stringify(base)); delete sansCle.characters.a.character.notes;
  ok(!('notes' in fusionDonnees(base, sansCle, mj).characters.a.character), 'fusion : une suppression est rejouee');
  eq(cheminsModifies(base, JSON.parse(JSON.stringify(base))), [], 'fusion : rien de change, rien a rejouer');

  /* L'ecriture du MJ : un joueur ecrit entre la lecture et l'envoi. */
  {
    const code = bout(Dm, 'const _baseMJ = {};', '/* ══════════════════════════════════════════\n   Session / Auth');
    let serveur = { _rev: 7, characters: { a: { character: { pvActuel: 40, emplacementsUtilises: { 1: 0 } } } } };
    let lectures = 0, envois = 0;
    const sbGetPlayer = async () => {
      lectures++;
      /* Juste apres la premiere lecture du MJ, le joueur coche un emplacement. */
      const copie = JSON.parse(JSON.stringify(serveur));
      if (lectures === 1) { serveur.characters.a.character.emplacementsUtilises[1] = 1; serveur._rev = 8; }
      return { data: copie };
    };
    const sbFetch = async (url, opts) => {
      envois++;
      const cond = /_rev=eq\.(\d+)/.exec(url);
      const ecrit = JSON.parse(opts.body).data;
      if (cond && parseInt(cond[1]) !== serveur._rev) return { ok: true, json: async () => [] };
      serveur = ecrit;
      return { ok: true, json: async () => [{ username: 'aria' }] };
    };
    const { sauverJoueurMJ, poserBase } = new Function('allPlayers', 'sbGetPlayer', 'sbFetch',
      code + ' return { sauverJoueurMJ, poserBase };')(
      globalThis.__joueursMJ = [{ username: 'aria', data: JSON.parse(JSON.stringify({ _rev: 7, characters: { a: { character: { pvActuel: 40, emplacementsUtilises: { 1: 0 } } } } })) }],
      sbGetPlayer, sbFetch);
    poserBase('aria', globalThis.__joueursMJ[0].data);
    globalThis.__joueursMJ[0].data.characters.a.character.pvActuel = 33;   // le MJ inflige 7 degats
    globalThis.__testMJ = sauverJoueurMJ('aria').then(() => {
      eq(serveur.characters.a.character.pvActuel, 33, 'MJ : ses degats sont ecrits');
      eq(serveur.characters.a.character.emplacementsUtilises[1], 1, 'MJ : l emplacement coche par le joueur entre-temps n est pas efface');
      eq(serveur._rev, 9, 'MJ : ecrit apres la revision du joueur');
      eq(envois, 2, 'MJ : premier envoi refuse, second accepte');
    });
  }

  /* Bilan 2 : conflit avec une base en retard (mode Polling) — les degats du
     joueur ne sont plus annules au second essai. */
  {
    const code = bout(Dm, 'const _baseMJ = {};', '/* ══════════════════════════════════════════\n   Session / Auth');
    let serveur = { _rev: 7, characters: { a: { character: { pvActuel: 22, conditions: [] } } } };
    let lectures = 0;
    const sbGetPlayer = async () => {
      lectures++;
      const copie = JSON.parse(JSON.stringify(serveur));
      if (lectures === 1) { serveur.characters.a.character.pvActuel = 20; serveur._rev = 8; }
      return { data: copie };
    };
    const sbFetch = async (url, opts) => {
      const cond = /_rev=eq\.(\d+)/.exec(url);
      const ecrit = JSON.parse(opts.body).data;
      if (cond && parseInt(cond[1]) !== serveur._rev) return { ok: true, json: async () => [] };
      serveur = ecrit;
      return { ok: true, json: async () => [{ username: 'bo' }] };
    };
    const joueursMJ = [{ username: 'bo', data: { _rev: 6, characters: { a: { character: { pvActuel: 30, conditions: [] } } } } }];
    const { sauverJoueurMJ, poserBase } = new Function('allPlayers', 'sbGetPlayer', 'sbFetch', code + ' return { sauverJoueurMJ, poserBase };')(joueursMJ, sbGetPlayer, sbFetch);
    poserBase('bo', joueursMJ[0].data);                                   // base en retard : revision 6
    joueursMJ[0].data.characters.a.character.conditions = ['Prone'];      // le MJ coche Prone
    const avant = globalThis.__testMJ;
    globalThis.__testMJ = Promise.resolve(avant).then(() => sauverJoueurMJ('bo')).then(() => {
      eq([serveur.characters.a.character.pvActuel, serveur.characters.a.character.conditions], [20, ['Prone']], 'MJ : conflit, base en retard — les PV du joueur restent, Prone s ajoute');
    });
  }

  /* Bilan 2 : fiche ouverte hors ligne, personnage affiche, editeur admin. */
  {
    const fas = extract(Jx, 'function fusionAvecServeur(serveur)');
    const moteur = bout(Jx, 'function _estObjet(v)', 'function poserBaseJoueur(');
    const mk = (base, pd) => {
      const etat = { snap: 0, banniere: 0, pd };
      const f = new Function('baseJoueur', 'etat', 'saveConflictSnapshot', 'showConflictBanner', 'setTimeout',
        moteur + 'let playerData = etat.pd; const currentUser = "aria";' + fas + ' return fusionAvecServeur;')(
        () => base, etat, () => { etat.snap++; return true; }, () => { etat.banniere++; }, fn => fn());
      return [f, etat];
    };
    const srv = { _rev: 9, activeCharId: 'b', characters: { a: { character: { pvActuel: 30 } }, b: { character: {} } } };
    let [f, etat] = mk(null, { _rev: 3, activeCharId: 'a', characters: { a: { character: { pvActuel: 22, notes: 'hors ligne' } }, b: { character: {} } } });
    const r1 = f(srv);
    eq([etat.snap, etat.banniere, r1.characters.a.character.pvActuel], [1, 1, 30], 'sans base : la version locale est mise de cote avant d etre remplacee');
    eq(r1.activeCharId, 'a', 'le personnage affiche reste celui de cet appareil');
    const base = { _rev: 3, activeCharId: 'a', characters: { a: { character: { pvActuel: 30 } }, b: { character: {} } } };
    [f, etat] = mk(base, { _rev: 3, activeCharId: 'a', characters: { a: { character: { pvActuel: 22 } }, b: { character: {} } } });
    const r2 = f({ ...srv, characters: { a: { character: { pvActuel: 30, conditions: ['Prone'] } }, b: { character: {} } } });
    eq([etat.snap, r2.characters.a.character.pvActuel, r2.characters.a.character.conditions, r2.activeCharId], [0, 22, ['Prone'], 'a'], 'avec base : fusion, rien de mis de cote, personnage garde');
    ok(/if \(!lireAttente\(savedUser\)\) poserBaseJoueur\(data, true\);/.test(Jx), 'ouverture hors ligne : la copie locale sert de base');
    ok((Jx.match(/remplacerDonnees\(fusionAvecServeur\(/g) || []).length === 2 && !/remplacerDonnees\(base \? fusionDonnees/.test(Jx), 'temps reel et rattrapage passent par fusionAvecServeur');
    ok(/if \(cb\.checked === cb\.defaultChecked\) return;/.test(Jx) && !/c\.conditions = \[\];\s+document\.querySelectorAll\('\.ae-condition'\)/.test(Jx), 'admin : seules les cases touchees changent les conditions');
    ok(/'Grappled','Incapacitated','Invisible','Paralyzed','Petrified','Poisoned','Prone','Restrained','Stunned','Unconscious','Concentrating'\]/.test(Jx) && !/'Slowed'/.test(Jx), 'admin : conditions 2024, sans Slowed');
  }

  {
    const nl = new Function(extract(staged('dm.html'), 'function nomLibre(nom, pris)') + ' return nomLibre;')();
    eq([nl('Goblin', new Set()), nl('Goblin', new Set(['Goblin'])), nl('Goblin 1', new Set(['Goblin 1', 'Goblin 2']))], ['Goblin', 'Goblin 2', 'Goblin 3'], 'MJ : pas deux creatures du meme nom');
  }
  /* Bilan 2 : service worker et calendrier. */
  {
    const sw = staged('service-worker.js');
    ok(/cache\.add\(new Request\(url, \{ cache: 'reload' \}\)\)/.test(sw) && !/Promise\.allSettled/.test(sw), 'SW : pre-cache sans le cache HTTP, JS/CSS obligatoires');
    const cal = staged('calendrier.html');
    const fc = new Function(extract(cal, 'function fusionCal(base, local, serveur)') + ' return fusionCal;')();
    const b = { currentDay: 5, events: { '12': { note: 'a' } } };
    eq(fc(b, { currentDay: 5, events: { '12': { note: 'a' }, '15': { note: 'MJ' } } }, { currentDay: 5, events: { '12': { note: 'a' }, '20': { note: 'joueur' } } }).events,
       { '12': { note: 'a' }, '20': { note: 'joueur' }, '15': { note: 'MJ' } }, 'calendrier : les notes des deux cotes restent');
    eq(fc(b, { currentDay: 5, events: {} }, { currentDay: 6, events: { '12': { note: 'a' } } }), { currentDay: 6, events: {} }, 'calendrier : une suppression locale part, le jour du serveur reste');
    ok(/window\.addEventListener\('online', \(\) => \{ if \(calEnAttente\(\)\) saveToServer\(\); \}\);/.test(cal) && /return !!base &&/.test(cal), 'calendrier : renvoi au retour du reseau, pas de resurrection sans base');
    ok(/function lireBaseCal\(\) \{ return _baseCal; \}/.test(cal) && (cal.match(/setItem\(CAL_BASE_KEY/g) || []).length === 1, 'calendrier : la base est propre a l onglet');
    const anneeInput = cal.slice(cal.indexOf("getElementById('year-input').addEventListener"), cal.indexOf("getElementById('btn-aujourdhui').addEventListener"));
    ok(anneeInput.length > 50 && !/currentYear|saveState/.test(anneeInput) && /state\.currentYear = viewYear;/.test(extract(cal, 'function setAsToday()')), 'calendrier : regarder une autre annee ne change pas la date partagee');
  }

  /* Bilan 2 : listes changees des deux cotes. */
  {
    const { fusionTableaux } = new Function(bout(Jx, 'function _estObjet(v)', 'function poserBaseJoueur(') + ' return { fusionTableaux };')();
    eq(fusionTableaux([], ['Prone'], ['Poisoned']), ['Prone', 'Poisoned'], 'listes : Prone du joueur et Poisoned du MJ gardes');
    const pot2 = { name: 'Potion', qty: 2 }, pot1 = { name: 'Potion', qty: 1 }, butin = { name: 'Gemme', qty: 1 }, epee = { name: 'Epee', qty: 1 };
    eq(fusionTableaux([epee, pot2], [epee, pot1], [epee, pot2, butin]), [epee, pot1, butin], 'inventaire : potion bue par le joueur, butin du MJ ajoute');
    eq(fusionTableaux([epee, pot2], [epee, pot2, butin], [pot2]), [pot2, butin], 'inventaire : objet retire par le MJ retire, ajout du joueur garde');
    eq(fusionTableaux([], ['Prone'], ['Prone']), ['Prone'], 'listes : un meme ajout des deux cotes une seule fois');
    const fj = fusionDonnees({ _rev: 1, c: { conditions: [] } }, { _rev: 1, c: { conditions: ['Prone'] } }, { _rev: 2, c: { conditions: ['Poisoned'] } });
    eq(fj.c.conditions, ['Prone', 'Poisoned'], 'fusion joueur : les deux conditions restent');
    const fm = new Function(bout(Dm, 'const _baseMJ = {};', 'function poserBase(') + ' return fusionMJ;')();
    eq(fm({ inv: [epee] }, { inv: [epee, butin] }, { inv: [epee, pot1] }).inv, [epee, butin, pot1], 'fusion MJ : butin du MJ et achat du joueur gardes');
  }

  /* Branchements. */
  ok(/schedulePlayerSave\(username\) \{[\s\S]{0,200}_commitPlayerSave\(username\)/.test(Dm), 'MJ : les panneaux passent par la fusion');
  ok(!/await sbUpdateData\(/.test(Dm), 'MJ : plus d ecriture sans condition de revision');
  ok(/allPlayers\[idx\]\.data = enAttente && base \? fusionMJ\(base, allPlayers\[idx\]\.data, row\.data\) : row\.data;/.test(Dm), 'MJ : ses changements en attente survivent a la mise a jour du joueur');
  ok(/if \(_rtCoupe\) \{ _rtCoupe = false; rattraperApresCoupure\(\); \}/.test(Dm), 'MJ : rattrapage apres une coupure');
  ok(/if \(document\.visibilityState === 'visible' && currentUser\) rattraperApresCoupure\(\);/.test(Dm), 'MJ : rattrapage au retour sur la page');
  ok(/restoreDmState\(\);\n(?!.*await).*\n  await refreshAllPlayers\(\);/.test(Dm), 'MJ : son etat local est restaure avant le chargement reseau');
  ok(/_rendusDiffs\.chips = true/.test(Dm) && /_rendusDiffs\.tiroir = true/.test(Dm), 'MJ : pas de redessin sous une saisie, redessin a la sortie du champ');
  ok(!/if \(Date\.now\(\) - _saveScheduledAt < 5000\) return;/.test(Jx), 'joueur : les mises a jour du MJ ne sont plus jetees');
  ok(/if \(payload\.new\?\.username && payload\.new\.username !== currentUser\) return;/.test(Jx), 'joueur : un autre compte ne touche pas a la fiche');
  ok(/_undoStack\.length = 0; _hpUndo = null; _updateUndoBtn\(\);/.test(Jx), 'joueur : l annulation n efface pas les changements du MJ');
  ok(/_chaineSauvegarde = _chaineSauvegarde\.then\(envoyerSauvegarde, envoyerSauvegarde\);/.test(Jx), 'joueur : une sauvegarde a la fois');
  ok(/const fusion = fusionDonnees\(baseEnvoi, JSON\.parse\(_json\), row\.data\);/.test(Jx), 'joueur : un conflit est fusionne avant la banniere');
  ok(/saveSession\(username\);\s+await demarrerSession\(username\);/.test(Jx), 'joueur : la connexion par formulaire garde les modifications hors ligne');
  ok(/location\.reload\(\);/.test(bout(Jx, "getElementById('btn-logout').addEventListener", "/* ── Sélecteur de personnage ── */")), 'joueur : la deconnexion repart d une page neuve');

  /* Lot donnees cote joueur. */
  ok(/const fusion = fusionDonnees\(adminEditBase, adminEditData, row\.data\);/.test(Jx), 'admin : enregistrement par fusion, sans ecraser la fiche');
  ok((Jx.match(/collecterOngletAdmin\(\);/g) || []).length >= 7, 'admin : saisie recopiee avant chaque changement d onglet, de personnage, de ligne');
  ok(/data-sk="name" value="\$\{esc\(sp\.name \?\? sp\.nom \?\? ''\)\}"/.test(Jx) && /data-sk="level"/.test(Jx), 'admin : onglet Spells sur les champs de la fiche');
  ok(/if \(snap\.ts && age > 7 \* 864e5\) \{ clearConflictSnapshot\(user\); return; \}/.test(Jx), 'conflit : copie de plus de 7 jours oubliee');
  ok(/Replace the whole account with the version set aside/.test(Jx), 'conflit : restaurer demande confirmation');
  ok(/canvasPages = \[\];\s+_canvasPourChar = playerData\?\.activeCharId \|\| null;/.test(Jx), 'dessins : un personnage ne recoit plus ceux d un autre');
  ok(/if \(!r \|\| !r\.ok\) throw new Error/.test(Jx) && /Message not sent/.test(Jx), 'chat : un message refuse reste dans le champ');
  ok(/if \(saisie \|\| fenetre \|\| sauvegarde\) \{\s+window\._rechargerPlusTard = true;/.test(Jx), 'mise a jour : pas de rechargement en pleine saisie');
}

/* ══════════ Plaques 3D du calendrier (tools/calendrier-3d.js) ══════════ */
{
  /* Le générateur se charge depuis la version stagée, comme tout le reste : le
     shebang doit sauter, new Function ne l'avale pas. */
  const moduleFactice = { exports: {} };
  new Function('require', 'module', '__dirname',
    staged('tools/calendrier-3d.js').replace(/^#![^\n]*\n/, '')
  )(require, moduleFactice, 'tools');
  const G = moduleFactice.exports;

  /* La police se valide toute seule au chargement : dix-sept glyphes déformés
     étaient passés tant qu'un rembourrage silencieux corrigeait la taille. Si
     le module se charge, c'est que les 39 glyphes font bien 7 rangs de 5. */
  ok(Object.keys(G.GLYPHES).length >= 39, 'police : les glyphes sont là');
  eq(G.pixelsGlyphe('1').length, 12, 'police : le 1 a ses douze pixels');
  ok(G.pixelsGlyphe('É').length > G.pixelsGlyphe('E').length,
     'police : É porte bien un accent de plus que E');
  eq(G.pixelsGlyphe('@'), null, 'police : un caractère inconnu ne dessine rien');

  const cal = G.analyser(staged('calendrier.html'));

  /* Le générateur LIT le calendrier du site. Si ces chiffres bougent, c'est le
     monde qui a changé et les plaques doivent suivre — pas l'inverse. */
  eq(cal.mois.length, 9, 'calendrier : 9 mois');
  eq(cal.total, 333, 'calendrier : 333 jours');
  eq(cal.semaine.length, 9, 'calendrier : semaine de 9 jours');
  eq(cal.lunes.length, 3, 'calendrier : 3 lunes');
  eq(cal.semaine.length % cal.lunes.length, 0,
     'calendrier : la semaine se divise en lunes — toute la grille en dépend');

  /* Les décalages de début de mois sont ce qui place chaque jour dans sa
     colonne. Le site les calcule de son côté (MONTH_STARTS) : les deux doivent
     tomber pareil, sinon la plaque imprimée contredit la page. */
  const depuisLaPage = G.litteral(staged('calendrier.html'), 'MONTHS')
    .reduce((acc, m) => { acc.out.push(acc.cum % 9); acc.cum += m.days; return acc; },
            { cum: 0, out: [] }).out;
  eq(cal.mois.map(m => m.depart), depuisLaPage, 'calendrier : décalages de mois');

  /* Le Zénith est au jour absolu 190, et la page le décrit comme « 3 Soillse ».
     C'est le seul jour marqué du calendrier : s'il atterrit ailleurs, le cercle
     gravé se retrouve sur le mauvais chiffre. */
  const soillse = cal.mois[5];
  eq(soillse.name, 'Soillse', 'Zénith : le mois attendu');
  eq(190 - soillse.premierJourAbsolu + 1, 3, 'Zénith : troisième jour de Soillse');

  /* Chaque jour du mois doit occuper une case, une seule, et dans la grille. */
  cal.mois.forEach((m, i) => {
    const cases = new Set();
    const lignes = Math.ceil((m.depart + m.days) / 9);
    for (let j = 1; j <= m.days; j++) {
      const idx = m.depart + j - 1;
      const col = idx % 9, ligne = Math.floor(idx / 9);
      ok(ligne < lignes, m.name + ' : le jour ' + j + ' déborde de la grille');
      ok(!cases.has(idx), m.name + ' : deux jours dans la même case');
      cases.add(idx);
    }
    eq(cases.size, m.days, m.name + ' : ' + m.days + ' cases occupées');
  });

  /* Géométrie : on ne génère que deux mois par mode. Le contrôle est identique
     pour tous et chaque plaque coûte une seconde — Réolta est le mois le plus
     long (41 jours, 5 lignes), Soillse le plus court et le seul à porter un
     jour marqué. Les deux cas particuliers sont donc couverts. */
  [['saillant', {}], ['creusé', { creux: true }]].forEach(([mode, opts]) => {
    [0, 5].forEach(i => {
      const p = G.plaque(cal, i, opts);
      const v = G.verifier(p);
      ok(v.ok, p.mois.name + ' (' + mode + ') : ' + (v.ennuis.join(' · ') || 'ok'));
      eq(p.maille.tri.length % 12, 0, p.mois.name + ' (' + mode + ') : maillage en boîtes');
      ok(p.L <= 220 && p.H <= 220, p.mois.name + ' : tient sur un plateau de 220 mm');
      ok(p.maille.tri.length > 1000, p.mois.name + ' (' + mode + ') : la plaque n\'est pas vide');

      /* Le STL binaire annonce son compte de triangles à l'octet 80. Un fichier
         qui ment là-dessus s'ouvre sur une pièce tronquée. */
      const buf = p.maille.stl('test');
      eq(buf.readUInt32LE(80), p.maille.tri.length, p.mois.name + ' : en-tête STL');
      eq(buf.length, 84 + p.maille.tri.length * 50, p.mois.name + ' : taille du fichier STL');
    });
  });

  /* Les contrôles doivent ATTRAPER, pas seulement passer : un test de maillage
     qui ne casse jamais ne protège de rien. On casse donc exprès. */
  {
    const p = G.plaque(cal, 0, {});
    const t = p.maille.tri[0];
    p.maille.tri[0] = [t[0], t[2], t[1]];
    ok(!G.verifier(p).ok, 'contrôle : une face retournée est refusée');
  }
  {
    const p = G.plaque(cal, 0, {});
    p.maille.tri.splice(20, 1);
    ok(!G.verifier(p).ok, 'contrôle : une face manquante est refusée');
  }
  ok(!G.verifier(G.plaque(cal, 0, { relief: 0 })).ok,
     'contrôle : un relief nul est refusé — la plaque sortirait vierge');
  ok(!G.verifier(G.plaque(cal, 0, { cellule: 26 })).ok,
     'contrôle : une plaque plus grande que le plateau est signalée');
}

/* ══════════ Combat : inconscience, difficulte, etat en ligne ══════════ */
{
  const D = staged('dm.html').replace(/\r\n/g, '\n'), J = staged('joueurs.html').replace(/\r\n/g, '\n');
  [['MJ', D], ['fiche', J]].forEach(([qui, src]) => {
    const sv = new Function(extract(src, 'function suivreInconscience(c, avant)') + ' return suivreInconscience;')();
    const c = { pvActuel: 0, conditions: ['Poisoned'] };
    sv(c, 8);
    eq(c.conditions, ['Poisoned', 'Unconscious'], qui + ' : a 0 PV, Unconscious');
    sv(c, 0);
    eq(c.conditions.length, 2, qui + ' : pas deux fois');
    c.pvActuel = 1; c.mortEchecs = 2; c.mortSucces = 1;
    sv(c, 0);
    eq([c.conditions, c.mortEchecs, c.mortSucces], [['Poisoned'], 0, 0], qui + ' : 1 PV regagne, reveille et jets de mort a zero');
    const m = { pvActuel: 0, mortEchecs: 3 };
    sv(m, 8);
    eq(m.conditions, [], qui + ' : mort sur le coup, pas Unconscious');
    const s2 = { pvActuel: 5, conditions: ['Unconscious'] };
    sv(s2, 9);
    eq(s2.conditions, ['Unconscious'], qui + ' : endormi avec des PV, un coup ne le reveille pas tout seul');
  });
  const champ = bloc => J.slice(J.indexOf(bloc), J.indexOf(bloc) + 1200);
  ok(/champ\?\.addEventListener\('change'/.test(champ('/* PV tapes a la main')), 'fiche : PV tapes, regle appliquee a la fin de la saisie');
  ok(/conditions: \[\.\.\.\(C\(\)\.conditions/.test(J), 'fiche : Ctrl+Z rend aussi les conditions');
  ok(/u !== 'dm' && !u\.startsWith\('__'\)/.test(J), 'chat : les lignes partagees ne sont pas des joueurs');

  /* Difficulte : table du DMG 2024. */
  const w = {}; new Function('window', 'globalThis', staged('js/monsters.js'))(w, w);
  const dif = w.Bestiaire.difficulte;
  eq(dif(200, [1, 1, 1, 1]).cran, 'low', '200 PX pour 4 niveaux 1 : Low');
  eq(dif(201, [1, 1, 1, 1]).cran, 'moderate', '201 PX : Moderate');
  eq(dif(400, [1, 1, 1, 1]).cran, 'high', '400 PX : High');
  eq(dif(401, [1, 1, 1, 1]).cran, 'over', '401 PX : au-dela');
  eq(dif(100, [5, 3]).seuils, [650, 975, 1500], 'groupe mixte : les niveaux s additionnent');
  eq(dif(100, [20]).seuils, [6400, 13200, 22000], 'niveau 20');
  eq([dif(100, []), dif(0, [3])], [null, null], 'sans personnage ou sans PX : rien');
  { const b = []; for (let n = 1; n <= 20; n++) b.push(dif(1, [n]).seuils);
    ok(b.every((x, i) => x[0] < x[1] && x[1] < x[2] && (!i || x.every((v, k) => v > b[i - 1][k]))), 'budgets croissants par niveau et par cran'); }

  /* Etat en ligne. */
  const pur = new Function(
    D.slice(D.indexOf('function idCreature('), D.indexOf('/* Ce qui part en ligne.'))
    + D.slice(D.indexOf('function nettoyerEtat('), D.indexOf('/* Met l\'ecran dans cet etat.'))
    + D.slice(D.indexOf('const _baseMJ = {};'), D.indexOf('function poserBase('))
    + ' return { clesTriees, nettoyerEtat, unionEtats, fusionMJ, idCreature };')();
  eq(JSON.stringify(pur.clesTriees({ b: [{ z: 1, a: 2 }], a: undefined, c: null })), '{"b":[{"a":2,"z":1}],"c":null}', 'cles rangees');
  ok(pur.idCreature('monster-', 3) !== pur.idCreature('monster-', 3), 'deux creations simultanees : deux identifiants');
  const gob = (id, hp) => ({ id, name: 'Goblin', hp, hpMax: 10, conditions: [] });
  const etat = (m, x = {}) => pur.nettoyerEtat({ monstres: m, panneaux: Object.fromEntries(Object.keys(m).map(k => ['m::' + k, { type: 'monster', key: 'm::' + k }])),
    init: { round: 1, combattants: Object.fromEntries(Object.keys(m).map((k, i) => ['m::' + k, { label: 'Goblin', initVal: 10 - i, rang: i }])) }, compteurs: { m: 1, f: 0 }, ...x });
  /* Premiere rencontre sans base commune. */
  const u = pur.unionEtats(etat({ 'monster-1': gob('monster-1', 4) }, { notes: { 'm::monster-1': 'ici' } }), etat({ 'monster-1': gob('monster-1', 9) }, { notes: { 'm::monster-1': 'la-bas' } }));
  eq(Object.values(u.monstres).map(m => m.hp).sort(), [4, 9], 'union : les deux creatures de meme identifiant restent');
  const nid = Object.keys(u.monstres).find(k => k !== 'monster-1');
  eq([u.monstres[nid].id, u.panneaux['m::' + nid].key, !!u.init.combattants['m::' + nid], u.notes['m::' + nid], u.notes['m::monster-1']],
     [nid, 'm::' + nid, true, 'ici', 'la-bas'], 'union : panneau, initiative et note suivent le nouvel identifiant');
  const meme = etat({ 'monster-1': gob('monster-1', 4) });
  eq(Object.keys(pur.unionEtats(meme, meme).monstres), ['monster-1'], 'union : la meme creature n est pas dedoublee');
  /* Fusion avec base : blessure ici, ajout et suppression la-bas. */
  const base = etat({ a: gob('a', 10), b: gob('b', 10) });
  const ici = JSON.parse(JSON.stringify(base)); ici.monstres.a.hp = 3; ici.monstres.b.hp = 5;
  const la = JSON.parse(JSON.stringify(base)); delete la.monstres.b; delete la.panneaux['m::b']; delete la.init.combattants['m::b']; la.monstres.c = gob('c', 7);
  const f = pur.nettoyerEtat(pur.fusionMJ(base, ici, la));
  eq([Object.keys(f.monstres).sort(), f.monstres.a.hp], [['a', 'c'], 3], 'fusion : blessure gardee, ajout garde, supprimee sans coquille');
  /* Garde-fous. */
  ok(/data->>_rev=eq\.\$\{_etatLigne\.rev\}/.test(D), 'etat en ligne : ecriture conditionnee a la revision');
  ok(/if \(!_etatPret \|\| !currentUser\) return;/.test(D), 'etat en ligne : rien ne part avant la premiere lecture');
  ok(/allPlayers = frais\.filter\(p => !p\.username\.startsWith\('__mj__'\)\);/.test(D), 'etat en ligne : jamais dans la liste des joueurs');
}

/* ══════════ Menage et liens de la campagne vers le wiki ══════════ */
{
  const P = staged('js/campagne.js').replace(/\r\n/g, '\n'), cal = staged('calendrier.html'), J = staged('joueurs.html');
  ok(/data->>_rev=\$\{cond\}/.test(cal) && !/sbCalFetch/.test(cal), 'calendrier : ecriture conditionnee a la revision');
  ok(/data->>_rev=\$\{cond\}/.test(extract(P, 'async function envoyerAuCalendrier(date)')), 'campagne : envoi au calendrier conditionne a la revision');
  ok(/getElementById\('btn-convert-currency'\)\?\.addEventListener\('click'/.test(J), 'monnaie : le bouton Convert est branche');
  const w = new Function(P.slice(P.indexOf('function cleNom('), P.indexOf('function idPartage(')) + ' return { cleNom, familleWiki, pageWiki, pageDe };')();
  const idx = JSON.parse(staged('search-index.json').replace(/^\uFEFF/, ''));
  const url = (n, f) => w.pageWiki(n, f, idx)?.url || null;
  eq(url('silitiama', 'perso'), 'lore/personnages.html#silitiama', 'wiki : PNJ trouve sans la casse');
  eq(url('Morwen', 'perso'), 'lore/personnages.html#morwen', 'wiki : PNJ trouve par son prenom');
  eq(url('Trinité', 'perso'), null, 'wiki : plusieurs pages possibles, aucun lien au hasard');
  eq(url('Rupert le marchand', 'perso'), null, 'wiki : un homonyme n est pas devine');
  eq(url('ellirhom', 'lieu'), 'musiyav/ellirhom.html', 'wiki : lieu trouve sans accent');
  eq(url('Feymundi', 'perso'), null, 'wiki : un lieu n est pas propose pour un PNJ');
  eq(url('Port', 'lieu'), null, 'wiki : pas de lieu approximatif');
  eq([url('', 'lieu'), w.pageWiki('Bekai', 'lieu', null)], [null, null], 'wiki : nom vide ou index absent');
  eq([w.pageDe({ nom: 'Silitiama', wiki: 'aucune' }, 'perso', idx), w.pageDe({ nom: 'La Dame', wiki: 'Silitiama' }, 'perso', idx)?.url,
      w.pageDe({ nom: 'Le chef', wiki: 'Hache de Sang' }, 'perso', idx)?.url],
     [null, 'lore/personnages.html#silitiama', 'lore/organisations.html#hache-de-sang'], 'wiki : la page choisie a la main l emporte');
  /* Aucun lien interne casse, dans toutes les pages du site. */
  const fs2 = require('fs'), path2 = require('path'), racine = path2.resolve(__dirname, '..'), casses = [];
  const visite = d => fs2.readdirSync(d, { withFileTypes: true }).forEach(e => {
    if (e.name.startsWith('.') || ['node_modules', 'dnd-3d-tool', 'design_handoff_joueurs'].includes(e.name)) return;
    const p = path2.join(d, e.name);
    if (e.isDirectory()) return visite(p);
    if (!e.name.endsWith('.html')) return;
    for (const m of fs2.readFileSync(p, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/href="([^"#?:$]+\.html)[^"]*"/g)) {
      const cible = path2.resolve(d, decodeURIComponent(m[1]));
      if (!cible.startsWith(racine + path2.sep) || !fs2.existsSync(cible)) casses.push(path2.relative(racine, p) + ' → ' + m[1]);
    }
  });
  visite(racine);
  eq(casses, [], 'aucun lien interne casse');
}

/* ══════════ Espèces des autres livres ══════════ */
{
  const R = staged('js/rules-2024.js'), J = staged('joueurs.html').replace(/\r\n/g, '\n');
  const X = new Function(R + '; return { SPECIES_DATA, livreSource, estUA, optionsParLivre, effetsEspece, SOURCE_LIVRE };')();
  const cles = [...extract(J, 'const SKILLS').matchAll(/key:'([a-z]+)'/g)].map(m => m[1]);
  eq(cles.length, 18, 'les 18 compétences');
  const PHB = ['Aasimar', 'Dragonborn', 'Dwarf', 'Elf', 'Gnome', 'Goliath', 'Halfling', 'Human', 'Orc', 'Tiefling'];
  eq(Object.keys(X.SPECIES_DATA).filter(n => !X.livreSource(n) && !X.estUA(n)).sort(), PHB, 'espèces : hors PHB, le livre est indiqué');
  eq(Object.keys(X.SPECIES_DATA).length, 45, 'espèces : 45');
  Object.entries(X.SPECIES_DATA).forEach(([n, d]) => {
    const ch = d.choix?.skill;
    if (ch) {
      ok(ch.options === '*' || (ch.options.every(k => cles.includes(k)) && ch.options.length > ch.n), n + ' : compétences au choix valides');
      ok(ch.n >= 1 && ch.label.length > 10, n + ' : nombre et libellé du choix');
    }
    [d.effects, ...Object.values(d.lineages || {}).map(l => l.effects)].filter(Boolean).forEach(fx =>
      (fx.skills || []).forEach(k => ok(cles.includes(k), n + ' : maîtrise ' + k)));
  });
  /* Chaque sort d'espèce existe et la fiche sait l'ajouter. */
  const sorts = JSON.parse(staged('spells-2024.json').replace(/^\uFEFF/, ''));
  const noms = new Set((Array.isArray(sorts) ? sorts : sorts.spells).map(x => x.name));
  Object.entries(X.SPECIES_DATA).forEach(([n, d]) => [d.traits, ...Object.values(d.lineages || {})].forEach(t =>
    Object.entries(t).filter(([k]) => /^\d+$/.test(k)).forEach(([, l]) => l.forEach(x => {
      if (/^Always prepared/.test(x.desc)) ok(noms.has(x.name), n + ' : sort « ' + x.name + ' » connu');
      const m = /You know the ([A-Z][^.;]*?) cantrips?/.exec(x.desc);
      if (m) m[1].split(' and ').forEach(z => ok(noms.has(z), n + ' : tour de magie « ' + z + ' » connu'));
    }))));
  eq([X.effetsEspece({ species: 'Warforged' }).ac, X.effetsEspece({ species: 'Tauren', lineage: 'Taunka' }).ac, X.effetsEspece({ species: 'Tauren', lineage: 'Mulgore Tauren' }).ac, X.effetsEspece({}).ac],
     [1, 1, undefined, undefined], 'espèces : bonus de CA');
  const og = X.optionsParLivre(['Myconid', 'Warforged', 'Elf', 'Troll'], n => '<option>' + n + '</option>');
  eq([...og.matchAll(/label="([^"]+)"/g)].map(m => m[1]), ["Player's Handbook (2024)", 'D&D: World of Warcraft (2026)', 'Eberron: Forge of the Artificer (2025)', 'Unearthed Arcana (playtest)'], 'listes groupées : PHB, livres, playtest');
  ok(J.indexOf('[...(wizEspece.skills || []), ...(fx.skills || [])]') > 0 && J.indexOf('[...(wizEspece.skills || []), ...(fx.skills || [])]') < J.indexOf('wizSkills.forEach(k => { c[k] = 1; });   // comp'),
     'création : les compétences d’espèce sont posées avec l’espèce, même sans classe');
  /* CA : bonus de l'espèce, jamais deux fois sur une CA tapée à la main. */
  const ca = new Function('effetsEspece', 'getFeatureChoice', 'aLeStyle', extract(J, 'function calculerCA(c)') + ' return calculerCA;')(X.effetsEspece, () => [], () => false);
  eq([ca({ species: 'Warforged', dex: 14, armorConfig: { mode: 'unarmored' } }).ca, ca({ species: 'Elf', dex: 14, armorConfig: { mode: 'unarmored' } }).ca, ca({ species: 'Warforged', armorConfig: { mode: 'custom', baseAC: 17 } }).ca], [13, 12, 17], 'CA : Warforged +1');
}

/* ══════════ Historiques et dons des autres livres ══════════ */
{
  const R = staged('js/rules-2024.js'), J = staged('joueurs.html').replace(/\r\n/g, '\n');
  const X = new Function(R + '; return { BACKGROUND_DATA, BACKGROUND_EQUIP, AUTRES_DONS, ORIGIN_FEATS, GENERAL_FEATS, FEATURE_CHOICES, TOOL_CHOICES, livreSource, ficheDon, descDon, donsHistorique, donDeHistorique, optionsAutresDons, donsParCategorie };')();
  const PHB = ['Acolyte', 'Artisan', 'Charlatan', 'Criminal', 'Entertainer', 'Farmer', 'Guard', 'Guide', 'Hermit', 'Merchant', 'Noble', 'Sage', 'Sailor', 'Scribe', 'Soldier', 'Wayfarer'];
  eq(Object.keys(X.BACKGROUND_DATA).length, 77, 'historiques : 77');
  eq(Object.keys(X.BACKGROUND_DATA).filter(n => !X.livreSource(n)).sort(), PHB, 'historiques : hors PHB, le livre est indiqué');
  eq(Object.keys(X.BACKGROUND_EQUIP).sort(), Object.keys(X.BACKGROUND_DATA).sort(), 'historiques : tous ont leur équipement');
  Object.entries(X.BACKGROUND_DATA).forEach(([n, b]) => {
    eq(new Set(b.abilities).size, 3, n + ' : trois caractéristiques distinctes');
    const e = X.BACKGROUND_EQUIP[n];
    ok(e.items.length >= 1 && e.items.every(i => i.qty >= 1 && i.name && !/same as above|GP$/.test(i.name)), n + ' : équipement lisible');
    eq(e.items.some(i => i.outil), !!X.TOOL_CHOICES[b.tool] , n + ' : outil au choix repris dans l’équipement');
    if (b.featCat) ok(X.donsParCategorie()[b.featCat].length > 1, n + ' : catégorie de don ouverte');
    eq(b.feat === 'Magic Initiate', !!b.featListe, n + ' : Magic Initiate a sa liste');
  });
  eq(['Acolyte', 'Guide', 'Sage', 'Genie Touched', 'Moonwell Pilgrim'].map(n => X.BACKGROUND_DATA[n].featListe), ['Cleric', 'Druid', 'Wizard', 'Wizard', 'Druid'], 'Magic Initiate : liste de l’historique');
  /* « House Agent » est aussi une sous-classe de playtest. */
  ok(!/Unearthed/.test(new Function(R + '; return optionsParLivre(Object.keys(BACKGROUND_DATA), n => n, true);')()), 'historiques : aucun classé playtest');
  ok(/if \(classe && R\.estUA && R\.estUA\(nom\)\) return CP_UA;/.test(staged('js/compendium-page.js')), 'compendium : la sous-classe House Agent reste du playtest');
  /* Le don au choix. */
  eq(X.donsHistorique('Haunted One').length, 10, 'Haunted One : Survivor ou un des neuf Dark Gifts');
  eq(X.donsHistorique('Mist Wanderer').length, 9, 'Mist Wanderer : les neuf Dark Gifts, sans doublon');
  eq(X.donsHistorique('Soldier'), ['Savage Attacker'], 'Soldier : un seul don');
  eq([X.donDeHistorique('Haunted One', 'Watchers'), X.donDeHistorique('Haunted One', 'Tough'), X.donDeHistorique('Soldier', 'Watchers'), X.donDeHistorique('', '')],
     ['Watchers', 'Survivor', 'Savage Attacker', ''], 'don d’historique : un choix non permis est ignoré');
  /* Dons : chacun dans une seule table, avec son livre. */
  const tables = [X.ORIGIN_FEATS, X.AUTRES_DONS, X.GENERAL_FEATS].map(o => Object.keys(o)).concat([X.FEATURE_CHOICES['Fighting Style'].options]);
  const tous = tables.flat();
  eq(tous.length, new Set(tous).size, 'dons : aucun nom en double');
  eq(tous.length, 222, 'dons : les 222 du catalogue 2024');
  Object.entries(X.AUTRES_DONS).forEach(([n, d]) => ok(d.desc.length > 60 && X.livreSource(n) && X.descDon(n) === d.desc && !X.ficheDon(n).origine, n + ' : décrit, avec son livre, hors dons d’origine'));
  Object.entries(X.GENERAL_FEATS).filter(([n]) => X.livreSource(n) && !/Arcana/.test(X.livreSource(n))).forEach(([n, d]) =>
    ok(d.asi && /^Level (4|19)\+/.test(d.prereq), n + ' : +1 et prérequis de niveau'));
  /* Un prérequis qui nomme un don nomme un don qui existe. */
  Object.entries(X.GENERAL_FEATS).forEach(([n, d]) => (/^Level 4\+, (Mark of [A-Za-z]+|[A-Z][a-z]+ Pact|Aberrant Dragonmark|Harper Agent|Zhentarim Ruffian|Purple Dragon Rook|Tyro of the Gauntlet|Lords' Alliance Agent)/.exec(d.prereq || '') || []).slice(1).forEach(p =>
    ok(!!X.ficheDon(p), n + ' : prérequis « ' + p + ' » connu')));
  const og = X.optionsAutresDons(n => '<option>' + n + '</option>');
  eq([...og.matchAll(/label="([^"]+)"/g)].map(m => m[1]), ['Dragonmark feats', 'Dark Gift feats', 'Planar Pact feats'], 'listes de dons : trois groupes');
  eq((J.match(/optionsAutresDons\(/g) || []).length, 3, 'dons : proposés dans la montée, le plan et le plan futur');
  ok(!/ORIGIN_FEATS\[(data|d|bg)\.feat\]/.test(J), 'historique : la description passe par descDon');
}

/* ══════════ Dons du PHB : règles 2024, et fiches déjà faites ══════════ */
{
  const R = staged('js/rules-2024.js'), J = staged('joueurs.html').replace(/\r\n/g, '\n');
  const X = new Function(R + '; return { GENERAL_FEATS, ORIGIN_FEATS, DONS_TEXTES_PERIMES, empreinteTexte, texteDonAJour, descDon };')();
  const d = n => X.descDon(n);
  /* Les effets de 2014 qui n'existent plus. */
  [['Dual Wielder', /\+1 AC/], ['Sharpshooter', /Proficiency Bonus/], ['Mage Slayer', /casts a spell/], ['Shield Master', /Shield's AC/],
   ['Keen Mind', /north|sunrise/], ['Observant', /lips/], ['Medium Armor Master', /Stealth/], ['Ritual Caster', /book/],
   ['Crossbow Expert', /Hand Crossbow as a Bonus/], ['Spell Sniper', /double|cantrip/], ['Durable', /twice/], ['Tavern Brawler', /Proficiency Bonus/],
   ['Healer', /CON modifier/], ['Poisoner', /DC 14/], ['Skulker', /Dim light/i]].forEach(([n, r]) => ok(!r.test(d(n)), n + ' : plus d’effet de 2014'));
  /* Ceux de 2024 à leur place. */
  [['Dual Wielder', /extra attack as a Bonus Action/], ['Sharpshooter', /within 5 ft/], ['Mage Slayer', /succeed instead/], ['Shield Master', /Prone/],
   ['Keen Mind', /Study action/], ['Observant', /Search action/], ['Ritual Caster', /Once per Long Rest/], ['Spell Sniper', /60 ft/],
   ['Durable', /Death Saving Throws/], ['Healer', /Proficiency Bonus/], ['Skulker', /Blindsight/], ['Inspiring Leader', /character level/],
   ['Charger', /1d8/], ['Athlete', /Climb Speed/], ['Sentinel', /Disengage/]].forEach(([n, r]) => ok(r.test(d(n)), n + ' : effet 2024'));
  eq(['Chef', 'Crusher', 'Durable', 'Piercer', 'Slasher'].map(n => X.GENERAL_FEATS[n].prereq), ['', '', '', '', ''], 'dons sans prérequis de caractéristique');
  eq([X.GENERAL_FEATS['Heavily Armored'].abil, X.GENERAL_FEATS['Ritual Caster'].prereq], ['FOR or CON', 'INT, WIS or CHA 13+'], 'Heavily Armored et Ritual Caster');
  ok(Object.values(X.GENERAL_FEATS).every(f => !/\b(FOR|SAG)\b/.test(f.prereq || '')), 'prérequis : abréviations anglaises, comme la fiche');
  /* Rattrapage des fiches : l'ancien texte exact, et lui seul. */
  eq(Object.keys(X.DONS_TEXTES_PERIMES).length, 42, 'quarante-deux textes périmés');
  Object.entries(X.DONS_TEXTES_PERIMES).forEach(([n, [l, h]]) => ok(!!d(n) && !(d(n).length === l && X.empreinteTexte(d(n)) === h), n + ' : le texte actuel n’est pas l’ancien'));
  const vieux = 'Gain proficiency with Heavy armor.';
  eq(X.texteDonAJour('Heavily Armored', vieux), d('Heavily Armored'), 'ancien texte remplacé');
  eq(X.texteDonAJour('Heavily Armored', 'Prerequisite: Level 4+\n\n' + vieux), 'Prerequisite: Level 4+\n\n' + d('Heavily Armored'), 'ligne du compendium gardée');
  eq([X.texteDonAJour('Heavily Armored', vieux + ' (note)'), X.texteDonAJour('Heavily Armored', 'Note. ' + vieux), X.texteDonAJour('Heavily Armored', d('Heavily Armored')),
      X.texteDonAJour('Heavily Armored', undefined), X.texteDonAJour('constructor', 'x'), X.texteDonAJour('Lucky', vieux)], [null, null, null, null, null, null], 'texte retouché, à jour ou autre : intact');
  const migrer = new Function('texteDonAJour', extract(J, 'function migrerTextesDons(c)') + ' return migrerTextesDons;')(X.texteDonAJour);
  const c = { customFeatures: [{ name: 'Heavily Armored', desc: vieux, source: 'Feat — Fighter 4' }, { name: 'Mon don', desc: 'à moi' }, null] };
  eq([migrer(c), migrer(c), c.customFeatures[0].source, c.customFeatures[1].desc, migrer({})], [true, false, 'Feat — Fighter 4', 'à moi', false], 'fiche : une seule passe');
  ok(/if \(migrerTextesDons\(c\)\) migre = true;/.test(J), 'fiche : rattrapage branché');
}

/* ══════════ Circle of Vermin et ses sorts (D&D Beyond Drops, déc. 2026) ══════════ */
{
  const X = new Function(staged('js/rules-2024.js') + '; return { SUBCLASS_DATA, livreSource };')();
  const sorts = JSON.parse(staged('spells-2024.json').replace(/^\uFEFF/, ''));
  const v = X.SUBCLASS_DATA.Druid['Circle of Vermin'];
  eq(Object.keys(v).map(Number), [3, 6, 10, 14], 'Circle of Vermin : quatre paliers');
  eq(X.livreSource('Circle of Vermin'), 'D&D Beyond Drops (Dec. 2026)', 'Circle of Vermin : livre');
  /* Tous les sorts du cercle existent : la fiche les ajoute d'après cette ligne. */
  const noms = new Set(sorts.map(x => x.name.toLowerCase()));
  v[3][0].desc.replace(/<[^>]+>/g, '').replace(/^Always prepared — /, '').replace(/\.$/, '').split(' · ').flatMap(l => l.replace(/^\d+: /, '').split(', '))
    .forEach(n => ok(noms.has(n.toLowerCase()), 'Circle of Vermin : sort « ' + n + ' » connu'));
  eq(sorts.filter(x => x.source === 'D&D Beyond Drops (Dec. 2026)').map(x => [x.name, x.level, x.school, x.classes.length, x.concentration]),
     [['Bolster from Death', 3, 'Necromancy', 4, false], ['Chilling Fog', 3, 'Conjuration', 3, true], ['Conjure Vermin', 4, 'Conjuration', 2, true]], 'trois sorts de décembre 2026');
}

/* ══════════ Verdict ══════════
   Apres les tests asynchrones (ecriture du MJ sur un serveur simule). */
(globalThis.__testMJ || Promise.resolve()).catch(e => { failures.push('test asynchrone : ' + e.message); }).then(() => {
if (failures.length) {
  console.error(`✗ Smoke-tests : ${failures.length} échec(s) sur ${assertions} assertions`);
  failures.forEach(f => console.error('  • ' + f));
  process.exit(1);
}
console.log(`✓ Smoke-tests OK (${assertions} assertions)`);
});
