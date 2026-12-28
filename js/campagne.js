/* ══ Page Campagne ═══════════════════════════════════════════════════════
   Les campagnes (nom, membres) vivent sur la fiche de leur MJ
   (players.data.campagnes), comme avant. Ce que la page partage vit sur une
   ligne a part de la table players, « __campagne__<mj>__<id> », comme le
   calendrier (__calendar__) : les joueurs n'ecrivent jamais sur la fiche du
   MJ. Chaque ecriture relit la ligne, y applique SA modification et n'ecrit
   que si la revision n'a pas bouge : deux personnes qui ajoutent un PNJ en
   meme temps gardent chacune le sien. */
const SB_URL = 'https://hevwgdsvgepiieuvhclg.supabase.co';
const SB_KEY = 'sb_publishable_TDTCogCSFP-Lvus2x3rAAg_60l036tq';
const SB_HDR = { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' };
const ADMIN = 'dm';
const POLL_MS = 12000;

/* Deux pages partagent ce code : campagne.html et bastion.html. */
const PAGE = typeof PAGE_CAMPAGNE === 'string' ? PAGE_CAMPAGNE : 'campagne';
const ONGLETS = PAGE === 'bastion' ? [{ id: 'bastion', titre: 'Bastion', icone: 'castle' }] : [
  { id: 'resume',  titre: 'Résumé',   icone: 'scroll' },
  { id: 'dates',   titre: 'Dates',    icone: 'calendar' },
  { id: 'journal', titre: 'Journal',  icone: 'book' },
  { id: 'pnj',     titre: 'PNJ',      icone: 'people' },
  { id: 'lieux',   titre: 'Lieux',    icone: 'map' },
  { id: 'quetes',  titre: 'Quêtes',   icone: 'target' },
  { id: 'groupe',  titre: 'Groupe',   icone: 'swords' },
  { id: 'droits',  titre: 'Droits',   icone: 'lock', mj: true },
];
/* Qui ecrit quoi par defaut. Le MJ ajuste section par section (onglet Droits).
   « date » : la date en jeu de la campagne ; « dates » : les dates a suivre. */
const DROITS_DEFAUT = { date: 'mj', resume: 'mj', dates: 'tous', journal: 'tous', pnj: 'tous', lieux: 'tous', quetes: 'mj', bastion: 'tous' };
const NOMS_DROITS = { date: 'Date en jeu de la campagne', resume: 'Résumé', dates: 'Dates à suivre', journal: 'Journal des séances',
  pnj: 'PNJ', lieux: 'Lieux', quetes: 'Quêtes', bastion: 'Bastion' };
/* Une entree datee porte jour (1-333) et annee du calendrier de Kaleysur. */
const estDatee = e => e && Number.isFinite(parseInt(e.jour)) && e.annee !== undefined && e.annee !== '';
const cleDate = e => estDatee(e) ? (parseInt(e.annee) || 0) * 1000 + parseInt(e.jour) : null;
const LISTES = {
  dates: { titre: 'Dates à suivre', un: 'une date', principal: 'titre',
    champs: [{ k: 'titre', l: 'Événement, échéance, fête…' }, { k: 'quand', l: 'Date', kdate: true }],
    sous: e => estDatee(e) ? kalFormat(e.jour, e.annee) + ' · ' + kalRelatif(kalEcart(dateCourante(), e)) : 'Sans date',
    etiquettes: e => [estDatee(e) ? (kalEcart(dateCourante(), e) < 0 ? 'Passé' : kalEcart(dateCourante(), e) === 0 ? "Aujourd'hui" : 'À venir') : ''],
    /* A venir d'abord (le plus proche en tete), puis le passe (le plus recent en tete). */
    ordre: (a, b) => {
      const c = dateCourante(), ea = estDatee(a) ? kalEcart(c, a) : 1e9, eb = estDatee(b) ? kalEcart(c, b) : 1e9;
      if ((ea >= 0) !== (eb >= 0)) return ea >= 0 ? -1 : 1;
      return ea >= 0 ? ea - eb : eb - ea;
    } },
  journal: { titre: 'Journal des séances', un: 'une séance', principal: 'titre',
    champs: [{ k: 'titre', l: 'Titre' }, { k: 'quand', l: 'Date en jeu', kdate: true }],
    sous: e => estDatee(e) ? kalFormat(e.jour, e.annee) : (e.date || ''),
    ordre: (a, b) => ((cleDate(b) ?? -1) - (cleDate(a) ?? -1)) || ((b.cree || 0) - (a.cree || 0)) },
  pnj: { titre: 'Personnages non joueurs', un: 'un PNJ', principal: 'nom',
    champs: [{ k: 'nom', l: 'Nom' }, { k: 'role', l: 'Rôle / affiliation' }, { k: 'lieu', l: 'Où le trouver' },
      { k: 'attitude', l: 'Attitude', choix: ['', 'Allié', 'Neutre', 'Hostile', 'Inconnu'] },
      { k: 'statut', l: 'Statut', choix: ['', 'Vivant', 'Mort', 'Disparu'] }],
    sous: e => [e.role, e.lieu].filter(Boolean).join(' · '), etiquettes: e => [e.attitude, e.statut] },
  lieux: { titre: 'Lieux', un: 'un lieu', principal: 'nom',
    champs: [{ k: 'nom', l: 'Nom' }, { k: 'region', l: 'Région' }],
    sous: e => e.region || '' },
  quetes: { titre: 'Quêtes', un: 'une quête', principal: 'titre',
    champs: [{ k: 'titre', l: 'Titre' }, { k: 'donneur', l: 'Donnée par' },
      { k: 'statut', l: 'Statut', choix: ['Active', 'En pause', 'Terminée', 'Échouée'] }],
    sous: e => e.donneur ? 'Donnée par ' + e.donneur : '', etiquettes: e => [e.statut],
    ordre: (a, b) => (['Active', 'En pause', 'Terminée', 'Échouée'].indexOf(a.statut) - ['Active', 'En pause', 'Terminée', 'Échouée'].indexOf(b.statut)) || String(a.titre || '').localeCompare(String(b.titre || ''), 'fr') },
};

/* ── Pur : sans DOM ni reseau, teste par les smoke-tests ── */
function idPartage(mj, campId) { return '__campagne__' + mj + '__' + campId; }
function partageNormal(d) {
  const p = d && typeof d === 'object' ? d : {};
  ['dates', 'journal', 'pnj', 'lieux', 'quetes'].forEach(k => { if (!Array.isArray(p[k])) p[k] = []; });
  if (!estDatee(p.date)) p.date = null;
  if (!p.resume || typeof p.resume !== 'object') p.resume = { texte: '' };
  p.droits = Object.assign({}, DROITS_DEFAUT, p.droits || {});
  const b = p.bastion && typeof p.bastion === 'object' ? p.bastion : {};
  p.bastion = Object.assign({ nom: '', lieu: '', description: '', tour: 0, defenseurs: 0, murs: 0, tresor: '' }, b);
  ['basiques', 'speciales', 'journal'].forEach(k => { if (!Array.isArray(p.bastion[k])) p.bastion[k] = []; });
  return p;
}
/** Campagnes que ce compte voit : celles qu'il mene, et celles ou il a un personnage. */
function campagnesVisibles(lignesMJ, moiJoueur, moiMJ) {
  const out = [];
  (lignesMJ || []).forEach(l => {
    const liste = l?.campagnes?.liste;
    if (!liste || typeof liste !== 'object') return;
    Object.entries(liste).forEach(([id, c]) => {
      const membres = Array.isArray(c?.membres) ? c.membres : [];
      const mj = (moiJoueur && l.username === moiJoueur) || (moiMJ && l.username === moiMJ);
      const joueur = !!moiJoueur && membres.some(k => String(k).startsWith(moiJoueur + '::'));
      if (mj || joueur) out.push({ mj: l.username, id, nom: c?.nom || 'Campagne', membres, role: mj ? 'mj' : 'joueur' });
    });
  });
  return out.sort((a, b) => (a.role === b.role ? 0 : a.role === 'mj' ? -1 : 1) || a.nom.localeCompare(b.nom, 'fr'));
}
function peutEcrire(campagne, partage, section) {
  if (!campagne) return false;
  if (campagne.role === 'mj') return true;
  return (partage?.droits?.[section] || DROITS_DEFAUT[section]) === 'tous';
}
/** Le personnage d'une cle « user::id », lu dans les fiches chargees. */
function infoMembre(cle, fiches) {
  const [user, cid] = String(cle).split('::');
  const slot = fiches?.[user]?.[cid];
  const c = slot?.character || {};
  const classes = (c.classes || []).filter(k => k && k.classe);
  const niveau = classes.reduce((s, k) => s + (parseInt(k.niveau) || 0), 0) || parseInt(c.niveau) || 0;
  return { cle, user, nom: slot?.name || c.characterName || cid || user, niveau,
    classes: classes.map(k => k.classe + ' ' + (parseInt(k.niveau) || 1)).join(' / ') || c.classe || '' };
}

/* ── Etat ── */
const moiJoueur = localStorage.getItem('kaleysur_user') || '';
const moiMJ = localStorage.getItem('kaleysur_dm_user') || '';
const etat = {
  campagnes: [], active: null, partage: partageNormal({}), rev: null, fiches: {},
  onglet: PAGE === 'bastion' ? 'bastion' : (localStorage.getItem('kaleysur_campagne_onglet') || 'resume'),
  calendrier: null,   // { jour, annee } : le « jour actuel » du calendrier du site
  edition: null, recherche: '', tourEnPreparation: null, aRendre: false,
};
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const texteHtml = s => esc(s).replace(/\n/g, '<br>');
const icone = n => (typeof ic === 'function' ? ic(n) : '');
const nouvelId = () => 'e' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
const moiNom = () => moiJoueur || moiMJ;
const dateCourte = t => t ? new Date(t).toLocaleDateString('fr-CA', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
/** La date en jeu de la campagne ; sans date propre, celle du calendrier du site. */
function dateCourante() { return etat.partage.date || etat.calendrier || { jour: 1, annee: 1 }; }

async function sb(chemin, opts = {}) {
  return fetch(SB_URL + chemin, { ...opts, headers: { ...SB_HDR, ...(opts.headers || {}) } });
}
function sync(txt, erreur) { const el = $('camp-sync'); if (el) { el.textContent = txt; el.classList.toggle('erreur', !!erreur); } }

/* ── Chargement ── */
async function chargerCampagnes() {
  const r1 = await sb(`/rest/v1/players?username=eq.${ADMIN}&select=comptes:data->comptesMJ`);
  if (!r1.ok) throw new Error('HTTP ' + r1.status);
  const comptes = ((await r1.json())[0] || {}).comptes;
  const mjs = [ADMIN, ...(Array.isArray(comptes) ? comptes : [])].filter((u, i, a) => typeof u === 'string' && u && a.indexOf(u) === i);
  const filtre = 'in.(' + mjs.map(u => '"' + u.replace(/["\\]/g, '') + '"').join(',') + ')';
  const r2 = await sb('/rest/v1/players?username=' + encodeURIComponent(filtre) + '&select=username,campagnes:data->campagnes');
  if (!r2.ok) throw new Error('HTTP ' + r2.status);
  etat.campagnes = campagnesVisibles(await r2.json(), moiJoueur, moiMJ);
}
async function chargerPartage() {
  const c = etat.active; if (!c) return;
  const r = await sb(`/rest/v1/players?username=eq.${encodeURIComponent(idPartage(c.mj, c.id))}&select=data`);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const d = (await r.json())[0]?.data || null;
  const rev = d ? (d._rev ?? null) : null;
  if (rev !== null && rev === etat.rev) return false;
  etat.partage = partageNormal(d ? JSON.parse(JSON.stringify(d)) : {});
  etat.rev = rev;
  return true;
}
const CAL_ID = '__calendar__';
async function chargerCalendrier() {
  const r = await sb(`/rest/v1/players?username=eq.${CAL_ID}&select=data`);
  if (!r.ok) return;
  const d = (await r.json())[0]?.data;
  if (d && d.currentDay) etat.calendrier = { jour: parseInt(d.currentDay) || 1, annee: parseInt(d.currentYear) || 0 };
}
/* Met le « jour actuel » du calendrier du site a la date de la campagne (MJ).
   On ne touche qu'a currentDay et currentYear : les notes du calendrier restent. */
async function envoyerAuCalendrier(date) {
  const r = await sb(`/rest/v1/players?username=eq.${CAL_ID}&select=data`);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const ligne = (await r.json())[0];
  if (!ligne) throw new Error('calendrier introuvable');
  const data = Object.assign({}, ligne.data || {}, { currentDay: date.jour, currentYear: date.annee });
  const p = await sb(`/rest/v1/players?username=eq.${CAL_ID}`, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ data }) });
  if (!p.ok) throw new Error('HTTP ' + p.status);
  etat.calendrier = { jour: date.jour, annee: date.annee };
}
async function chargerFiches() {
  const c = etat.active; if (!c) return;
  const users = [...new Set(c.membres.map(k => String(k).split('::')[0]))].filter(Boolean);
  if (!users.length) { etat.fiches = {}; return; }
  const filtre = 'in.(' + users.map(u => '"' + u.replace(/["\\]/g, '') + '"').join(',') + ')';
  const r = await sb('/rest/v1/players?username=' + encodeURIComponent(filtre) + '&select=username,persos:data->characters');
  if (!r.ok) return;
  etat.fiches = {};
  (await r.json()).forEach(l => { etat.fiches[l.username] = l.persos || {}; });
}

/* ── Ecriture : relire, appliquer SA modification, ecrire si la revision n'a pas bouge ── */
async function modifierPartage(mutation) {
  const c = etat.active; if (!c) return false;
  const id = idPartage(c.mj, c.id);
  sync('⟳ Enregistrement…');
  try {
    for (let essai = 0; essai < 5; essai++) {
      const r = await sb(`/rest/v1/players?username=eq.${encodeURIComponent(id)}&select=data`);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const ligne = (await r.json())[0];
      const serveur = ligne?.data || null;
      const data = partageNormal(serveur ? JSON.parse(JSON.stringify(serveur)) : {});
      mutation(data);
      data.mj = c.mj; data.campagne = c.id;
      const rev = serveur ? serveur._rev : undefined;
      data._rev = (parseInt(rev) || 0) + 1;
      let ok;
      if (!ligne) {
        const p = await sb('/rest/v1/players', { method: 'POST', headers: { Prefer: 'return=minimal' },
          body: JSON.stringify({ username: id, password_hash: 'campaign-shared', data }) });
        if (p.status === 409) continue;            // creee par quelqu'un d'autre a l'instant
        if (!p.ok) throw new Error('HTTP ' + p.status);
        ok = true;
      } else {
        const cond = (rev === undefined || rev === null) ? 'is.null' : 'eq.' + rev;
        const p = await sb(`/rest/v1/players?username=eq.${encodeURIComponent(id)}&data->>_rev=${cond}&select=username`,
          { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ data }) });
        if (!p.ok) throw new Error('HTTP ' + p.status);
        ok = (await p.json()).length > 0;
      }
      if (ok) {
        etat.partage = partageNormal(data); etat.rev = data._rev;
        sync('✓ Enregistré');
        return true;
      }
    }
    throw new Error('modifié ailleurs en même temps — réessaie');
  } catch (e) {
    sync('✗ Non enregistré : ' + e.message, true);
    return false;
  }
}

/* ── Rendu ── */
function rendre() {
  const enSaisie = document.activeElement && document.activeElement.closest?.('#camp-contenu') && document.activeElement.matches('input, textarea, select');
  /* Une saisie en cours, ou un formulaire ouvert, ne se redessine pas sous les
     doigts : la relecture periodique l'effacerait. Le rendu attend. */
  if ((enSaisie || etat.edition) && !etat.forcer) { etat.aRendre = true; return; }
  etat.forcer = false; etat.aRendre = false;
  const c = etat.active;
  $('camp-titre').textContent = PAGE === 'bastion' ? (c ? 'Bastion — ' + c.nom : 'Bastion') : (c ? c.nom : 'Campagne');
  $('camp-choix').innerHTML = etat.campagnes.map((x, i) =>
    `<button type="button" class="camp-puce${x === c ? ' active' : ''}" data-camp="${i}">${esc(x.nom)}<span class="role">${x.role === 'mj' ? 'MJ' : 'joueur'}</span></button>`).join('')
    + '<span class="camp-sync" id="camp-sync"></span>';
  const onglets = ONGLETS.filter(o => !o.mj || c?.role === 'mj');
  if (!onglets.some(o => o.id === etat.onglet)) etat.onglet = onglets[0].id;
  if ($('camp-date')) $('camp-date').innerHTML = rendreDate();
  const nb = id => {
    const l = etat.partage[id];
    if (!Array.isArray(l)) return '';
    const n = l.filter(e => c?.role === 'mj' || !e.secret).length;
    return n ? `<span class="nb">${n}</span>` : '';
  };
  $('camp-onglets').innerHTML = onglets.map(o =>
    `<button type="button" role="tab" class="camp-onglet${o.id === etat.onglet ? ' active' : ''}" data-onglet="${o.id}" aria-selected="${o.id === etat.onglet}">${icone(o.icone)} ${esc(o.titre)} ${nb(o.id)}</button>`).join('')
    + (PAGE === 'bastion'
      ? `<a class="camp-onglet camp-lien" href="campagne.html">${icone('flag')} ← La campagne</a>`
      : `<a class="camp-onglet camp-lien" href="bastion.html">${icone('castle')} Bastion →</a>`);
  const zone = $('camp-contenu');
  if (etat.onglet === 'resume') zone.innerHTML = rendreResume();
  else if (LISTES[etat.onglet]) zone.innerHTML = rendreListe(etat.onglet);
  else if (etat.onglet === 'groupe') zone.innerHTML = rendreGroupe();
  else if (etat.onglet === 'bastion') zone.innerHTML = rendreBastion();
  else if (etat.onglet === 'droits') zone.innerHTML = rendreDroits();
}
function rendreDate() {
  const d = dateCourante(), k = kalDetail(d.jour, d.annee);
  const propre = !!etat.partage.date;
  const ecrire = peutEcrire(etat.active, etat.partage, 'date');
  const mj = etat.active?.role === 'mj';
  const cal = etat.calendrier;
  const differe = cal && propre && kalEcart(cal, d) !== 0;
  const lunes = KAL_LUNES.map(l => { const p = kalPhase(d.jour, l.cycle);
    return `<span class="kal-lune kal-${l.id}" title="${esc(l.nom)} : ${esc(kalNomPhase(p))}">${icone(kalIconePhase(p))}</span>`; }).join('');
  const ed = etat.edition?.section === 'date';
  return `<div class="kal-barre">
      <div class="kal-principal"><div class="kal-date">${icone('calendar')} ${esc(kalFormat(d.jour, d.annee))}</div>
        <div class="kal-sous">${esc(k.semaine)} · ${esc(k.saison)} · ${esc(k.trinite)}${propre ? '' : ' · <em>date du calendrier du site</em>'}${differe ? ` · <em>le calendrier du site est au ${esc(kalFormat(cal.jour, cal.annee))}</em>` : ''}</div></div>
      <div class="kal-lunes">${lunes}</div>
      ${ecrire && !ed ? `<div class="kal-actions">
        <button type="button" class="camp-btn discret" data-kal="-1" title="Reculer d'un jour">−1 j</button>
        <button type="button" class="camp-btn discret" data-kal="1" title="Avancer d'un jour">+1 j</button>
        <button type="button" class="camp-btn discret" data-kal="9" title="Une semaine kaleysurienne (9 jours)">+1 sem.</button>
        <button type="button" class="camp-btn" data-action="date-choisir">Choisir…</button>
        ${propre ? '<button type="button" class="camp-btn discret" data-action="date-suivre" title="La campagne reprend le jour actuel du calendrier du site">↺ Calendrier du site</button>' : ''}
        ${mj && (differe || (propre && !cal)) ? '<button type="button" class="camp-btn discret" data-action="date-vers-calendrier" title="Le jour actuel du calendrier du site devient cette date">→ Mettre le calendrier du site à cette date</button>' : ''}
      </div>` : ''}
    </div>
    ${ed ? `<form class="camp-form" data-form="date"><div class="camp-form-ligne">${champsDateHtml('d', d)}</div>
      <div class="camp-form-actions"><span style="margin-right:auto"></span>
        <button type="button" class="camp-btn discret" data-action="annuler">Annuler</button>
        <button type="submit" class="camp-btn">Enregistrer la date</button></div></form>` : ''}`;
}
/** Trois champs : quantieme, mois, annee. Vide = sans date. */
function champsDateHtml(prefixe, d, vide) {
  const k = d ? kalDetail(d.jour, d.annee) : null;
  return `<label class="camp-champ">Jour<input name="${prefixe}_q" type="number" min="1" max="41" inputmode="numeric" value="${k ? k.quantieme : ''}"${vide ? ' placeholder="—"' : ' required'}></label>
    <label class="camp-champ">Mois<select name="${prefixe}_m">${KAL_MOIS.map((m, i) => `<option value="${i}"${k && k.mois === i ? ' selected' : ''}>${esc(m.nom)} (${m.jours} j)</option>`).join('')}</select></label>
    <label class="camp-champ">Année (EdT)<input name="${prefixe}_a" type="number" inputmode="numeric" value="${k ? k.annee : ''}"></label>`;
}
/** Lit ces trois champs : { jour, annee } ou null si le jour est vide. */
function lireDate(v, prefixe) {
  const q = String(v[prefixe + '_q'] ?? '').trim();
  if (!q) return null;
  return { jour: kalDepuis(v[prefixe + '_m'], q), annee: parseInt(v[prefixe + '_a']) || 0 };
}

function mentionDroit(section) {
  const d = etat.partage.droits[section];
  if (etat.active?.role === 'mj') return `<span class="camp-droit">${d === 'tous' ? 'Les joueurs peuvent modifier' : 'Modifiable par le MJ seulement'}</span>`;
  return peutEcrire(etat.active, etat.partage, section) ? '' : '<span class="camp-droit">Tenu par le MJ</span>';
}

function rendreResume() {
  const r = etat.partage.resume || {};
  const ecrire = peutEcrire(etat.active, etat.partage, 'resume');
  if (etat.edition?.section === 'resume') {
    return `<div class="camp-barre"><h2>Résumé de la campagne</h2></div>
      <form class="camp-form" data-form="resume">
        <label class="camp-champ">Où en est l'histoire, ce qu'il faut savoir avant la séance
          <textarea name="texte" style="min-height:16rem">${esc(r.texte || '')}</textarea></label>
        <div class="camp-form-actions"><span style="margin-right:auto"></span>
          <button type="button" class="camp-btn discret" data-action="annuler">Annuler</button>
          <button type="submit" class="camp-btn">Enregistrer</button></div>
      </form>`;
  }
  return `<div class="camp-barre"><h2>Résumé de la campagne</h2>${mentionDroit('resume')}
      ${ecrire ? '<button type="button" class="camp-btn" data-action="editer-resume">Modifier</button>' : ''}</div>
    <div class="camp-carte">${r.texte ? `<div class="camp-resume">${texteHtml(r.texte)}</div>` : '<div class="camp-vide">Aucun résumé pour l’instant.</div>'}
      ${r.modifie ? `<div class="camp-carte-pied"><span class="auteur">Mis à jour par ${esc(r.par || '?')} · ${dateCourte(r.modifie)}</span></div>` : ''}</div>`;
}

function rendreListe(section) {
  const cfg = LISTES[section];
  const mj = etat.active?.role === 'mj';
  const ecrire = peutEcrire(etat.active, etat.partage, section);
  const q = etat.recherche.trim().toLowerCase();
  let items = etat.partage[section].filter(e => mj || !e.secret);
  if (q) items = items.filter(e => Object.values(e).some(v => typeof v === 'string' && v.toLowerCase().includes(q)));
  items = items.slice().sort(cfg.ordre || ((a, b) => String(a[cfg.principal] || '').localeCompare(String(b[cfg.principal] || ''), 'fr')));
  const ed = etat.edition?.section === section ? etat.edition : null;
  const form = e => {
    const v = e || {};
    return `<form class="camp-form" data-form="${section}" data-id="${esc(v.id || '')}">
      <div class="camp-form-ligne">${cfg.champs.map(ch => ch.kdate
        ? champsDateHtml('kd', e ? (estDatee(v) ? v : null) : dateCourante(), true)
        : ch.choix
        ? `<label class="camp-champ">${esc(ch.l)}<select name="${ch.k}">${ch.choix.map(o => `<option value="${esc(o)}"${(v[ch.k] || '') === o ? ' selected' : ''}>${esc(o || '—')}</option>`).join('')}</select></label>`
        : `<label class="camp-champ">${esc(ch.l)}<input name="${ch.k}" value="${esc(v[ch.k] || '')}"${ch.k === cfg.principal ? ' required' : ''}></label>`).join('')}</div>
      <label class="camp-champ">Notes<textarea name="texte">${esc(v.texte || '')}</textarea></label>
      <div class="camp-form-actions">
        ${mj ? `<label><input type="checkbox" name="secret"${v.secret ? ' checked' : ''}> Secret (MJ seulement)</label>` : '<span style="margin-right:auto"></span>'}
        <button type="button" class="camp-btn discret" data-action="annuler">Annuler</button>
        <button type="submit" class="camp-btn">${e ? 'Enregistrer' : 'Ajouter'}</button></div>
    </form>`;
  };
  const cartes = items.map(e => {
    if (ed && ed.id === e.id) return form(e);
    const etiq = (cfg.etiquettes ? cfg.etiquettes(e) : []).filter(Boolean).map(t =>
      `<span class="camp-etiq ${esc(t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace('active', 'active-q'))}">${esc(t)}</span>`).join('');
    return `<article class="camp-carte${e.secret ? ' secret' : ''}">
      <div class="camp-carte-tete"><span class="camp-carte-titre">${esc(e[cfg.principal] || '(sans nom)')}</span>${etiq}${e.secret ? '<span class="camp-etiq secret">Secret</span>' : ''}</div>
      ${cfg.sous(e) ? `<div class="camp-carte-sous">${esc(cfg.sous(e))}</div>` : ''}
      ${e.texte ? `<div class="camp-carte-texte">${texteHtml(e.texte)}</div>` : ''}
      <div class="camp-carte-pied"><span class="auteur">${esc(e.auteur || '')}${e.modifie ? ' · modifié ' + dateCourte(e.modifie) : e.cree ? ' · ' + dateCourte(e.cree) : ''}</span>
        ${ecrire ? `<button type="button" class="camp-btn discret" data-action="editer" data-id="${esc(e.id)}">Modifier</button>
        <button type="button" class="camp-btn danger" data-action="supprimer" data-id="${esc(e.id)}">Supprimer</button>` : ''}</div>
    </article>`;
  }).join('');
  return `<div class="camp-barre"><h2>${esc(cfg.titre)}</h2>${mentionDroit(section)}
      <input type="search" class="camp-recherche" id="camp-recherche" placeholder="Rechercher…" value="${esc(etat.recherche)}">
      ${ecrire && !(ed && !ed.id) ? `<button type="button" class="camp-btn" data-action="ajouter">＋ Ajouter ${esc(cfg.un)}</button>` : ''}</div>
    ${ed && !ed.id ? form(null) : ''}
    <div class="camp-liste">${cartes || `<div class="camp-vide">${q ? 'Rien ne correspond.' : 'Rien pour l’instant.'}</div>`}</div>`;
}

function membresInfos() { return (etat.active?.membres || []).map(k => infoMembre(k, etat.fiches)); }
function rendreGroupe() {
  const m = membresInfos();
  return `<div class="camp-barre"><h2>Le groupe</h2><span class="camp-droit">Les membres se gèrent depuis le DM Screen</span></div>
    ${m.length ? `<div class="camp-groupe">${m.map(p => `<div class="camp-carte">
      <div class="camp-carte-tete"><span class="camp-carte-titre">${esc(p.nom)}</span><span class="camp-perso-niv">${p.niveau || '—'}</span></div>
      <div class="camp-carte-sous">${esc(p.classes || 'Classe inconnue')}</div>
      <div class="camp-carte-pied"><span class="auteur">Joueur : ${esc(p.user)}</span>${p.niveau >= 5 ? `<span>${bastionNbSpeciales(p.niveau)} installations spéciales</span>` : ''}</div>
    </div>`).join('')}</div>` : '<div class="camp-vide">Aucun personnage dans cette campagne.</div>'}`;
}

function rendreBastion() {
  const b = etat.partage.bastion;
  const ecrire = peutEcrire(etat.active, etat.partage, 'bastion');
  const dis = ecrire ? '' : ' disabled';
  const membres = membresInfos();
  const cles = new Set(membres.map(p => p.cle));
  const tailles = Object.keys(BASTION_ESPACES);
  const ligneBase = f => `<tr><td>${esc(f.type)}</td><td><select data-bbase="${esc(f.id)}"${dis}>${tailles.map(t => `<option${t === f.taille ? ' selected' : ''}>${t}</option>`).join('')}</select></td>
    <td class="bast-meta">${BASTION_ESPACES[f.taille]?.cases || '?'} cases</td>
    <td>${ecrire ? `<button type="button" class="bast-x" title="Retirer" data-bretire-base="${esc(f.id)}">✕</button>` : ''}</td></tr>`;
  const ligneSpe = s => {
    const f = bastionSpeciale(s.type) || { niveau: '?', espace: '?', employes: '?', ordre: '', prerequis: '' };
    return `<tr><td><strong>${esc(s.type)}</strong><div class="bast-meta">Niv. ${f.niveau} · ${esc(f.espace)} · ${f.employes} employé${f.employes > 1 ? 's' : ''}${f.prerequis ? ' · ' + esc(f.prerequis) : ''}</div></td>
      <td><select data-bordre="${esc(s.id)}"${dis}><option value="">— aucun —</option>${f.ordre ? `<option${s.ordre === f.ordre ? ' selected' : ''}>${esc(f.ordre)}</option>` : ''}</select></td>
      <td><input class="notes" data-bnote="${esc(s.id)}" value="${esc(s.notes || '')}" placeholder="Ce qu'elle produit, ses employés…"${dis}></td>
      <td>${ecrire ? `<button type="button" class="bast-x" title="Retirer" data-bretire-spe="${esc(s.id)}">✕</button>` : ''}</td></tr>`;
  };
  const blocsProprio = membres.map(p => {
    const siennes = b.speciales.filter(s => s.proprietaire === p.cle);
    const max = bastionNbSpeciales(p.niveau);
    if (!max && !siennes.length) return `<div class="bast-proprio"><div class="bast-proprio-tete"><strong>${esc(p.nom)}</strong><span class="bast-meta">niveau ${p.niveau || '?'} — un bastion s'ouvre au niveau 5</span></div></div>`;
    const prises = new Set(siennes.map(s => s.type));
    const dispo = bastionSpecialesPour(p.niveau).filter(f => !prises.has(f.nom));
    const quota = siennes.length > max ? 'trop' : siennes.length === max ? 'plein' : '';
    return `<div class="bast-proprio"><div class="bast-proprio-tete"><strong>${esc(p.nom)}</strong>
        <span class="bast-quota ${quota}">${siennes.length} / ${max} installations spéciales</span><span class="bast-meta">niveau ${p.niveau}</span></div>
      ${siennes.length ? `<div class="bast-scroll"><table class="bast-table"><thead><tr><th>Installation</th><th>Ordre ce tour</th><th>Notes</th><th></th></tr></thead><tbody>${siennes.map(ligneSpe).join('')}</tbody></table></div>` : ''}
      ${ecrire && siennes.length < max && dispo.length ? `<div class="bast-ajout"><select data-bchoix="${esc(p.cle)}"><option value="">Ajouter une installation…</option>${[5, 9, 13, 17].map(n => {
        const g = dispo.filter(f => f.niveau === n);
        return g.length ? `<optgroup label="Niveau ${n}">${g.map(f => `<option value="${esc(f.nom)}">${esc(f.nom)} — ${esc(f.ordre)}, ${esc(f.espace)}${f.prerequis ? ' (prérequis)' : ''}</option>`).join('')}</optgroup>` : '';
      }).join('')}</select><button type="button" class="camp-btn" data-bajout-spe="${esc(p.cle)}">Ajouter</button></div>` : ''}
    </div>`;
  }).join('');
  const orphelines = b.speciales.filter(s => !cles.has(s.proprietaire));
  const tour = etat.tourEnPreparation;
  return `<div class="camp-barre"><h2>${esc(b.nom || 'Le bastion du groupe')}</h2>${mentionDroit('bastion')}
      ${ecrire && !tour ? '<button type="button" class="camp-btn" data-action="tour">▶ Tour de bastion</button>' : ''}</div>
    ${tour ? `<div class="bast-tour"><strong>Tour ${b.tour + 1} — ${BASTION_JOURS_PAR_TOUR} jours</strong>
      <ul>${tour.map(t => `<li><strong>${esc(t.nom)}</strong> : ${t.maintain ? `Maintain — événement : <span class="bast-evt">${esc(t.evenement)}</span> (d100 = ${t.d100})` : t.ordres.map(o => esc(o.installation) + ' → ' + esc(o.ordre)).join(', ')}</li>`).join('') || '<li>Personne n’a encore de bastion.</li>'}</ul>
      <label class="bast-meta" style="display:flex;gap:0.4rem;align-items:center"><input type="checkbox" id="bast-avancer" checked> Avancer la date de la campagne de ${BASTION_JOURS_PAR_TOUR} jours (→ ${esc((() => { const c = dateCourante(), n = kalAjouter(c.jour, c.annee, BASTION_JOURS_PAR_TOUR); return kalFormat(n.jour, n.annee); })())})</label>
      <div class="bast-meta">Un personnage sans ordre donné fait Maintain pour tout son bastion, et le MJ tire un événement. Les ordres sont remis à zéro après le tour.</div>
      <div class="camp-form-actions"><span style="margin-right:auto"></span><button type="button" class="camp-btn discret" data-action="tour-annuler">Annuler</button><button type="button" class="camp-btn" data-action="tour-valider">Valider le tour</button></div></div>` : ''}
    <div class="bast-grille">
      <section class="bast-bloc"><h3>${icone('castle')} Le bastion</h3>
        <div class="camp-form-ligne">
          <label class="camp-champ">Nom<input class="camp-input" data-bchamp="nom" value="${esc(b.nom)}"${dis}></label>
          <label class="camp-champ">Lieu<input class="camp-input" data-bchamp="lieu" value="${esc(b.lieu)}"${dis}></label></div>
        <div class="bast-chiffres" style="margin-top:0.8rem">
          <div class="bast-chiffre"><span class="v">${b.tour}</span><span class="l">Tours joués</span></div>
          <div class="bast-chiffre"><span class="v">${ecrire ? '<button type="button" class="bast-pm" data-bpm="defenseurs:-1" aria-label="Retirer un défenseur">−</button>' : ''}${b.defenseurs}${ecrire ? '<button type="button" class="bast-pm" data-bpm="defenseurs:1" aria-label="Ajouter un défenseur">+</button>' : ''}</span><span class="l">Défenseurs</span></div>
          <div class="bast-chiffre"><span class="v">${ecrire ? '<button type="button" class="bast-pm" data-bpm="murs:-1" aria-label="Retirer une case de mur">−</button>' : ''}${b.murs}${ecrire ? '<button type="button" class="bast-pm" data-bpm="murs:1" aria-label="Ajouter une case de mur">+</button>' : ''}</span><span class="l">Cases de mur défensif</span></div>
        </div>
        <label class="camp-champ" style="margin-top:0.8rem">Trésor, réserves, notes<textarea class="camp-input" data-bchamp="tresor" style="min-height:5rem"${dis}>${esc(b.tresor)}</textarea></label>
      </section>
      <section class="bast-bloc"><h3>${icone('bricks')} Installations de base</h3>
        ${b.basiques.length ? `<table class="bast-table"><tbody>${b.basiques.map(ligneBase).join('')}</tbody></table>` : '<div class="camp-vide">Aucune pour l’instant.</div>'}
        ${ecrire ? `<div class="bast-ajout"><select id="bbase-type">${BASTION_BASIQUES.map(t => `<option>${t}</option>`).join('')}</select>
          <select id="bbase-taille">${tailles.map(t => `<option${t === 'Roomy' ? ' selected' : ''}>${t}</option>`).join('')}</select>
          <button type="button" class="camp-btn" data-action="ajout-base">Ajouter</button></div>` : ''}
        <div class="bast-meta" style="margin-top:0.6rem">Chaque personnage arrive avec deux installations de base gratuites : une Cramped et une Roomy.</div>
      </section>
    </div>
    <section class="bast-bloc" style="margin-bottom:1rem"><h3>${icone('star')} Installations spéciales — par personnage</h3>
      ${blocsProprio || '<div class="camp-vide">Aucun personnage dans la campagne.</div>'}
      ${orphelines.length ? `<div class="bast-proprio"><div class="bast-proprio-tete"><strong>Hors du groupe</strong><span class="bast-meta">leur propriétaire n'est plus dans la campagne</span></div>
        <div class="bast-scroll"><table class="bast-table"><tbody>${orphelines.map(ligneSpe).join('')}</tbody></table></div></div>` : ''}
    </section>
    <div class="bast-grille">
      <section class="bast-bloc bast-journal"><h3>${icone('scroll')} Journal des tours</h3>
        ${b.journal.length ? b.journal.slice(0, 30).map(j => `<div class="bast-journal-ent"><strong>Tour ${j.tour}</strong>${estDatee(j) ? ` — ${esc(kalFormat(j.jour, j.annee))}` : ''} <span class="bast-meta">${dateCourte(j.date)}${j.par ? ' · ' + esc(j.par) : ''}</span>
          <ul>${(j.lignes || []).map(l => `<li>${esc(l)}</li>`).join('')}</ul></div>`).join('') : '<div class="camp-vide">Aucun tour joué.</div>'}
      </section>
      <section class="bast-bloc bast-ref"><h3>${icone('book')} Repères (DMG 2024)</h3>
        Un tour de bastion tous les ${BASTION_JOURS_PAR_TOUR} jours de jeu. Ordres : ${BASTION_ORDRES.join(', ')}.
        Installations spéciales selon le niveau : 2 au niveau 5, 4 au 9, 5 au 13, 6 au 17.
        <table><thead><tr><th>Espace</th><th>Cases</th><th>Construire</th><th>Agrandir</th></tr></thead><tbody>
          ${tailles.map(t => `<tr><td>${t}</td><td>${BASTION_ESPACES[t].cases}</td><td>${BASTION_ESPACES[t].cout.toLocaleString('fr-CA')} po · ${BASTION_ESPACES[t].jours} j</td><td>${BASTION_AGRANDIR[t] ? `→ ${BASTION_AGRANDIR[t].vers} : ${BASTION_AGRANDIR[t].cout.toLocaleString('fr-CA')} po · ${BASTION_AGRANDIR[t].jours} j` : '—'}</td></tr>`).join('')}
        </tbody></table>
        <div style="margin-top:0.4rem">Mur défensif : ${BASTION_MUR.cout} po et ${BASTION_MUR.jours} jours par case de 5 pi.</div>
      </section>
    </div>`;
}

function rendreDroits() {
  const d = etat.partage.droits;
  const noms = NOMS_DROITS;
  return `<div class="camp-barre"><h2>Qui peut modifier quoi</h2></div>
    <div class="camp-droits">${Object.keys(DROITS_DEFAUT).map(k => `<label>${noms[k]}
      <select data-droit="${k}"><option value="mj"${d[k] === 'mj' ? ' selected' : ''}>MJ seulement</option><option value="tous"${d[k] === 'tous' ? ' selected' : ''}>MJ et joueurs</option></select></label>`).join('')}</div>
    <p class="bast-meta" style="margin-top:0.8rem">Le MJ peut toujours tout modifier. Une entrée marquée « Secret » n'est visible que du MJ.</p>`;
}

/* ── Interactions ── */
function lireForm(form) {
  const o = {};
  new FormData(form).forEach((v, k) => { o[k] = typeof v === 'string' ? v.trim() : v; });
  o.secret = !!form.querySelector('[name="secret"]')?.checked;
  return o;
}
async function ecrireEtRendre(mutation) {
  const ok = await modifierPartage(mutation);
  if (ok) { etat.forcer = true; rendre(); }
  return ok;
}
document.addEventListener('click', async e => {
  const t = e.target.closest('button'); if (!t || !t.closest('#camp-app')) return;
  if (t.dataset.camp !== undefined) {
    etat.active = etat.campagnes[+t.dataset.camp];
    localStorage.setItem('kaleysur_campagne_active', etat.active.mj + '/' + etat.active.id);
    etat.edition = null; etat.tourEnPreparation = null; etat.rev = null;
    etat.forcer = true; rendre();
    await Promise.all([chargerPartage(), chargerFiches()]).catch(() => sync('✗ Hors ligne', true));
    etat.forcer = true; rendre(); return;
  }
  if (t.dataset.onglet) {
    etat.onglet = t.dataset.onglet; etat.edition = null; etat.recherche = '';
    if (PAGE === 'campagne') localStorage.setItem('kaleysur_campagne_onglet', etat.onglet);
    etat.forcer = true; rendre(); return;
  }
  const a = t.dataset.action, sec = etat.onglet;
  if (t.dataset.kal) {
    const n = parseInt(t.dataset.kal), base = dateCourante();
    await ecrireEtRendre(d => { const c = d.date || base; d.date = kalAjouter(c.jour, c.annee, n); });
    return;
  }
  if (a === 'date-choisir') { etat.edition = { section: 'date' }; etat.forcer = true; rendre(); return; }
  if (a === 'date-suivre') { await ecrireEtRendre(d => { d.date = null; }); return; }
  if (a === 'date-vers-calendrier') {
    const d = dateCourante();
    if (!confirm(`Mettre le jour actuel du calendrier du site au ${kalFormat(d.jour, d.annee)} ?`)) return;
    try { await envoyerAuCalendrier(d); sync('✓ Calendrier du site mis à jour'); }
    catch (err) { sync('✗ Calendrier non mis à jour : ' + err.message, true); }
    etat.forcer = true; rendre(); return;
  }
  if (a === 'editer-resume') { etat.edition = { section: 'resume' }; etat.forcer = true; rendre(); return; }
  if (a === 'ajouter') { etat.edition = { section: sec, id: '' }; etat.forcer = true; rendre(); $('camp-contenu').querySelector('form input')?.focus(); return; }
  if (a === 'editer') { etat.edition = { section: sec, id: t.dataset.id }; etat.forcer = true; rendre(); return; }
  if (a === 'annuler') { etat.edition = null; etat.forcer = true; rendre(); return; }
  if (a === 'supprimer') {
    const item = etat.partage[sec].find(x => x.id === t.dataset.id);
    if (!item || !confirm(`Supprimer « ${item[LISTES[sec].principal] || 'cette entrée'} » ? C'est définitif.`)) return;
    await ecrireEtRendre(d => { d[sec] = d[sec].filter(x => x.id !== t.dataset.id); });
    return;
  }
  /* Bastion */
  if (a === 'ajout-base') {
    const type = $('bbase-type').value, taille = $('bbase-taille').value;
    await ecrireEtRendre(d => d.bastion.basiques.push({ id: nouvelId(), type, taille }));
    return;
  }
  if (t.dataset.bretireBase) { await ecrireEtRendre(d => { d.bastion.basiques = d.bastion.basiques.filter(x => x.id !== t.dataset.bretireBase); }); return; }
  if (t.dataset.bretireSpe) {
    const s = etat.partage.bastion.speciales.find(x => x.id === t.dataset.bretireSpe);
    if (s && !confirm(`Retirer ${s.type} du bastion ?`)) return;
    await ecrireEtRendre(d => { d.bastion.speciales = d.bastion.speciales.filter(x => x.id !== t.dataset.bretireSpe); });
    return;
  }
  if (t.dataset.bajoutSpe) {
    const cle = t.dataset.bajoutSpe;
    const type = $('camp-contenu').querySelector(`[data-bchoix="${CSS.escape(cle)}"]`)?.value;
    if (!type) return;
    await ecrireEtRendre(d => d.bastion.speciales.push({ id: nouvelId(), type, proprietaire: cle, ordre: '', notes: '' }));
    return;
  }
  if (t.dataset.bpm) {
    const [k, delta] = t.dataset.bpm.split(':');
    await ecrireEtRendre(d => { d.bastion[k] = Math.max(0, (parseInt(d.bastion[k]) || 0) + parseInt(delta)); });
    return;
  }
  if (a === 'tour') {
    /* Les des sont tires ici, une fois : une ecriture qui recommence apres un
       conflit garde les memes resultats. */
    const noms = Object.fromEntries(membresInfos().map(p => [p.cle, p.nom]));
    const proprios = [...new Set(etat.partage.bastion.speciales.map(s => s.proprietaire))].filter(k => noms[k]);
    etat.tourEnPreparation = bastionResumeTour(etat.partage.bastion.speciales, proprios).map(x => {
      const d100 = Math.floor(Math.random() * 100) + 1;
      return { ...x, nom: noms[x.proprietaire], d100, evenement: x.maintain ? bastionEvenement(d100) : '' };
    });
    etat.forcer = true; rendre(); return;
  }
  if (a === 'tour-annuler') { etat.tourEnPreparation = null; etat.forcer = true; rendre(); return; }
  if (a === 'tour-valider') {
    const tour = etat.tourEnPreparation; if (!tour) return;
    const avancer = !!$('bast-avancer')?.checked, base = dateCourante();
    const lignes = tour.map(x => x.nom + ' : ' + (x.maintain ? `Maintain — événement ${x.evenement} (d100 = ${x.d100})` : x.ordres.map(o => o.installation + ' → ' + o.ordre).join(', ')));
    const ok = await modifierPartage(d => {
      d.bastion.tour = (parseInt(d.bastion.tour) || 0) + 1;
      const c = d.date || base;
      if (avancer) d.date = kalAjouter(c.jour, c.annee, BASTION_JOURS_PAR_TOUR);
      const fin = avancer ? d.date : c;
      d.bastion.journal.unshift({ id: nouvelId(), tour: d.bastion.tour, date: Date.now(), par: moiNom(), lignes, jour: fin.jour, annee: fin.annee });
      d.bastion.journal = d.bastion.journal.slice(0, 200);
      d.bastion.speciales.forEach(s => { s.ordre = ''; });
    });
    if (ok) { etat.tourEnPreparation = null; etat.forcer = true; rendre(); }
  }
});
document.addEventListener('submit', async e => {
  const form = e.target.closest('#camp-app form[data-form]'); if (!form) return;
  e.preventDefault();
  const sec = form.dataset.form, v = lireForm(form);
  if (sec === 'date') {
    const dt = lireDate(v, 'd'); if (!dt) return;
    const ok = await modifierPartage(d => { d.date = dt; });
    if (ok) { etat.edition = null; etat.forcer = true; rendre(); }
    return;
  }
  if (sec === 'resume') {
    const ok = await modifierPartage(d => { d.resume = { texte: v.texte || '', modifie: Date.now(), par: moiNom() }; });
    if (ok) { etat.edition = null; etat.forcer = true; rendre(); }
    return;
  }
  const cfg = LISTES[sec]; if (!cfg) return;
  if (!v[cfg.principal]) return;
  const id = form.dataset.id;
  const champs = {}; cfg.champs.forEach(ch => { if (!ch.kdate) champs[ch.k] = v[ch.k] || ''; });
  champs.texte = v.texte || '';
  if (cfg.champs.some(ch => ch.kdate)) {
    const dt = lireDate(v, 'kd');
    champs.jour = dt ? dt.jour : null; champs.annee = dt ? dt.annee : null;
  }
  const mj = etat.active?.role === 'mj';
  const ok = await modifierPartage(d => {
    if (id) {
      const item = d[sec].find(x => x.id === id);
      if (!item) return;                       // supprimee entre-temps
      Object.assign(item, champs, { modifie: Date.now(), modifiePar: moiNom() });
      if (mj) item.secret = v.secret;
    } else d[sec].push({ id: nouvelId(), ...champs, secret: mj && v.secret, auteur: moiNom(), cree: Date.now() });
  });
  if (ok) { etat.edition = null; etat.forcer = true; rendre(); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'camp-recherche') {
    etat.recherche = e.target.value;
    const pos = e.target.selectionStart;
    etat.forcer = true; rendre();
    const r = $('camp-recherche'); if (r) { r.focus(); try { r.setSelectionRange(pos, pos); } catch {} }
  }
});
document.addEventListener('change', async e => {
  const t = e.target; if (!t.closest?.('#camp-contenu')) return;
  if (t.dataset.droit) { await ecrireEtRendre(d => { d.droits[t.dataset.droit] = t.value; }); return; }
  if (t.dataset.bchamp) { const k = t.dataset.bchamp, v = t.value; t.blur(); await ecrireEtRendre(d => { d.bastion[k] = v; }); return; }
  if (t.dataset.bbase) { const id = t.dataset.bbase, v = t.value; t.blur(); await ecrireEtRendre(d => { const f = d.bastion.basiques.find(x => x.id === id); if (f) f.taille = v; }); return; }
  if (t.dataset.bordre !== undefined) { const id = t.dataset.bordre, v = t.value; t.blur(); await ecrireEtRendre(d => { const s = d.bastion.speciales.find(x => x.id === id); if (s) s.ordre = v; }); return; }
  if (t.dataset.bnote) { const id = t.dataset.bnote, v = t.value; t.blur(); await ecrireEtRendre(d => { const s = d.bastion.speciales.find(x => x.id === id); if (s) s.notes = v; }); }
});
document.addEventListener('focusout', () => setTimeout(() => { if (etat.aRendre) rendre(); }, 0));

/* ── Demarrage ── */
async function demarrer() {
  if (!moiJoueur && !moiMJ) {
    $('camp-etat').innerHTML = 'Connecte-toi d’abord sur la <a href="joueurs.html">page Joueurs</a> (ou le <a href="dm.html">DM Screen</a> pour un MJ), puis reviens ici.';
    return;
  }
  try { await chargerCampagnes(); }
  catch { $('camp-etat').textContent = 'Impossible de joindre le serveur. Réessaie dans un moment.'; return; }
  if (!etat.campagnes.length) {
    $('camp-etat').innerHTML = `Aucune campagne pour <strong>${esc(moiNom())}</strong>. Le MJ ajoute les personnages à une campagne depuis le <a href="dm.html">DM Screen</a> (bouton Campagnes).`;
    return;
  }
  const memo = localStorage.getItem('kaleysur_campagne_active');
  etat.active = etat.campagnes.find(x => x.mj + '/' + x.id === memo) || etat.campagnes[0];
  $('camp-etat').hidden = true; $('camp-app').hidden = false;
  etat.forcer = true; rendre();
  try { await Promise.all([chargerPartage(), chargerFiches(), chargerCalendrier()]); sync('✓ En ligne'); }
  catch { sync('✗ Hors ligne', true); }
  etat.forcer = true; rendre();
  /* Les autres ecrivent aussi : relire la ligne partagee regulierement. */
  setInterval(async () => {
    if (document.visibilityState !== 'visible' || !etat.active) return;
    try { const avant = JSON.stringify(etat.calendrier); await chargerCalendrier();
      if (await chargerPartage() || JSON.stringify(etat.calendrier) !== avant) rendre(); } catch {}
  }, POLL_MS);
  setInterval(() => { if (document.visibilityState === 'visible') chargerFiches().then(() => { if (etat.onglet === 'groupe' || etat.onglet === 'bastion') rendre(); }).catch(() => {}); }, 120000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && etat.active) chargerPartage().then(ch => { if (ch) rendre(); }).catch(() => {});
  });
}
demarrer();
