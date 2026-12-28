const CACHE_NAME = 'kaleysur-v313';

const ASSETS = [
  'index.html',
  'joueurs.html',
  'dm.html',
  'carte.html',
  'chronologie.html',
  'calendrier.html',
  'campagne.html',
  'bastion.html',
  'compendium.html',
  'css/compendium.css',
  'js/compendium-page.js',
  'css/campagne.css',
  'js/campagne.js',
  'js/calendrier-kaleysur.js',
  'editeur-carte.html',
  'css/style.css',
  'js/icons.js',
  'js/components.js',
  'js/theme.js',
  'js/wiki.js',
  'js/compendium.js',
  'js/compendium-perso.js',
  'js/monsters.js',
  'js/rules-2024.js',
  'js/bastions-regles.js', 'js/bastions.js',
  'js/chat.js',
  'search-index.json',
  'spells-2024.json',
  'items-faerun-heroes.json',
  'items-faerun-adventures.json',
  'items-arcana-unleashed.json',
  'items-eberron.json',
  'items-hors-srd-2024.json',
  'monsters-faerun-heroes.json',
  'monsters-faerun-adventures.json',
  'monsters-arcana-unleashed.json',
  'monsters-eberron.json',
  'monsters-mm2024.json',
  'manifest.json',
  'favicon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'img/carte-kaleysur.jpg',
  'lore/dieux.html',
  'lore/journal-arzi.html',
  'lore/organisations.html',
  'lore/personnages.html',
  'astoryem/arcanumbra.html',
  'astoryem/astoryem.html',
  'astoryem/cite-ombres.html',
  'astoryem/feymundi.html',
  'astoryem/ville-tempete.html',
  'astoryem/waterflow.html',
  'ayakan/armalak.html',
  'ayakan/ayakan.html',
  'ayakan/chaines-verre.html',
  'ayakan/comhan-de-na.html',
  'ayakan/creidak.html',
  'ayakan/creve-glace.html',
  'ayakan/curcodak.html',
  'ayakan/faran.html',
  'ayakan/fios.html',
  'ayakan/frayakin.html',
  'ayakan/grand-plateau.html',
  'ayakan/indelair.html',
  'ayakan/kasvir.html',
  'ayakan/kayadur.html',
  'ayakan/kolandur.html',
  'ayakan/laryok.html',
  'ayakan/leth.html',
  'ayakan/lukd-naek.html',
  'ayakan/lukd-oigrid.html',
  'ayakan/lukd-tagil.html',
  'ayakan/lukd-trenay.html',
  'ayakan/lukd-tuanak.html',
  'ayakan/mornea.html',
  'ayakan/ouestvir.html',
  'ayakan/portlune.html',
  'ayakan/pyrael.html',
  'ayakan/rusvar.html',
  'ayakan/selvend.html',
  'ayakan/solcara.html',
  'ayakan/sordas.html',
  'ayakan/staurdur.html',
  'ayakan/sunkur.html',
  'ayakan/thyrne.html',
  'ayakan/varask.html',
  'ayakan/yoklar.html',
  'ayakan/yokoki.html',
  'ayakan/zodory.html',
  'musiyav/akalima.html',
  'musiyav/anneau-dieux.html',
  'musiyav/archipel-ombres.html',
  'musiyav/aunthrevin.html',
  'musiyav/auranthil.html',
  'musiyav/bekai-keal.html',
  'musiyav/brastelma.html',
  'musiyav/briseneige.html',
  'musiyav/cairondel.html',
  'musiyav/callafhar.html',
  'musiyav/carroval.html',
  'musiyav/caudherra.html',
  'musiyav/clagrayn.html',
  'musiyav/creastail.html',
  'musiyav/cricrosal.html',
  'musiyav/darn-merath.html',
  'musiyav/darnobscur.html',
  'musiyav/dorvenkar.html',
  'musiyav/dusalain.html',
  'musiyav/eldmire.html',
  'musiyav/ellirhom.html',
  'musiyav/elvar-tyl.html',
  'musiyav/faelorrin.html',
  'musiyav/falstrein.html',
  'musiyav/fedhidom.html',
  'musiyav/forge-vivante.html',
  'musiyav/gouffre-ebrion.html',
  'musiyav/gravantempe.html',
  'musiyav/iles-hagruk.html',
  'musiyav/isvarun.html',
  'musiyav/kaelyth.html',
  'musiyav/kandor-zei.html',
  'musiyav/khaelbar.html',
  'musiyav/krelsum.html',
  'musiyav/linvelar.html',
  'musiyav/lunemiral.html',
  'musiyav/marolzhad.html',
  'musiyav/miriathael.html',
  'musiyav/mirsha-lu.html',
  'musiyav/munabenn.html',
  'musiyav/murblan.html',
  'musiyav/musiyav.html',
  'musiyav/narkun.html',
  'musiyav/naskarrem.html',
  'musiyav/saldromil.html',
  'musiyav/sarathiil.html',
  'musiyav/shurakai.html',
  'musiyav/sillu.html',
  'musiyav/solgirne.html',
  'musiyav/stasmoc.html',
  'musiyav/templum-triarii.html',
  'musiyav/terres-gelees.html',
  'musiyav/terres-pieuses.html',
  'musiyav/terres-sauvages.html',
  'musiyav/thylkarok.html',
  'musiyav/tinneas.html',
  'musiyav/tochion.html',
  'musiyav/tol-vekrah.html',
  'musiyav/treufloran.html',
  'musiyav/ukar-tal.html',
  'musiyav/uzzama.html',
  'musiyav/valacorra.html',
  'musiyav/valtendre.html',
  'musiyav/varnestal.html',
  'musiyav/vendrolis.html',
  'musiyav/vrekh-mhor.html',
  'musiyav/xakaril.html',
  'musiyav/xalatlal.html',
  'musiyav/xamaris.html',
  'musiyav/yabalta.html',
  'musiyav/yndarev.html'
];

/* ── Installation : mise en cache de tous les assets ── */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      /* cache: 'reload' contourne le cache HTTP du navigateur : GitHub Pages
         sert max-age=600, et deux mises en ligne a moins de 10 minutes
         d'intervalle rangeaient l'ancien JS dans le nouveau cache, servi
         ensuite cache d'abord jusqu'a la version suivante.
         Un fichier secondaire qui manque ne bloque pas l'installation ; un JS
         ou un CSS qui manque, si : l'ancienne version reste en place plutot
         que d'activer une version a qui il manque un morceau. */
      const essentiel = url => /\.(js|css)$/.test(url);
      return Promise.all(
        ASSETS.map(url => cache.add(new Request(url, { cache: 'reload' }))
          .catch(e => { if (essentiel(url)) throw e; }))
      );
    }).then(() => self.skipWaiting())
  );
});

/* ── Activation : suppression des anciens caches ──
   On préserve les caches persistants (fonts, compendium) qui ne sont pas versionnés avec l'app. */
const PERSISTENT_CACHES = ['kaleysur-fonts-v1', 'kaleysur-compendium-v1'];
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME && !PERSISTENT_CACHES.includes(k))
            .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

const FONTS_CACHE = 'kaleysur-fonts-v1';
const FONTS_ORIGINS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

/* ── Fetch : cache-first, fallback réseau ── */
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // Polices Google Fonts : stale-while-revalidate avec cache dédié
  if (FONTS_ORIGINS.some(o => url.hostname === o)) {
    event.respondWith(
      caches.open(FONTS_CACHE).then(cache =>
        cache.match(event.request).then(cached => {
          const fresh = fetch(event.request).then(response => {
            if (response && response.status === 200) {
              cache.put(event.request, response.clone());
            }
            return response;
          }).catch(() => cached);
          return cached || fresh;
        })
      )
    );
    return;
  }

  // Ressources externes autres → ignorer (pas de cache)
  if (!url.hostname.includes(self.location.hostname)) return;

  const isHTML = event.request.destination === 'document'
    || url.pathname.endsWith('.html')
    || url.pathname === '/'
    || url.pathname === '';

  /* Les .json sont des DONNÉES : sorts, objets, monstres, index de recherche.
     Leur contenu change sans que leur URL bouge, donc le cache-first les fige
     jusqu'au prochain roulement de service worker — c'est ce qui a rendu les
     sorts du Psion invisibles alors qu'ils étaient bien en ligne. Le réseau
     d'abord, avec revalidation ETag côté navigateur : une réponse 304 ne coûte
     presque rien, et le cache reste là pour le hors-ligne. */
  const isData = url.pathname.endsWith('.json');

  if (isHTML || isData) {
    // Pages et données : network-first — toujours fraîches, cache en fallback hors-ligne
    /* Course avec un delai : avec un signal faible, le fetch restait suspendu
       des dizaines de secondes (page blanche, sorts vides) alors qu'une copie
       complete etait en cache. Apres 3 s on sert le cache s'il existe ; la
       requete continue et met le cache a jour pour la prochaine fois. */
    const reseau = fetch(event.request).then(response => {
      if (response && response.status === 200 && response.type === 'basic') {
        const copie = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copie));
      }
      return response;
    });
    event.respondWith(new Promise(resolve => {
      let fini = false;
      const servir = r => { if (!fini && r) { fini = true; resolve(r); } };
      const depuisCache = () => caches.match(event.request, { cacheName: CACHE_NAME });
      const delai = setTimeout(() => depuisCache().then(servir), 3000);
      reseau.then(r => { clearTimeout(delai); servir(r); })
        .catch(() => { clearTimeout(delai); depuisCache().then(r => { if (r) servir(r); else { fini = true; resolve(Response.error()); } }); });
    }));
    if (typeof event.waitUntil === 'function') event.waitUntil(reseau.catch(() => {}));
    return;
  }

  // Assets (CSS, JS, images…) : cache-first, dans le cache de CETTE version.
  // Sans `cacheName`, la recherche balaie tous les caches — un ancien
  // `kaleysur-v###` pas encore purgé pouvait répondre à la place du neuf.
  event.respondWith(
    caches.match(event.request, { cacheName: CACHE_NAME }).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => null);
    })
  );
});

/* ── Message : forcer la mise à jour ── */
self.addEventListener('message', event => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});
