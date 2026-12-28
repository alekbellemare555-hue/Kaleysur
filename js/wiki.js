/* ============================================================
   KALEYSUR WIKI — Script principal
   ============================================================ */

// --- Chemin de base (gère les sous-dossiers) ---------------
// Les URL dans SEARCH_INDEX sont relatives à la racine du wiki.
// Cette fonction calcule le préfixe à ajouter selon la profondeur de la page courante.
function getWikiRoot() {
  const path = window.location.pathname;
  const subdirs = ['astoryem', 'ayakan', 'musiyav', 'lore'];
  const parts = path.split('/').filter(p => p);
  const currentDir = parts.length >= 2 ? parts[parts.length - 2] : '';
  return subdirs.includes(currentDir) ? '../' : '';
}

// --- Données de recherche ----------------------------------
// Chargées depuis search-index.json pour faciliter la maintenance.
let SEARCH_INDEX = null;

(function loadSearchIndex() {
  const root = getWikiRoot();
  fetch(root + 'search-index.json')
    .then(r => r.json())
    .then(data => { SEARCH_INDEX = data; if (typeof window._initRandomPageBtn === 'function') window._initRandomPageBtn(); document.dispatchEvent(new Event('index-wiki')); })
    .catch(() => { SEARCH_INDEX = []; });
})();

/* (La copie de secours de l'index, perimee, a ete retiree.) */

// --- Recherche -----------------------------------------
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const ROOT = getWikiRoot();

if (searchInput && searchResults) {
  let _rechercheTimer = null;
  searchInput.addEventListener('input', () => {
    clearTimeout(_rechercheTimer);
    _rechercheTimer = setTimeout(lancerRecherche, 120);
  });

  /* Comparaison sans accents ni casse : « ellirhom » trouve Éllirhom, « narkun »
     Narkûn — les ë, û et ï sont penibles a taper sur un telephone. */
  const sansAccents = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function lancerRecherche() {
    const q = sansAccents(searchInput.value.trim());
    if (q.length < 2) {
      searchResults.innerHTML = '';
      searchResults.classList.remove('visible');
      return;
    }

    if (!Array.isArray(SEARCH_INDEX)) {
      searchResults.innerHTML = '<div class="search-result-item">Chargement…</div>';
      searchResults.classList.add('visible');
      return;
    }
    const results = SEARCH_INDEX.filter(item =>
      sansAccents(item.title).includes(q) ||
      sansAccents(item.category).includes(q)
    ).slice(0, 10);

    if (results.length === 0) {
      searchResults.innerHTML = '<div class="search-result-item">Aucun résultat trouvé.</div>';
    } else {
      searchResults.innerHTML = results.map(r => `
        <a class="search-result-item" href="${ROOT}${r.url}">
          <span class="search-result-category">${r.category}</span>
          ${r.title}
        </a>
      `).join('');
    }

    searchResults.classList.add('visible');
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrap')) {
      searchResults.classList.remove('visible');
    }
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchResults.classList.remove('visible');
      searchInput.blur();
      return;
    }
    /* Entree (ou « OK » du clavier du telephone) ouvre le resultat choisi,
       le premier par defaut ; les fleches se deplacent dans la liste. */
    const liens = [...searchResults.querySelectorAll('a.search-result-item')];
    if (!liens.length) return;
    let i = liens.findIndex(a => a.classList.contains('choisi'));
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      i = e.key === 'ArrowDown' ? (i + 1) % liens.length : (i <= 0 ? liens.length - 1 : i - 1);
      liens.forEach((a, j) => a.classList.toggle('choisi', j === i));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      window.location.href = (liens[i] || liens[0]).href;
    }
  });
}

// --- Thème sauvegardé (par joueurs.html) ---------------
(function applyStoredTheme() {
  try {
    const t = JSON.parse(localStorage.getItem('kaleysur_theme') || 'null');
    if (t && t.gold) document.documentElement.style.setProperty('--gold', t.gold);
    if (t && t.dark) document.documentElement.style.setProperty('--gold-dark', t.dark);
  } catch(e) {}
})();

// --- Indicateur utilisateur connecté (nav badge) ------
(function initAuthNav() {
  const navRight = document.querySelector('.nav-right');
  if (!navRight) return;

  const user = localStorage.getItem('kaleysur_user');
  const root = getWikiRoot();

  const el = document.createElement('div');
  el.className = 'nav-user';

  if (user) {
    // Connecté : badge cliquable → joueurs.html + bouton déconnexion
    el.innerHTML =
      '<a href="' + root + 'joueurs.html" class="nav-user-badge" title="' + user + ' — Fiche de personnage">' +
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="nav-user-icon"><path d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/></svg>' +
        '<span class="nav-user-name">' + user + '</span>' +
      '</a>' +
      '<button class="nav-user-logout" title="Se déconnecter" id="nav-logout-btn">' +
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"/></svg>' +
      '</button>';

    const ham = document.getElementById('hamburger');
    navRight.insertBefore(el, ham || null);

    document.getElementById('nav-logout-btn').addEventListener('click', function() {
      localStorage.removeItem('kaleysur_user');
      location.reload();
    });

  } else {
    // Non connecté : lien "Connexion", sauf sur joueurs.html qui gère son propre écran
    if (!document.getElementById('screen-auth')) {
      el.innerHTML =
        '<a href="' + root + 'joueurs.html" class="nav-login-btn" title="Se connecter">' +
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="nav-user-icon"><path d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l3 3m0 0l-3 3m3-3H3.75"/></svg>' +
          '<span class="nav-login-label">Connexion</span>' +
        '</a>';

      const ham2 = document.getElementById('hamburger');
      navRight.insertBefore(el, ham2 || null);
    }
  }
})();

// --- Sidebar mobile -------------------------------------
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebar-overlay');

if (hamburger && sidebar && overlay) {
  hamburger.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('visible');
  });

  overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
  });
}

// --- Lien actif + sidebar déroulante -----------------
(function initSidebar() {
  // 1. Marquer le lien actif
  const pathParts = window.location.pathname.split('/').filter(p => p);
  const current = pathParts.pop() || 'index.html';
  document.querySelectorAll('.sidebar-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    const hrefFile = href.split('/').pop();
    if (hrefFile === current || (current === '' && hrefFile === 'index.html')) {
      link.classList.add('active');
    }
  });

  // 2. Sections repliables
  const sections = document.querySelectorAll('.sidebar-section');
  sections.forEach(section => {
    const title = section.querySelector('.sidebar-section-title');
    if (!title) return;

    const titleText = title.textContent.trim();
    const hasActive = section.querySelector('.sidebar-link.active');

    // Navigation toujours ouverte ; sections avec lien actif ouvertes ; reste replié
    if (titleText !== 'Navigation' && !hasActive) {
      section.classList.add('collapsed');
    }

    // Toggle au clic
    title.addEventListener('click', () => {
      section.classList.toggle('collapsed');
    });
  });
})();

// --- Table des matières auto ---------------------------
(function buildTOC() {
  const toc = document.getElementById('auto-toc');
  if (!toc) return;

  const content = document.querySelector('.main-content');
  if (!content) return;

  const headings = content.querySelectorAll('h2, h3');
  if (headings.length < 2) { toc.remove(); return; }

  let html = '<ul>';
  let lastH2 = null;

  headings.forEach((h, i) => {
    if (!h.id) h.id = 'section-' + i;
    if (h.tagName === 'H2') {
      if (lastH2 !== null) html += '</ul></li>';
      html += `<li><a href="#${h.id}">${h.textContent}</a><ul>`;
      lastH2 = i;
    } else {
      html += `<li><a href="#${h.id}">${h.textContent}</a></li>`;
    }
  });

  if (lastH2 !== null) html += '</ul></li>';
  html += '</ul>';
  toc.innerHTML = html;
})();

// --- Bouton Page Aléatoire dans la sidebar -------------
/* Appele quand search-index.json arrive : au chargement de wiki.js, l'index
   n'etait jamais encore la, et le bouton n'apparaissait sur aucune page. */
window._initRandomPageBtn = function initRandomPageBtn() {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar || sidebar.querySelector('.random-page-btn')) return;

  // Pas d'index de recherche chargé (ex. page DM) → pas de bouton aléatoire
  if (!Array.isArray(SEARCH_INDEX) || !SEARCH_INDEX.length) return;

  // Ne cibler que les vraies pages HTML (pas les ancres #fragment)
  const pages = SEARCH_INDEX
    .filter(p => p.url.endsWith('.html') && !p.url.includes('#'))
    .filter((p, i, arr) => arr.findIndex(x => x.url === p.url) === i);

  const root = getWikiRoot();

  const btn = document.createElement('a');
  btn.className = 'sidebar-link random-page-btn';
  btn.href = '#';
  btn.innerHTML = '<span class="icon">' + ic('die') + '</span> Page Aléatoire';
  btn.title = 'Ouvrir une page au hasard';

  btn.addEventListener('click', e => {
    e.preventDefault();
    const page = pages[Math.floor(Math.random() * pages.length)];
    window.location.href = root + page.url;
  });

  // Insérer dans la section Navigation (toujours visible)
  const navSection = Array.from(sidebar.querySelectorAll('.sidebar-section')).find(s => {
    const t = s.querySelector('.sidebar-section-title');
    return t && t.textContent.trim() === 'Navigation';
  });

  if (navSection) {
    navSection.appendChild(btn);
  } else {
    // Fallback : ajouter en haut de la sidebar
    sidebar.insertBefore(btn, sidebar.firstChild);
  }
};
if (Array.isArray(SEARCH_INDEX) && SEARCH_INDEX.length) window._initRandomPageBtn();

// --- Smooth scroll for anchor links --------------------
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// --- Les Trois Lunes — Logo & Icônes sidebar ----------------
(function initMoonIcons() {
  // 1. Remplacer l'icône ⚜ de la barre de navigation par l'icône officielle de l'app
  const brandIcon = document.querySelector('.nav-brand-icon');
  if (brandIcon) {
    const root = getWikiRoot();
    brandIcon.style.cssText = 'display:flex;align-items:center;font-size:0;line-height:1';
    brandIcon.innerHTML = '<img src="' + root + 'icons/icon-192.png" alt="Les Trois Lunes de Kaleysur" width="28" height="28" style="border-radius:50%;display:block;">';
  }

  // 2. Appliquer data-moon à chaque section de la sidebar
  const moonMap = {
    'Navigation':        'white',
    'Table de jeu':      'gold',
    'Astoryem':          'blue',
    'Ayakan':            'white',
    'Musiyav':           'red',
    'Régions Éloignées': 'red',
    'Personnages & Lore':'gold'
  };
  document.querySelectorAll('.sidebar-section').forEach(function(section) {
    const titleEl = section.querySelector('.sidebar-section-title');
    if (!titleEl) return;
    // Retirer le chevron ▾ injecté en CSS ::after
    const text = titleEl.textContent.replace('▾','').trim();
    const moon = moonMap[text];
    if (moon) section.setAttribute('data-moon', moon);
  });
})();


// --- Chat widget (chargé uniquement si connecté) --------
(function loadChat() {
  if (!localStorage.getItem('kaleysur_user')) return;
  // Pages avec leur propre chat intégré (fiche joueur, DM screen) : ne pas doubler
  if (document.getElementById('chat-fab') || document.getElementById('dm-chat-input')) return;
  const s = document.createElement('script');
  s.src = getWikiRoot() + 'js/chat.js';
  document.body.appendChild(s);
})();

