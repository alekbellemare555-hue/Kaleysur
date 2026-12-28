/* ============================================================
   KALEYSUR — Dates du calendrier kaleysurien (fonctions pures)
   Mêmes tables et mêmes conventions que calendrier.html : 9 mois, 333 jours,
   semaine de 9 jours, trois lunes. Le jour est le numéro dans l'année (1-333),
   comme currentDay sur la ligne partagée __calendar__. Les smoke-tests
   vérifient que ces tables restent celles du calendrier.
============================================================ */
const KAL_MOIS = [
  { nom: 'Réolta',   jours: 41, saison: 'Hiver',   trinite: 'Trinité des Lunes' },
  { nom: 'Togail',   jours: 37, saison: 'Hiver',   trinite: 'Trinité des Maçons' },
  { nom: 'Amrean',   jours: 37, saison: 'Hiver',   trinite: 'Trinité du Temps' },
  { nom: 'Brònair',  jours: 37, saison: 'Été',     trinite: 'Trinité des Émotions' },
  { nom: 'Féasach',  jours: 35, saison: 'Été',     trinite: 'Trinité de la Nature' },
  { nom: 'Soillse',  jours: 31, saison: 'Été',     trinite: 'Trinité de la Lumière' },
  { nom: 'Cogadhán', jours: 38, saison: 'Automne', trinite: 'Trinité des Conflits' },
  { nom: 'Fiadhra',  jours: 38, saison: 'Automne', trinite: 'Trinité du Bestial' },
  { nom: 'Sealbh',   jours: 39, saison: 'Automne', trinite: 'Trinité des Fondements' },
];
const KAL_SEMAINE = ['Precia', 'Secia', 'Trecia', 'Pregael', 'Segael', 'Trigael', 'Presgard', 'Deusgard', 'Trisgard'];
const KAL_LUNES = [
  { id: 'blanche', nom: 'Lune Blanche', cycle: 29 },
  { id: 'bleue',   nom: 'Lune Bleue',   cycle: 41 },
  { id: 'rouge',   nom: 'Lune Rouge',   cycle: 18 },
];
const KAL_JOURS_AN = KAL_MOIS.reduce((s, m) => s + m.jours, 0);   // 333
const KAL_PREMIER = (() => { let d = 1; return KAL_MOIS.map(m => { const s = d; d += m.jours; return s; }); })();

function kalBorner(jour) { return Math.max(1, Math.min(KAL_JOURS_AN, parseInt(jour) || 1)); }
/** Index du mois (0-8) d'un jour de l'année. */
function kalMois(jour) {
  const j = kalBorner(jour);
  for (let i = KAL_MOIS.length - 1; i >= 0; i--) if (j >= KAL_PREMIER[i]) return i;
  return 0;
}
/** Jour de l'année depuis un mois (0-8) et un quantième (borné au mois). */
function kalDepuis(mois, quantieme) {
  const m = Math.max(0, Math.min(8, parseInt(mois) || 0));
  return KAL_PREMIER[m] + Math.max(1, Math.min(KAL_MOIS[m].jours, parseInt(quantieme) || 1)) - 1;
}
function kalDetail(jour, annee) {
  const j = kalBorner(jour), m = kalMois(j);
  return { jour: j, annee: parseInt(annee) || 0, mois: m, nomMois: KAL_MOIS[m].nom, quantieme: j - KAL_PREMIER[m] + 1,
    semaine: KAL_SEMAINE[(j - 1) % 9], saison: KAL_MOIS[m].saison, trinite: KAL_MOIS[m].trinite };
}
/** « 12 Togail — An 3 EdT », comme le calendrier. */
function kalFormat(jour, annee) {
  const d = kalDetail(jour, annee);
  return `${d.quantieme} ${d.nomMois} — An ${d.annee} EdT`;
}
/** Avance (ou recule) de n jours, en passant d'une année à l'autre. */
function kalAjouter(jour, annee, n) {
  let t = (parseInt(annee) || 0) * KAL_JOURS_AN + kalBorner(jour) - 1 + (parseInt(n) || 0);
  const a = Math.floor(t / KAL_JOURS_AN);
  return { jour: t - a * KAL_JOURS_AN + 1, annee: a };
}
/** Nombre de jours de a vers b ({jour, annee}). */
function kalEcart(a, b) {
  const t = d => (parseInt(d.annee) || 0) * KAL_JOURS_AN + kalBorner(d.jour);
  return t(b) - t(a);
}
function kalRelatif(n) {
  if (n === 0) return "aujourd'hui";
  if (n === 1) return 'demain';
  if (n === -1) return 'hier';
  return n > 0 ? `dans ${n} jours` : `il y a ${-n} jours`;
}
/* Phases : mêmes formules que calendrier.html (0 = nouvelle, 0,5 = pleine). */
function kalPhase(jour, cycle) { return ((kalBorner(jour) - 1) % cycle) / cycle; }
function kalNomPhase(p) {
  if (p < 0.0625 || p >= 0.9375) return 'Nouvelle lune';
  if (p < 0.25) return 'Croissant';
  if (p < 0.4375) return 'Premier quartier';
  if (p < 0.5625) return 'Pleine lune';
  if (p < 0.75) return 'Dernier quartier';
  return 'Décroissant';
}
function kalIconePhase(p) {
  if (p < 0.0625) return 'newmoon';
  if (p < 0.1875) return 'moon-wax-cres';
  if (p < 0.3125) return 'moon-first-q';
  if (p < 0.4375) return 'moon-wax-gib';
  if (p < 0.5625) return 'moon-full';
  if (p < 0.6875) return 'moon-wan-gib';
  if (p < 0.8125) return 'moon-last-q';
  if (p < 0.9375) return 'moon-wan-cres';
  return 'newmoon';
}
