#!/usr/bin/env node
/* Recherche du wiki : les entrees des dieux, des organisations et des
   personnages suivent leurs pages.
   - lore/dieux.html : une entree par divinite (carte .card-name) de chaque
     section h2 id="trinite-*" ou "dieux-inferieurs", avec la vraie ancre.
     L'index citait un ancien pantheon (Trinites de l'Existence, du Corps…) et
     menait a des ancres absentes.
   - lore/organisations.html et lore/personnages.html : une entree par fiche
     .char-sheet[id] ; celles deja indexees gardent leur titre et leur categorie.
   Lance par le pre-commit quand une page du lore est stagee, comme le sitemap. */
const fs = require('fs');
const path = require('path');
const RACINE = path.join(__dirname, '..');
const FICHIER = path.join(RACINE, 'search-index.json');

const texte = h => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'").replace(/\s+/g, ' ').trim();
const lirePage = rel => fs.readFileSync(path.join(RACINE, rel), 'utf8');

function dieux() {
  const html = lirePage('lore/dieux.html');
  const out = [];
  const sections = [...html.matchAll(/<h2 id="(trinite-[a-z-]+|dieux-inferieurs)"[^>]*>([\s\S]*?)<\/h2>/g)];
  sections.forEach((m, i) => {
    const id = m[1];
    const titre = texte(m[2]).replace(/^✦\s*/, '').split(' — ')[0];
    const fin = i + 1 < sections.length ? sections[i + 1].index : html.indexOf('<h2', m.index + m[0].length);
    const bloc = html.slice(m.index, fin > 0 ? fin : undefined);
    for (const c of bloc.matchAll(/<div class="card-name"[^>]*>([\s\S]*?)<\/div>/g)) {
      const nom = texte(c[1]).split(' — ')[0].trim();
      if (!nom) continue;
      out.push({ title: nom, category: id === 'dieux-inferieurs' ? 'Dieu Inférieur · Panthéon' : 'Divinité · ' + titre, url: 'lore/dieux.html#' + id });
    }
  });
  return out;
}

function fiches(rel, categorie) {
  const html = lirePage(rel);
  const out = [];
  for (const m of html.matchAll(/class="char-sheet" id="([^"]+)"/g)) {
    const apres = html.slice(m.index, m.index + 3000);
    const nom = /<div class="char-name">([\s\S]*?)<\/div>/.exec(apres);
    /* Le sous-titre de la fiche precise la categorie (« Cycle Solaire… »). */
    const sous = /<div class="char-title">([\s\S]*?)<\/div>/.exec(apres);
    const st = sous ? texte(sous[1]).split(/ — | - /)[0] : '';
    out.push({ title: nom ? texte(nom[1]) : m[1], category: st && st.length <= 40 ? categorie + ' · ' + st : categorie, url: rel + '#' + m[1] });
  }
  return out;
}

const index = JSON.parse(fs.readFileSync(FICHIER, 'utf8'));
const parUrl = new Map(index.map(e => [e.url, e]));
const garde = index.filter(e => !e.url.startsWith('lore/dieux.html#'));
const neufs = [];
[...fiches('lore/organisations.html', 'Organisation'), ...fiches('lore/personnages.html', 'Personnage')]
  .forEach(e => { if (!parUrl.has(e.url)) neufs.push(e); });
/* Les dieux prennent la place des anciens, juste avant la page « Dieux & Trinités ». */
const ou = garde.findIndex(e => e.url === 'lore/dieux.html');
const final = ou >= 0 ? [...garde.slice(0, ou), ...dieux(), ...garde.slice(ou)] : [...garde, ...dieux()];
const ouF = final.findIndex(e => e.url === 'lore/personnages.html');
if (neufs.length) final.splice(ouF >= 0 ? ouF : final.length, 0, ...neufs);

const sortie = '[\n' + final.map(e => '  ' + JSON.stringify(e)).join(',\n') + '\n]\n';
fs.writeFileSync(FICHIER, sortie);
console.log(`search-index.json : ${final.length} entrées (${dieux().length} divinités, ${neufs.length} fiches ajoutées)`);
