# CLAUDE.md — Kaleysur

Contexte de travail pour Claude Code. À lire au début de chaque session.

---

## Vue d'ensemble

Site statique (PWA) d'une campagne D&D 5e, **règles 2024**, monde de Kaleysur. Aucun framework, aucune étape de build. Données partagées : Supabase.

| Page | Rôle | Langue |
|------|------|--------|
| `joueurs.html` | fiche de personnage (~19 600 lignes, HTML + CSS + JS inline) | anglais |
| `dm.html` | écran du MJ (~6 500 lignes) : joueurs, monstres, initiative, rencontres, chat | français |
| `campagne.html`, `bastion.html` | journal, dates, PNJ, lieux, quêtes, bastion commun — même code `js/campagne.js` | français |
| `compendium.html` | sorts, objets, bestiaire, options de classe | français, onglets en anglais |
| `calendrier.html` | calendrier de Kaleysur, partagé | français |
| `carte.html`, `editeur-carte.html` | carte du monde et son éditeur | français |
| `astoryem/`, `ayakan/`, `musiyav/`, `lore/`, `chronologie.html` | wiki ; index de recherche dans `search-index.json` | français |

### Modules
| Fichier | Contenu |
|---------|---------|
| `js/rules-2024.js` | données de règles : classes, sous-classes, espèces, historiques, dons, choix |
| `js/bastions-regles.js`, `js/bastions.js` | installations de bastion, moteur des tours |
| `js/monsters.js` | bestiaire (`Bestiaire`), dont la difficulté des rencontres |
| `js/compendium.js` | compendium de la fiche, chargé au premier clic |
| `js/compendium-page.js`, `js/compendium-perso.js` | page Compendium ; ajouts et corrections du MJ |
| `js/calendrier-kaleysur.js` | calculs de dates, partagés |
| `js/chat.js`, `js/components.js`, `js/wiki.js`, `js/theme.js`, `js/icons.js` | chat, barre et menu, recherche, thème, icônes |

Tout nouveau fichier servi doit entrer dans `ASSETS` de `service-worker.js`.

### Règles D&D
Sources 2024 seulement, recoupées ; jamais les pages 2014. Les descriptions sont des **résumés dans nos mots**, pas le texte des livres, avec le livre indiqué (`SOURCE_LIVRE`). Une nouvelle option (espèce, historique, don, sous-classe) doit avoir son livre dans `SOURCE_LIVRE` : c'est lui qui la range dans les listes.

Dons : `ORIGIN_FEATS`, `GENERAL_FEATS` (généraux et epic boons), `AUTRES_DONS` (Dragonmark, Dark Gift, Planar Pact) et les styles de combat dans `FEATURE_CHOICES`. Un historique peut laisser choisir son don (`featCat`) ou imposer la liste de Magic Initiate (`featListe`) ; une espèce peut offrir des choix (`choix`).

---

## Fiche : `joueurs.html`

### Écrans (`j-screen`)
- `#screen-auth` : connexion (compte de la table `players`)
- `#screen-dashboard` : la fiche
- `#screen-view` : lecture seule

### Modèle de données
```javascript
playerData = {
  username, avatar, activeCharId, _rev,
  characters: { [id]: { name, character: { … }, inventory: { items, currency } } }
}
```
Champs de `C()` : `for, dex, con, int, sag, cha`, `pvMax, pvActuel, pvTemp`, `classes[]` (`{classe, sousClasse, niveau}`, la source ; `classe`/`niveau` ne gardent que la première), `species`, `background`, `attaques[]`, `spells[]`, `resources[]`, `conditions[]`, `concentration`, `mortSucces/mortEchecs`, `featureChoices`.

### Accesseurs
```javascript
C()           // le personnage actif
activeSlot()  // { name, character, inventory }
INV()         // l'inventaire actif
getClasses(c), getTotalLevel(c)
```

---

## Conventions CSS

### Variables CSS (définies sur `:root` via JS `applyTheme()`)
```css
--bg-primary    /* fond principal du body/main */
--bg-nav        /* fond topbar + sidebar */
--bg-card       /* fond des cards/sections */
--bg-secondary  /* fond intermédiaire */
--border        /* couleur bordures */
--gold          /* couleur accent principale */
--gold-dark     /* variante sombre de gold */
--j-panel       /* fond panels fiche */
--j-input       /* fond inputs */
--j-border-col  /* bordures dans la fiche */
--j-text        /* texte principal fiche */
```

**Règle absolue** : ne jamais hardcoder `#0e0a04` ou autre couleur — toujours utiliser `var(--bg-primary, #0e0a04)`.

### Classes importantes
- `.j-screen` / `.j-screen.active` — écrans (display:none / block)
- `.sheet-section` — sections de la fiche (content-visibility: auto)
- `.roll-trigger` — élément cliquable pour lancer un dé (besoin de `data-roll-label` + `data-roll-bonus`)
- `.tab-panel` — panneaux d'onglets
- `.vb-topbar` — barre fixe sous la nav (position:fixed, top:60px, left:var(--sidebar-w))

---

## Conventions JS

### Sauvegarde
```javascript
triggerSave()        // toujours appeler après mutation de C() ou playerData
```

### Render functions (toujours appeler après modification des données)
```javascript
renderAttacks()      // section attaques
renderSpells()       // sorts
renderSkills()       // compétences
renderSaves()        // jets de sauvegarde
renderResources()    // ressources
renderInventory()    // inventaire
renderCharCards()    // cards de personnage (sidebar / ribbon)
renderCharSelector() // dropdown sélecteur de personnage dans la topbar
updateHpBar()        // barre HP
updateModifier(key)  // modificateur d'une stat (ex: 'dex')
updateSpellCalcs()   // DC sort, bonus attaque de sort
```

### Debounce pour les recalculs lourds
```javascript
debouncedStats(fn)   // retarde les recalculs coûteux (skills, saves, attacks)
```

### Dés
```javascript
showDiceRoll(label, bonus)    // toast d20 + bonus
rollDiceExpr('2d6+3')         // → {total, detail}
```

### Multi-personnage
```javascript
switchCharacter(charId)   // change de personnage actif
openNewCharModal()        // ouvre la modal de création
```

---

## Layout

```
[top-nav fixed 60px]
[topbar fixed 60→112px : brand | char-selector | tabs | actions]
[sidebar fixed 260px gauche | main.main-content]
  [page-wrapper margin-top:60px]
    [main padding: 25px 21px]
      [screen-dashboard padding-top:52px]
        [layout-grid : col-gauche | col-centre | col-droite]
```

**Gotcha sticky** : `main.main-content` a `overflow-x: hidden` qui casse `position:sticky`. La topbar est donc `position:fixed`.

---

## Service worker

`service-worker.js` — `CACHE_NAME` est **bumpé automatiquement** par le hook pre-commit (`.githooks/pre-commit.js`) dès qu'un asset est stagé. Le hook vérifie aussi la syntaxe JS des HTML stagés, régénère `sitemap.xml` et lance `.githooks/smoke-tests.js` (~19 000 assertions). Les tests lisent les fichiers **stagés** : faire `git add` avant de les lancer à la main.

⚠️ Le hook nécessite `git config core.hooksPath .githooks` (une fois par clone/worktree).

Stratégie actuelle : network-first pour HTML, cache-first pour assets (CSS/JS/images). Caches persistants préservés entre versions : `kaleysur-fonts-v1`, `kaleysur-compendium-v1` (voir `PERSISTENT_CACHES`).

---

## Procédure de deploy

1. Modifier les fichiers
2. `git add <fichiers>` puis `git commit` — le hook bump le SW et vérifie la syntaxe tout seul
3. **REVUE — s'arrêter ici et attendre le feu vert** (voir ci-dessous)
4. `git push` puis merger la PR vers `main`
5. Publier : `git push pages origin/main:refs/heads/main`

### L'étape de revue

Le dépôt est public et sert directement le site : une fois poussé, c'est en
ligne pour les joueurs. Rien ne part sans que l'auteur ait pu regarder.

**S'arrêter avant le push**, pas après. Un commit local se défait, un push non.

La revue tient en quatre choses, dans cet ordre :

1. **Ce qui change**, en une poignée de lignes : l'intention, pas la liste des
   fichiers. `git diff --stat` en complément si c'est gros.
2. **Ce qui a été vérifié**, et comment — tests passés, contrôle négatif fait,
   rendu regardé dans le navigateur. Dire aussi ce qui n'a PAS été vérifié.
3. **De quoi tester soi-même** : une preview déjà lancée avec son URL, ou la
   commande exacte à lancer. Pas « tu peux tester » — le moyen concret.
4. **Ce qui mérite un œil** : les endroits où un choix a été fait, ceux où un
   doute subsiste. Si tout est trivial, le dire aussi.

Puis attendre. Un silence n'est pas un accord.

⚠️ `.claude/settings.json` met `git push` et `gh pr merge` en `ask` : même en
cas d'oubli, une confirmation est demandée. Le garde-fou ne remplace pas la
revue — une invite affiche une commande, pas ce qu'elle emporte.

---

## Supabase (auth + données + storage)

- Table `players` : `{username, password_hash, data}` — login custom côté client, clé anon publique (choix assumé : accès simple pour les joueurs)
- Lignes partagées dans la même table, toutes préfixées `__` : `__calendar__`, `__campagne__<mj>__<id>`, `__mj__<compte>` (combat du MJ). **Tout code qui liste les joueurs ignore les noms en `__`.**
- **Toute écriture est conditionnée à la révision** (`data->>_rev=eq.N`), relit et fusionne en cas de conflit : jamais de PATCH sans condition
- `playerData` est chargé au login et sauvegardé via `triggerSave()`
- Chat : tables `chat_messages`, `chat_rooms`
- **Storage** : bucket public `backgrounds` — les fonds de personnage/page y sont uploadés (INSERT pur, nom unique `{user}/{charId}-bg-{ts}.jpg`, pas d'upsert car pas de policy SELECT). Fallback base64 inline si l'upload échoue. Migration auto des base64 au login (`migrateImagesToStorage`)
- **Realtime** : sync DM ↔ joueur via `postgres_changes` ; la lib supabase CDN est en `defer` → les `startRealtime*` ont un retry 500ms×10

---

## Pièges connus

- **Hardcoded colors** : tout fond doit utiliser `var(--bg-primary)` etc., jamais de hex direct dans le CSS inline
- **`height: auto !important`** sur `.vb-topbar` : supprimé — gardé à `52px !important; flex-wrap: nowrap !important`
- **Sticky cassé** : `overflow-x: hidden` sur `main.main-content` → utiliser `position:fixed` pour les éléments qui doivent rester visibles
- **Cache SW** : oublier de bumper → les utilisateurs voient l'ancienne version
- **`flex-wrap: wrap`** hérité de `.dash-header` → override explicite sur `.vb-topbar`
