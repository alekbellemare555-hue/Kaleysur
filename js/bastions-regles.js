/* ============================================================
   KALEYSUR — Ce que font les installations de bastion (regles 2024)
   Resumes courts, dans nos mots, relus un par un sur dnd2024.wikidot.com
   (page « Bastions ») : effets, ordres, durees, couts, tables.

   Une fiche :
     e : ce que l'installation donne sans ordre
     o : ses ordres [nom, jours, cout, texte, extra]
           extra.min  niveau de personnage requis
           extra.jet  de lance par le site au tour (voir bastionJetOrdre)
           extra.fait effet applique au bastion a la validation du tour
     a : agrandissement [espace, cout en po, texte]
     c : choix a noter { l, n, n2 (une fois agrandie), o:[[nom, texte]] }
     t : table { titre, col, l }
     m : 1 si on peut en avoir plusieurs ; cap : defenseurs loges [normal, agrandi]
     nb : compteur { l, base, max } ; des : des d'attaque en moins (1 = fixe, 'nb' = le compteur)
============================================================ */
const BASTION_OBJET_MAGIQUE = "Un objet magique Common ou Uncommon, au coût et au délai normaux de fabrication. Si l'objet lance des sorts, c'est toi qui le fabriques (l'employé aide), avec ces sorts préparés chaque jour.";
const BASTION_LIVRES = [
  ["Bigby's Handy Arcana Codex", 'Avantage aux jets d’Arcana pour se rappeler un savoir'],
  ['The Chronepsis Chronicles', 'Avantage aux jets de History pour se rappeler un savoir'],
  ['Investigations of the Inquisitive', 'Avantage aux jets d’Investigation (déductions, pièges, énigmes, mécanismes)'],
  ['Material Musings on the Nature of the World', 'Avantage aux jets de Nature pour se rappeler un savoir'],
  ['The Old Faith and Other Religions', 'Avantage aux jets de Religion pour se rappeler un savoir'],
];
const BASTION_NAVIGUER = "L'employé pilote vers la destination choisie, 8 heures par jour, jusqu'à l'arrivée ou un imprévu. Le MJ tire aussi un événement, comme pour Maintain.";

const BASTION_FICHES = {
  /* ── Dungeon Master's Guide ── */
  'Arcane Study': {
    e: ["Après un repos long au bastion : un charme (7 jours ou un usage) pour lancer Identify sans emplacement ni composante matérielle."],
    o: [['Arcane Focus', 7, 'gratuit', 'Fabrique un Arcane Focus.'], ['Livre vierge', 7, '10 po', 'Fabrique un livre vierge.'],
        ['Objet magique (Arcana)', 0, 'selon l’objet', BASTION_OBJET_MAGIQUE, { min: 9 }]] },
  'Armory': {
    e: ["Armurerie garnie : si une attaque fait perdre des défenseurs, on lance des d8 au lieu des d6. Le stock est ensuite épuisé."],
    o: [['Garnir l’armurerie', 0, '100 po + 100 po par défenseur (moitié prix avec une Smithy)', 'Armes, armures et munitions pour les défenseurs.', { fait: 'garnir' }]] },
  'Barrack': { m: 1, cap: [12, 25],
    e: ['Loge jusqu’à 12 défenseurs.'],
    o: [['Défenseurs', 0, 'gratuit', 'Recrute jusqu’à 4 défenseurs, s’il reste de la place.', { fait: 'recruter' }]],
    a: ['Vast', 2000, 'Loge jusqu’à 25 défenseurs.'] },
  'Garden': { m: 1,
    e: ["L'employé peut changer le type de jardin en 21 jours (rien d'autre ne s'y fait pendant ce temps)."],
    o: [['Récolte', 7, 'gratuit', 'Donne la récolte du type de jardin choisi.']],
    a: ['Vast', 2000, 'Vaut deux jardins (du même type ou non), chacun avec sa récolte, et un employé de plus.'],
    c: { l: 'Type de jardin', n: 1, n2: 2, o: [
      ['Decorative', '10 bouquets (5 po chacun), 10 fioles de Perfume ou 10 Candles'],
      ['Food', '100 jours de Rations'],
      ['Herb', '10 Healer’s Kits ou 1 Potion of Healing'],
      ['Poison', '2 fioles d’Antitoxin ou 1 fiole de Basic Poison']] } },
  'Library': {
    o: [['Recherche', 7, 'gratuit', 'Jusqu’à trois informations exactes et inconnues sur une légende, un lieu, un événement, une personne, une créature ou un objet célèbre. Le MJ choisit lesquelles.']] },
  'Sanctuary': {
    e: ['Après un repos long au bastion : un charme (7 jours ou un usage) pour lancer Healing Word sans emplacement.'],
    o: [['Focus sacré', 7, 'gratuit', 'Fabrique un Druidic Focus (bâton de bois) ou un Holy Symbol.']] },
  'Smithy': {
    o: [["Smith's Tools", 0, 'selon l’objet', "Tout ce qui se fabrique avec des Smith's Tools, aux règles du Player's Handbook."],
        ['Objet magique (Armament)', 0, 'selon l’objet', BASTION_OBJET_MAGIQUE, { min: 9 }]] },
  'Storehouse': {
    o: [['Acheter', 7, 'prix des biens', 'Achète des objets non magiques pour 500 po au plus (2 000 au niveau 9, 5 000 au niveau 13).'],
        ['Vendre', 7, 'gratuit', 'Vend le contenu 10 % plus cher que le prix normal (20 % au niveau 9, 50 % au 13, 100 % au 17).']] },
  'Workshop': {
    e: ['Après un repos court complet dans l’atelier : Heroic Inspiration. Une fois par repos long.'],
    o: [['Équipement', 0, 'selon l’objet', 'Tout ce qui se fabrique avec les outils choisis.'],
        ['Objet magique (Implement)', 0, 'selon l’objet', BASTION_OBJET_MAGIQUE, { min: 9 }]],
    a: ['Vast', 2000, 'Deux employés et trois outils de plus.'],
    c: { l: "Artisan's Tools", n: 6, n2: 9, o: ["Carpenter's Tools", "Cobbler's Tools", "Glassblower's Tools", "Jeweler's Tools", "Leatherworker's Tools", "Mason's Tools", "Painter's Tools", "Potter's Tools", "Tinker's Tools", "Weaver's Tools", "Woodcarver's Tools"].map(x => [x, '']) } },
  'Gaming Hall': {
    o: [['Maison de jeu', 7, 'gratuit', 'La salle devient un tripot. Au bout de 7 jours, le jet donne ta part des gains.', { jet: 'jeu' }]],
    t: { titre: 'Gains (d100)', col: ['d100', 'Ta part'], l: [['01–50', '1d6 × 10 po'], ['51–85', '2d6 × 10 po'], ['86–95', '4d6 × 10 po'], ['96–00', '10d6 × 10 po']] } },
  'Greenhouse': {
    e: ['Une plante porte trois fruits magiques, renouvelés chaque aube : en manger un donne l’effet de Lesser Restoration. Un fruit cueilli perd sa magie après 24 heures.'],
    o: [['Herbes de soin', 7, 'gratuit', 'Une Potion of Healing (greater).'],
        ['Poison', 7, 'gratuit', "Une dose d'Assassin's Blood, de Malice, de Pale Tincture ou de Truth Serum."]] },
  'Laboratory': {
    o: [["Alchemist's Supplies", 0, 'selon l’objet', "Tout ce qui se fabrique avec des Alchemist's Supplies."],
        ['Poison', 7, 'moitié du prix du poison', 'Une dose de Burnt Othur Fumes, d’Essence of Ether ou de Torpor.']] },
  'Sacristy': {
    e: ['Après un repos court complet au bastion : récupère un emplacement de sort de niveau 5 ou moins. Une fois par repos long.'],
    o: [['Holy Water', 7, 'gratuit, ou 100 à 500 po', 'Une fiole de Holy Water. Chaque tranche de 100 po ajoute 1d8 à ses dégâts (5d8 au plus).'],
        ['Objet magique (Relic)', 0, 'selon l’objet', BASTION_OBJET_MAGIQUE]] },
  'Scriptorium': {
    o: [['Copie de livre', 7, 'un livre vierge', 'Copie un livre non magique.'],
        ['Spell Scroll', 0, 'selon le parchemin', 'Un parchemin de sort de Cleric ou de Wizard, de niveau 3 ou moins.'],
        ['Imprimés', 7, '1 po par copie', 'Jusqu’à 50 copies d’une feuille ou d’un pamphlet, distribuées sans frais dans un rayon de 50 miles.']] },
  'Stable': { m: 1,
    e: ['Arrive avec un Riding Horse ou un Camel et deux Ponies ou Mules. Loge 3 animaux Large (2 Medium valent 1 Large).',
        'Une monture restée 14 jours à l’écurie donne l’Avantage aux jets d’Animal Handling qui la concernent.'],
    o: [['Acheter des montures', 7, 'prix normal', 'Le MJ décide des animaux offerts.'],
        ['Vendre des montures', 7, 'gratuit', 'Vendues 20 % plus cher que le prix normal (50 % au niveau 13, 100 % au 17).']],
    a: ['Vast', 2000, 'Loge 6 animaux Large.'] },
  'Teleportation Circle': {
    e: ['Un cercle de téléportation permanent.'],
    o: [['Inviter un lanceur de sorts', 0, 'composantes coûteuses à payer', 'Dé pair : un lanceur amical arrive et reste 14 jours, ou jusqu’à avoir lancé pour toi un sort de Wizard de niveau 4 ou moins (8 ou moins si tu es niveau 17). Il part si le bastion est attaqué.', { jet: 'pair', oui: 'l’invité accepte', non: 'l’invité refuse' }]] },
  'Theater': {
    e: ['Un personnage peut écrire l’œuvre (14 jours, avant les répétitions), la diriger ou y jouer. Après les répétitions, chaque participant fait un jet de Performance DD 15. Si les réussites l’emportent, chacun gagne un dé de Theater (d6, d8 au niveau 13, d10 au 17) à ajouter une fois à un D20 Test.'],
    o: [['Spectacle', 21, 'gratuit', '14 jours de répétitions, puis au moins 7 jours de représentations.']] },
  'Training Area': { m: 1,
    e: ['À chaque tour de bastion, tu peux changer d’entraîneur.'],
    o: [['Entraînement', 7, 'gratuit', 'Qui s’entraîne 8 heures par jour pendant 7 jours gagne pour 7 jours le bénéfice de l’entraîneur choisi.']],
    c: { l: 'Entraîneur', n: 1, o: [
      ['Battle Expert', 'Réaction quand une arme ou un Unarmed Strike te blesse : réduit les dégâts de 1d4'],
      ['Skills Expert', 'Maîtrise d’Acrobatics, Athletics, Performance, Sleight of Hand ou Stealth'],
      ['Tools Expert', 'Maîtrise d’un outil'],
      ['Unarmed Combat Expert', 'Tes Unarmed Strikes infligent 1d4 dégâts Bludgeoning de plus'],
      ['Weapon Expert', 'Maîtrise d’une arme Simple ou Martial ; si tu l’as déjà, sa propriété de Mastery']] } },
  'Trophy Room': {
    o: [['Recherche', 7, 'gratuit', 'Jusqu’à trois informations exactes et inconnues sur une légende, une créature ou un objet célèbre.'],
        ['Babiole', 7, 'gratuit', 'Dé pair : l’employé trouve un objet magique, tiré sur la table Implements – Common.', { jet: 'pair', oui: 'un objet magique trouvé (table Implements – Common)', non: 'rien d’utile' }]] },
  'Archive': {
    e: ['Contient un livre de référence, utile tant que tu es au bastion avec lui.'],
    o: [['Savoir utile', 7, 'gratuit', "L'employé apprend l'équivalent du sort Legend Lore et te le transmet."]],
    a: ['Vast', 2000, 'Deux livres de référence de plus.'],
    c: { l: 'Livre de référence', n: 1, n2: 3, o: BASTION_LIVRES } },
  'Meditation Chamber': {
    e: ['En y méditant 7 jours sans quitter le bastion : Avantage pendant 7 jours à deux types de jets de sauvegarde, tirés au hasard (1d6 : STR, DEX, CON, INT, WIS, CHA).'],
    o: [['Paix intérieure', 0, 'gratuit', 'Au prochain événement de bastion, lance deux fois et choisis.']] },
  'Menagerie': {
    e: ['Loge 4 créatures Large (4 Small ou Medium valent 1 Large). Elles comptent comme défenseurs, sauf si tu préfères que non.'],
    o: [['Créature', 7, 'selon la créature', 'Ajoute une créature. Le MJ peut en accepter d’autres, au prix de leur Challenge Rating.', { fait: 'creature' }]],
    t: { titre: 'Créatures', col: ['Créature', 'Taille', 'Coût'], l: [['Ape', 'Medium', '500 po'], ['Black Bear', 'Medium', '500 po'], ['Brown Bear', 'Large', '1 000 po'], ['Constrictor Snake', 'Large', '250 po'], ['Crocodile', 'Large', '500 po'], ['Dire Wolf', 'Large', '1 000 po'], ['Giant Vulture', 'Large', '1 000 po'], ['Hyena', 'Medium', '50 po'], ['Jackal', 'Small', '50 po'], ['Lion', 'Large', '1 000 po'], ['Owlbear', 'Large', '3 500 po'], ['Panther', 'Medium', '250 po'], ['Tiger', 'Large', '1 000 po'],
      ['Autre, CR 0 ou 1/8', '', '50 po'], ['Autre, CR 1/4', '', '250 po'], ['Autre, CR 1/2', '', '500 po'], ['Autre, CR 1', '', '1 000 po'], ['Autre, CR 2', '', '2 000 po'], ['Autre, CR 3', '', '3 500 po']] } },
  'Observatory': {
    e: ['Après un repos long dans l’observatoire : un charme (7 jours ou un usage) pour lancer Contact Other Plane sans emplacement.'],
    o: [['Découverte occulte', 7, 'gratuit', 'Sept nuits d’observation. Dé impair : toi ou une créature sur le même plan recevez le Charm of Darkvision, of Heroism ou of Vitality.', { jet: 'impair', oui: 'un charme au choix : Darkvision, Heroism ou Vitality', non: 'rien' }]] },
  'Pub': {
    e: ['Une boisson magique au robinet, que tu peux changer au début d’un tour. Une pinte perd sa magie 24 heures après avoir été versée.'],
    o: [['Renseignements', 7, 'gratuit', 'Tes espions rapportent les événements importants à 10 miles à la ronde, et la position (avec les 7 derniers jours) d’une créature que tu connais à moins de 50 miles, si rien ne la cache.']],
    a: ['Vast', 2000, 'Deux boissons au robinet et trois employés de plus.'],
    c: { l: 'Boisson magique (24 heures)', n: 1, n2: 2, o: [
      ["Bigby's Burden", 'Effet « enlarge » du sort Enlarge/Reduce'], ['Kiss of the Spider Queen', 'Effet de Spider Climb'],
      ['Moonlight Serenade', 'Darkvision 60 pi, ou 60 pi de plus'], ['Positive Reinforcement', 'Résistance aux dégâts Necrotic'],
      ['Sterner Stuff', 'Réussite automatique contre l’état Frightened']] } },
  'Reliquary': {
    e: ['Après un repos long au bastion : un charme (7 jours ou un usage) pour lancer Greater Restoration sans emplacement ni composante matérielle.'],
    o: [['Talisman', 7, 'gratuit', 'Un talisman qui remplace une fois les composantes matérielles d’un sort (1 000 po au plus), sans être consumé. Il doit ensuite revenir au reliquaire pour être préparé de nouveau.']] },
  'Demiplane': {
    e: ['Une porte dans le bastion mène à une pièce de pierre hors du monde. Toi et tes employés êtes seuls à pouvoir l’ouvrir ; tu peux la déplacer pendant un tour.',
        'Dans la pièce, une action Magic crée un objet non magique de 5 po ou moins (5 pi au plus). Une fois par repos long.'],
    o: [['Résilience arcanique', 0, 'gratuit', 'Pendant 7 jours, un repos long passé dans la pièce donne 5 × ton niveau en HP temporaires.']] },
  'Guildhall': {
    e: ['Tu diriges une guilde d’une cinquantaine de membres qui vivent hors du bastion.'],
    o: [['Mission de guilde', 0, 'selon la guilde', 'Confie à la guilde sa mission. Le MJ peut en inventer d’autres.']],
    c: { l: 'Guilde', n: 1, o: [
      ["Adventurers' Guild", 'Traque une Beast de CR 2 ou moins à 50 miles, en 1d6 + 1 jours : tuée (trophée) ou capturée (ménagerie)'],
      ["Bakers' Guild", 'Pâtisseries pour un grand événement d’ici 7 jours : 500 po ou une faveur de l’hôte'],
      ["Brewers' Guild", '50 barils de 40 gallons d’ale (10 po chacun) livrés en 7 jours'],
      ["Masons' Guild", 'Mur défensif gratuit, une case par jour au lieu de dix, chez toi ou à moins de 1 mile'],
      ["Shipbuilders' Guild", 'Un véhicule aérien ou marin au prix normal, un jour par tranche de 1 000 po'],
      ["Thieves' Guild", 'Vole un objet non magique (5 pi au plus) à 50 miles, en 1d6 + 1 jours. Attention aux représailles']] } },
  'Sanctum': {
    e: ['Après un repos long au bastion : un charme (7 jours ou un usage) pour lancer Heal sans emplacement.',
        'Word of Recall est toujours préparé et peut viser le Sanctum. Une créature de ton choix qui arrive ainsi reçoit l’effet de Heal.'],
    o: [['Rites de force', 0, 'gratuit', 'Pendant 7 jours, toi ou un personnage nommé gagnez ton niveau en HP temporaires à chaque repos long, même loin du bastion.']] },
  'War Room': { nb: { l: 'Lieutenants', base: 2, max: 10 }, des: 'nb',
    e: ['Deux lieutenants (Veteran Warriors), dix au plus. Ce sont des employés, pas des défenseurs. Chacun d’eux logé au bastion retire un dé de pertes en cas d’attaque.'],
    o: [['Lieutenant', 0, 'gratuit', 'Un lieutenant de plus.', { fait: 'compter' }],
        ['Soldats', 7, '1 po par jour et par garde ou cheval', 'Chaque lieutenant lève 100 Guards (ou 20 à cheval). L’armée se disperse sans toi ni lieutenant à sa tête, ou après un jour sans vivres. Une seule armée à la fois.']] },

  /* ── Forgotten Realms: Heroes of Faerûn ── */
  'Amethyst Dragon Den': {
    e: ['Un antre avec bassin pour un amethyst dragon de passage.'],
    o: [['Défenses psioniques', 7, 'gratuit', 'En t’entraînant 8 heures par jour pendant 7 jours : Résistance aux dégâts Psychic pour 7 jours.']] },
  'Harper Hideout': {
    e: ['Une planque reliée au bastion par un tunnel (400 m environ au plus), protégée en permanence par Alarm. Tu peux la déplacer à chaque niveau gagné.',
        'Une porte magique remplace le tunnel : planque à 100 miles (niveau 9), partout en Faerûn (13), dans tout le multivers (17).'],
    o: [['Formation', 7, 'gratuit', 'Dé pair : un Harper reste 7 jours. Qui s’entraîne avec lui 8 heures par jour gagne pour 7 jours la maîtrise de Deception, Investigation ou Performance.', { jet: 'pair', oui: 'un Harper s’installe 7 jours', non: 'personne ne vient' }]] },
  'Red Wizard Necropolis': { cap: [8, 8],
    e: ['Loge jusqu’à 8 défenseurs morts-vivants. Un défenseur mort-vivant détruit revient après 14 jours, s’il y a de la place.'],
    o: [['Défenseurs morts-vivants', 0, 'gratuit', 'Crée jusqu’à 4 défenseurs morts-vivants, s’il reste de la place.', { fait: 'recruter' }]] },
  'Zhentarim Travel Station': {
    e: ['Loge 4 créatures Large de passage. Après un repos long au bastion, l’allure maximale de voyage du groupe monte d’un cran.'],
    o: [['Reconnaissance', 7, 'gratuit', 'Pour le prochain voyage : Avantage aux jets de Survival pour se nourrir et s’orienter.']] },
  'Emerald Enclave Grove': {
    e: ['Loge une créature Huge ou deux Large (1 Large = 4 Small ou Medium = 8 Tiny). Elles comptent comme défenseurs, sauf si tu préfères que non.'],
    o: [['Créature de la nature', 7, 'gratuit', 'Dé pair : la créature invitée s’installe après 7 jours.', { jet: 'pair', oui: 'la créature accepte', non: 'la créature refuse', fait: 'creature' }]],
    t: { titre: 'Créatures', col: ['Créature', 'Taille'], l: [['Awakened Shrub', 'Small'], ['Awakened Tree', 'Huge'], ['Blink Dog', 'Medium'], ['Centaur Trooper', 'Large'], ['Dryad', 'Medium'], ['Myconid Adult', 'Medium'], ['Myconid Sprout', 'Small'], ['Pixie', 'Tiny'], ['Satyr', 'Medium'], ['Sprite', 'Tiny'], ['Treant', 'Large'], ['Unicorn', 'Large']] } },
  "Lords' Alliance Noble Residence": {
    e: ['Après un repos long dans la résidence : Heroic Inspiration.'],
    o: [['Noble en visite', 14, 'gratuit', 'Tu laisses la résidence pendant 14 jours. Dé pair : un noble d’une cité de l’Alliance arrive et reste 7 jours. Il révèle la position (avec les 7 derniers jours) d’une créature que tu connais à moins de 50 miles de chez lui.', { jet: 'pair', oui: 'un noble accepte', non: 'personne n’accepte' }]] },
  'Order of the Gauntlet Tournament Field': { des: 1,
    e: ['L’employé est un Knight de ton alignement : il retire un dé de pertes si le bastion est attaqué.'],
    o: [['Tournoi', 14, '2 000 po de prix', '7 jours pour l’annoncer, 7 jours de voyage et de joutes. Ton Renown auprès de l’Ordre monte de 1.']] },
  'Cult of the Dragon Archive': {
    e: ['Au bastion, Avantage aux jets de Nature et de Religion sur les dragons, Tiamat et le culte.'],
    o: [['Savoir utile', 7, 'gratuit', "L'employé apprend l'équivalent du sort Legend Lore et te le transmet."]],
    a: ['Vast', 2000, 'Deux livres de référence de l’Archive.'],
    c: { l: 'Livre de référence', n: 0, n2: 2, o: BASTION_LIVRES } },

  /* ── Eberron: Forge of the Artificer ── */
  'Dragonmark Outpost': {
    e: ['À son ajout, ton Renown auprès de ta maison monte de 1.',
        'Avec un don Dragonmark : après un repos long au bastion, un emplacement de niveau 2 de plus, pour un sort que ce don te donne.'],
    o: [['Faveur de la maison', 0, 'gratuit', 'Utilise un bénéfice que ton Renown te permet, sans entamer ton nombre de faveurs. Plus possible ensuite avant que ton Renown augmente.']] },
  'Kundarak Vault': {
    e: ['Un coffre hors du monde que toi seul peux aussi ouvrir depuis n’importe quelle banque Kundarak.'],
    o: [['Acheter', 7, 'prix des biens', 'Achète des objets non magiques pour 2 000 po au plus (5 000 au niveau 13).'],
        ['Vendre', 7, 'gratuit', 'Vend le contenu 20 % plus cher que le prix normal (50 % au niveau 13, 100 % au 17).']] },
  "Navigator's Helm": { e: ['Fait avancer un bastion mobile bâti dans un navire ordinaire.'],
    o: [['Voyage', 7, 'gratuit', BASTION_NAVIGUER, { fait: 'evenement' }]] },
  'Orien Helm': { e: ['Fait avancer un bastion mobile bâti dans un wagon de Lightning Rail : 30 miles à l’heure, sur une ligne existante.'],
    o: [['Voyage', 7, 'gratuit', BASTION_NAVIGUER, { fait: 'evenement' }]] },
  "Artificer's Forge": {
    e: ['Un ou deux employés t’aident à fabriquer un objet magique, ce qui réduit le délai.',
        'Un objet magique qui récupère des charges au bastion en récupère une de plus.'],
    o: [['Objet magique', 0, 'selon l’objet', 'N’importe quel objet magique Common ou Uncommon. Les deux employés s’entraident (délai réduit) et ont préparé les sorts nécessaires.']] },
  "Inquisitive's Agency": {
    e: ['Dans un bastion mobile, pas de recherche en route. À l’arrivée, le premier ordre sert à bâtir un nouveau réseau (7 jours).'],
    o: [['Enquête', 7, 'gratuit', 'Les 7 derniers et les 7 prochains jours d’une personne, à 10 miles du bastion : où elle loge, ses dépenses, ses rencontres, où elle a montré ses papiers.']] },
  'Lyrandar Helm': { e: ['Fait avancer un bastion mobile bâti dans un elemental airship ou un elemental galleon.'],
    o: [['Voyage', 7, 'gratuit', BASTION_NAVIGUER, { fait: 'evenement' }]] },
  'Manifest Zone': {
    e: ['Le bastion est lié à un plan d’Eberron. Dans un bastion mobile, le lien est coupé en route ; à l’arrivée, un ordre en crée un nouveau en 7 jours.'],
    o: [['Charme du plan', 7, 'gratuit', 'Un charme qui dure jusqu’à son usage. Son effet dépend du plan. Pas besoin d’être au bastion.']],
    c: { l: 'Plan lié', n: 1, o: [
      ['Daanvi', 'Met fin à Blinded, Deafened, Paralyzed ou Poisoned sur toi'], ['Dolurrh', 'Un sort de Necromancy compte un niveau de plus'],
      ['Fernia', 'Un sort de Fire compte un niveau de plus'], ['Irian', 'Un sort de soin ou de Radiant compte un niveau de plus'],
      ['Lamannia', 'Un sort qui invoque Beast, Elemental ou Fey compte un niveau de plus'], ['Mabar', 'Un sort qui anime ou invoque un Undead compte un niveau de plus'],
      ['Risia', 'Un sort de Cold compte un niveau de plus'], ['Shavarath', 'Sur un coup critique, 10 dégâts de plus'],
      ['Syrania', 'Bonus Action : vol à ta vitesse pendant 1 minute'], ['Thelanis', 'Une cible d’un sort d’Enchantment ou d’Illusion a le Désavantage à sa sauvegarde'],
      ['Xoriat', 'En lançant un sort, tire sur la table Wild Magic Surge']] } },
  'Museum': {
    e: ['En étudiant un trésor 7 jours, puis après un repos long au bastion : son charme, pour 7 jours ou un usage. Un seul à la fois.'],
    o: [['Savoir spécialisé', 7, 'gratuit', "Sur une question d'histoire ancienne, l'employé apprend l'équivalent du sort Legend Lore."]],
    a: ['Vast', 2000, 'Deux trésors d’origines différentes et deux employés de plus.'],
    c: { l: 'Origine du trésor', n: 1, n2: 2, o: [
      ['Argonnessen', "Draconic ; un Dragon's Breath de niveau 4 sur toi"], ['Ashtakala', 'Abyssal et Infernal ; un Ray of Sickness de niveau 4'],
      ['Dhakaan', 'Goblin ; un Staggering Smite'], ['Khyber', 'Darkvision 120 pi ; Truesight 60 pi pendant 1 minute'],
      ["Xen'drik", 'Giant ; Bonus Action : STR 25 pendant 1 heure']] } },
  'Construct Forge': {
    o: [['Construct', 0, 'selon la créature', 'Fabrique un Construct. Il compte comme défenseur, sauf si tu préfères que non.', { fait: 'creature' }]],
    t: { titre: 'Constructs', col: ['Créature', 'Délai', 'Coût'], l: [['Animated Armor', '14 jours', '1 000 po'], ['Animated Broom', '7 jours', '250 po'], ['Animated Flying Sword', '7 jours', '250 po'], ['Animated Rug of Smothering', '21 jours', '2 000 po'], ['Helmed Horror', '42 jours', '5 000 po'], ['Scarecrow', '14 jours', '1 000 po'], ['Shield Guardian', '63 jours', '25 000 po'], ['Warforged Titan (illégal)', '250 jours', '200 000 po']] } },

  /* ── Ravenloft: The Horrors Within ── */
  'Rookery': {
    e: ['Autant de corbeaux que ton niveau. Après un repos long au bastion, l’un d’eux porte un message de 25 mots à une créature du même plan. Il revient après 7 jours, avec une réponse s’il y en a une.'],
    o: [['Mist Talisman', 21, 'gratuit', 'Un talisman des Brumes lié à un Domain of Dread visité ou dont on t’a parlé.']] },
  'Séance Parlor': {
    e: ['Après un repos long dans le salon : lance aussitôt Speak with Dead sans emplacement ni composante, sur un mort dont tu sais le nom et dont tu as un reste ou un objet important.'],
    o: [['Bonne aventure', 0, 'gratuit', 'Heroic Inspiration. Une fois par repos long.']] },
  'Ancient Altar': {
    e: ['Après un repos long devant l’autel : un charme (7 jours ou un usage) pour lancer Hunger of Hadar sans composante matérielle.'],
    o: [['Purger une hantise', 7, '1 000 po, ou un sacrifice de sang', 'Reste au bastion pendant le rituel : une installation n’est plus hantée. Sacrifice de sang : le corps frais d’une créature Large ou de quatre Medium (ni Construct ni Undead), et un jet sur la table des hantises.']] },
  'Cabinet of Curiosities': {
    o: [['Acquérir des curiosités', 28, '150 po (Common), 600 po (Uncommon), 6 000 po (Rare) ou 60 000 po (Very Rare)', 'L’employé revient avec un ou plusieurs objets magiques de cette rareté, parfois maudits.']],
    t: { titre: 'Objets rapportés, selon les installations hantées', col: ['Hantées', 'Objets', 'Risque d’objet maudit'], l: [['0', '1', '—'], ['1–2', '1 ou 2 (pile ou face)', '01–10'], ['3–5', '1d3', '01–20'], ['6', '1d4', '01–25']] } },
  'Infirmary': {
    e: ['Bastion attaqué : relance autant de dés de pertes que l’infirmerie a d’employés, et garde les nouveaux résultats.'],
    o: [['Antitoxin', 7, 'gratuit, ou 50 po par fiole renforcée', 'Deux fioles d’Antitoxin. Renforcée (28 jours), elle met fin à l’état Poisoned.'],
        ['Potions renforcées', 14, 'tes potions', 'Jusqu’à deux Potions of Healing deviennent greater. Au niveau 13, deux greater deviennent superior.']],
    a: ['Vast', 2000, 'Deux employés de plus ; quatre fioles ou potions renforcées à la fois.'] },
  'Lightning Generator': {
    e: ['Après un repos long dans le générateur : 8d6 dégâts Lightning, et un charme à 3 charges pour 7 jours. Une charge lance Telekinesis.',
        'Raise Dead et Resurrection lancés ici coûtent 1 000 po de moins en composantes.'],
    o: [['Vie de foudre', 7, 'gratuit', 'Animate Objects pendant 7 jours, sans Concentration, sur un objet Large ou Huge du bastion.']] },
  'Spirit Vault': { hante: 1,
    e: ['Compte toujours comme hantée.', 'Après un repos long dans le caveau : un charme (7 jours ou un usage), Exorcism (Dispel Evil and Good ou Remove Curse) ou Malediction (Hex de niveau 3 ou Bestow Curse), sans composante matérielle.'],
    o: [['Interroger l’occulte', 7, 'gratuit', 'Équivaut à un Contact Other Plane réussi. Sur un 1 au d6 : 6d6 dégâts Psychic si tu fais la recherche ; si c’est l’employé, il meurt et la salle ferme jusqu’au prochain tour.', { jet: 'occulte' }]] },
  'Liminal Space': { hante: 1, nb: { l: 'Entités', base: 0, max: 3 }, des: 'nb',
    e: ['Ne prend pas de place : l’entrée se cache dans les recoins du bastion. Compte toujours comme hantée.',
        'En y errant 7 jours sans quitter le bastion : un don Dark Gift de ton choix, un seul à la fois.',
        'Chaque entité (Unspeakable Horror, trois au plus) compte comme défenseur et retire un dé de pertes en cas d’attaque.'],
    o: [['Étranger', 7, '1 000 po', 'Dé pair : une entité s’installe. Dé impair : elle refuse et tue l’employé ; la salle ferme jusqu’au prochain tour.', { jet: 'pair', oui: 'une entité s’installe', non: 'l’entité refuse et tue l’employé', fait: 'compter' }]] },

  /* ── Arcana Unleashed ── */
  'Entertainment Salon': {
    e: ['Quand un dé fixe les po payés ou reçus pour un ordre ou un événement, lance deux fois et choisis.'],
    o: [['Apprendre des secrets', 7, 'gratuit', '1d4 faits peu connus sur une créature nommée à moins de 50 miles, et sa puissance par rapport à la tienne.', { jet: 'd4', texte: 'faits appris' }]] },
  'Geothermal Vent': {
    e: ['Chaleur et eau chaude dans toutes les installations de base.'],
    o: [['Résister à la chaleur', 7, 'gratuit', 'Qui s’entraîne 8 heures par jour pendant 7 jours gagne pour 7 jours : Réaction pour réduire des dégâts Fire de 1d4 + son niveau.']] },
  'Morgue': {
    e: ['Garde 4 corps Small ou Medium sous l’effet de Gentle Repose, tant qu’un employé est là.'],
    o: [['Étude des corps', 7, 'gratuit', 'La cause de chaque mort, et une réponse par corps, comme avec Speak with Dead.']],
    a: ['Roomy', 2000, '12 corps Small ou Medium et un corps Large.'] },
  'Soup Kitchen': {
    e: ['Après un repos long au bastion : un charme (7 jours ou un usage) pour lancer Goodberry sans emplacement.'],
    o: [['Service', 7, '50 po', 'Si le prochain événement te fait perdre un défenseur ou un employé, un bénévole prend aussitôt sa place.']] },
  'Transmutation Vat': {
    o: [['Transmutation', 7, 'une potion Common ou Uncommon', "La potion devient, au choix : Alchemist's Fire, Antitoxin, Basic Poison ou une autre potion Common ou Uncommon."]],
    a: ['Roomy', 2000, 'Deux potions à la fois, pour deux résultats.'] },
  'Circus Tent': {
    o: [['Représentations', 7, 'gratuit', 'Sept jours de cirque. Ta part : 2d6 × 10 po.', { jet: 'cirque' }]] },
  'Heist Planning Chamber': {
    e: ['Après 8 heures de préparation avec la maquette, un personnage choisit un rôle, valable 7 jours à moins de 1 mile du bâtiment.'],
    o: [['Reconnaissance', 7, 'gratuit', 'Maquette d’un bâtiment à moins de 50 miles : exacte pour le public, approximative pour le privé.']],
    a: ['Vast', 2000, 'Portée de 500 miles, et deux rôles par personnage.'],
    t: { titre: 'Rôles', col: ['Rôle', 'Avantage aux jets de'], l: [['Enforcer', 'Intimidation'], ['Face', 'Deception'], ['Lookout', 'Perception'], ['Medic', 'Medicine'], ['Sneak', 'Stealth'], ['Thief', 'Sleight of Hand']] } },
  'Lighthouse': {
    e: ['Après un repos long dans le phare : le Charm of Darkvision.'],
    o: [['Trésor repéré', 7, '100 po de récupérateurs', 'Les récupérateurs rapportent 1d4 × 100 po de trésors.', { jet: 'phare' }]] },
  'Planar Gateway': {
    o: [['Ouvrir le portail', 7, 'gratuit, ou un diamant de 5 000 po', 'Le portail s’ouvre 1 minute. Avec le diamant (détruit), tu choisis le lieu, comme avec Gate. Sinon, ou si un maître du plan s’y oppose, la destination est tirée au hasard.', { jet: 'plan' }]],
    t: { titre: 'Destination au hasard (d100)', col: ['d100', 'Destination'], l: null } },
};

const BASTION_PLANS = ['Abyss', 'Acheron', 'Arborea', 'Arcadia', 'Astral Plane', 'Beastlands', 'Bytopia', 'Carceri',
  'Elemental Plane of Air', 'Elemental Plane of Earth', 'Elemental Plane of Fire', 'Elemental Plane of Water', 'Elysium',
  'Ethereal Plane', 'Feywild', 'Gehenna', 'Hades', 'Limbo', 'Mechanus', 'Mount Celestia', 'Nine Hells', 'Outlands',
  'Pandemonium', 'Shadowfell', 'Ysgard'];                     // quatre points de d100 chacun
const deuxChiffres = n => n === 100 ? '00' : String(n).padStart(2, '0');
BASTION_FICHES['Planar Gateway'].t.l = BASTION_PLANS.map((p, i) => [deuxChiffres(i * 4 + 1) + '–' + deuxChiffres(i * 4 + 4), p]);

/* ── Evenements et hantises : ce qu'ils font ── */
const BASTION_EVENEMENTS_TEXTE = {
  'All Is Well': 'Rien de notable.',
  'Attack': 'Une force hostile attaque et est repoussée. On lance 6d6 : un défenseur meurt par 1. Sans aucun défenseur, une installation spéciale au hasard est endommagée et ferme pour le prochain tour, puis se répare gratuitement.',
  'Criminal Hireling': 'Un employé est recherché. Payer 1d6 × 100 po pour le garder ; sinon il est arrêté. Une installation sans employé ferme pour le prochain tour, puis il est remplacé gratuitement.',
  'Extraordinary Opportunity': 'Une fête à accueillir, une recherche à financer, un noble à satisfaire. Accepter coûte 500 po et fait tirer un nouvel événement. Refuser ne coûte rien.',
  'Friendly Visitors': 'Des visiteurs paient 1d6 × 100 po pour utiliser brièvement une installation. Les ordres en cours continuent.',
  'Guest': 'Un invité amical s’installe (1d4).',
  'Lost Hirelings': 'Une installation spéciale au hasard perd ses employés. Elle ferme pour le prochain tour, puis ils sont remplacés gratuitement.',
  'Magical Discovery': 'Les employés découvrent ou créent par accident une potion ou un parchemin magique Uncommon, à ton choix, gratuitement.',
  'Refugees': '2d4 réfugiés demandent l’asile et offrent 1d6 × 100 po. Ils restent jusqu’à ce que tu leur trouves un foyer ou que le bastion soit attaqué.',
  'Request for Aid': 'Un dirigeant local demande de l’aide. Envoie des défenseurs et lance 1d6 pour chacun : 10 ou plus au total, problème réglé et 1d6 × 100 po. Moins de 10 : réglé aussi, mais moitié de la récompense et un défenseur mort.',
  'Treasure': 'Le bastion acquiert un objet d’art ou un objet magique (d100).',
};
const BASTION_TOUT_VA_BIEN = ['Moins d’accidents que d’habitude.', 'La fuite du toit est réparée.', 'Aucune vermine à signaler.', 'Quelqu’un a encore perdu ses lunettes.',
  'Un employé a adopté un chien errant.', 'Une belle lettre d’un ami est arrivée.', 'Un farceur met des œufs pourris dans les bottes.', 'Quelqu’un croit avoir vu un fantôme.'];
const BASTION_INVITES = ['Une personne de grand renom, pour 7 jours. Elle laisse une lettre de recommandation.', 'Une personne persécutée qui cherche asile. Elle part après 7 jours en offrant {or} po.',
  'Un mercenaire : un défenseur de plus, sans besoin de logement, jusqu’à ce que tu le renvoies ou qu’il meure.', 'Un monstre amical (un brass dragon ou un treant, par exemple). À la prochaine attaque, il défend le bastion : aucune perte. Il part ensuite.'];
const BASTION_TRESORS = [[40, 'un objet d’art à 25 po'], [63, 'un objet d’art à 250 po'], [73, 'un objet d’art à 750 po'], [75, 'un objet d’art à 2 500 po'],
  [90, 'un objet magique Common'], [98, 'un objet magique Uncommon'], [100, 'un objet magique Rare']];
const BASTION_HANTISES = [
  [7, 'Cursed Hireling', 'Un employé est maudit : il ne quitte plus son installation, où tout travail prend deux fois plus de temps.'],
  [15, 'Free-Roaming Spirit', 'Une installation spéciale au hasard devient hantée. Si elles le sont toutes, relancer.'],
  [22, 'Friendly Ghost', 'Un esprit bienveillant possède un employé pendant 14 jours : son installation produit le double d’objets ou d’or.'],
  [29, 'Hidden Room', 'Les esprits révèlent un cagibi de 5 pi. Il contient peut-être quelque chose, au choix du MJ.'],
  [38, 'Lightning Storm', 'Les ordres Trade de ce tour sont sans effet. Sans conséquence avec un Lightning Generator.'],
  [47, 'Living Dead', 'Des morts-vivants sortent des Brumes : événement Attack, mais avec 3d6 au lieu de 6d6.'],
  [55, 'Mist Wanderers', '1d4 étrangers cherchent un abri. S’il y a de la place, ils deviennent employés ; sinon ils repartent après 1d4 jours.'],
  [63, 'Mysterious Priest', 'Dé pair, un inquisiteur : il détruit un Ancient Altar, une Arcane Study, un Cabinet of Curiosities ou un Séance Parlor, à remplacer (sinon, événement Extraordinary Opportunity). Dé impair, un exorciste : avec un Reliquary, une Sacristy, un Sanctuary ou un Sanctum, il lève une hantise.'],
  [71, 'Ill Luck', 'Les ordres Harvest de ce tour sont sans effet.'],
  [79, 'Poltergeist', 'Les ordres Empower et Research de ce tour sont sans effet.'],
  [86, 'Spatial Warp', '1d4. Sur un 4, une installation spéciale est remplacée par une autre ; sinon, une installation Cramped devient Roomy, ou une Roomy devient Vast, gratuitement.'],
  [93, 'Spectral Vision', 'Une vision du passé éclaire l’histoire des lieux, comme avec Legend Lore.'],
  [100, 'Vistani Visitors', 'Des voyageurs offrent une Augury ou une lecture de tarokka contre le gîte. S’ils sont refusés, l’installation non hantée de plus haut niveau devient hantée.'],
];

/* ── Regles generales, affichees dans les reperes ── */
const BASTION_ORDRES_TEXTE = {
  Craft: 'Fabriquer un objet. L’installation ne fabrique rien d’autre pendant ce temps.',
  Empower: 'Donner un bénéfice temporaire à toi ou à quelqu’un d’autre.',
  Harvest: 'Récolter ce que l’installation produit. Une seule récolte à la fois.',
  Maintain: 'Tout le bastion s’entretient : aucun autre ordre ce tour, et le MJ tire un événement. C’est l’ordre par défaut quand le propriétaire est absent, sauf s’il joint ses employés (Sending ou autre magie).',
  Recruit: 'Attirer des créatures, dont des défenseurs. Le bastion paie leur entretien.',
  Research: 'Rassembler des informations.',
  Trade: 'Acheter ou vendre des biens ou des services.',
};
const BASTION_REGLES = [
  ['Obtenir un bastion', ['Au niveau 5, chaque personnage reçoit un bastion avec deux installations de base (une Cramped, une Roomy) et deux installations spéciales.',
    'Les installations spéciales ne s’achètent pas : 2 au niveau 5, 4 au 9, 5 au 13, 6 au 17. À chaque niveau gagné, on peut en remplacer une.',
    'On ne prend chaque installation qu’une fois, sauf Barrack, Garden, Stable et Training Area.']],
  ['Tours de bastion', ['Un tour tous les 7 jours de jeu ; le MJ peut espacer.', 'Présent, le personnage donne un ordre à une ou plusieurs installations. Absent, son bastion fait Maintain.']],
  ['Installations de base', ['Aucun effet de jeu : elles servent au décor et à l’histoire. On peut en ajouter ou en agrandir autant qu’on veut en même temps, même absent.']],
  ['Employés', ['Chaque installation spéciale paie ses employés, qui sont loyaux au propriétaire.']],
  ['Défenseurs et murs', ['Les défenseurs logent dans un Barrack. Un mur défensif mesure 20 pi de haut. Si le bastion est entièrement entouré, une attaque lance 2 dés de pertes de moins.',
    'Portes, fenêtres, placards, couloirs et escaliers sont gratuits.']],
  ['Bastions réunis', ['Plusieurs personnages peuvent réunir leurs bastions. Chacun garde ses installations, ses ordres et ses employés ; seules les pertes de défenseurs peuvent se partager.']],
  ['Bastions mobiles', ['Avec l’accord du MJ (Eberron) : le bastion est un véhicule, avec une installation qui le propulse (Navigator’s, Orien ou Lyrandar Helm). Pas de mur défensif.',
    'Bastions réunis dans un même véhicule : chacun a le même type de Helm et tous donnent l’ordre Empower ensemble. En se relayant, trois Helms font avancer le véhicule 24 heures par jour.']],
  ['Perdre un bastion', ['Abandon volontaire ; négligence (aucun ordre pendant autant de tours de suite que le niveau du personnage) ; ou ruine (la carte Ruin du Deck of Many Things). On peut en fonder un nouveau, avec le nombre d’installations de son niveau.']],
];
