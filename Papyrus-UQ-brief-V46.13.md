# Papyrus UQ – Brief de reprise V46.13 (plateforme d'entraînement aux épreuves blanches)

**À joindre au premier message d'une nouvelle conversation, avec `index.html` et `sw.js` de la V46.13.** Ce brief suffit : il reprend tout ce qui concerne l'épreuve blanche. Les autres versions (v42, v43 complète, V40, V44) sont sauvegardées par l'enseignant et ne servent plus.

## Décisions de l'enseignant (9 décembre 2026)
- Papyrus devient une plateforme spécifique pour l'UQ : seules les épreuves blanches sont développées.
- **Contrainte absolue (9 décembre 2026)** : plusieurs élèves de la classe ont un PIA et des troubles de l'apprentissage (dys et/ou TDA/H). Toute modification doit être vérifiée avec « Mon confort » et les quatre aménagements activés (`t_dys.py`, `t_ortho.py`). Aucun nom d'élève ni diagnostic n'est enregistré.
- **Contexte de la classe (9 décembre 2026)** : l'enseignant a cette classe depuis début novembre seulement ; ce qui a été vu avant avec une autre collègue n'est pas utilisable. Les élèves n'ont donc que quelques semaines de cours sur cette matière.
- **L'oral, tel que l'enseignant le mène (9 décembre 2026)** : il ne demande pas forcément « dans quelle partie de la farde as-tu trouvé cette information ? », mais plutôt « explique-moi ceci ou cela », « que veut dire ceci ? », « pourquoi et comment doit-on le calculer ? ». Toute la préparation à l'oral suit ce modèle.
- On travaille uniquement sur ce fichier ; les éléments supprimés (parcours, dossiers complets…) ne reviendront que sur demande de l'enseignant, à partir de ses sauvegardes.
- **Pas de module « Papyrus achète » (9 décembre 2026)** : l'enseignant ne veut pas travailler sur le cycle d'achat maintenant. Ne pas le reproposer ; l'application reste sur le cycle de vente de l'UQ2.
- **Disposition préférée (9 décembre 2026, après essai de l'épreuve blanche)** : « je préfère une présentation fractionnée en gauche-droite, cela facilite la lecture ». Documents à gauche, travail à droite à toutes les étapes ; ne plus mettre les documents au-dessus par défaut quand la place suffit.
- Version : **V46.13** (`APP_VER = '46.13'`, cache `papyrus45-v46-13`). Chaque livraison : augmenter `APP_VER` (46.14…) et la constante `VERSION` de `sw.js` (`papyrus45-v46-14`…). Attention : « 46.10 » vient après « 46.9 » (comme v43.9 → v43.10) ; ne pas comparer les versions comme des nombres décimaux. **Garder le préfixe `papyrus45-`** : c'est lui qui fait effacer les anciens caches.

## Décisions de l'enseignant (14 décembre 2026)
- **Contenu de l'épreuve écrite du 12 janvier 2027** : il y aura **une remise**, sur l'ensemble de la commande ou sur certains produits. Il n'y aura **pas** d'escompte, **pas** de frais de livraison, **pas** de frais accessoires, **pas** d'emballages consignés, et **un seul taux de TVA**. Facture « simple » : plusieurs articles, même taux, remise.
- **D'où vient la remise** : d'une **consigne de Marc Dupont** jointe au dossier (pas de la fiche client, sauf Sainte-Marie qui garde la règle de sa fiche). Quand elle porte sur certains produits, ils sont désignés **par article précis** (code et désignation). **Taux** : 2 %, 3 %, 15 %, 20 % (pas 5 % ni 10 % par défaut ; pas de seuil).
- **Modèle de facture** : le modèle complet de Papyrus est conservé ; les lignes « frais de livraison, frais accessoires, rabais, escompte, emballages consignés » existent et restent vides.
- **Pause** : l'élève peut mettre lui-même son épreuve blanche en pause (les élèves s'entraînent aussi chez eux).
- Les 9 propositions du contrôle du 14 décembre sont **validées** ; 8 sont réalisées dans la V46.8 (l'hébergement en https dépend de l'école).

## Décisions de l'enseignant (14 décembre 2026, après le contrôle complet de la V46.8)
- **Nom officiel de la section : 5 EQ TB** (Technicien(ne) de bureau). C'est ce nom qui figure sur le dossier papier.
- **Calendrier** : épreuve écrite UQ2 le **12 janvier 2027** (sur papier, sans ordinateur), oral les 13 et 15 janvier. L'enseignant consacre 2 périodes de 50 minutes par semaine aux documents commerciaux (sur 4 périodes de cours commerciaux). Séquence 3 terminée la semaine du 14 décembre ; **Séquence 4 (facture) à donner avant les vacances de Noël**. Les élèves reviennent de deux semaines de stage.
- **L'épreuve papier n'est pas encore rédigée** (l'enseignant la rédige la semaine du 14 décembre). Tant qu'elle n'existe pas, les tableaux de l'application ne peuvent pas être comparés à ceux de l'épreuve.
- **La photocopieuse de l'école est en panne** : pas de copies papier pour l'instant. L'application remplace les copies pour l'entraînement.
- **Principe** : « l'application ajoute une difficulté et doit être alignée » sur l'épreuve. Trois écarts entre le cours et l'application sont **voulus** et restent :
  - le client est **un autre client que l'ICES** (cahier des charges) : l'élève montre qu'il sait chercher dans la farde ;
  - la remise vient d'une **consigne de Marc** (2, 3, 15 ou 20 %), ligne par ligne : l'élève montre qu'il maîtrise l'arithmétique commerciale de base ;
  - le devis garde ses **11 colonnes** : elles aident l'élève à décomposer son raisonnement et ses calculs.
- **GO pour la V46.9** : points 1, 3, 4 et 5 du contrôle (voir la section V46.9).
- **Décisions après la V46.9 (réalisées dans la V46.10)** :
  - facture : la correction de la ligne « Remises accordées » est **assouplie** (une ligne vide ne fait plus perdre le point « remise ») ;
  - la **lettre O à la place du zéro est tolérée** dans le code client (« CO8 ») ;
  - exemple au-dessus du tableau de contrôle : laissé au choix de l'assistant → « article supprimé » pour un dossier de 6 lignes ;
  - **l'épreuve papier sera rédigée avec les mêmes tableaux que l'application** (validé ; le « Dossier papier + corrigé » de l'espace professeur sert de base).
- **Report dans la même enveloppe, règle générale (V46.12)** : tout ce que l'élève a écrit dans une enveloppe se duplique dans les cases identiques de l'étape suivante, à l'entraînement comme à l'examen blanc. Un résultat à calculer n'est jamais recopié.
- **Report dans la même enveloppe (première demande, réalisée dans la V46.11)** : ce que l'élève a écrit dans le tableau de la fiche de lecture se retranscrit automatiquement dans le corps du devis, parce que sur papier il recopie ses propres réponses et que l'application l'obligeait à retourner au catalogue. Crainte exprimée par l'enseignant : les élèves vont perdre beaucoup de temps à chercher le code et la désignation dans le catalogue ; il faut les aider **sans dénaturer l'épreuve**.

## Décisions de l'enseignant (15 décembre 2026, après le premier essai en classe)
- **Premier essai avec les élèves le 15 décembre au matin (V46.12).** Première remarque de l'enseignant (d'autres peuvent suivre) : le temps « Tu repères » du retour avec Marc (V46.4) **ne fonctionne pas avec ses élèves**. « Lorsque le corrigé arrive, l'élève voit son épreuve et les erreurs sont en rouge. Ensuite, avec l'aide de Marc, il doit corriger celle-ci. »
- **Validé** (reformulation proposée, puis « je valide toutes les propositions ») : la copie s'ouvre dès la remise, erreurs en rouge et numérotées ; une piste de Marc par case ; « Vérifier » ; deux essais ; puis Marc inscrit la réponse et l'explique ; les questions de Marc restent comme à l'oral ; « Après l'oral » compte une erreur corrigée par l'élève lui-même **et** expliquée ; « Contrôler une copie » ne change pas.
- **Quelles cases en rouge : toutes les erreurs** (proposition « seulement celles de la grille » refusée). « Qui peut le plus peut le moins ! De plus, les élèves doivent maîtriser les calculs arithmétiques. » Les calculs détaillés manquants et les cases hors grille sont donc en rouge aussi.
- Méthode demandée par l'enseignant : **avant de changer le code, réexpliquer sa demande** pour vérifier qu'elle est comprise. À garder pour les prochaines demandes.

## Ce que contient la V45
- **Accueil** : prénom et personnage (une stagiaire / un stagiaire), « 📂 J'ai une sauvegarde », « Ce n'est pas moi ».
- **Menu** (`goHome`) : depuis la V46, trois boutons par temps disponible (voir « V46 – Simplification » ci-dessous). L'ancien écran à modes est dans l'espace professeur.
- **Bandeau** : 🏠 Menu, Aa Mon confort, 📁 Ma farde Papyrus, 💾 Ma sauvegarde. Titre : « Papyrus SRL – Épreuves blanches UQ » ; sous-titre « Entraînement aux épreuves de qualification – V46 ».
- **Depuis la V46.13** : après la remise, la copie de l'élève s'ouvre avec toutes ses erreurs en rouge ; il les corrige avec les pistes de Marc (voir la section V46.13). Le temps « Tu repères » n'existe plus.
- **Épreuve blanche UQ2** (détail dans l'historique ci-dessous) :
  - 3 modes : 🤝 Accompagné (correction après chaque étape), ✉️ Par enveloppe (correction après chaque enveloppe, chronomètre par enveloppe), 🎓 Conditions d'examen (correction à la fin, grille officielle, retour avec Marc) ;
  - correction sur place avec les pistes de Marc (2 essais, puis Marc inscrit la bonne réponse) ; note au premier essai ; conseil de Marc ;
  - entraînement sur une enveloppe, abandon, reprise ;
  - bonus et étoiles, classement (fiche B7), pièces jointes, tampon « Reçu le », organigramme, fenêtres de documents, farde flottante, calculatrice.
- **Farde Papyrus** : P0 à P8, plus l'onglet « ➕ Hors farde » (caché pendant l'épreuve).
- **Mon confort** et **aménagements raisonnables** (temps majoré, aides, lecture à voix haute, tolérance orthographique).
- **Sauvegarde .json** : clés `papyrus_intro_v2`, `papyrus_uq2`, `papyrus_uq2_cfg`, `papyrus_confort`, `papyrus_amen`. L'identifiant du format est inchangé (`app:'papyrus-salle-entrainement'`) : les sauvegardes des anciennes versions se chargent.
- **Espace professeur** :
  - résumé de l'élève ; aménagements ; paramètres UQ2 (clients, canaux, nombre d'articles, 6 %, modes proposés) ;
  - tableau de classe depuis les fichiers Teams : conditions d'examen, épreuves guidées, étoiles, abandons, à surveiller ; export Excel.
- **Hors connexion** : `sw.js` (réseau d'abord pour la page, copie locale sinon).

## Retiré du code (pour mémoire)
Introduction animée, formation avec Marc, parcours d'apprentissage (38 savoir-faire, leçons, exercices, tests, remédiation), entraînement ciblé, dossiers complets et leur moteur, armoire de classement, tableur, code de progression, boutons « Remédier » des résultats UQ2. Les styles CSS de ces écrans sont restés dans le fichier, sans effet. `UQ2_IND[].sf` garde les savoir-faire liés aux indicateurs (utile si la remédiation revient).

## Repères techniques
- Un seul fichier `index.html` (≈ 0,79 Mo, 5 636 lignes en V46.13) : HTML, CSS, 4 scripts (zoom, erreurs, application, installation hors connexion). Trois lignes très longues : le logo (ligne 1091), `CATDATA` (ligne 1155), `FARDE0` (ligne 1157).
- Bloc principal « VERSION C — MODE UQ2 » ; puis les blocs v43.48 (modes, conseil, bilan) et v43.49 (correction sur place : `uq2Cells`, `uq2QCells`, `uq2FCells`, `uq2FixOpen`, `uq2FixCheck`, `uq2FixPaint`, `uq2FixNext`) ; puis le bloc V46.13 (correction d'un travail remis, dans la copie : `uq2CorOn`, `uq2CorTodo`, `uq2CorCount`, `uq2CorInit`, `uq2Cor`, `uq2CorCheck`, `uq2CorStu`, `uq2CorDone`, `uq2CorSaveNow`, `uq2FixHi`).
- Données : `FARDE0` (farde papier), `CATDATA` (catalogue), `CLIENTS`, `REG`, `ORG`.
- Générateur des dossiers : `uq2Gen(code, gen)` ; `UQ2_GEN = 3` depuis la V46.8 (un code redonne toujours le même dossier dans une même version du générateur ; un travail commencé avec la version 2 la garde : `cur.gen`, `h.gen`).
- Correction de la grille : `uq2Grade` ; seuils : `uq2Need`, `uq2Seuil` ; compétences : `uq2Decide`.
- Tests réalisés le 9 décembre 2026 (sur la V44, identique) :
  - les 3 modes, de bout en bout : 56 vérifications ;
  - 400 dossiers : aucune fausse erreur sur la copie modèle ;
  - 300 dossiers : copie modèle 12/12 ;
  - toute l'interface : aucune erreur JavaScript ;
  - pas encore testé sur tablette.

## En attente
- **Catalogue (proposé le 14 décembre, non décidé)** : trois aménagements de la fenêtre de la farde, sans champ de recherche : (1) la farde retient la position de chaque onglet ; (2) dix boutons de famille en haut du catalogue ; (3) la ligne d'en-tête reste visible. Question posée aussi : bloquer Ctrl+F pendant les épreuves ? Et, côté papier : autoriser des onglets autocollants sur le catalogue le jour de l'épreuve (décision de l'enseignant).
- **Report** : les deux extensions proposées après la V46.11 (conditions de paiement, quantités de la facture) sont réalisées dans la V46.12. Restent non recopiés, par choix : sous-total → total HTVA → base de la TVA (résultats à calculer). À confirmer par l'enseignant.
- « Réf. client » dans la demande de report : compris comme « Article demandé » → « Désignation ». À confirmer.
- **Épreuve papier du 12 janvier** (à rédiger par l'enseignant, avec les mêmes tableaux que l'application : décision du 14 décembre). Aide proposée, non encore demandée : une version Word modifiable de l'épreuve à partir d'un dossier de l'application. Dès que l'épreuve existe, comparer ses tableaux à ceux de l'application.
- Codes d'articles tapés avec la lettre O (« 1O1 » pour 101) : refusés ; la tolérance de la V46.10 ne concerne que le code client. À décider par l'enseignant.
- Réponse de Marc à l'étape 4 : « (prix du catalogue pour un article ajouté) » reste affiché même sans article ajouté. À décider par l'enseignant.
- Natures d'écart de l'épreuve réelle : l'entraînement sur l'enveloppe 2 et l'examen blanc n'ont que quantité, prix, date, article supprimé. À accorder avec l'épreuve papier.
- Offres faites à l'enseignant, non reprises : une page de consignes à projeter pour la première séance ; un courrier à la direction pour garantir des copies papier le 12 janvier ; une page « pont » (refaire le devis ICES de la Mission 2 dans le tableau à 11 colonnes ; même chose pour la facture).
- **Suite des remarques de l'enseignant après l'essai en classe du 15 décembre** (il a annoncé « ma première remarque » : d'autres peuvent suivre). À demander au début de la prochaine conversation.
- **Retour des élèves sur la V46.13** : la correction dans la copie est-elle comprise sans explication ? Les deux essais suffisent-ils ? Des élèves cliquent-ils deux fois sur « Vérifier » sans corriger, pour que Marc inscrive tout (voir les limites de la V46.13) ?
- **Questions de Marc sur les cases hors grille** (calcul détaillé, numéro du devis…) : pas de question aujourd'hui, seulement la piste et l'explication. À décider par l'enseignant.
- **Rappel sur l'accueil « Ta correction avec Marc n'est pas terminée »** : ajouté sans demande (V46.13). À confirmer ou à retirer.
- Hébergement en https pour tablettes et téléphones (proposition n° 8, non réalisée).
- Formulation réelle de la consigne de Marc et place de la remise dans la fiche de lecture de l'épreuve.
- Essai sur le navigateur réel de la salle, sur tablette, dans Firefox et Safari.
- Retours sur le mode Accompagné.
- Plus tard : exemples de réponses justes comptées fausses (code du dossier, case, réponse) pour élargir les tolérances.
- Prochaines épreuves blanches (UQ3…) : une tuile de plus dans `goHome`.

## V46.13 – Dès la remise, l'élève voit sa copie avec ses erreurs en rouge et les corrige avec Marc (15 décembre 2026)

**Demande de l'enseignant** (après le premier essai en classe, V46.12) : pour toutes les parties corrigées de « M'entraîner sur une enveloppe » et de « Examen blanc », « lorsque le corrigé arrive, l'élève voit son épreuve et les erreurs sont en rouge. Ensuite, avec l'aide de Marc, il doit corriger celle-ci. Pour le moment, l'élève doit rechercher ses erreurs sans repère, puis il est guidé par Marc. Cette formule ne fonctionne pas avec mes élèves. »

**Décisions** : voir « Décisions de l'enseignant (15 décembre 2026) ». En bref : toutes les cases fausses en rouge ; pistes ; deux essais ; Marc inscrit ensuite la réponse ; questions de Marc inchangées.

### Ce que voit l'élève
| Moment | V46.12 | V46.13 |
|---|---|---|
| Juste après la remise | la grille A / NA, puis un bouton « Commencer le retour avec Marc » | sa copie, tout de suite, erreurs en rouge et numérotées |
| Repérage | temps « Tu repères » : rien n'est entouré | supprimé |
| Correction | Marc dit « regarde bien cette case » ; l'élève tape sa correction dans le panneau de Marc ; il ne sait pas si elle est juste | l'élève corrige **dans sa copie**, avec une piste par case ; « Vérifier » lui répond tout de suite |
| Questions de Marc | une par erreur de la grille | inchangé |
| Grille, détail, corrigé | après le retour | inchangé |

1. **Remise.** Le moment ne change pas : après l'enveloppe à l'entraînement, après les trois enveloppes à l'examen blanc (ou à l'heure limite).
2. **Écran « 🗣️ Correction avec Marc »** (barre bleue). Documents à gauche, copie à droite, comme pendant le travail. Dans la barre : un onglet par étape, avec le nombre de cases à corriger (✓ quand l'étape est corrigée) ; « À l'écrit : x points sur y » ; « 📋 Ma grille ».
3. **Par étape, deux essais.** Marc donne une piste par case rouge. Un clic sur une case rouge surligne sa piste ; un clic sur une piste amène à la case. « 🔎 Vérifier mes corrections (essai 1 / 2) » : une case juste passe au vert (« ✓ ») ; une case encore fausse reçoit une piste plus précise.
4. **Après le deuxième essai**, Marc inscrit les bonnes réponses (bleu, contour en pointillé), avec l'explication et l'endroit de la farde. L'étape passe en lecture seule.
5. **Quand toutes les étapes sont corrigées** : « ✅ J'ai fini : Marc me questionne ». L'écran « Les questions de Marc » montre la copie corrigée (vert : corrigé par l'élève ; bleu : inscrit par Marc) et pose une question par erreur de la grille, comme avant. Puis la grille « après l'oral », le détail et le corrigé.
6. **Cas particuliers.** Aucune erreur : l'écran de résultat s'affiche directement. Erreurs hors grille seulement (un calcul détaillé oublié, par exemple) : correction, puis la grille, sans question. Heure limite dépassée : un message au-dessus de la copie le dit.
7. **Si la correction est interrompue** (sonnerie) : elle est enregistrée. L'accueil affiche « Ta correction avec Marc n'est pas terminée » avec un bouton « Reprendre la correction » (**ajout non demandé**). « Mon suivi › Revoir » y mène aussi.

### Règles
- **Toutes les cases fausses sont en rouge** : celles de la grille, les cases hors grille (numéro du devis, validité, délai, signataire, code client…), les calculs détaillés manquants ou faux, les lignes qui doivent rester vides. Ce sont les cases de `uq2Cells`, avec les mêmes tolérances qu'à l'écrit (orthographe comprise).
- **Deux essais par étape** (`UQ2_FIX_TRIES`), comptés séparément pour chaque étape. L'élève choisit librement l'ordre des étapes.
- **Une case ne passe au vert qu'après « Vérifier »** : changer d'onglet ou recharger la page ne donne pas d'essai gratuit. Un second clic dans les 0,9 seconde est ignoré (un double-clic ne consomme pas deux essais).
- **Rien n'est recopié d'une étape à l'autre pendant la correction.** Une erreur de la fiche de lecture reprise dans le devis se corrige aux deux endroits.
- **La copie remise et la note à l'écrit ne changent jamais** (`h.ans`, `h.ind`, `h.res`). La correction se fait sur une copie de travail.
- **« Après l'oral »** : une erreur de la grille compte si l'élève l'a corrigée lui-même (essai 1 ou 2) **et** expliquée. Une réponse inscrite par Marc ne compte pas, même expliquée. La condition « repérée » a disparu. Calcul : la grille est recorrigée sur la copie de l'élève sans les réponses de Marc (`uq2CorStu`).
- **Détail et corrigé** : cachés tant que la correction n'est pas terminée (comme avant le retour, V46.4).

### Ce qui ne change pas
- « Contrôler une copie » : c'est là que l'élève s'entraîne encore à repérer des erreurs sans aide.
- Le générateur, la correction de la grille, les textes des pistes et des explications (ceux de la correction sur place de la v43.49), les questions de Marc, Mon confort, les aménagements.
- **Modes guidés de l'espace professeur** (Accompagné, Par enveloppe) : même déroulement. Cinq retouches communes au panneau de Marc : « J'ai entouré **en rouge** … » ; « Dernier essai : ensuite, j'inscris les réponses et je t'explique » ; une case encore fausse reste rouge même si une autre remarque sur la même case est réglée ; pastilles vertes et bleues dans la liste ; la piste de la case où l'on écrit se surligne.
- **Épreuve passée hors « comme sur papier »** (réglage du professeur décoché) : ancien retour, sans le temps « Tu repères » ; les erreurs de la grille sont entourées en rouge dès le début (« Temps 1 – Tu corriges »).
- **Retours de la V46.12** : un retour terminé reste tel quel (trois temps) ; un retour commencé et pas terminé repart dans la nouvelle correction (le repérage et les corrections déjà tapées dans le panneau de Marc ne sont pas repris).

### Code
- État : `h.oral = {phase:1 (correction) | 2 (questions), fx:{A:copie de travail, st:{étape:{tries, ph, perfect, first, when, marc, mk, was, n0}}}, exp, seen, ind, nOk, n}`. `was` = ce que l'élève avait écrit dans les cases où Marc a inscrit la réponse.
- `uq2Finish` : s'il y a des erreurs (`uq2CorCount`) et que l'épreuve est « comme sur papier », ouvre `uq2Oral`, sinon `uq2Result`. Au-delà des 20 derniers travaux, `h.oral.fx` est effacé avec `h.ans`.
- `uq2OralGet` : plus de `phase:0`. `uq2Oral` renvoie vers `uq2Cor` quand `uq2CorOn(h, o)` (travail remis, pas guidé, papier, phase 1).
- `uq2Cor(i, k)` : l'écran (mêmes volets que `uq2Render`, `#split[data-cx]`, clé de volets `c` + étape) ; `uq2CorCheck` (essai, puis réponses de Marc) ; `uq2CorGo`, `uq2CorQuit`, `uq2CorDone` ; `uq2CorSaveSoon` / `uq2CorSaveNow` (enregistrement, aussi quand on quitte l'écran ou que l'onglet est masqué : `uq2Leave`, `uq2Flush`).
- `uq2FixPaint` (commun) : avec `cur.cx`, les couleurs suivent la dernière vérification (`f.first`, `f.when`) ; `data-fxi` / `data-fxli` et `uq2FixHi` pour la piste surlignée.
- `uq2OralEval` : avec `o.fx`, `ok = uq2CorStu(...)[id] && o.exp[id] === true`. `uq2OralCtx` fixe `UQP`. `uq2OralDone` : sans erreur de grille, retour direct au résultat.
- `uq2Result` : `nErr = uq2CorCount(h)` pour une épreuve papier (au lieu des seules erreurs de la grille) ; textes et bouton adaptés.
- **Protection du travail en cours** : `uq2Collect` et `uq2Flush` ne lisent jamais l'écran de correction (`#split[data-cx]`). Vérifié : corriger un ancien travail pendant qu'un autre est en cours ne modifie pas ce dernier.
- `goHome` : rappel `.hresume.hcor` si `uq2CorTodo(dernier travail)`. `splitDef` : documents à 32 % de la hauteur (au lieu de 42 %) quand les volets sont l'un sur l'autre pendant la correction. `ttsAttach` : bouton 🔊 sur les pistes de Marc.
- **Pour revenir à la V46.12** : `uq2CorOn` renvoie `false` et `uq2OralGet` repart de `phase:0` ; dans `uq2Finish`, retirer la ligne « V46.13 » ; dans `goHome`, retirer le bloc « V46.13 ».
- Version : `APP_VER = '46.13'`, sous-titre « V46.13 », `sw.js` : `VERSION = 'papyrus45-v46-13'`.

### Tests sur le fichier V46.13 final (15 décembre 2026, Chrome sans écran, 1366 × 768 sauf mention)
- Correctif : 36 remplacements exacts sur la V46.12 (chacun trouvé une seule fois) ; 33 lignes remplacées par 201 ; 794 474 octets, 5 636 lignes ; syntaxe des 4 scripts et de `sw.js` vérifiée. SHA-256 de `index.html` : `2b677b56fc1b5a94be62d0a9ff467bfb9f926f9c8b549a535fc43f38a8fb7b8f` (identique avant et après les tests).
- **Le nouveau parcours, par le vrai chemin** (clics et frappes, 72 vérifications sur 72) :
  - enveloppe 1 (36/36) : la copie s'ouvre à la remise, sans écran « Tu repères » ; les 5 cases fausses sont rouges, une piste chacune ; essai 1 : 2 vertes, pistes plus précises ; une case corrigée mais pas vérifiée reste rouge ; rechargement de la page : essai, frappe et couleurs retrouvés ; rappel sur l'accueil ; essai 2 : Marc inscrit 2 réponses, étape en lecture seule ; étape 2 : calcul détaillé manquant et numéro du devis en rouge ; rien n'est recopié de l'étape 1 ; questions de Marc ; après l'oral : les 2 indicateurs corrigés par l'élève sont acquis, celui que Marc a rempli ne l'est pas ; copie remise et note à l'écrit inchangées ; détail et corrigé affichés à la fin ;
  - enveloppes 2 et 3 (13/13) : contrôle, message, total, calcul détaillé, registre, quantité à facturer, échéance, ligne « escompte » ; faute d'orthographe tolérée dans la correction ; erreur hors grille seule : correction puis grille, sans question ;
  - examen blanc (14/14) : pas de correction avant la fin ; 6 onglets d'étape ; navigation libre ; copie corrigée entièrement juste ; décision « après l'oral » enregistrée ; copie sans erreur : résultat direct, 12 sur 12 ; heure limite dépassée : remise automatique, puis correction avec le message ;
  - travail en cours protégé (5/5) ; modes guidés et épreuve hors papier (4/4).
- **Continuité V46.12 → V46.13** (14/14) : données créées dans la V46.12 (un travail en cours ; trois retours aux temps « Tu repères », « Tu corriges » et terminé), ouvertes dans la V46.13 : notes à l'écrit et travail en cours conservés ; les deux retours non terminés s'ouvrent dans la nouvelle correction ; le retour terminé se relit comme avant.
- **Divers** (20/20) : pause ; double-clic sur « Vérifier » (un seul essai) ; farde flottante et calculatrice pendant la correction ; sauvegarde .json rechargée avec une correction en cours ; tableau de classe ; dossier papier « 5 EQ TB » ; copie vide à l'examen blanc (14, 18, 50 à 59, 4, 12 et 32 à 35 cases rouges aux étapes 1 à 6, selon le dossier ; Marc inscrit tout ; vérification en 0,13 s ; 17 à 18 ko dans la sauvegarde) ; « Contrôler une copie » ; mode Accompagné complet.
- **Mon confort au maximum + 4 aménagements** (84/84) : 1366 × 768 à 100, 120 et 135 % ; 1920 × 1080, 1280 × 720 et 1024 × 768 à 135 % ; 1536 × 864 à 120 % ; examen blanc à 135 % ; tablette 820 px et téléphone 390 px. Aucun débordement horizontal de la page ; bouton « Vérifier » toujours visible ; boutons 🔊 sur les pistes ; boutons « Aide-mémoire » et « Jours » ; aménagements rappelés sur le résultat. Hauteur de copie visible sous le panneau de Marc, étape 2 : 338 px à 100 % ; 196 px à 120 % ; 182 px à 135 % (154 px en 1280 × 720).
- **Moteur V46.12 ↔ V46.13** (6/6) : 300 dossiers × 8 copies, 609 316 verdicts comparés (grille et cases), aucun ne change ; copie modèle 12 sur 12 (papier et hors papier), aucune case juste signalée fausse ; copie vide 0 sur 12.
- **Mise à jour en ligne V46.12 → V46.13** (9/9, serveur local) : nouvelle version reçue au premier rechargement ; bandeau « Nouvelle version de Papyrus disponible » ; après « Mettre à jour », seul le cache `papyrus45-v46-13` reste ; travail en cours conservé ; page disponible hors connexion.
- Aucune erreur JavaScript dans aucune série.

### Limites
- Chrome uniquement : pas Firefox, Safari, Edge, ni tablette, téléphone, vrais élèves, voix, imprimante, vrai code professeur.
- Les séries `t_parcours`, `t_exam`, `t_reponses`, `t_client` des conversations précédentes n'étaient pas disponibles : de nouveaux scripts ont été écrits. La mise à jour depuis la V46.8 n'a pas été rejouée (fichier absent) : seulement depuis la V46.12.
- **Un élève peut cliquer deux fois sur « Vérifier » sans rien corriger** : Marc inscrit alors toutes les réponses. Rien ne l'oblige à essayer. Ces erreurs ne comptent pas « après l'oral », mais la correction est « terminée ». À observer en classe.
- **Beaucoup de rouge pour une copie très incomplète** : de 50 à 59 cases à l'étape 3 pour une copie vide. C'est la conséquence du choix « toutes les erreurs ».
- **Les questions de Marc ne portent que sur les erreurs de la grille.** Une case hors grille (calcul détaillé, numéro du devis…) a une piste et une explication, pas de question.
- Une étape corrigée est en lecture seule : l'élève ne peut plus y revenir pour s'exercer.
- Une ligne « en trop » que l'élève efface disparaît de la liste au contrôle suivant, sans passer au vert.
- À 135 % avec toutes les options de confort sur 1366 × 768, il reste environ 180 px de copie visible sous le panneau de Marc aux étapes du grand tableau : l'élève doit faire défiler sa copie ou régler la barre des volets.
- Le rappel de l'accueil ne concerne que le dernier travail remis.

### Outils de test de cette conversation (non livrés)
Scripts Node + Playwright 1.63 avec Chrome : `lib.js`, `t_v4613` (parcours), `t_cont` (continuité), `t_divers`, `t_confort`, `t_engine` (comparaison des verdicts), `t_sw` (mise à jour en ligne), `t_shots` (captures) ; `patch13.py` (correctif), `syntax.py`.

## V46.12 – Les cases identiques d'une même enveloppe sont reprises partout, à l'entraînement et à l'examen blanc (14 décembre 2026)

**Demande de l'enseignant** (après la V46.11) : « prévoir le même automatisme pour les autres enveloppes : tout ce que l'élève écrit au sein d'une enveloppe se duplique dans les cases identiques. Et idem pour l'épreuve blanche. »

### Recensement des cases identiques (les 245 cases des six étapes, copie modèle)
| Enveloppe | Étapes | Cases identiques | Reprise |
|---|---|---|---|
| 1 | 1 (34 cases) → 2 (97 cases) | code, article demandé / désignation, quantité, PU de chaque ligne ; conditions de paiement (fiche client → en-tête du devis) | oui (lignes : V46.11 ; conditions : V46.12) |
| 2 | 3 (58 cases) → 4 (4 cases) | aucune : l'étape 4 (qui prépare, qui valide, où inscrire, où classer) ne redemande rien de l'étape 3 | — |
| 3 | 5 (9 cases) → 6 (43 cases) | « Qté à facturer » → « Qté » de la facture | oui (V46.12) |

**Non repris, volontairement** :
- Dans une même étape, « sous-total des marchandises », « total HTVA » et « base de la TVA » ont la même valeur (pas de frais de livraison, un seul taux). Ce sont trois résultats différents, et le total HTVA compte dans la grille : les recopier ferait le calcul à la place de l'élève.
- Sur la facture, « Référence client » et « Document d'origine » viennent des documents du dossier, pas d'une case que l'élève a remplie dans l'enveloppe.
- D'une enveloppe à l'autre (examen blanc) : rien. Chaque enveloppe repart d'un document correct.

### Ce que change la V46.12
- `uq2Render` : `uq2Prefill` est appelé en mode « comme sur papier » aux étapes 2 **et 6** (`ro || (UQP && k!==2 && k!==6)`).
- `uq2PfMap` : les conditions de paiement (`e1.cond` → `e1.dcond`) sont de nouveau reprises en mode papier. La table des reprises est maintenant la même en mode papier et hors papier (celle de la v43.29).
- Mêmes règles et même affichage que la V46.11 : cases en bleu clair, note « 🔁 Les cases en bleu clair reprennent ce que tu as écrit à l'étape 1 (ou 5)… », une case modifiée par l'élève n'est plus écrasée, une case non modifiée suit sa source.
- Une ligne non facturée (« Qté à facturer » = 0) donne « 0 » dans la facture.
- L'examen blanc utilise le même affichage : il a les mêmes reprises, enveloppe par enveloppe.
- **Pour revenir en arrière** : `(ro || UQP)` (aucun report sur papier, V46.10) ; `(ro || (UQP && k!==2))` et `if(!UQP)` devant `e1.dcond` (corps du devis seul, V46.11).
- Version : `APP_VER = '46.12'`, sous-titre « V46.12 », `sw.js` : `VERSION = 'papyrus45-v46-12'`.

### Tests sur le fichier V46.12 final (14 décembre 2026, Chrome sans écran, 1366 × 768)
- Correctif : 4 remplacements exacts sur la V46.11 ; 7 lignes remplacées par 10 ; 774 751 octets, 5 468 lignes ; syntaxe des 4 scripts et de `sw.js` vérifiée. SHA-256 de `index.html` : `99bd44607d232484e9a7f1508234a3d0e5f39fc962ca47a67fc4184369ff0ee3` (identique avant et après les tests).
- **Le report, par le vrai chemin** (17 vérifications sur 17) :
  - enveloppe 1 : 17 cases reprises (4 lignes × 4 cases + les conditions de paiement) ; le reste du devis est vide (numéro, validité, délai, signature, calculs, réductions, totaux, TVA) ; remise sans retaper les cases reprises : 5 indicateurs acquis ;
  - enveloppe 3 (dossier avec une ligne non facturée) : la colonne « Qté » reprend « Qté à facturer », 0 compris ; le reste de la facture est vide ; remise sans retaper les quantités : 2 indicateurs acquis, aucune case signalée ;
  - enveloppe 2 : rien n'est repris ;
  - mêmes règles partout (case modifiée gardée, case non modifiée qui suit sa source) ; après rechargement de la page, tout est encore là ;
  - examen blanc complet sans retaper les cases reprises : 17 cases à l'enveloppe 1, 0 à l'enveloppe 2, les quantités à l'enveloppe 3 ; 12 indicateurs acquis ;
  - travaux commencés dans la V46.11 : ce que l'élève avait déjà tapé est gardé ; les cases vides sont reprises.
- **Correction** : V46.11 ↔ V46.12 sur les mêmes dossiers et les mêmes copies : 278 672 verdicts comparés, aucun ne change ; « client concerné » : 23 584 verdicts, aucun ne change. V46.9 ↔ V46.12 : 13 vérifications sur 13.
- **Moteur** (400 dossiers) : aucun échec ; **parcours** 26/26 ; **examen blanc** 19/19 ; **divers** 24/24 ; **Mon confort au maximum + 4 aménagements** 38/38 ; **réponses** : 10 197 réponses justes écrites autrement acceptées, 9 426 réponses fausses plausibles refusées ; **facture** 5/5 ; **« client concerné »** 1 430 réponses, toutes jugées comme attendu.
- **Continuité** (12/12 depuis la V46.11, 12/12 depuis la V46.8) et **mise à jour en ligne** (V46.11 → V46.12, V46.8 → V46.12) : nouvelle version reçue, ancien cache effacé, travail en cours conservé, page disponible hors connexion.
- Aucune erreur JavaScript dans aucune série.

### Limites
- Chrome uniquement : pas Firefox, Safari, Edge, ni tablette, téléphone, vrais élèves, voix, imprimante, vrai code professeur.
- Les limites de la V46.11 valent aussi pour la facture : une case reprise que l'élève vide se remplit de nouveau tant que la source est remplie ; un travail commencé dans une version précédente voit ses cases encore vides reprises.
- Si l'élève remet l'enveloppe sans ouvrir la seconde étape, rien n'y est repris (le devis ou la facture restent vides, comme un document non fait sur papier).

## V46.11 – Le corps du devis reprend la fiche de lecture, aussi « comme sur papier » (14 décembre 2026)

**Demande de l'enseignant** : dans l'enveloppe 1, ce que l'élève a déjà écrit à l'étape de la demande de prix (« réf. client, code article, PU, quantité ») doit se retranscrire automatiquement dans le corps du devis. Sur papier, l'élève recopie ses propres réponses ; dans l'application, il devait retourner au catalogue ou changer de document pour les recopier.

**Lecture de la demande** : « réf. client » = la colonne « Article demandé » de la fiche de lecture (les mots du client), reprise dans « Désignation ». Le devis de l'application n'a pas de case « code client ». À confirmer par l'enseignant.

### Contexte
- Le report existait depuis la v43.29 (`uq2PfMap`, `uq2Prefill`), à la demande de l'enseignant. La V45.1 (« comme sur papier ») l'avait coupé partout : « sur papier, l'élève recopie lui-même ». La V46.11 le rétablit pour le corps du devis seulement.
- Avis donné juste avant (non décidé) : le temps perdu dans le catalogue vient surtout de l'écran. Mesures à 1366 × 768, fenêtre de la farde par défaut : environ 9 lignes visibles, 13 écrans à faire défiler ; la position revient en haut à chaque changement d'onglet ou réouverture ; les en-têtes de colonnes (prix pro / prix magasin) disparaissent au défilement. Trois aménagements proposés (la farde retient sa position ; dix boutons de famille ; en-tête fixe), plus le blocage éventuel de Ctrl+F pendant les épreuves. Voir « En attente ».

### Ce que change la V46.11
- `uq2Render` : `uq2Prefill` est appelé aussi en mode « comme sur papier », **à l'étape 2 uniquement** (`ro || (UQP && k!==2)`). **Pour revenir à la V46.10** : remettre `(ro || UQP)`.
- `uq2PfMap` : en mode papier, les conditions de paiement de l'en-tête (`e1.dcond`) ne sont pas reprises (`if(!UQP)`).
- **Ce qui est repris** (entraînement sur l'enveloppe 1 et examen blanc) : pour chaque ligne remplie du tableau de la fiche de lecture, dans l'ordre : code (`e1.trc` → `e1.c`), article demandé (`e1.la` → `e1.d`, « Désignation »), quantité (`e1.lq` → `e1.q`), PU pro HTVA (`e1.trp` → `e1.p`).
- **Règles (celles de la v43.29, inchangées)** : une case reprise est en bleu clair et suit la fiche de lecture tant que l'élève ne l'a pas modifiée ; une case modifiée par l'élève n'est plus jamais écrasée ; une ligne effacée dans la fiche s'efface dans le devis ; tout reste modifiable jusqu'à la remise. Note en haut de l'étape : « 🔁 Les cases en bleu clair reprennent ce que tu as écrit à l'étape 1. Vérifie-les : tu peux les modifier jusqu'à la remise de l'enveloppe. » Mémoire : `cur.ans['_pf']`.
- **Ce qui n'est pas repris sur papier** : l'en-tête du devis (numéro, validité, délai, conditions de paiement), les calculs, les réductions, le taux de TVA ; les quantités de la facture à l'étape 6 (enveloppe 3) ; rien dans l'enveloppe 2.
- Correction inchangée : une valeur fausse de la fiche de lecture est reprise telle quelle (c'est le travail de l'élève, comme sur papier) ; elle compte dans l'indicateur « traduit la demande », et le devis est corrigé avec la règle de l'erreur non reportée.
- Le dossier papier imprimé ne change pas (l'élève y recopie à la main). Le mode Accompagné et le réglage « hors papier » du professeur gardent leur report complet (conditions de paiement et quantités de la facture comprises).
- Version : `APP_VER = '46.11'`, sous-titre « V46.11 », `sw.js` : `VERSION = 'papyrus45-v46-11'`.

### Tests sur le fichier V46.11 final (14 décembre 2026, Chrome sans écran, 1366 × 768)
- Correctif : 4 remplacements exacts sur la V46.10 ; 4 lignes remplacées par 7 ; 774 449 octets, 5 465 lignes ; syntaxe des 4 scripts et de `sw.js` vérifiée. SHA-256 de `index.html` : `3aedb1ce1d9cb58ff0defdcb63843a11f389184f39d02781f853dd508c33cd27` (identique avant et après les tests).
- **Le report, par le vrai chemin** (18 vérifications sur 18) :
  - entraînement sur l'enveloppe 1 : les 4 lignes du devis reprennent code, article demandé, quantité et PU, en bleu clair ; rien d'autre n'est rempli (lignes 5 à 7, en-tête, calculs) ; note affichée ;
  - une case modifiée par l'élève n'est plus écrasée ; une case non modifiée suit la fiche quand l'élève la corrige ; une ligne effacée dans la fiche s'efface dans le devis ;
  - devis complété sans retaper les cases reprises, puis remis : 5 indicateurs acquis, aucune case du devis signalée ;
  - après rechargement de la page, les cases reprises sont toujours là et suivent encore la fiche ;
  - examen blanc : même reprise à l'enveloppe 1 ; enveloppes 2 et 3 : rien n'est repris ; examen complet : 12 indicateurs acquis ;
  - travail commencé dans la V46.10 : ce que l'élève avait déjà tapé dans le devis est gardé, les cases vides sont reprises ;
  - hors « comme sur papier » : le report complet d'avant est inchangé.
- **Correction** : V46.10 ↔ V46.11 sur les mêmes dossiers et les mêmes copies : 279 347 verdicts comparés, aucun ne change ; « client concerné » : 23 584 verdicts, aucun ne change. V46.9 ↔ V46.11 : 13 vérifications sur 13 (mêmes résultats que pour la V46.10).
- **Moteur** (400 dossiers) : aucun échec ; **parcours** 26/26 ; **examen blanc** 19/19 ; **divers** 24/24 ; **Mon confort au maximum + 4 aménagements** 38/38 (le devis avec la note et les cases bleues ne déborde pas à 100, 120 et 135 %) ; **réponses** : 10 344 réponses justes écrites autrement acceptées, 9 398 réponses fausses plausibles refusées ; **facture** 5/5 ; **« client concerné »** 1 430 réponses, toutes jugées comme attendu.
- **Continuité** (12/12 depuis la V46.10, 12/12 depuis la V46.8) et **mise à jour en ligne** (V46.10 → V46.11, V46.8 → V46.11) : nouvelle version reçue, ancien cache effacé, travail en cours conservé, page disponible hors connexion.
- Aucune erreur JavaScript dans aucune série.
- Remarque sur un test (pas sur l'application) : dans 2 dossiers sur 3 000, toutes les lignes facturées ont droit à la remise ; « la remise sur toutes les lignes » y est donc la bonne réponse. Le test qui la supposait toujours fausse a été corrigé.

### Limites
- Chrome uniquement : pas Firefox, Safari, Edge, ni tablette, téléphone, vrais élèves, voix, imprimante, vrai code professeur.
- La désignation reprise est le texte de l'élève (« Article demandé »), pas la description du catalogue. La case « Désignation » est étroite (120 px) : un texte long y défile.
- Les lignes sont reprises dans l'ordre de la fiche de lecture. Un élève qui veut un autre ordre dans le devis doit retaper les cases.
- Une case reprise que l'élève vide se remplit de nouveau tant que la fiche de lecture contient la ligne : pour supprimer une ligne du devis, il faut l'effacer dans la fiche.
- Travail commencé dans la V46.10 avec un devis partiellement tapé dans un autre ordre que la fiche : les cases encore vides sont reprises dans l'ordre de la fiche ; l'élève doit les relire (note bleue).

## V46.10 – Facture : ligne « Remises accordées » facultative ; lettre O tolérée dans le code client ; exemple du tableau de contrôle (14 décembre 2026)

**Décisions de l'enseignant** (réponse aux quatre points laissés ouverts par la V46.9) : (1) assouplir la correction de la ligne « Remises accordées » ; (2) tolérer la lettre O à la place du zéro dans le code client ; (3) exemple du tableau de contrôle : « je te laisse décider » ; (4) rédiger l'épreuve papier avec les mêmes tableaux que l'application : validé.

### Ce que change la V46.10
- **Facture, ligne « Remises accordées (total en €) »** (`uqCalc`) : quand la ligne est **vide** (ou contient un tiret), la remise est lue dans les lignes de l'élève : somme de (quantité × prix unitaire − montant HTVA), comme pour le devis. Avant, une ligne vide valait 0 et le point « remise » était perdu.
  - Un montant **écrit** dans la ligne est jugé tel qu'il est écrit : un montant faux reste faux ; « 0 » écrit alors qu'il y a une remise reste faux.
  - Ligne vide **et** remise oubliée, non déduite des montants, ou mise sur toutes les lignes : « remise » reste fausse.
  - Ligne vide et un montant de ligne faux : « remise » fausse (la remise lue dans les lignes est fausse elle aussi).
  - Dans le détail, la réponse s'affiche « 4,38 (d'après tes lignes) » (`rem.lines`).
  - Le total HTVA est corrigé exactement comme avant (`tremH`). La case n'est plus signalée (`uq2Cells`), et il n'y a plus d'erreur à revoir avec Marc pour cette ligne (`uq2Points`).
  - **Pour revenir en arrière** : dans `uqCalc`, remettre `trem = isNaN(tremF) ? (opt.codes?0:sum('re')) : tremF`.
- **Code client, lettre O** (`uqC0`, utilisée pour « Client concerné » et « Code du client ») : « CO8 », « co8 », « C O8 », « C-O8 » valent C08 ; « C1O » vaut C10. Le code d'un autre client écrit avec la lettre O reste refusé. Vaut aussi dans « Contrôler une copie » et au retour avec Marc (même correction).
- **Exemple au-dessus du tableau de contrôle** (et dans l'aide de la case) : pour un dossier de 6 lignes (`uq2Std(s)`), « ex. : quantité 10 → 15 ; **article supprimé** ; prix 2,45 € au lieu de 2,15 € ». Pour un dossier de 7 ou 8 lignes (code donné par le professeur, copies), l'exemple garde « article ajouté ». Le dossier papier suit la même règle.
- Version : `APP_VER = '46.10'`, sous-titre « V46.10 », `sw.js` : `VERSION = 'papyrus45-v46-10'`.
- **Non modifié** : le générateur, le tirage, le reste de la correction, les textes, Mon confort, les aménagements.

### Tests sur le fichier V46.10 final (14 décembre 2026, Chrome sans écran, 1366 × 768)
- Correctif : 11 remplacements exacts sur la V46.9 ; 10 lignes remplacées par 14 ; 773 819 octets, 5 462 lignes ; syntaxe des 4 scripts et de `sw.js` vérifiée. SHA-256 de `index.html` : `581d66de313b1aea98b35e07ffa42cccd521f3ed2dc1229aacdaf13291e0b10a` (identique avant et après les tests).
- **V46.9 ↔ V46.10 sur les mêmes dossiers et les mêmes copies** (13 vérifications sur 13) : 300 dossiers, 4 351 copies, 279 723 verdicts comparés. 1 027 changent, tous dans le sens « faux → juste » : 907 fois le point « remise » de la facture, 120 fois l'indicateur 12 qui en dépend. Aucun autre verdict ne change, aucun ne devient plus sévère.
  - Facture juste, ligne vide : « remise » juste 300 fois sur 300 (V46.9 : 0), case non signalée, rien à revoir avec Marc.
  - Ligne vide et remise oubliée, taux juste non déduit, remise sur toutes les lignes, un montant de ligne faux ; montant faux écrit ; « 0 » écrit : « remise » fausse dans tous les cas.
  - Code client avec la lettre O : 54 réponses acceptées (refusées en V46.9) ; 88 réponses qui doivent rester fausses, toutes refusées ; le code avec un zéro toujours accepté.
- **Par le vrai chemin** (5/5) : enveloppe 3 saisie en entier, ligne « Remises accordées » vide → tout acquis, tâche 8 à 5/5, « Aucune erreur dans la grille », détail « Remise ✓ 4,38 (d'après tes lignes) ».
- **« Client concerné »** : 1 430 réponses écrites à la main, toutes jugées comme attendu ; comparaison V46.9 ↔ V46.10 sur 23 584 verdicts : 8 différents, « CO8 » et « C O8 » pour le client C08, refusés → acceptés.
- **Moteur** (400 dossiers) : aucun échec ; **parcours** 26/26 ; **examen blanc** 19/19 ; **divers** 24/24 ; **Mon confort au maximum + 4 aménagements** 38/38 ; **réponses** : 10 326 réponses justes écrites autrement acceptées, 9 308 réponses fausses plausibles refusées.
- **Continuité** (12/12 depuis la V46.9, 12/12 depuis la V46.8) : mêmes dossiers pour 3 000 codes ; un travail commencé dans l'ancienne version se reprend et se remet ; une sauvegarde se charge.
- **Mise à jour en ligne** (serveur local) : V46.9 → V46.10 et V46.8 → V46.10 : nouvelle version reçue, bandeau « Nouvelle version de Papyrus disponible », ancien cache effacé après « Mettre à jour », travail en cours conservé, page disponible hors connexion.
- **Dossier papier** : 18 pages, « 5 EQ TB », exemple « article supprimé ».
- Aucune erreur JavaScript dans aucune série.

### Limites
- Chrome uniquement : pas Firefox, Safari, Edge, ni tablette, téléphone, vrais élèves, voix, imprimante, vrai code professeur.
- La tolérance de la lettre O ne concerne que le **code client**. Un **code d'article** tapé avec la lettre O (« 1O1 » pour 101) reste refusé : non demandé, non modifié.
- La réponse de Marc à l'étape 4 garde « (prix du catalogue pour un article ajouté) », même quand le dossier n'a pas d'article ajouté : non modifié.
- Dans le détail, « 4,38 (d'après tes lignes) » est aligné à gauche, les autres montants à droite.

## V46.9 – Contrôle complet de la V46.8 ; enveloppe 2 comme l'examen blanc ; le client n'est pas la personne (14 décembre 2026)

**Demandes de l'enseignant.** (1) L'application est-elle trop complexe pour les élèves ? Faut-il ne garder que l'examen blanc ? Va-t-elle les aider ou les perturber ? (2) Avant toute réponse : tout lire (la farde, Séquence 0, et les 5 449 lignes de `index.html`), parce qu'il doit être certain que tout fonctionne pour les élèves. (3) « GO » pour une V46.9 avec les points 1, 3, 4 et 5 du contrôle.

### Avis donné (pour mémoire)
- Garder l'application et ne pas la réduire à l'examen blanc : 150 minutes ne tiennent pas dans une période, la facture n'est pas encore enseignée, et un examen complet d'emblée décourage. L'entraînement par enveloppe suit les missions du cours : Mission 2 → enveloppe 1, Mission 3 → enveloppe 2, Mission 4 → enveloppe 3.
- **Rythme proposé, en trois temps** : (a) le professeur montre, application projetée, et joue Marc la première fois ; (b) blocs de 10 minutes avec le bouton Pause et mise en commun ; (c) une enveloppe d'une traite (les enveloppes 2 et 3 tiennent dans une période ; l'enveloppe 1 sur deux périodes, avec la pause). Une répétition sur papier avant le 12 janvier. Suggestion : consacrer les 4 périodes de la semaine à l'UQ2 jusqu'à l'épreuve.
- **Écarts (contrôle de la commande)** : enseigner les quatre natures de l'examen blanc (quantité, prix unitaire, date de livraison, article supprimé) sur un seul bon de commande projeté ; une routine en trois passages (les lignes d'articles, les prix, la date) ; une phrase modèle pour le message à Marc ; compter la date comme un écart dans la Mission 3.
- **Devis à 11 colonnes** : conservé (choix de l'enseignant). Proposition d'un « pont » : refaire le devis ICES de la Mission 2 dans ce tableau ; même chose pour la facture.
- Photocopieuse : l'application remplace les copies pour l'entraînement ; Mission 4 par Teams ou au projecteur ; demander dès maintenant à la direction des copies garanties pour le 12 janvier.

### Ce qui a été lu et comparé
- La farde (Séquence 0) en entier, les Séquences 1 à 4, le cahier des charges de l'UQ2, et les 5 449 lignes de `index.html` (les trois lignes très longues par programme).
- **Farde ↔ application** : catalogue, 91 articles, aucune différence ; textes P0 à P8, 10 291 mots sur papier et 10 290 dans l'application, aucune différence hors ponctuation ; 15 fiches clients, une différence sans effet (C14, mention « (Take-Off ch. 4) ») ; organigramme de la farde = `ORG`.

### Écarts entre le cours (Séquences 1 à 4) et l'application
| Sujet | Dans le cours | Dans l'application | Décision |
|---|---|---|---|
| Client | toujours l'ICES (C01) | un autre client, C02 à C12 | voulu (cahier des charges) |
| Remise | 10 % sur la famille « papier » (fiche) | consigne de Marc, 2 / 3 / 15 / 20 %, ligne par ligne | voulu |
| Devis | 5 colonnes, première ligne remplie (Mission 2) | 11 colonnes | conservé ; « pont » proposé |
| Contrôle de la commande | un seul écart, de quantité (Mission 3) | 4 natures à l'examen blanc ; 6 à l'entraînement en V46.8 | V46.9 : 4 natures aussi à l'entraînement sur l'enveloppe 2 |
| Facture | modèle simple, sans ligne « Remises accordées » (Mission 4) | modèle complet, avec cette ligne | V46.10 : la ligne peut rester vide |

Deux coquilles relevées dans les documents de cours (hors application) : Séquence 3, copie remplie : le code client est écrit « CO1 » avec la lettre O (la farde écrit « C01 » avec un zéro) et la date de livraison est cochée « identique » alors que la question 3.1 parle du 5 novembre au lieu du 9 ; Séquence 4, titre de l'étape 1 : « bon de commande signé » au lieu de « bon de livraison signé » (le tableau du parcours dit bien « bon de livraison »).

### Les cinq points du contrôle de la V46.8
1. **Défaut** : l'écouteur `visibilitychange` (enregistrement immédiat quand l'onglet est masqué, V46.7) ne s'exécutait plus depuis la V46.8 : il se trouvait sur la même ligne qu'un commentaire `//`, derrière lui. Effet : la dernière frappe n'était enregistrée qu'après le délai de 300 ms.
2. **Décidé après la V46.9, réalisé dans la V46.10** : facture juste avec la ligne « Remises accordées (total en €) » vide → point « remise » faux dans 200 dossiers sur 200 (4/5, indicateur encore acquis, sans marge).
3. Entraînement sur l'enveloppe 2 : 7 dossiers sur 10 avaient 7 ou 8 lignes de contrôle (article ajouté ou remplacé), ce qui n'arrive jamais à l'examen blanc.
4. « Client concerné » : la personne était acceptée comme client quand elle porte le nom de l'entreprise (Marchal, Dubois, Lemaire, Delcourt : 1 dossier sur 5).
5. Dossier papier : « Classe : 5e TQ TB ».

### Ce que change la V46.9 (points 1, 3, 4 et 5)
- **Point 1** : `document.addEventListener('visibilitychange', …uq2Flush())` remis sur sa propre ligne, après l'écouteur `pagehide`.
- **Point 3** : dans `uq2Start`, le tirage utilise `{std:true}` (4 articles, 6 lignes de contrôle) pour l'examen blanc **et** pour `mode==='train' && env===2`. L'entraînement sur l'enveloppe 2 n'a donc plus que quantité, prix, date, article supprimé. **Pour revenir en arrière** : retirer `|| (mode==='train' && env===2)` de cette ligne. Les enveloppes 1 et 3 et « Contrôler une copie » (document 3) gardent les six natures.
- **Tirage (`uq2Pick`), nécessaire au point 3** : en taille officielle, « article ajouté » et « article remplacé » sont impossibles ; ils restaient pourtant « attendus », aucune proposition ne convenait, et le filet de sécurité rendait un dossier sans regarder le précédent (V46.8, examen blanc : 313 ms par tirage, même client ou même canal que le dossier précédent 65 fois sur 360). Trois changements : `tAll` ne garde que les natures possibles ; une proposition doit contenir **au moins une** nature « en retard » et **une** condition de paiement « en retard » (avant : toutes à la fois) ; un premier filet de sécurité refuse le même client et le même canal.
- **Point 4** (`uq2Grade0`, indicateur 1) : une réponse qui désigne une **personne** (« M. », « Mr », « Mme », « Mlle », « Me », « Monsieur », « Madame », « Maître », un prénom ou la fonction d'un interlocuteur de ce client) **sans** nommer l'organisation (son code, son sigle, ou un mot de son nom qui n'est ni un nom de personne ni un mot de sa fonction) est refusée. Variables : `pAll`, `pTok`, `fTok`, `orgTok`, `cliO`, `cliON`, `orgSaid`, `persSaid`. La règle vaut aussi pour la correction au retour avec Marc (`uq2PtCheck`, `chk:'grade'`).
  - Refusé : « M. Lemaire », « Monsieur Lemaire », « Jean-Marc Lemaire », « le gérant Lemaire », « Me Marchal », « Mme Aurélie Mathys, secrétaire de campus ».
  - Accepté : « Garage Lemaire », « C11 », « C11 – Garage Lemaire », « Lemaire » (nom seul), « Garage Lemaire (M. Lemaire) », « Marchal & Associés », « HELHa ».
  - Pour les clients dont aucun interlocuteur ne porte le nom, un seul changement : à la HELHa (C06), « Mme Aurélie Mathys, secrétaire de campus » n'est plus accepté (le mot « campus » du nom de l'école suffisait).
- **Point 5** : « Classe : 5 EQ TB » dans `uq2PaperPrint`.
- Version : `APP_VER = '46.9'`, sous-titre « V46.9 », `sw.js` : `VERSION = 'papyrus45-v46-9'`.
- **Non modifié** : le générateur (`UQ2_GEN = 3` : un code donne le même dossier et la même copie modèle dans la V46.8 et la V46.9, 3 000 codes comparés), les règles de l'épreuve du 12 janvier, le reste de la correction, les textes, Mon confort, les aménagements, les copies.

### Tests sur le fichier V46.9 final (14 décembre 2026, Chrome sans écran, 1366 × 768)
- Correctif : 9 remplacements exacts ; 8 lignes de la V46.8 remplacées par 17 ; 772 916 octets, 5 458 lignes ; syntaxe des 4 scripts et de `sw.js` vérifiée. SHA-256 de `index.html` : `2cf0c447383ab3de51083778b704d3679f7fcda38f89cc98396a466dffd2c7b6` (identique avant et après les tests).
- **Ce qui change** (12 vérifications sur 12) : 60 démarrages de chaque sorte par le vrai chemin (`uq2Start`) : enveloppe 2 toujours 6 lignes de contrôle, quatre natures ; examen blanc inchangé ; enveloppes 1 et 3 toujours de 6 à 8 lignes ; jamais deux fois de suite le même client ni le même canal ; un travail commencé dans la V46.8 se reprend et se remet dans la V46.9 ; une sauvegarde de la V46.8 se charge ; « 5 EQ TB » sur chaque page du dossier papier (18 pages).
- **Moteur** (400 dossiers tirés comme pour un élève) : aucun échec ; règles du 12 janvier respectées ; copie modèle 12/12, copie vide 0/12 ; montants égaux à un recalcul indépendant au centime ; enveloppe 2 : 100 dossiers sur 100 à 6 lignes.
- **Parcours de l'élève** 26/26 ; **examen blanc** 19/19 (dont l'onglet masqué, en échec dans la V46.8) ; **divers** 24/24 (pause, six copies, sauvegarde, envoi, farde flottante, calculatrice, espace professeur, dossier papier) ; **Mon confort au maximum + 4 aménagements** 38/38 (100 / 120 / 135 %, cinq tailles d'écran, temps majoré, tolérance orthographique).
- **Réponses** (300 dossiers) : 10 178 réponses justes écrites autrement, toutes acceptées ; 9 235 réponses fausses plausibles, toutes refusées (la tolérance « la personne acceptée comme client » de la V46.8 a disparu).
- **« Client concerné »** : 1 430 réponses écrites à la main, pour les 11 clients et leurs 2 interlocuteurs, sans puis avec la tolérance orthographique : toutes jugées comme attendu. Comparaison V46.8 ↔ V46.9 sur les mêmes dossiers : 23 584 verdicts (536 réponses × 44 situations), 161 différents, tous dans le sens « accepté → refusé », tous pour une personne ou sa fonction (C06, C08, C10, C11, C12) ; aucune réponse refusée n'est devenue acceptée, aucun nom d'organisation n'est devenu refusé. Retour avec Marc sur cette erreur : 5/5 (question : « Quelle différence fais-tu entre l'auteur de la demande et le client ? »).
- **Tirage** (30 élèves × 12 travaux à la suite) : taille officielle : 26 ms (médiane) au lieu de 313 ; 0 répétition du client ou du canal au lieu de 65 sur 360 ; une nature d'écart revient au plus tard après 4 dossiers (10 avant). Enveloppes 1 et 3 : comme avant (10 ms, 0 répétition).
- **Mise à jour en ligne** (serveur local, Chrome) : un poste qui a la V46.8 en mémoire reçoit la V46.9 au premier rechargement ; le bandeau « Nouvelle version de Papyrus disponible » s'affiche ; après « Mettre à jour », seul le cache `papyrus45-v46-9` reste ; le travail en cours est conservé ; la page s'ouvre hors connexion.
- Point 2 (inchangé, pour mémoire) : facture juste avec « Remises accordées » vide → point « remise » faux dans 200 dossiers sur 200, indicateur acquis à 4/5.
- Aucune erreur JavaScript dans aucune série.

### Limites
- Chrome uniquement : pas Firefox, Safari, Edge, ni tablette, téléphone, vrais élèves, voix, imprimante, vrai code professeur.
- La Boulangerie-Pâtisserie Delcourt (C12) revient environ une fois sur quatre : c'est le seul client « comptant », et chaque condition de paiement doit revenir régulièrement. C'était déjà le cas pour les enveloppes 1 et 3 ; cela vaut maintenant aussi pour l'enveloppe 2 et l'examen blanc.
- Quantité **et** prix peuvent différer sur le même article (12 dossiers sur 400) : ce sont deux lignes de contrôle distinctes ; inchangé.
- « Client concerné » : la civilité mal orthographiée (« Mosieur Lemaire ») n'est pas reconnue comme une personne ; « la directrice de Quaregnon » reste accepté (le lieu nomme l'école).
- **Lettre O à la place du zéro dans le code client** (« CO8 » pour « C08 ») : refusé dans la case « Code du client » (hors grille) et dans « Client concerné » si le code est seul. Inchangé depuis la V46.8 ; signalé à l'enseignant ; **toléré depuis la V46.10**.
- L'exemple affiché au-dessus du tableau de contrôle cite encore « article ajouté » (corrigé dans la V46.10).

### Outils de test de cette conversation (non livrés)
Scripts Node + Playwright 1.63 avec Chrome : `t_engine`, `t_parcours`, `t_exam`, `t_divers`, `t_confort`, `t_reponses`, `t_client`, `t_trem`, `t_pick`, `t_pick2`, `t_v469`, `t_shot469`, `t_diffcli`, `t_sw` ; pour la V46.10 : `t_v4610`, `t_fact_ui` ; pour la V46.11 : `t_report` ; pour la V46.12 : `t_fields` (recensement des cases), `t_report2`. Ils remplacent `t_dys.py` et `t_ortho.py` des conversations précédentes pour la vérification « Mon confort + 4 aménagements ».

## V46.8 – L'épreuve du 12 janvier : remise par consigne de Marc, pas de frais de livraison ; pause ; propositions validées (14 décembre 2026)

**Demande de l'enseignant** (réponse au contrôle de la V46.7) : toutes les propositions sont validées ; l'élève doit pouvoir mettre son épreuve en pause ; l'épreuve contiendra une remise (voir « Décisions du 14 décembre 2026 »). Quatre précisions demandées et obtenues : remise par consigne de Marc, articles précis, taux 2 / 3 / 15 / 20 %, modèle de facture complet conservé.

### 1. Dossiers : générateur version 3 (`UQ2_GEN = 3`)
- **Consigne de Marc** : `s.boss = {t:'remise', pct, codes}` ; `codes = null` : sur l'ensemble de la commande ; sinon 1 ou 2 articles précis. 9 dossiers sur 10 (hors C03) ont une consigne ; taux tirés dans `[2,3,15,20,2,3,15,20,5,10]`. **C03 (Sainte-Marie)** n'a jamais de consigne : seule la règle de sa fiche (5 % dès 250 € HTVA) s'applique.
- Un **article remisé** reste sur le bon de commande avec son code et son prix : pas d'écart « supprimé », « remplacé » ni « prix différent » sur lui (`noEc`). Un écart de prix ne donne jamais le prix « remise déduite ».
- **Frais de livraison** : une commande à livrer est portée au-dessus de 205 € HTVA de marchandises (150 € après une remise de 20 %) ; `sous` passe de 50 % à 12 %. Le retrait reste à 15-20 % des dossiers.
- `s.ft = {port, rem, rk, rp}` (frais de livraison quelque part ; remise sur les 3 documents ; forme `all` / `art` / `fiche` / `none` ; taux), repris par `uq2Feat` et filtré par `uq2FitsCfg`.
- **Le code change de sens** : un code UQ2-XXXX ou un code de copie donne un autre dossier qu'avec la V46.7. Les dossiers papier imprimés avant la V46.8 ne correspondent plus à « Saisir une copie papier » : les réimprimer. Les travaux en cours et l'historique gardent leur dossier (vérifié : 2 994 dossiers de la version 2 identiques entre la V46.7 et la V46.8).

### 2. Moteur, documents, correction
- `compute` : `opts.extraCodes` (remise sur certains codes seulement) ; `solve` le lit dans `s.boss`. Helpers : `uq2Boss`, `uq2RateOf` (taux attendu d'une ligne, utilisé par `uqCalc` et `uq2QCells` pour la règle de l'erreur non reportée), `pctS` (« 15 » au lieu de « 15,00 »), `uq2Des`, `uq2RemScope`, `uq2PctSaid`.
- **Documents** : `uq2ConsDoc` (post-it « 📌 Consigne de Marc Dupont », écriture droite, posé **au-dessus** de la demande de prix ; il rappelle l'accord écrit de M. François, CGV art. 1) ; `uq2DemDoc` = consigne + `uq2DemDoc0`. Le devis et la commande confirmée rappellent la remise (`uq2RemLine`) : une enveloppe 2 ou 3 faite seule reste compréhensible. La consigne figure dans le dossier papier.
- **Fiche client, case « Remise »** (indicateur 5) : avec une consigne, « aucune » (ce que dit la fiche P6) **ou** le taux de la consigne sont acceptés ; un autre taux est refusé. Petit texte d'aide sous la case.
- Explications de Marc (`uq2CalcTxt('rem')`), pistes des cases « réduction (%) », « remise (%) », « remises accordées », corrigé, questions d'oral (`ORAL` : cases `rp`, `re`, `trem`) adaptés à la consigne. Les deux méthodes de calcul restent acceptées (remise ligne par ligne, ou en une fois sur le total des lignes concernées).
- **Copies du stagiaire** : `cpQuoteCells` et `cpFactCells` calculent avec la remise ; `simple` ne demande plus « sans remise » ; nouvelles erreurs : remise oubliée sur une ligne, remise mise sur une ligne qui n'y a pas droit (devis, commande recalculée, facture).
- Message à Marc : le « pu » de « Dupont » faisait toujours compter un écart de prix comme « nommé » ; corrigé.

### 3. Réglages du professeur (Paramètres UQ2)
- Bloc « 💶 Remise et frais de livraison » : `rem` (toujours une remise, vrai), `remT` (taux de la consigne : 2, 3, 15, 20), `remK` (ensemble de la commande, articles précis), `port` (frais de livraison possibles, faux). « Valeurs par défaut » rétablit ces choix. Les réglages restent enregistrés sur l'appareil du professeur ; les élèves ont les valeurs par défaut.
- Pour ne jamais tirer Sainte-Marie (remise de la fiche) : décocher C03 dans les clients.

### 4. Pause (`uq2PauseNow`, `uq2PzStart`, `uq2PzEnd`, `uq2PzHb`, `uq2PzShift`)
- Bouton « ⏸ Pause » dans la barre (examen blanc et enveloppe d'entraînement ; pas en mode Accompagné, sans chronomètre). Écran de pause : documents et copie cachés, « ▶ Reprendre l'épreuve ».
- **Quitter l'écran de travail met aussi en pause** : bouton Menu (`uq2Leave`), fermeture ou rechargement de la page (`pagehide`). **Veille de l'ordinateur** : battement `cur.hb` toutes les 10 secondes ; plus de battement depuis 2 minutes = pause automatique.
- Reprendre décale `t0`, `et[*]` et `sub[*]` de la durée de la pause : le temps de pause n'est jamais compté ; les heures limites se décalent d'autant. La remise automatique ne se produit plus que si l'heure limite passe **pendant que l'élève travaille**.
- Les pauses d'une minute ou plus sont comptées (`cur.pzn`, `cur.pzd`, puis `h.pz = {n, ms}`) : affichées dans le résultat, dans le détail de l'élève et dans l'export.
- `UQ2_SKEW` (horloge décalée pour les tests) est vu comme une veille : pour simuler le temps qui passe pendant le travail, reculer `t0`, `et`, `sub` dans l'état.

### 5. Autres propositions réalisées
- **Tableau de classe** : colonnes « ✉️ Enveloppes d'entraînement » (nombre, par enveloppe, dernière : points acquis) et « 🕵️ Copies contrôlées » (nombre, points) ; alerte « aucun travail terminé » seulement si rien n'est fait ; détail et export complétés ; colonne ⭐ retirée.
- **Barre de travail compacte quand le texte est agrandi** (`.cf-zoom`) : à 135 % avec toutes les options de confort, 1366 × 768 : barre 182 → 111 px, zone de travail 238 → 282 px aux étapes 2, 3 et 6, 452 → 528 px à l'étape 1.
- **« Où j'en suis »** (`indStrip`) : total « x points sur 12 », regroupé par enveloppe (« ✉️ 1 · Le devis … 3 / 5 »), plus de codes de compétence.
- **Message de Marc après le retour** : adapté au résultat « après l'oral ».
- **Repère de la ligne en cours** : la ligne du tableau où l'on écrit est surlignée (`tr:focus-within`).
- **Nettoyage** : « Étoiles Papyrus 0 / 0 » retiré du panneau professeur en mode papier ; « 3/4 – exigé : 3 » ; zoom par pincement rendu sur Android (`maximum-scale` gardé sur iPhone et iPad, où il évite seulement le zoom automatique sur les cases) ; renvoi mort « farde → Réglementation » retiré du pied de page ; « ⏸ » en forme emoji.
- **Non réalisé** : hébergement en https pour tablettes et téléphones (dépend de l'école).

### Tests sur le fichier V46.8 final (14 décembre 2026, Chrome sans écran)
- Correctif : 77 remplacements exacts, 190 lignes modifiées, 770 158 octets ; syntaxe des 4 scripts vérifiée.
- **Moteur** (réglages par défaut, 300 + 400 + 300 dossiers) : copie modèle 12/12, copie vide 0/12, aucune case juste signalée fausse, recalcul indépendant au centime sans écart (remise de chaque ligne et les deux méthodes comprises), règles de l'épreuve respectées dans tous les dossiers (aucun frais de livraison, une remise sur le devis, la commande et la facture, 4 articles, 6 lignes de contrôle à l'examen, taux 2 / 3 / 15 / 20, article remisé intact sur le bon de commande), consigne présente et taux affichés sur les documents. Sur 400 dossiers : remise sur l'ensemble 190, sur articles précis 202, fiche Sainte-Marie 8 ; tirage d'un dossier : 15 ms (médiane), 80 ms au plus.
- Mode à menus (non papier) : 200 dossiers, copie modèle 12/12.
- Réponses fausses : 22 900 soumises sur 300 dossiers, 26 acceptées, toutes légitimes après examen (total TVAC de l'autre méthode de calcul de la remise : 116 cas sur 116 vérifiés ; coïncidences de dates).
- **Copies** : 1 080 copies construites, aucun échec ; erreurs de remise présentes aux documents 2, 3 et 6 ; la correction juste est acceptée, la valeur du stagiaire refusée.
- **Pause** : 15 vérifications sur 15 (bouton, menu, fermeture de la page, veille de 3 heures, heure limite dépassée en travaillant, pauses notées, entraînement).
- **Parcours** : accueil, 3 enveloppes, retour avec Marc, examen blanc complet, copies et duo, sauvegarde et reprise, espace professeur (réglages, tableau de classe, dossier papier de 18 pages avec la consigne), calculatrice, 100 / 120 / 135 %, Mon confort au maximum avec les 4 aménagements, 7 tailles d'écran, modes Par enveloppe et Accompagné avec un dossier à remise. Aucune erreur JavaScript.
- **Continuité** : une enveloppe commencée avec la V46.7 se reprend et se remet dans la V46.8.

### Limites
- Essais dans Chrome uniquement, comme pour la V46.7 : pas Firefox, Safari, Edge, ni tablette, téléphone, vrais élèves, voix, imprimante, vrai code professeur.
- La V46.8 change beaucoup plus de choses que la V46.7 (générateur, correction, chronomètre) la veille de la distribution : la V46.7 reste la version de repli.
- Le texte exact de la consigne (« Remise accordée à ce client : 15 % sur l'article 201 (…) uniquement. M. François a donné son accord écrit (CGV, art. 1). ») est une rédaction de l'application : à rapprocher de la formulation de l'épreuve réelle.
- Case « Remise » de la fiche client : « aucune » et le taux de la consigne sont tous deux acceptés ; à trancher si la fiche de lecture de l'épreuve prévoit une case distincte pour la consigne.
- Sainte-Marie (C03) : environ 2 % des dossiers, avec la remise de sa fiche et sans consigne.
- À 135 % avec toutes les options de confort, la zone de travail reste basse (282 px) aux étapes 2, 3 et 6.
- Coïncidence rare dans le message à Marc : un code d'article contenu dans une date (« 202 » dans « 2027 ») avec des quantités égales à des jours.

## V46.7 – Contrôle complet avant la distribution aux élèves (14 décembre 2026)

**Demande de l'enseignant** : vérifier que l'application fonctionne parfaitement avant de donner `index.html` aux élèves de 5e EQ Technicien(ne) de bureau le 15 décembre 2026, et proposer des améliorations. Public : élèves peu motivés, peu habitués à l'ordinateur, certains avec PIA, troubles dys et TDA/H. L'enseignant est responsable de l'épreuve écrite « cours commerciaux » (12 janvier 2027) et de l'oral qui s'y rapporte.

**Méthode** : lecture complète de `index.html` (5 290 lignes) et du cahier des charges officiel ; essais dans Chrome (sans écran, 1366 × 768 sauf mention) avec de vraies frappes et de vrais clics ; recalcul indépendant de tous les montants au centime. Les suites `t_*.py` des versions précédentes n'étaient pas disponibles dans cette conversation : de nouveaux scripts ont été écrits. La V46.7 ne contient **que des corrections de défauts prouvés** ; rien n'est ajouté (décision « ne rien ajouter avant l'essai en classe » respectée). La V46.6 n'a pas été modifiée.

### Ce qui était juste dans la V46.6 (vérifié, non modifié)
- Grille officielle : les 12 indicateurs, les tâches et les critères de `UQ2_IND` sont identiques au cahier des charges ; enveloppes de 70 / 110 / 150 minutes ; règle « 2 indicateurs sur 3 » ; erreur non reportée ; à l'oral, un indicateur passe de NA à A si l'élève repère, corrige et justifie.
- 400 dossiers tirés comme pour un élève (`uq2Pick`, moitié en conditions d'examen) : copie modèle 12/12, copie vide 0/12, aucune case juste signalée fausse, aucun écart avec le recalcul indépendant, aucune date un week-end ou un jour férié, documents cohérents entre eux. Toujours 4 articles, jamais de TVA à 6 %, toujours 6 lignes de contrôle à l'examen.
- Parcours complets sans erreur JavaScript : accueil, 3 enveloppes, retour avec Marc en 3 temps, examen blanc (règles, reprise après fermeture de l'onglet, enveloppe verrouillée, remise automatique à l'heure limite, abandon), « Contrôler une copie » (1 080 copies construites, 3 jouées, duo), sauvegarde → effacement → reprise, espace professeur, tableau de classe, export, dossier papier et corrigé (PDF de 18 pages).
- Fichier autonome : aucune ressource en ligne, fonctionne hors connexion par double-clic.

### Défauts trouvés dans la V46.6 et corrigés dans la V46.7
1. **Calculatrice du bouton rond 🧮 inutilisable** : elle s'ouvrait et se refermait dans le même clic (le clic remontait jusqu'au gestionnaire « clic en dehors »). Vérifié avec de vrais clics : jamais visible. Correction : `event.stopPropagation()` sur le bouton, drapeau `CALC.free` (la calculatrice libre reste ouverte pendant qu'on écrit dans une case), 2e clic sur 🧮, ✕ ou Échap pour la fermer, déplaçable par sa barre de titre, placée à gauche du bouton rond (qui reste cliquable), position corrigée quand le texte est agrandi. `.spr` : 64 px de marge en bas pour que rien ne reste caché derrière le bouton.
2. **Réponses justes comptées fausses** (panneau de variantes sur 300 dossiers). Désormais acceptées :
   - conditions de paiement : « 30 jours fin du mois », « 30 j fin de mois », « fin de mois 30 jours », « 30 jours date de la facture », « 30 jours après la date de facture », « comptant », « au comptant » (`uq2CondOk`) ; toujours refusés : « 30 jours » seul, « 60 jours fin de mois », « 30 jours FDM », l'autre condition ;
   - statut TVA et conditions : la tolérance orthographique s'applique maintenant aussi à la fiche client (`uqvN`) : « non assujeti », « asujetti » ; « pas assujetti » n'est plus accepté pour un client assujetti (il l'était) ;
   - remise : « rien », « / », « — », « nulle », « pas de remise (fiche C09) » (`uq2RemNone`) ; pour C03, « 10 % dès 250 € » n'est plus accepté (le 5 de 250 suffisait) ;
   - client : « HEH », « Haute École en Hainaut », « Université de Mons », nom long de C07 (alias) ; « ICES Quaregnon » n'est plus accepté pour C02 ;
   - classement : « commande clients en cours », « commande en cours » (singulier) ;
   - écarts décrits par leurs valeurs, sans mot-clé : « 5 → 4 », « passe de 5 à 4 », « 5,31 € au lieu de 5,90 € », « le 18/12/2026 », « n'est plus commandé », « plus dans la commande » (`uq2EcSaid`, dans le tableau de contrôle, dans `uq2Cells` et dans le message à Marc) ;
   - échéance : « 20 janvier 2027 », « le 20/01/2027 », « 20/01/2027. », « 20 / 01 / 2027 » (`parseDLoose`) ; « jj/mm » sans année reste refusé ;
   - montants : « 318,71 euros » (`parseMoney`) ;
   - question du client : « combien coûte la livraison ? », « la livraison est-elle payante ? », « en combien de temps on peut livrer », « la durée du devis » (`QRE`) ;
   - retrait : « le client vient chercher la marchandise », « il passe la prendre » (`UQ2_RETR`) ; pour une livraison, « retrait » ou « le client vient chercher » ne sont plus acceptés comme lieu (ils l'étaient dans 252 dossiers sur 300).
   - Contre-épreuve : 22 800 réponses fausses soumises sur 300 dossiers. V46.6 : 672 acceptées à tort. V46.7 : 3, toutes légitimes après examen (total TVAC de l'autre méthode d'arrondi pour C03 ; date qui se trouve être celle de l'écart).
3. **Corrigé faux dans 0,7 % des dossiers** (22 sur 3 000) : « quantité modifiée » puis « article supprimé » ou « article remplacé » pouvaient tomber sur le même article. Le corrigé attendait « quantité modifiée (2 → 4) » pour un article qui n'était plus sur le bon de commande ; l'élève qui écrivait « article supprimé » avait faux. Correction dans `uq2GenOnce` : un seul écart par article (l'écart de quantité est retiré ; pour un article remplacé, le bon de commande reprend la quantité du devis). Aucun tirage au sort ajouté et `UQ2_GEN` reste à 2 : sur 2 992 codes comparés, 2 968 donnent le même dossier (177 ne diffèrent que par le libellé de l'article 111), 24 (0,8 %) sont modifiés. **Si des dossiers papier ont été imprimés avec la V46.6**, vérifier dans leur corrigé qu'aucun article n'apparaît dans deux écarts ; sinon réimprimer ce dossier avec la V46.7.
4. **Texte agrandi (Mon confort 120 % et 135 %)** : le bas de la farde flottante sortait de l'écran (42 px à 120 %, 143 px à 135 % : la fin du texte était inaccessible). Même défaut possible pour « Ma copie / Le corrigé » et « Ouvrir à part ». Correction : tailles divisées par `var(--z)` (`.drawer.ffloat`, `.viewer`) et par le zoom dans `dwOpen`.
5. **« N » rouge après le retour avec Marc sur une seule enveloppe** : la colonne « Comp. acquise » appliquait la règle « 2 sur 3 » à une enveloppe qui ne contient qu'un indicateur de la compétence. Correction dans `uq2Result` : la décision par compétence « après l'oral » n'est affichée que pour l'examen blanc complet (« — » sinon, comme avant l'oral).
6. **Remise du client C03** (1,1 % des dossiers) : « total après réduction » pouvait différer d'un centime de « total − réduction » (369 lignes sur 150 dossiers) et la phrase de Marc « Remise = brut × 5 % = … » était fausse d'un centime dans 64 documents sur 121. Correction : `r.netB = r2(r.gross - r.remB)` dans `compute` ; phrase adaptée quand la remise par ligne diffère de la remise sur le total (les deux réponses restent acceptées). L'élève n'était pas pénalisé.
7. **Libellé ambigu de l'article 111** (6 % des dossiers) : « cahiers à spirale petit format quadrillés » correspond à deux articles du catalogue (111 et 115). Nouveau libellé : « cahiers à spirale petit format (16,5 x 21) quadrillés ».
8. **Dernières frappes perdues** si l'onglet était fermé ou rechargé moins de 0,3 seconde après la frappe. Correction : `uq2SaveNow` et `uq2Flush` sur `pagehide` et `visibilitychange`.
9. **Anciens Safari (iPad ou iPhone avant iOS 16.4)** : l'expression `(?<!…)` de `GL_RE` arrêtait tout le script. Correction : `try/catch` ; sans cette fonction, le glossaire est désactivé mais l'application démarre. Vérifié par simulation seulement, pas sur un vrai appareil.
10. Titre de l'onglet : « (V45) » retiré ; sous-titre « V46.7 ».

### Tests sur le fichier V46.7 final (14 décembre 2026)
- Correctif : 36 remplacements exacts (chacun trouvé une seule fois), 87 lignes modifiées, 748 671 octets ; syntaxe des 3 scripts vérifiée.
- Moteur : 600 puis 400 dossiers, aucun échec (copie modèle, copie vide, cases, recalcul, dates, documents). Remise C03 : 150 dossiers, aucune incohérence. Écarts : 3 000 dossiers, aucun article avec deux écarts.
- Interface : 3 enveloppes au clavier (de 4 à 97 cases par étape), retour avec Marc, examen blanc complet (réponses gardées même après un rechargement immédiat), copies et duo, sauvegarde et reprise, espace professeur, calculatrice (ouvrir, écrire dans une case, déplacer, fermer), farde à 100 / 120 / 135 %, Mon confort au maximum avec les 4 aménagements (93 / 147 / 200 minutes), 7 tailles d'écran de 1920 à 390 px. Aucune erreur JavaScript.
- Continuité : une enveloppe commencée avec la V46.6 se reprend et se remet dans la V46.7 (26 réponses retrouvées) ; « Revoir » fonctionne sur un travail fait avec la V46.6.

### Limites
- Essais dans Chrome uniquement. **Non testé** : Firefox, Safari, Edge, une vraie tablette, un vrai téléphone, de vrais élèves, la voix (lecture à voix haute), l'impression sur une vraie imprimante, le vrai code professeur (contourné pour les essais).
- Navigateur à jour nécessaire : le CSS utilise `:has()` et `@container` (Chrome et Edge 105, Firefox 121, Safari 16) ; le réglage de taille du texte utilise `zoom` (Firefox 126). Sur un navigateur plus ancien, l'application fonctionne avec une mise en page dégradée.
- Sur téléphone, les enveloppes ne sont pas utilisables (le tableau du devis dépasse de 440 px) ; « Contrôler une copie » reste lisible.
- Le contenu juridique et commercial de la farde (`REG`, taux, mentions) n'a pas été revérifié.
- Tolérances laissées telles quelles : l'auteur de la demande est accepté avec la fonction seule ; la personne de contact est acceptée comme « client » quand elle porte le nom de l'entreprise ; pour une livraison, tout lieu d'au moins 3 lettres qui n'évoque pas le retrait est accepté.
- La liste nominative du document officiel n'a été reprise nulle part.

### Propositions (validées le 14 décembre 2026 ; réalisées dans la V46.8, sauf la n° 8)
1. **Tableau de classe** : un élève qui a fait une enveloppe d'entraînement et une copie apparaît avec « 0 passée(s) » et « ⚠ aucune épreuve terminée ». Ajouter une colonne « enveloppes d'entraînement » et une colonne « copies contrôlées ».
2. **Barre de travail plus compacte quand le texte est agrandi** : à 135 % avec toutes les options de confort sur un écran de 1366 × 768, la barre fait 182 px et la zone de travail 238 px aux étapes 2, 3 et 6.
3. **Pause de l'examen blanc** : l'horloge continue quand l'élève ferme l'ordinateur ; l'enveloppe est remise automatiquement à l'heure limite. Prévoir une pause accordée par le professeur (code), ou annoncer clairement la règle.
4. **Remise** : presque jamais travaillée (1,1 % des dossiers, client C03 seulement). Si l'épreuve du 12 janvier peut en contenir une, ajouter un réglage professeur « remise plus fréquente ».
5. **« Où j'en suis »** : remplacer les codes (3.1.1, 5.2.1…) par des mots simples et montrer une progression sur 12.
6. **Message de Marc après le retour** : l'adapter au résultat « après l'oral ».
7. **Restes à nettoyer** : « Étoiles Papyrus : 0 / 0 » dans le panneau professeur ; « (3/4 (exigé : 3)) » ; `maximum-scale=1.0` qui bloque le zoom par pincement sur tablette.
8. **Tablettes et téléphones** : héberger le fichier en https (ouvrir un fichier .html local y est incertain).
9. **Charge de l'étape 2** (97 cases sur un écran) : conforme à l'épreuve papier, donc à garder ; pour les élèves avec TDA/H, envisager un repère « ligne en cours » dans le grand tableau.

## V46.6 – Documents à gauche, travail à droite à toutes les étapes (9 décembre 2026)

**Retour de l'enseignant après essai** : aux enveloppes 1 et 3 l'écran est divisé gauche / droite, à l'enveloppe 2 haut / bas ; il préfère gauche / droite partout.

**Cause** : depuis la V46.3, les étapes 2 et 3 (grand tableau à 11 colonnes du devis et de la commande recalculée, 965 px au minimum) mettaient les documents au-dessus, parce qu'à 1366 px le volet des documents tombait à 321 px.

### Ce qui change
- **Disposition par défaut** (`splitApply`, `splitRoom`) : côte à côte à toutes les étapes dès que les documents peuvent garder 34 % de la largeur (`SPLIT_MIN`). Les documents ne passent au-dessus que si la place manque : fenêtre de moins de 1 280 px environ pour l'étape 2 (1 220 px pour l'étape 3, 1 180 px pour l'étape 6), texte agrandi à 135 % sur un écran de 1366 px, écran de 1024 px. Cette règle vaut aussi pour l'étape 6 (facture), qui restait côte à côte avec 235 px de documents à 135 %.
- **Tableau resserré** (classe `.tight` sur `#split`, posée par `splitTight` quand le volet de travail fait moins de `SPLIT_NEED` = 992 px) : marges et cases plus étroites, exemples d'en-tête sur deux lignes, `min-width` du tableau levé. Largeur minimale du volet de travail : `SPLIT_TIGHT = {2:806, 3:768}`. Même traitement pour les documents en lecture seule (copie du stagiaire) : `.uqro` plus étroits.
- **Taille de départ** (`splitDef`) : si le tableau confortable tient, comme avant (jusqu'à 44 % pour les documents) ; sinon tableau resserré et documents à 36 % (34 % au minimum). À 1366 px : documents 480 px, travail 838 px. À 1920 px : 830 / 1 042 px, tableau de taille normale.
- **La largeur change sans changer d'étape** (fenêtre redimensionnée, « Mon confort ») : `splitFit` compare la largeur à `SPLIT.w0` et rappelle `splitApply` ; sinon il vérifie seulement le resserrage. `splitApply` n'est jamais rappelé pendant qu'on glisse la barre (`body.spdrag`), ni en boucle (le texte du bouton n'est réécrit que s'il change).
- Le bouton de la barre (changer la disposition) et le choix de l'élève restent prioritaires (`papyrus_split`, clés `ow` / `on`).
- Tableau de contrôle de l'étape 3 : la colonne « Si écart : précise-le » garde 34 % de la largeur en mode resserré.
- Lecture seule : une longue addition (« 18,81+30,21+112,86+… ») peut passer à la ligne après un « + » (`<wbr>` dans `UI`), sinon elle élargissait le tableau de la copie.
- Le conseil « ↔ Le tableau est plus large que l'écran » suit maintenant la largeur réelle (`markScroll` appelé après chaque changement de disposition).

### Défaut trouvé pendant les tests et corrigé : « Contrôler une copie » ignorait les réglages du professeur
- `cpBuild` tirait un dossier avec `uq2Gen(uq2RandCode())`, sans passer par `uq2FitsCfg`. Mesure sur 400 copies avec les réglages par défaut (4 articles, pas de TVA à 6 %) : 200 seulement respectaient les réglages ; 2 à 6 articles (39, 50, 209, 58, 44 copies) ; 18 copies avec de la TVA à 6 %.
- Correction : quand le dossier est tiré au sort, `cpBuild` écarte ceux qui ne respectent pas `uq2Cfg()` (120 essais au lieu de 40). Après correction : 400 copies sur 400 à 4 articles, aucune à 6 %. Un code de copie donné par le professeur (`dcode`) reste accepté tel quel.
- Même leçon que pour l'audit de la V46.4 : toujours mesurer ce que l'élève reçoit avec les réglages du professeur.

### Tests (9 décembre 2026)
- `t_v466.py` : 21/21. 1366 × 768 : six étapes côte à côte, aucun débordement, aucune page qui défile ; 30 dossiers tirés au sort aux étapes 2 et 3 ; montants visibles en entier, aucune case de moins de 36 px ; saisie enregistrée ; barre (clavier, double-clic, glisser pendant 2 s malgré le chronomètre, bouton de disposition, choix gardé) ; 135 % ; 1920, 1536, 1280, 1024 px ; fenêtre élargie en cours d'étape ; copie du stagiaire (documents 2 et 3).
- `t_split.py` adapté (deux attentes : étapes 2 et 3 côte à côte, copie du document 3 côte à côte) : 25/25.
- Toutes les autres suites repassent sur le fichier final : `t_v465` 19/19, `t_oral` 22/22, `t_conf` 18/18, `t_dys` 25/25, `t_home` 28/28, `t_ui` 30/30, `t_copie_ui` 18/18, `t_reg` 11/11, `t_paper`, `t_env`, `t_copie`, `t_print`, `t_ortho`. Aucune erreur JavaScript.

### Limites
- À 1366 px, les cases du grand tableau sont plus étroites qu'avant : une désignation longue ou une longue addition n'est pas visible en entier dans sa case (elle défile dans la case). Les quantités, prix et montants le sont.
- Avec « grands boutons » (Mon confort) sans agrandir le texte, le tableau resserré reste lisible mais les cases sont serrées ; l'élève peut remettre les documents au-dessus avec le bouton de la barre.
- Non testé avec de vrais élèves, sur une vraie tablette, ni dans Safari ou Firefox.

## V46.5 – Trois idées reprises des exercices de 2021 (9 décembre 2026)

**Demande de l'enseignant** : il a joint trois exercices de 2021 sur le cycle d'achat (distributeur de boissons, dix ordinateurs pour PapYrus, T-shirts du voyage de classe) et demandé s'il y avait de bonnes idées à reprendre pour l'application. Réponse : trois, toutes dans le cycle de vente et dans la grille. Il a validé (« Je valide ton analyse. Go »). Tout le reste des exercices est déjà dans l'application (documents sous des présentations différentes, document à compléter, comparaison de trois documents, franco) ou hors grille UQ2 (rédaction libre, choix d'un fournisseur, réclamation).

### 1. La ligne du temps dans la réponse de Marc (`oralTL`, `tlHtml`)
- Trois cas, selon la case de l'erreur :
  - `e1.dval` (validité de l'offre) : date du devis → + 30 jours calendrier → offre valable jusqu'au… (dates du dossier) ;
  - `e1.ddel` (délai de livraison) : un exemple fixe, « commande reçue un jeudi » → vendredi = jour 1 → samedi et dimanche, on ne compte pas → lundi = jour 2 : livraison ;
  - `e3.ech` (échéance) : « 30 jours fin de mois » → date de la facture → dernier jour du mois → + 30 jours → échéance ; « 30 jours date de facture » → date de la facture → + 30 jours → échéance ; **paiement comptant : pas de ligne du temps**.
- Les dates viennent des mêmes fonctions que le correcteur (`x.validite`, `x.echeance`, `endMonth`) : la ligne du temps ne peut pas contredire la correction.
- Elle s'affiche seulement après « Voir la réponse de Marc » : dans le retour avec Marc (examen blanc : uniquement l'échéance, car la validité et le délai sont hors grille), dans « Contrôler une copie » et dans le duo « Je joue Marc » (les trois).
- Mise en page : verticale par défaut ; horizontale quand la réponse de Marc est assez large (`@container`, un seuil par type : 430, 510, 690, 570 px, mesurés avec la police adaptée + 12 %). Largeur maximale 760 px. Sur un écran 1366 px, elle est verticale dans le retour avec Marc et horizontale dans la copie du stagiaire.

### 2. « De quel document s'agit-il ? À quoi sert-il ? » (`ORAL_DOCQ`, `ORAL_LEAD`)
- Une formulation de plus dans la banque, pour cinq documents : demande de prix (`e1.obj`), devis (`e1.ttc`), bon de commande (`e2.st…`), bon de livraison (`e3.qf…`, `e3.ql…`), facture (`e3.ttc`).
- La question dit quel document regarder (« Regarde le document que le client a envoyé après le devis. De quel document s'agit-il ? À quoi sert-il ? »).
- La réponse de Marc commence par la réponse directe (`Q.lead`, classe `.orlead`), puis « Pour cette case : » et l'explication habituelle, puis la définition du glossaire de la farde (`ORAL_DEF` : `dev`, `bc`, `bl`, `fac`, `b31`). Les définitions reprennent les mots de la farde (glossaire 8.1, checklist B3) ; rien n'est inventé.
- Fréquence : une formulation sur deux ou sur trois selon la case ; jamais deux fois pour le même document dans un même retour.

### 3. La réserve du bon de livraison (`oralRes`, `ORAL_RESQ`)
- Quand l'erreur porte sur la ligne de la réserve (`e3.qf…`, `e3.q…`, `e3.ql…`, `e3.qc…`), Marc demande toujours : « Le client a signé le bon de livraison « sous réserve ». Que veut dire ceci ? Que factures-tu sur cette ligne ? » ou « Regarde ce que le client a écrit sur le bon de livraison. Comment dois-tu réagir ? Que factures-tu sur cette ligne ? ».
- Réponse de Marc : le sens de « sous réserve », la réserve du dossier citée entre guillemets, « tu dois lire cette réserve avant de facturer », puis l'explication de la case (règle des trois documents, quantité à facturer) et la CGV, article 5 (`a5r`).
- Environ 60 % des dossiers ont une réserve (manquant, abîmé, erreur d'article) : c'était déjà le cas, seule la question est nouvelle.

### Ajouts liés
- **Pas deux fois la même question** dans un même retour quand une autre formulation existe : `oralQ(key, s, code, seen)` et `oralQAll(P, s, code)` (retour avec Marc : `ctx.QM` ; copie : `cpQs()`). Si toutes les formulations ont déjà servi, Marc répète une question ordinaire, jamais une question « document ».
- Nouvelle formulation pour la quantité à facturer : « Quelle quantité factures-tu sur cette ligne ? Quels documents regardes-tu pour le savoir ? ».
- **Piste inexacte corrigée** (écran complet du professeur et copies) : « 30 jours date de facture → même jour, un mois plus tard » contredisait la farde et le correcteur (+ 30 jours). Nouveau texte : « facture du 10 mars + 30 jours = 9 avril ».
- `.orex>div{flex:1;min-width:0}` : la colonne de texte de la réponse de Marc prend toute la largeur (nécessaire pour mesurer la place de la ligne du temps).

### Tests (9 décembre 2026)
- `t_v465.py` : 19/19. 400 dossiers où tout est faux (15 345 erreurs) : chaque erreur a sa question ; les 5 questions « document » existent, jamais en double ; une question « sous réserve » par dossier avec réserve, sur la bonne ligne, avec le texte de la réserve ; dates de la ligne du temps identiques à celles du correcteur ; aucune ligne du temps pour le comptant. Interface : retour avec Marc (échéance fin de mois, réserve), copie du stagiaire, duo, texte à 135 % avec police adaptée, téléphone 390 px : aucun débordement.
- Toutes les autres suites repassent : `t_oral` 22/22, `t_conf` 18/18, `t_split` 25/25, `t_dys` 25/25, `t_home` 28/28, `t_ui` 30/30, `t_copie_ui` 18/18, `t_reg` 11/11, `t_paper` (300 dossiers 12/12), `t_env`, `t_copie`, `t_print`, `t_ortho` (0 réponse fausse acceptée). Aucune erreur JavaScript.

### Limites
- Rien n'est testé avec de vrais élèves, ni sur une vraie tablette, ni dans Safari ou Firefox. La lecture à voix haute de la ligne du temps n'a pas été écoutée (le texte lu est correct : un élément par ligne).
- La mise en page horizontale demande un navigateur récent (Chrome 105, Safari 16, Firefox 110) ; sinon la ligne du temps reste verticale, ce qui est lisible.
- La police Verdana n'était pas installée sur la machine de test : largeurs mesurées avec une police de remplacement, d'où la marge de 12 % et `overflow-x:auto` en dernier recours.
- Marc ne questionne que sur les erreurs : un élève sans erreur sur un document ne reçoit pas la question « De quel document s'agit-il ? ». La question de savoir si l'enseignant interroge aussi sur les réponses justes reste sans réponse.

### Les exercices de 2021 (pour mémoire)
- Trois versions d'un même fil : besoin et critères, demandes d'offre, trois offres, tableau de comparaison, choix justifié, bon de commande, réception, brouillon de facture, facture erronée, réclamation, note de crédit.
- Points forts : une vraie décision avec des critères mesurables, le réflexe « prévoir puis comparer », la boucle erreur → réclamation → note de crédit, la réception concrète, la ligne du temps.
- Limites par rapport à l'UQ2 : beaucoup d'écriture libre, pas de farde, toute la suite dépend du fournisseur choisi, critères larges.
- Incohérences à vérifier avant de les réutiliser : note d'envoi « installation offerte » alors que la commande la facture 150 € (PapYrus) ; n° de TVA de Papyrus à la place de celui du fournisseur sur le brouillon de facture (PapYrus) ; note de crédit qui cite une note d'envoi du 02/02 pour une livraison du 02/03 (distributeur) ; nom d'un fournisseur écrit de trois façons (T-shirts).

## V46.4 – Mise en conformité avec le cahier des charges (9 décembre 2026)

**Question de l'enseignant** : l'épreuve blanche correspond-elle à 100 % au cahier des charges et à la grille (épreuve écrite et épreuve orale de cours commerciaux), à l'exception du fait qu'elle est informatique ? Réponse : non ; audit ci-dessous, puis trois corrections validées par l'enseignant.

### Audit (examen blanc et retour avec Marc, comparés au fichier du cahier des charges)
**Conforme** : scénario et six tâches ; trois enveloppes, mêmes productions, remise au plus tard à 70 / 110 / 150 minutes (remise automatique), sans retour en arrière, chaque enveloppe repart d'un document correct ; les 12 indicateurs, numéros de tâche et critères de la grille mot pour mot (`UQ2_IND`) ; 2 indicateurs sur 3 par compétence, décision après l'oral, un indicateur acquis le reste ; erreur non reportée entre enveloppes et calcul juste sur montant erroné compté ; client de la farde, jamais l'ICES ni un particulier ; farde et calculatrice seulement ; calculs détaillés demandés (ils ne comptent pas dans les indicateurs, comme dans la grille) ; i8 jugé sur « chaque écart repéré » par l'élève.

**Écarts constatés à l'oral** (corrigés en V46.4, sauf mention) :
1. Le détail (« Réponse attendue ») et le bouton « Le corrigé » étaient visibles **avant** le retour avec Marc.
2. Marc montrait la case fausse : l'élève ne « repérait » pas (le cahier des charges : « tu repères ce qui ne va pas, tu le corriges et tu expliques ta correction »).
3. Non corrigeable : la justification est auto-évaluée ; pas de limite de temps ni de jury (25 minutes pour trois épreuves) ; la farde est toujours ouverte (au vrai oral : fournie « au besoin »).

**Écarts constatés à l'écrit** :
- La remise n'est presque jamais à calculer (un seul client en a une ; 3 examens blancs sur 200). L'épreuve papier (Garage Lemaire) n'en a pas non plus.
- Champs hors grille demandés mais non comptés (code client ; numéro, validité, délai, conditions, signataire du devis ; forme du message) : ils correspondent au « devis complet » des productions attendues.
- Lignes de contrôle : 6, 7 ou 8 selon les écarts (un article ajouté ou remplacé ajoute une ligne), avec le seuil proportionnel (5/6, 6/7, 7/8). Corrigé en V46.4 pour les épreuves complètes.

**⚠ Erreur de l'audit transmis à l'enseignant, corrigée ensuite** : les chiffres « 2 à 6 articles », « seuils plus sévères sur les petits dossiers », « dossiers plus longs » et « deux taux de TVA dans 5 % des dossiers » venaient du générateur brut (`uq2Gen` sur des codes au hasard), pas de ce que l'application tire. Avec les réglages par défaut du professeur (`UQ2_DEF` : `nArt:'4'`, `tva6:false`), `uq2Pick` ne tire **que des dossiers à 4 articles, sans article à 6 %**. Ces quatre écarts n'existaient donc pas pour les élèves (sauf si le professeur change les réglages, ou dans « Contrôler une copie », qui tire des codes au hasard). Leçon : mesurer avec `uq2Pick(hist, uq2Cfg())`, jamais avec `uq2Gen(uq2RandCode())`.

### Les trois corrections
1. **Corrigé caché avant le retour** : `uq2Blind(h, nPts, OR)` — s'il reste des erreurs et que le retour n'est pas terminé (hors modes guidés de l'écran complet), l'écran de résultat montre la grille A / NA mais ni le détail ligne par ligne ni le bouton « Le corrigé » (`uq2ShowCopy(i, true)` est aussi bloqué, `UQ2_BLIND_I`). « Ma copie » reste disponible (sans correction). Tout s'affiche après le retour, ou tout de suite s'il n'y a aucune erreur. Pour voir le corrigé sans travailler, l'élève doit traverser le retour (deux confirmations).
2. **Retour avec Marc en trois temps** : `o.phase` 0 → 1 → 2.
   - **Temps 1 – Tu repères** (nouveau) : rien n'est entouré. Marc annonce le nombre d'erreurs à trouver, les onglets donnent le nombre par étape. L'élève clique sur les cases qu'il pense fausses (`uq2OralPick`, `o.sel[étape]`), au plus autant de cases que d'erreurs à l'étape. Marc ne dit pas si une case choisie est fausse. « J'ai repéré : Marc me montre » → `uq2OralSpotDone` calcule `o.spot[id]` (vrai / faux ; `null` si l'erreur n'a pas de case cliquable : non exigé).
   - **Temps 2 – Tu corriges** : comme avant, avec l'étiquette « repérée / pas repérée » sur chaque erreur ; les cases choisies à tort sont en gris.
   - **Temps 3 – Marc te questionne** : inchangé (V46.2).
   - `uq2OralEval` : une erreur compte « après l'oral » si elle est **repérée, corrigée et expliquée**. Les retours commencés avant la V46.4 (sans `o.spot`) et les modes guidés gardent l'ancien déroulement.
3. **Taille officielle pour une épreuve complète** : `uq2Std(s)` = 4 articles et 6 lignes de contrôle ; `uq2Pick` avec `cfg.std` pour `mode === 'exam'` et pour le dossier papier du professeur. **Conséquence** : dans un examen blanc, les écarts « article ajouté » et « article remplacé » n'apparaissent plus (ils ajoutent une 7e ligne) ; il reste quantité, prix, date de livraison, article supprimé. L'entraînement sur une enveloppe garde les six natures d'écart et 6 à 8 lignes. À annuler si l'enseignant préfère la variété : retirer `{std:true}` dans `uq2Start`.

### Tests (9 décembre 2026)
- `t_conf.py` : 18 vérifications sur 18 (120 épreuves complètes tirées, toutes à 4 articles et 6 lignes ; résultat sans détail ni corrigé avant le retour ; retour en trois temps avec une erreur volontairement non repérée ; affichage complet après le retour ; enveloppe sans erreur).
- Non-régression : `t_oral.py` 22/22, `t_ui.py` 30/30, `t_home.py` 28/28, `t_dys.py` 25/25, `t_split.py` 25/25, `t_copie_ui.py` 18/18, `t_reg.py` 11/11, `t_paper.py`, `t_env.py`, `t_copie.py`, `t_print.py`. Aucune erreur JavaScript.
- Non testé : avec des élèves.

## V46.3 – Deux volets : les documents restent sous les yeux (9 décembre 2026)

**Remarque de l'enseignant** : « lorsqu'il y a des documents à analyser, je n'arrête pas d'utiliser la souris ou les flèches pour monter et descendre entre les documents et les questions, c'est assez pénible » ; cela pourrait déstabiliser les élèves.

**Mesure avant (1366 × 768)** : étape 3 = 4,1 écrans de haut (documents 1 185 px au-dessus du travail), étape 6 = 3,3 écrans, étape 2 = 2,7 écrans ; étapes 1 et 4 côte à côte mais défilant ensemble. Le jour de l'épreuve, les documents et les feuilles sont posés côte à côte : ce défilement était une difficulté ajoutée par l'application.

### Ce qui change
- **Deux volets** (`#split`) : `#spl` = les documents, `#spr` = le travail (consigne, formulaire, boutons). Chaque volet a son propre défilement ; **la page ne défile plus** (hauteur des volets = ce qui reste de l'écran, `--sph`, calculée par `splitFit()` ; le pied de page et le fil d'Ariane sont masqués sur ces écrans).
- **Un document à la fois, avec des onglets** (`#sptabs`, `splitTab(i)`) : chaque onglet garde l'endroit où on l'a laissé (`SPLIT.sc`).
- **La feuille précédente de l'élève devient un document** (`uq2Mine`) : étape 2 → « 📝 Ta fiche de lecture » ; étape 6 → « 📝 Ton tableau des trois documents » (lecture seule ; mode « comme sur papier » seulement). Avant, il fallait revenir à l'étape précédente pour recopier ses codes et ses prix.
- **Disposition par étape** : côte à côte (documents à gauche) aux étapes 1, 4, 5, 6 ; **documents au-dessus** (`.split.tb`) aux étapes 2 et 3, parce que le tableau du devis et du recalcul demande 992 px (`SPLIT_NEED`). Le bouton de la barre centrale change la disposition (`splitSwap`) ; le choix est gardé.
- **Barre centrale** (`#spbar`, `splitBar`) : se glisse à la souris ou au doigt, flèches du clavier, double-clic = taille de départ. Tailles gardées dans `localStorage` (`papyrus_split` : `ln`/`lw` largeurs, `hn`/`hw` hauteurs, `on`/`ow` dispositions ; `n` = étapes normales, `w` = étapes du grand tableau).
- **Étapes de l'enveloppe dans la barre du haut** (`.sttabs`, `.sttab`) : la colonne de gauche (étapes, rappel des règles) a disparu ; le contenu utilise toute la largeur de la fenêtre.
- **Même mise en page pour « Contrôler une copie » et « Je joue Marc »** ; le panneau de correction reste collé en haut du volet de droite.
- **Écran étroit** (moins de 900 px utiles, zoom compris ; classe `.stack`) : les volets se remettent l'un sous l'autre, un document à la fois, et un bouton « 📄 Documents » (`#spdock`, `splitPeek`) reste visible en bas à gauche : il ouvre le document dans une fenêtre par-dessus le travail.
- Le bouton « 🔍 Agrandir » des documents s'appelle maintenant « 🗗 Ouvrir à part » (fenêtre déplaçable, pour garder deux documents visibles).
- Temps écoulé à l'entraînement : texte raccourci (« · le jour J : 40 min »).

### Non modifié
- Le retour avec Marc (copie à gauche, Marc collé à droite) : la page défile encore, mais Marc reste visible.
- Les écrans de résultat, « Mon suivi », l'accueil.

### Tests (9 décembre 2026)
- `t_split.py` : 25 vérifications sur 25, trois passages de suite (dossiers tirés au hasard) — la page ne défile plus à aucune étape ; aucun tableau ne déborde ; un seul document affiché ; la molette sur le travail ne déplace pas le document ; onglets et positions gardées ; barre centrale (souris, clavier, double-clic, mémoire) ; changement de disposition ; copie ; texte à 135 % ; tablette 820 px ; téléphone 390 px.
- Non-régression : `t_ui.py` 30/30 (les trois modes de l'écran complet), `t_reg.py` 11/11, `t_home.py` 28/28, `t_dys.py` 25/25, `t_oral.py` 21/21, `t_copie_ui.py` 18/18, `t_paper.py`, `t_env.py`, `t_copie.py`, `t_print.py`. Aucune erreur JavaScript.
- **Non testé** : écran tactile réel (la barre se glisse au doigt en théorie : événements `pointer`), Safari, Firefox (la règle CSS `:has()` demande Firefox 121 ou plus ; sans elle, le pied de page reste affiché et la page défile de quelques pixels) ; aucun élève.

### Limites connues
- Sur un écran de 768 px de haut, la disposition « documents au-dessus » laisse environ 190 px au document : il faut le faire défiler une fois jusqu'au tableau utile ; ensuite il ne bouge plus.
- Texte à 135 % avec grands boutons : les volets sont petits (545 px de haut en tout) ; l'élève doit régler la barre ou ouvrir le document à part.
- Dans « Contrôler une copie », documents 2 et 3 : le panneau de correction a son propre défilement quand plusieurs cases sont choisies.

## V46.2 – L'oral comme le professeur le mène ; tolérance orthographique pour tous (9 décembre 2026)

### 1. « Justifier » ne veut plus dire « choisir une partie de la farde »
Avant, dans « Contrôler une copie » et dans le retour avec Marc, l'élève justifiait en choisissant sa source dans un menu (« Où as-tu vérifié ? »). L'enseignant ne questionne pas ainsi. Désormais :
1. l'élève **repère** et **corrige** (inchangé) ;
2. **Marc pose une question par erreur**, dans le style du professeur (« Explique-moi… », « Que veut dire… ? », « Pourquoi… ? », « Comment calcules-tu… ? ») ;
3. l'élève **répond à voix haute** ; la réponse de Marc reste cachée jusqu'au clic sur « 👁 Voir la réponse de Marc » ;
4. la réponse de Marc s'affiche : l'explication existante du dossier (`uq2Expl` ou `e.ex`), la définition de la farde ou du glossaire (📖), et la partie de la farde pour réviser (📁) ;
5. l'élève s'auto-évalue : « Avais-tu dit l'essentiel, avec tes mots ? » → ✅ Oui / 🔁 Pas encore.

Pourquoi l'auto-évaluation : l'oral se passe à voix haute ; faire taper une explication pénaliserait les élèves dys, et un QCM entraîne à reconnaître, pas à expliquer. L'application ne peut pas juger une réponse orale : elle le dit à l'élève (« dans l'application, c'est toi qui le dis ; le jour de l'oral, c'est ton professeur qui en juge »).

### 2. Code
- `ORAL_BANK` : tableau `[expression régulière sur la clé de la case, fonction → formulations]`. Une formulation = `[question, [définitions]]`. `ORAL_DEF` : textes repris de la farde (glossaire P8, règles d'or, CGV art. 2 et 5, checklist B1 étape 4, partie 6) et réponse de Marc de l'étape 3. Les autres définitions viennent de `GLOSS`.
- `oralQ(key, s, code)` → `{q, defs}` ; la formulation est tirée d'après le code du dossier et la clé (la même copie repose la même question). `oralKey(p)` donne la clé d'une erreur du retour avec Marc. `oralDefs(Q)` affiche les 📖.
- **Retour avec Marc** : `uq2OralBubble` réécrit ; `uq2OralSee(i, id)`, `uq2OralMark(i, id, vrai/faux)` ; état `o.seen`, `o.exp`. `uq2OralEval` : une erreur compte « après l'oral » si elle est corrigée **et** expliquée (`o.exp[id] === true`). Un retour terminé avant la V46.2 (sans `o.exp`) reste jugé sur la source. Le temps 1 n'a plus de menu de source.
- **Contrôler une copie** : `cpCheck` donne repérée + corrigée ; `cpSee(i)`, `cpMark(i, v)` donnent le point « expliquée » et mettent à jour l'historique (`hist[].j`, `pts`), la série et `ind`. `cpScore()` recalcule les points. 3 points par erreur comme avant : repérée, corrigée, expliquée.
- **Duo « Je joue Marc »** : pour chaque erreur, « ❓ Question à lui poser » et « Ce qu'il doit dire, avec ses mots » ; case à cocher « il a expliqué (avec ses mots) ».
- Non modifié : la correction sur place des modes Accompagné et Par enveloppe (espace professeur, « Écran complet ») demande encore la source dans la farde.

### 3. Tolérance orthographique pour tous (avis demandé par l'enseignant, appliqué par défaut)
- `orthoOn()` : vrai pour tous les élèves si le réglage `uq2Cfg().orthoAll !== false` ; sinon seulement avec l'aménagement. Case « ✍️ Tolérance orthographique pour tous les élèves » dans Espace professeur › réglages de l'épreuve (`#uqort`), **cochée par défaut**.
- Raisons : la grille demande que le registre, la farde, la personne soient « correctement nommés », pas correctement orthographiés ; le vocabulaire est neuf pour toute la classe ; un point rouge dû à une faute de frappe fait retravailler une tâche maîtrisée ; l'élève dys sans PIA est protégé.
- Ce qui reste exact : l'identité de la réponse (mauvaise personne, mauvais registre = faux), les nombres, codes, montants, dates, formats.
- `uq2Grade` appelle `uq2Grade0` deux fois (avec et sans tolérance, `ORTHO_OFF`) : une ligne acceptée grâce à la tolérance porte `d[4] = 'ortho'` → ✍️ dans le détail du résultat, orthographe exacte en gras.
- **À faire par l'enseignant** : corriger l'épreuve papier du 12 janvier avec la même règle.

### 4. Tests (9 décembre 2026)
- `t_oral.py` : 21 vérifications sur 21 (banque : 1 571 erreurs possibles sur 40 dossiers et 913 erreurs de copies, toutes avec une question propre, aucune « dans quelle partie de la farde » ; copie ; duo ; retour avec Marc ; tolérance pour tous et réglage).
- `t_copie_ui.py` 18/18, `t_dys.py` 25/25, `t_home.py` 28/28, `t_ui.py` 30/30, `t_reg.py` 11/11, `t_paper.py` (300 dossiers 12/12), `t_env.py`, `t_copie.py`, `t_print.py`, `t_ortho.py` (0 réponse fausse acceptée sur 27 904). Aucune erreur JavaScript.
- **Non testé** : avec des élèves ; la qualité des questions n'a été relue que par leur auteur → **l'enseignant doit relire la liste ci-dessous**.

### 5. Les questions de Marc à l'oral (à relire et à corriger par l'enseignant)
Plusieurs formulations par case : l'application en tire une. « 📖 » = définition affichée avec la réponse.

**Enveloppe 1 – La demande de prix**
- Auteur : « Explique-moi : qui est l'auteur de cette demande, et comment le reconnais-tu ? » / « Quelle différence fais-tu entre l'auteur de la demande et le client ? »
- Client : « Qui est le client, ici ? Pourquoi n'est-ce pas la personne qui a écrit ? »
- Code du client : « Explique-moi comment tu retrouves le code de ce client. »
- Objet : « Que veut ce client, en quelques mots ? Comment appelle-t-on ce type de demande ? »
- Question du client : « Explique-moi la question que pose le client. Pourquoi dois-tu la relever ? »
- Livraison : « Explique-moi ce que le client demande pour la livraison : où, et pour quand ? »
- Quantités : « Explique-moi comment tu relèves les quantités dans la demande du client. »
- Articles : « Explique-moi comment tu notes un article demandé par le client. Que dois-tu préciser ? »
- Statut TVA : école → « Que veut dire « non assujetti à la TVA » pour ce client ? Lui factures-tu quand même la TVA ? » (📖 farde, partie 6) ; entreprise → « Explique-moi le statut TVA de ce client : que dit sa fiche ? »
- Remise : « Ce client a-t-il droit à une remise ? Explique-moi pourquoi. » / « Que veut dire « remise » ? Ce client en a-t-il une ? » (📖)
- Conditions de paiement : « Que veut dire « 30 jours fin de mois » ? » (ou « 30 jours date de facture », « comptant ») (📖 glossaire P8) / « Quelles conditions de paiement appliques-tu à ce client, et pourquoi celles-là ? »
- Code et prix du catalogue : « Pourquoi appliques-tu le prix pro HTVA à ce client, et pas le prix magasin ? » / « Que veut dire HTVA ? Quel prix du catalogue prends-tu pour ce client ? » (📖)

**Enveloppe 1 – Le devis**
- Lignes : « Explique-moi cette ligne du devis : quelle quantité et quel prix unitaire reprends-tu ? » (📖 PU)
- Frais de livraison : « Pourquoi y a-t-il, ou non, des frais de livraison sur ce devis ? Comment le décides-tu ? » / « Que veut dire « franco » ? Est-ce le cas ici ? » (📖 CGV art. 5)
- Total HTVA : « Explique-moi comment tu calcules le total HTVA de ce devis. »
- TVA : « Comment calcules-tu la TVA ? Sur quel montant ? » / « Que veut dire TVA ? Comment la calcules-tu ici ? » (📖)
- Total TVAC : « Que veut dire TVAC ? Comment passes-tu du total HTVA au total TVAC ? » / « Explique-moi comment tu obtiens le total que le client doit payer. » (📖)
- Validité : « Jusqu'à quand cette offre est-elle valable ? Explique-moi comment tu trouves la date. » (📖 CGV art. 2)
- Délai de livraison : « Quel délai de livraison annonces-tu ? Que veut dire « jours ouvrables » ? » (📖)
- Signature : « Qui relit et signe ce devis ? Pourquoi ? » (📖 B1, étape 4)

**Enveloppe 2 – La commande**
- Contrôle ligne par ligne : « Explique-moi comment tu contrôles un bon de commande : que compares-tu sur cette ligne ? » / « Y a-t-il un écart sur cette ligne ? Explique-moi comment tu le vois. »
- Message à Marc : « Pourquoi préviens-tu Marc au lieu de corriger toi-même ? Que doit contenir ton message ? » (📖 règle du STOP)
- Lignes recalculées : « Sur la commande recalculée, quelles quantités et quels prix reprends-tu ? Pourquoi ? » (📖 réponse de Marc)
- Frais de livraison : « Les frais de livraison ont-ils changé avec la commande ? Explique-moi pourquoi. » (📖 CGV art. 5)
- Totaux : « Explique-moi comment tu recalcules la commande : de quoi pars-tu, et dans quel ordre calcules-tu ? »
- Qui prépare : « Qui prépare la commande ? Quel est son rôle chez Papyrus ? »
- Qui valide : « Qui valide la préparation ? Pourquoi n'est-ce pas la personne qui prépare ? » (📖 règle des quatre yeux)
- Registre : « Où inscris-tu cette commande ? Pourquoi pas dans l'autre registre ? »
- Farde : « Où classes-tu cette commande, et jusqu'à quand y reste-t-elle ? »

**Enveloppe 3 – La facture**
- Quantités commandées et livrées : « Explique-moi ce tableau : que compares-tu, et pourquoi ? » (📖 règle des trois documents)
- Quantité à facturer : « Explique-moi la règle des trois documents. Quelle quantité factures-tu sur cette ligne, et pourquoi ? » (📖)
- Échéance : « Comment calcules-tu la date d'échéance de cette facture ? » / « Que veut dire « échéance » ? Comment trouves-tu la date ici ? » (📖 glossaire P8)
- Référence : « Quelle référence du client dois-tu rappeler sur la facture ? »
- Total HTVA : « Explique-moi comment tu calcules le total HTVA de cette facture. Sur quelles quantités ? »
- Prix : « Quel prix unitaire écris-tu sur la facture ? Que veut dire HTVA ? » (📖)
- TVA et total TVAC : mêmes questions que pour le devis.

### 6. En attente
- Relecture des questions par l'enseignant ; il peut dicter ses propres formulations (une ligne par question dans `ORAL_BANK`).
- Le document du professeur (onglet « Professeur – Retour oral » et fichier Word) propose encore des relances qui renvoient à la farde (« Regarde la fiche P6 », « Checklist A3, étape 5 ») : à aligner sur demande.
- Questions sur une réponse juste (« tu as bon, mais explique-moi pourquoi ») : non fait ; à ajouter seulement si l'enseignant le fait à l'oral.

## V46.1 – Élèves à besoins spécifiques : les aménagements suivent les changements des V45.1 à V46 (9 décembre 2026)

**Demande de l'enseignant** : « j'ai plusieurs élèves dans la classe qui ont un PIA et ont des troubles de l'apprentissage de type dys et/ou TDA/H. Il faut en tenir compte absolument. »

**Constat de l'audit** : « Mon confort » et les aménagements de la v43.22 existaient, mais les V45.1 à V46 avaient ajouté des écrans et du texte libre sans les y raccorder.

### Ce qui manquait et qui est corrigé
1. **Tolérance orthographique (aménagement `ortho`) absente du texte libre « comme sur papier »** (V45.1 : question du client, registre, farde, noms, article demandé remplacent des menus). Mesure sur 48 dossiers, une faute dans un mot : « registre » accepté 33 % du temps, « farde » 25 %, question du client 54 %, article demandé 66 %.
   - `orthoVoc(s)` construit `ORTHO_X` : les mots du dossier en cours (organigramme, interlocuteur, client, articles) et le vocabulaire du classement (`ORTHO_DOM`).
   - `orthoSoft` cherche aussi dans `ORTHO_X` ; un mot de 6 lettres ou plus y est reconnu à 2 fautes près (« Sofie » → Sophie).
   - `lev` compte une inversion de deux lettres voisines pour une seule faute (« frias » → frais).
   - `uqvN(A, k)` : réponse normalisée, suivie de sa version corrigée ; utilisée dans `uq2Grade` pour `e1.aut`, `e1.cli`, `e1.obj`, `e1.q`, `e1.livl`, `e1.sign`, `e2.prep`, `e2.val`, `e2.reg`, `e2.farde`.
   - `uq2TokEq` (article demandé) : avec l'aménagement, un mot de 4 lettres ou plus est reconnu à 1 faute près (2 fautes à partir de 9 lettres). Les formats et les nombres (A4, 80, 5x5) restent exacts.
   - Résultat avec l'aménagement : 100 % partout, 97 % pour l'article demandé. **Sécurité** : 4 082 réponses fausses et 23 822 réponses fausses mal orthographiées testées, aucune acceptée à cause de la tolérance.
   - Sans l'aménagement, rien ne change (voir « Décision en attente »).
2. **Pour tous les élèves** : « payement » est accepté comme « paiement » (question du client) ; le code d'article doit être un nombre à part entière (« Leitz NeXXt 5501 » ne vaut plus le code 501).
3. **« Masquer le chronomètre »** (Mon confort) : respecté aussi à l'entraînement sur une enveloppe (« temps masqué »).
4. **Lecture à voix haute (aménagement `tts`)** : bouton 🔊 ajouté sur l'accueil (la question et les trois boutons), les règles de l'examen blanc et de l'enveloppe (`.ttsr`), les messages de Marc (`.marcsay .bub`, `.orcall`), ses explications après correction (`.orb` sans case à remplir). `ttsSay` ne lit plus le texte des boutons.
5. **Règles annoncées** (`examAsk`, `envAsk`) : « ta farde, ta calculatrice et tes aides prévues » si l'aménagement `aides` est actif (`amRule`), et une ligne « ♿ Tes aménagements s'appliquent : … » (`amLine`).
6. **Contrôler une copie** : boutons « 📐 Aide-mémoire » et « 📅 Jours » dans la barre pour l'élève qui a l'aménagement `aides`.
7. **Mode concentration** : les sections ne sont estompées que si l'élève écrit dans une case (`#form:focus-within`). Avant, toute copie à lire (module copie, retour avec Marc) était affichée à 55 % d'opacité.
8. **Texte agrandi** : pendant le travail (`body.uq2mode`), le bandeau du haut se réduit (logo et boutons sur une ligne ; classe `cf-zoom` à partir de 120 %). La barre de travail et les panneaux collants (`.uqbar`, `.stepper`, `.cppanel`, `.fxpanel`, `.ormarc`) se calent sous le bandeau grâce à `--hh` et `--bh` (hauteurs mesurées par `hhRun`). Avant, à 135 %, le panneau de correction de la copie et la barre « Remettre l'enveloppe » glissaient sous le bandeau.
9. **Pastilles « Où j'en suis »** : « réussi une fois » = anneau vide, « réussi 2 fois » = pastille pleine, « à retravailler » = carré, « pas encore travaillé » = pointillé. Lisible sans les couleurs.

### Ce qui convient déjà (vérifié, non modifié)
- Temps majoré d'un tiers : 93 / 147 / 200 minutes à l'examen blanc ; temps du jour J majoré affiché à l'entraînement ; aménagements enregistrés avec chaque travail et rappelés sur le résultat.
- Accueil à 135 % avec police lisible, interligne, grands boutons : aucun débordement (1366 × 768).
- « Contrôler une copie » : format court (5 minutes), sans chronomètre, une tâche à la fois.

### Tests (9 décembre 2026)
- `t_dys.py` : 25 vérifications sur 25 (sans aménagement, puis les 4 aménagements et tout « Mon confort » à 135 % sur 1366 × 768).
- `t_ortho.py` : chiffres ci-dessus (environ 3 minutes).
- Non-régression : `t_home.py` 28/28, `t_copie_ui.py` 16/16, `t_ui.py` 30/30, `t_reg.py` 11/11, `t_paper.py` (300 dossiers 12/12), `t_env.py`, `t_copie.py`, `t_print.py`. Aucune erreur JavaScript.
- **Non testé** : la voix elle-même (dépend de l'appareil : le test vérifie le texte envoyé à la synthèse vocale), un lecteur d'écran, une tablette, et surtout aucun élève concerné n'a encore essayé.

### Décision en attente (enseignant)
- ~~Tolérance d'une faute par mot pour tous les élèves ?~~ Fait en V46.2 (réglage du professeur, coché par défaut).
- **Épreuve papier du 12 janvier** : les fichiers Word ne sont pas adaptés (police, interligne, temps majoré avec les trois enveloppes à 70 / 110 / 150 minutes).

### Limites connues
- Les aménagements sont réglés élève par élève, sur son appareil (Espace professeur › « ♿ Aménagements de l'élève ») ; ils voyagent avec la sauvegarde `.json`. Un élève qui change d'ordinateur sans charger sa sauvegarde n'a pas ses aménagements.
- À 120 % et plus, le retour avec Marc reste sur deux colonnes étroites.
- Correction existante, plus large que voulu : pour le client, le nom de la ville suffit (« ICES Quaregnon » accepté pour l'école communale de Quaregnon) ; pour l'auteur, la fonction seule suffit.

## V46 – Simplification (9 décembre 2026, carte blanche de l'enseignant)

**Retour de l'enseignant sur la V45.3** : doute sur l'utilité des modes « Accompagné » et « Entraînement sur une enveloppe », sur « 🖨 Sur papier, comme le 12 janvier » et sur « 🕵️ La copie du stagiaire précédent » ; l'application n'est pas assez intuitive, « il y a beaucoup d'informations partout ». Cause : trois livraisons successives (V45.1 à V45.3) ont ajouté des fonctions sans en retirer, avant tout essai en classe.

**Principe de la V46** : l'élève ne choisit plus un « mode », il dit combien de temps il a. Une seule façon de travailler (comme sur papier), une seule façon de corriger (Marc corrige à la remise, puis retour avec Marc). Tout le reste passe dans l'espace professeur. Rien n'est supprimé du code.

### Ce que voit l'élève
- **Menu** (`goHome`) : « Combien de temps as-tu ? » et trois boutons (`.htile`) :
  - **5 minutes – 🕵️ Contrôler une copie** → `cpStart()` : une copie s'ouvre directement. Le document est celui que l'élève a le moins travaillé, le niveau est fixé par l'application (`cpLv()` = `cpReco()`). Plus d'écran de réglage (`cpHome()` renvoie au menu).
  - **40 à 70 minutes – ✉️ M'entraîner sur une enveloppe** → `envAsk()` : choix de l'enveloppe 1, 2 ou 3, avec une enveloppe « 💡 conseillée » (celle qui a le plus de points rouges, sinon la première jamais travaillée), puis `uq2Start('train', k)`.
  - **150 minutes – 🎓 Examen blanc** → `examAsk()` : les règles en un écran (tableau 70 / 110 / 150 min, temps majoré pris en compte), « Le chronomètre démarre quand tu cliques », puis `uq2Start('exam', undefined, undefined, 'exam')`.
- **Bandeau « Tu as un travail en cours »** (`.hresume`) : Reprendre / Abandonner. Tant qu'un travail est en cours, les boutons 2 et 3 ouvrent la fenêtre de reprise (`uq2Entry`).
- **« Où j'en suis »** (`indStrip`, `indState`) : les 12 indicateurs en pastilles numérotées (numéro de la tâche), regroupées par compétence. États calculés sur `uq2Get().hist[].ind` (enveloppes et examens blancs, à l'écrit) : `n` pas encore travaillé (pointillé), `r` non acquis la dernière fois (rouge, **carré** : repère sans la couleur), `o` acquis la dernière fois (orange), `v` acquis les deux dernières fois (vert). La légende n'apparaît qu'après le premier travail.
- **Trois liens** : « 📊 Mon suivi » (`suivi()` : les 12 points en clair, l'historique avec « Revoir », le résumé des copies) ; « 🔑 J'ai un code » (`cpCodeAsk()` : fenêtre, code de copie donné par le professeur ou par un camarade, boutons « Contrôler cette copie » et « Jouer Marc (duo oral) ») ; « 📤 Envoyer ma progression à mon professeur ».
- L'accueil compte environ 140 mots (l'ancien écran des modes : environ 300).

### Ce qui a changé dans le travail et la correction
- **L'entraînement sur une enveloppe est « comme sur papier »** (`cur.pp = 1` aussi pour `mode === 'train'`, sauf si le professeur a décoché « comme sur papier »). Pas de chronomètre imposé : la barre affiche « ⏱ n min écoulées – le jour de l'épreuve : 70 (ou 40) min pour cette enveloppe ».
- **Résultat** (`uq2Result`) : une seule chose à faire à la fois. Tant qu'il reste des erreurs et que le retour avec Marc n'est pas fait, seul l'appel « Commencer le retour avec Marc » est affiché. La boîte « Et maintenant ? » (`uq2NextBox`, qui remplace `uq2RecoBox` sur cet écran) n'apparaît qu'après le retour, ou s'il n'y a aucune erreur ; elle propose un seul bouton : refaire la même enveloppe, passer à la suivante, s'entraîner sur l'enveloppe la plus faible, ou un autre examen blanc.
- **Plus d'enchaînement automatique** : le compte à rebours de 30 secondes qui lançait un nouveau dossier (`#uqnext`) est retiré.
- Message de Marc : « À retravailler : tâche 1, tâche 2. » (sans répétition de la même tâche).
- La ligne « +1 étoile Papyrus » n'apparaît plus en mode « comme sur papier » (les étoiles restent comptées et visibles dans l'espace professeur).
- **Boutons en double retirés** des barres de travail (épreuve, copie, rôle de Marc) : « 📁 Ma farde » (elle est dans le bandeau du haut, toujours visible) et « 🧮 Calculatrice » (bouton flottant en bas à droite).
- Fiche de lecture « comme sur papier » : consigne « Article demandé » réduite à une ligne.
- Fil d'Ariane : Menu › Enveloppe 1 – Le devis (le niveau « Épreuve blanche UQ2 » a disparu).
- Vocabulaire unique pour l'élève : **copie**, **enveloppe**, **examen blanc**, **retour avec Marc**, **Menu**.

### Ce qui est passé dans l'espace professeur
- « 🧰 Écran complet (tous les modes) » → `uq2Hub()` : l'ancien écran « Mode UQ2 » de la V45.3, inchangé (modes Accompagné et Par enveloppe, « 🖨 Sur papier, comme le 12 janvier », saisie d'une copie papier, « Mes épreuves blanches »).
- « 🖨 Dossier papier + corrigé » (inchangé) et « 🔑 Code de copie pour la classe » → `cpTeacherCode()` : le professeur choisit le document et le niveau, l'application donne un code (ex. `3-YQ82-2`) ; tous les élèves qui tapent ce code reçoivent la même copie.
- `uq2Home(resume)` : reprend le travail en cours si `resume`, sinon renvoie au menu. Les anciens appels à `uq2Home()` mènent donc au menu.

### Fichiers de construction (pour mémoire)
`patch7.py` (V46), `patch8.py` (V46.1), `patch9.py` (V46.2), `patch10.py` (V46.3) puis `patch11.py` (V46.4) s'appliquent après `patch1.py` … `patch6.py` sur la V45 d'origine. `patch6.py` a été allégé (plus d'écran d'accueil des copies).

### Tests (9 décembre 2026, Chromium sans écran, 1366 × 850 et 390 × 780)
- Nouveau parcours (`t_home.py`) : 28 vérifications sur 28 — accueil, les trois boutons, enveloppe conseillée, travail en cours, résultat sans enchaînement automatique, retour avec Marc puis « Et maintenant ? », pastilles, suivi, code de copie, espace professeur, largeur téléphone.
- Module copie (`t_copie_ui.py`, réécrit) : 16 sur 16. Moteur des copies (`t_copie.py`) : 1 080 copies, 2 752 bonnes corrections acceptées, aucune valeur fausse acceptée.
- Non-régression : copie modèle 12/12 sur 300 dossiers et 60 variantes de texte libre (`t_paper.py`) ; interface 30 sur 30 (`t_ui.py`) ; 11 sur 11 (`t_reg.py`) ; entraînement par enveloppe de bout en bout (`t_env.py`) ; dossier papier (`t_print.py`). Aucune erreur JavaScript.
- **Non testé** : tablette et téléphone réels, Safari, Firefox ; aucun élève n'a encore utilisé l'application. Sur téléphone (390 px), l'accueil tient en une colonne, mais le bandeau du haut occupe environ 165 px.

### En attente de l'essai en classe (ne rien ajouter avant)
- Les élèves comprennent-ils l'accueil sans explication ? Le bouton « Contrôler une copie » est-il utilisé spontanément ?
- Si « Contrôler une copie » ne sert pas : le retirer du menu (une ligne dans `goHome`).
- Idées gardées en réserve : répétition espacée des erreurs manquées, tableau de classe des copies, alignement du contact du client C11 entre l'application (M. Jean-Marc Lemaire, gérant) et l'épreuve Word (Christine Lemaire, gérante).

## V45.2 et V45.3 – « La copie du stagiaire précédent » (9 décembre 2026, premier module du concept « Objectif 12 »)
- **But** : entraîner le geste de l'oral (repérer, corriger, justifier) en séances de 5 minutes. Tuile « 🕵️ La copie du stagiaire précédent » dans le menu (`cpHome`). Tout le code est dans le bloc « LA COPIE DU STAGIAIRE PRÉCÉDENT » (préfixe `cp`).
- **Déroulement** : l'élève choisit un niveau et un document (ou « au hasard »). Marc affiche les documents reçus et une copie en lecture seule (présentation « comme sur papier ») où le stagiaire précédent a laissé des erreurs. L'élève clique sur chaque case fausse, écrit sa correction et choisit où il a vérifié dans la farde (`UQ2_SRC`). « J'ai fini » : 3 points par erreur (repérée, corrigée, justifiée) ; pour chaque erreur, explication de Marc et source. Cases vertes (trouvées), orange (oubliées), grises (cases justes signalées à tort).
- **6 documents** (`CP_DOCS`, étapes 1 à 6) : fiche de lecture, devis, **contrôle de la commande (ajouté en 45.3 : tableau de contrôle, message à Marc, recalcul)**, transmission interne, tableau des trois documents, facture.
- **3 niveaux** (`CP_LV`, `CP.lv`, ajoutés en 45.3) :
  - niveau 1 « Marc te guide » : nombre d'erreurs + zone de chaque erreur (`cpZone`) ;
  - niveau 2 « Tu cherches seul(e) » : nombre d'erreurs seulement ;
  - niveau 3 « Comme à l'oral » : rien n'est dit ; la copie contient de 0 à 3 erreurs (environ 1 copie sur 8 est juste) ; bouton « Rien à signaler » ; au plus 4 cases signalées ; **une case juste signalée coûte 1 point** ; copie juste : 3 points si l'élève ne change rien, 0 sinon.
  - Niveau conseillé (`cpReco`) : niveau 1 au départ ; 3 copies d'affilée à 80 % ou plus → niveau suivant. L'élève reste libre (`cpSetLv`).
- **Moteur** : copie modèle `cpBase(s)` + mutations `cpMutations(k,s,x,M)` = `{main, changes, src, ind}`. Une mutation n'est gardée que si `uq2Cells` signale la case `main` et rien hors de `changes`. **Erreurs à conséquences** (45.3) : `cpQuoteCells` (devis, commande) et `cpFactCells` (facture) recalculent toute la copie comme le ferait le stagiaire (dossiers sans remise et sans article à 6 %) ; `cpDiff` ne garde que les cases qui changent ; cliquer une conséquence compte comme « repérée » et Marc nomme l'erreur de départ. Correction de l'élève jugée par `cpCorOk` (copie modèle + sa valeur → `uq2Cells`, donc mêmes tolérances que la grille).
- **Erreurs disponibles** :
  - étape 1 : conditions de paiement, remise, code client, prix magasin au lieu du prix pro, quantité, question, auteur ;
  - étape 2 : frais de port inversés (avec conséquences), prix magasin dans une ligne (avec conséquences), TVAC = HTVA − TVA, validité à 15 jours, délai, signataire, conditions ;
  - étape 3 : écart non vu ou écart inventé dans le tableau de contrôle (correction par menu identique / écart), message à Marc incomplet (l'élève le réécrit ; pré-rempli avec le texte du stagiaire), frais de port inversés, TVAC, quantité du devis gardée, prix modifié par le client repris (ces deux dernières avec conséquences) ;
  - étape 4 : qui prépare, qui valide, registre, farde ;
  - étape 5 : quantité à facturer, quantité livrée, quantité commandée ;
  - étape 6 : échéance calculée avec l'autre règle, référence client, TVAC, quantité commandée facturée au lieu de la quantité livrée (avec conséquences).
- **Code de copie** (45.3) : `document-dossier-niveau`, ex. `3-AB7K-2` (`cpBuild(k, lv, dcode)` avec graine fixe, `cpFromCode`). Le même code redonne la même copie : défi de classe (un code pour tous) et duo.
- **Duo oral « Je joue Marc »** (45.3, `cpMarcRender`, `cpMarcPaint`) : l'élève B tape le code de la copie de l'élève A. Son écran montre la copie avec les erreurs en orange et, pour chaque erreur : ce que le stagiaire a écrit, la réponse attendue, l'explication, la source acceptée, deux aides à donner (zone, puis source) et trois cases à cocher (repérée, corrigée, justifiée). A explique à voix haute. « L'oral est fini » annonce le score ; compteur `duo` (nombre de fois où l'élève a joué Marc). Le score du duo n'est pas enregistré chez A.
- **Suivi** : `papyrus_copie` (`hist` : date, code, document, niveau, erreurs, repérées, corrigées, justifiées, points, cases signalées à tort ; série de copies parfaites ; réussite complète par indicateur ; `lv` ; `duo`), ajouté à `SAVE_KEYS` (donc au fichier envoyé au professeur). Résumé dans l'espace professeur. **Pas encore dans le tableau de classe.**
- **Tests** : `t_copie.py` (1 800 copies, 100 par document et par niveau : aucune génération ratée ; 4 651 erreurs : la bonne correction est toujours acceptée, la valeur fausse du stagiaire jamais ; un code redonne toujours la même copie ; 857 recalculs sans erreur identiques à la copie modèle) ; `t_copie_ui.py` (15 vérifications : niveaux, zones, menu et message à l'étape 3, copie sans erreur, pénalité, conséquence, duo, suivi). Non-régression : `t_paper.py`, `t_ui.py` (30/30), `t_reg.py` (11/11), `t_env.py`. Pas testé sur tablette ni téléphone.
- **Pas encore fait** (concept « Objectif 12 ») : les erreurs ratées qui reviennent (répétition espacée, erreurs des épreuves blanches de l'élève), le tableau de classe (élèves × indicateurs, erreurs les plus fréquentes), « Piège ton voisin », version papier d'une copie fautive, affichage pour téléphone, carrière et objectif de classe.

## V45.1 – Épreuve « comme sur papier », « prêt(e) » plus exigeant, dossier papier (9 décembre 2026, carte blanche de l'enseignant)
Objectif : que l'entraînement ressemble à l'épreuve du 12 janvier 2027, qui se passe **sur papier, sans ordinateur** (cahier des charges).

### 1. Épreuve « comme sur papier » (modes Par enveloppe et Conditions d'examen)
- Drapeau mémorisé avec l'épreuve : `cur.pp = 1` au démarrage (`uq2Start`) si le mode n'est pas Accompagné et si le réglage `uq2Cfg().paper` n'est pas décoché ; recopié dans l'historique (`h.pp`). Variable globale `UQP` (fixée dans `uq2Open`, `uq2Render`, `uq2Finish`, `uq2Result`) ; test : `uq2IsPaper(o)`.
- **Une épreuve commencée avant la V45.1 (sans `pp`) garde l'ancienne présentation** ; idem pour l'historique.
- Ce qui change quand `UQP` est vrai :
  - étape 1 : plus de menu « canal » ni « livraison ou retrait » ; « Livraison souhaitée : où ? » (`e1.livl`, adresse ou « retrait au magasin ») et « pour quand ? » ; **question du client en texte libre** (`e1.q`, corrigée par `QRE`, avec garde-fou : « délai de paiement » ≠ « délai de livraison ») ;
  - étape 2 : signataire en texte libre (`e1.sign`) ; colonnes « **Calcul détaillé** » (ex. : 25 × 4,10) au lieu des formules de tableur ; pas de bouton 🧮 qui insère le résultat (`UC` → case simple ; la calculatrice de la barre reste, comme une calculatrice de poche) ;
  - étape 3 : pas de tampon « Reçu le » (le bon de commande arrive déjà tamponné, pas de verrou) ; message à Marc = À, objet, message, signature (pas de Cc/Cci ni de pièce jointe) ;
  - étape 4 : **transmission interne en texte libre** (4 cases : qui prépare, qui valide, registre, farde) ;
  - étape 5 : **2 documents** (bon de livraison + commande confirmée), comme le cahier des charges (`.tri.tri2`) ;
  - partout : **aucun report automatique** (`uq2Prefill` non appelé), pas de bonus (`uq2BonusBox`), pas de classement (fiche B7, hors farde papier), badge « 📝 Comme sur papier » dans la barre ;
  - résultat : pas de section bonus ; remarque « n calcul(s) détaillé(s) sur m montants » (`uqCalcOk`) ; copie et corrigé avec des calculs « × » (`uq2PaperView`, `uqFxPaper`) ;
  - correction sur place (Par enveloppe) : pas de cases canal / mode ; question jugée comme dans la grille ; case « Livraison : où ? » pour un retrait ; cases de calcul acceptées avec ou sans « = » (`uqFxOk`), pistes et réponses de Marc écrites « 10 × 4,45 » (`uqFxPaperTxt`, `UQ2_FXK`) ;
  - retour avec Marc : question et transmission en texte libre (`uq2OralInput`), « Livraison » = où + quand.
- Le mode **Accompagné garde toutes ses aides** (menus, reports automatiques, calculatrice qui reprend la formule, bonus, classement) : c'est le mode d'apprentissage.
- Farde de classement : « Commandes clients en cours » **et** « Commandes en cours » sont acceptées (décision de l'enseignant du 9/12/2026 pour l'épreuve papier).
- Ligne « Frais de livraison non consignés » renommée « Frais de livraison (CGV, art. 5) ».
- Espace professeur › Paramètres UQ2 : case « 📝 Épreuve « comme sur papier » » (`paper`, cochée par défaut ; vaut pour les nouvelles épreuves).

### 2. « Prêt(e) pour l'UQ2 » plus exigeant
- `UQ2_READY_N = 2`, `uq2Streak(h)` : « prêt(e) » seulement après **2 épreuves réussies d'affilée en conditions d'examen** (4 compétences acquises à l'écrit). Les modes guidés et les entraînements ne coupent pas la série ; avec le réglage papier, seules les épreuves `pp` comptent.
- Première réussite : « Bravo : les quatre compétences sont acquises sur ce dossier. Pour être prêt(e) le jour J, réussis encore 1 épreuve… ». Conseil de Marc (`uq2Reco`) adapté. Carte du mode Conditions d'examen mise à jour.

### 3. Pistes de Marc et textes
- `uq2PrixPiste(v, code)` : la piste du prix pro HTVA part de la réponse de l'élève (prix magasin TVAC ; prix TVA comprise ; prix d'un autre article, avec son code ; sinon « relis la colonne Prix pro HTVA »). Utilisée à l'étape 1 et dans le corps du devis.
- Carte du mode Accompagné : « tu dis où tu as vérifié dans la farde » (retiré en v43.49) remplacé ; mention des aides. Cartes Par enveloppe et Conditions d'examen : mention « comme sur papier ».

### 4. Dossier papier
- Écran de l'épreuve blanche, carte « 🖨 Sur papier, comme le 12 janvier » : « Imprimer un dossier papier » (`uq2PaperPrint`) et « Saisir une copie papier » (`uq2PaperEntry`, `uq2PaperGo` : code UQ2-XXXX → épreuve en conditions d'examen « papier » sur ce dossier, correction officielle et retour avec Marc).
- Impression : consignes, puis les 3 enveloppes (documents reçus + copie vierge dans la présentation « papier »), une enveloppe par page (styles `.uqprint`, `@media print`). Code du dossier en haut de chaque page.
- Espace professeur : « 🖨 Dossier papier + corrigé » (`uq2PaperPrint(null, true)`, réservé à `TEACH_OK`) : ajoute les réponses attendues par indicateur (grille, `uq2Grade` sur la copie modèle) et la copie modèle.

### Tests (9 décembre 2026)
- `t_paper.py` : 500 dossiers – copie modèle « papier » 12/12, copie modèle ancienne présentation 12/12, copie vide 0, aucune case signalée à tort par Marc (étapes 1 à 6) ; 60 dossiers avec réponses libres variées (« Enzo », « Mme Lambert », « registre commandes clients », « Commandes en cours », questions reformulées) : 12/12.
- `t_ui.py` : 30 vérifications (présentation papier des 6 étapes, pas de report, pas de cachet, 2 documents à l'étape 5, « Bravo » puis « prêt(e) » à la 2e réussite, corrigé « × », retour avec Marc en texte libre, piste « prix magasin », Accompagné inchangé, réglage professeur).
- `t_env.py` : mode Par enveloppe papier de bout en bout (une erreur par enveloppe, 2 essais, Marc inscrit la réponse, bilan).
- `t_reg.py` : 11 vérifications de non-régression (Accompagné sur 200 dossiers, réglage décoché, épreuve V45 en cours, entraînement, espace professeur, tableau de classe).
- `t_print.py` : dossier élève (≈ 10 pages A4) et dossier professeur (≈ 14 pages) générés en PDF ; saisie d'une copie papier par code.
- Aucune erreur JavaScript. Pas encore testé sur tablette.

### Pistes pour la suite (non faites)
- Défis flash de 3 minutes (seuil des 150 €, échéance « fin de mois », règle des trois documents, prix pro/magasin).
- Erreurs de la classe par type dans le tableau de classe.
- Défi de classe (même code pour tous) et badges par compétence.

## Historique de l'épreuve blanche (repris du brief v43)
Les mentions des autres modules (dossiers complets, parcours, armoire…) concernent l'ancienne version complète ; ces modules ne sont plus dans la V45. « Édition Épreuves blanches », V40 et V44 : étapes intermédiaires remplacées par la V45.

### Décisions de l'enseignant (6 décembre 2026)
1. Clients des dossiers UQ2 : C02 à C12. Pas d'articles à 6 % dans les dossiers UQ2. La fiche « Classer et archiver » devient **B7**.
2. Arrondi des montants : 3e décimale de 0 à 4 → on garde ; de 5 à 9 → +1 cent (règle de l'application).
3. Critères « 3 sur 4 » et « 5 sur 6 » quand le nombre d'éléments varie : seuil = nombre d'éléments × proportion officielle, **arrondi vers le haut**. L'épreuve complète compte 4 articles par défaut (réglable).
4. La farde de classement qui fait foi : **« Commandes clients en cours »**.
5. Auteur de la demande : **noms fictifs + fonction** (2 contacts par client, C02 à C12, `UQ2_CONTACTS`).
6. Livraison en deux temps : v43, puis v44.

### Proposition pour les cas que la farde ne tranche pas (à valider)
- **Remise C03 et frais de port après une livraison partielle** : le générateur UQ2 écarte les dossiers où la livraison changerait la réponse (seuil de 250 € ou de 150 €). La règle n'intervient donc jamais dans une épreuve blanche. En partie 1, la v42 garde sa règle : la remise et les frais de port se décident sur la commande.
- **« Comptant à la livraison » (C12)** : la date d'échéance de la facture est la date de la facture. La réponse « comptant » est aussi acceptée.

### Base du Mode UQ2 (v43.1 à v43.5)
**Ajouté en v43.5 (6 décembre 2026, demande de l'enseignant)**
- **Étoiles Papyrus** : total cumulé et badge sur l'accueil du Mode UQ2 (3, 8, 15 et 25 étoiles), colonne « ⭐ Bonus » dans l'historique, ligne « Mode UQ2 » dans l'espace professeur. Les étoiles se valorisent hors certification (attitudes professionnelles, évaluation formative), jamais dans la grille UQ2.

**Ajouté en v43.4 (6 décembre 2026, décisions de l'enseignant)**
- **Bonus Papyrus facultatifs** (`uq2BonusBox`, `uq2Bonus`, `uq2BonusModel`) :
  - fermés par défaut, l'élève choisit de les ouvrir ; ils ne modifient jamais la grille UQ2 ;
  - un bonus raté ou laissé vide ne coûte rien ;
  - le résultat les affiche à part : « ⭐ Bonus Papyrus : x / 5 ».
  - Les 5 bonus :
    - étape 2 : envoyer et classer le devis (e-mail avec À, Cc, Cci, objet, pièce jointe et réponse à la question ; date de relance ; étagère « Devis en cours ») ;
    - étape 4 : l'accusé de réception (e-mail au client avec la référence, le total TVAC et la date confirmée) ;
    - étape 4 : le droit (3 questions simples et l'article des CGV) ;
    - étape 3 : classer la commande et le devis accepté (étagère, fiche B7) ;
    - étape 6 : classer la facture (étagère, fiche B7).
- **Tampon « Reçu le » obligatoire à l'étape 3** : le travail reste verrouillé tant que le cachet n'est pas posé sur le bon de commande (règle de la trace). C'est une remarque hors grille, affichée dans la tâche 4.
- **Étape 5** : 3 documents de même taille (bon de livraison, commande confirmée, devis). Le cahier des charges ne prévoit que les 2 premiers : l'enseignant adaptera le cahier des charges.
- **Point 6** : le canal et le taux de TVA de la traduction sont retirés. La relance passe dans le bonus. Le n°, la validité, le délai, les conditions de paiement et le signataire restent dans le devis (devis complet selon la checklist B1, hors grille).

**Ajouté en v43.3 (6 décembre 2026, demande de l'enseignant)**
- **Présentation** : l'épreuve blanche reprend celle du Mode défi :
  - barre des étapes à gauche, regroupées par enveloppe : 1-2 → enveloppe 1, 3-4 → enveloppe 2, 5-6 → enveloppe 3 ;
  - consigne « 🎯 Étape n », colonnes « 📄 Document(s) reçu(s) » et « ✍️ Ton travail » ;
  - boutons « Étape suivante » et « Remettre l'enveloppe » ;
  - aucune aide : ni « Vérifier », ni « Coup de pouce », ni correction pendant l'épreuve.
- **L'étape 4 de l'épreuve est « La transmission interne »** (tâche 6, A3 étape 5). L'accusé de réception et le droit ne figurent pas dans le cahier des charges : signalé à l'enseignant.
- **Formules comme dans un tableur** (`=12*2,75` ; + - * /) :
  - partout dans l'épreuve et dans les étapes du Mode défi ;
  - en Mode défi, une formule écrite avec × ou sans « = » est refusée (`isTabFx`, `tab:true`) ;
  - dans l'épreuve, c'est une remarque hors grille.
- **Mode défi, étape 4, « 1. Le droit »** : questions réécrites (`legalQuestions`) en phrases courtes, avec une seule bonne réponse.
- **Fenêtre de visualisation** : on la déplace par sa barre de titre, partout dans l'application.
- **Mode défi, étape 5** : les 3 documents ont la même largeur et la même hauteur. Dans l'épreuve, les 2 documents de l'enveloppe 3 aussi.
- **Ajouts du Mode défi repris en remarques hors grille** : canal, TVA de la traduction, n° du devis, validité, délai, conditions, signataire, relance.

**Ajouté en v43.2 (6 décembre 2026, demande de l'enseignant)**
- **Fiche client** : ajout du **code client** (ex. C03). C'est une remarque hors grille, affichée dans le détail de la tâche 2.
- **Traduction en articles du catalogue (tâche 2)** : tableau séparé comme en v42. Chaque ligne reprend ce que l'élève a écrit dans sa fiche de lecture ; il ajoute le code et le prix pro HTVA (`e1.trc`, `e1.trp`).
- **Devis et recalcul de la commande** : même tableau que le Mode défi (`uq2Quote`) :
  - colonnes Code, Désignation, Qté, PU HTVA, Formule de calcul, Total HTVA, Réduction (%), Réduction (€), Formule de calcul, Total après réduction, Taux TVA ;
  - pied de tableau : sous-total, frais de livraison, total HTVA, TVA par taux, total TVAC, avec une case « formule » à côté de chaque montant à calculer.
  - La remise du devis (critère de la tâche 3) est la somme de la colonne « Réduction (€) ».
- **Facture** : modèle du Mode défi (`uq2FactTable`) :
  - description reprise de la commande, Qté, Prix unitaire, Remise (%), TVA, Formule de calcul, Montant HTVA ;
  - une ligne de frais de port, les remises accordées (€), le sous-total HTVA, la TVA et le total à payer.
  - Une ligne non facturée reçoit la quantité 0.
- **La zone de calcul libre est remplacée par les cases « formule »** ; la remarque « tous les calculs sont détaillés » compte les formules écrites (hors grille).
- La conformité UQ2 est respectée : le cahier des charges fixe les productions et les critères, pas la mise en page ; le brief v43 (5 bis) demande les modèles de la v42.

**Ajouté en v43.1 (6 décembre 2026, demande de l'enseignant)**
- **E-mail reçu** : il a l'aspect d'un vrai e-mail, comme en v42. Les champs De, À et Cc affichent les adresses complètes, les paragraphes sont aérés.
- **Message au responsable (enveloppe 2)** : c'est une fenêtre « Nouveau message », comme en v42 : De (stagiaire@papyrus.be), À, Cc, Cci, Objet, corps et Signature. Il n'y a ni pièce jointe ni correcteur (pas d'aide pendant l'épreuve).
  - L'indicateur de la tâche 4 ne porte que sur le contenu du message.
  - Destinataire, objet, formules d'appel et de politesse, signature : remarques « hors grille », sans critère ajouté.
- **Générateur v2 (`UQ2_GEN = 2`)** : jamais une quantité de 1, donc plus de « 1 boîtes ». Les codes créés avec la v43 gardent leur dossier, car chaque épreuve mémorise la version du générateur (`gen`).
- **Farde papier** : P0 (mode d'emploi, « Où trouver quoi ? ») à P8, reproduits tels quels depuis la Séquence 0, P5 et toutes les checklists (A1 à B6) comprises. Pictogrammes des onglets inclus ; l'organigramme reprend le mur de la v42 (identique à l'image de la farde).
  - L'onglet « ➕ Hors farde » contient B7, E1 (e-mail), l'annuaire interne et la réglementation. Il est réservé à la partie 1 et absent du Mode UQ2.
- **Mode UQ2** (bouton sur l'accueil, compte à rebours jusqu'au 12/01/2027) :
  - épreuve complète : 3 enveloppes, chronomètre global, remise automatique à 70, 110 et 150 min, enveloppe verrouillée, reprise après fermeture de l'application ;
  - entraînement sur une enveloppe, sans chronomètre ;
  - aucune aide ; seules la farde papier et une calculatrice sont disponibles.
- **Dossiers** :
  - code `UQ2-XXXX` qui redonne le même dossier (`uq2Gen(code, gen)`, graine fixe, version du générateur mémorisée avec chaque épreuve) ;
  - 6 canaux × 3 modèles de rédaction, 3 ordres des informations, 3 formulations par type de question ;
  - 6 types d'écart (quantité, article remplacé, prix, ligne ajoutée, ligne supprimée, date) ;
  - bon de livraison sans réserve, avec manquant, article abîmé ou erreur d'article ;
  - total au-dessus ou en dessous de 150 € environ une fois sur deux.
- **Anti-répétition** (`uq2Pick`) : jamais deux fois de suite le même client ni le même canal ; sur 5 dossiers, tous les types d'écart et toutes les conditions de paiement apparaissent.
- **Copie** :
  - enveloppe 1 : fiche de lecture (avec la traduction en articles du catalogue depuis la v43.28), fiche client, devis avec zone de calcul ;
  - enveloppe 2 : tableau de contrôle, message à Marc, recalcul de la commande, fiche de transmission ;
  - enveloppe 3 : tableau des trois documents, facture ;
  - tout est saisi par l'élève, sans liste déroulante, sauf « conforme / écart » et le taux de TVA.
- **Correction (`uq2Grade`)** :
  - les 12 indicateurs du cahier des charges, mot pour mot ;
  - erreur non reportée : un montant est juste s'il est exact ou calculé correctement à partir des montants de l'élève ;
  - grille officielle (Écrit / Après l'oral / Comp. acquise O/N) et message « Tu es prêt(e) pour l'UQ2 » ou « Il te manque : … » ;
  - détail par tâche, copie de l'élève et corrigé ;
  - liens de remédiation vers les SF de la carte ;
  - historique des épreuves ;
  - enchaînement automatique (30 s, « Ouvrir maintenant » / « Pause »).
  - Le message à Marc doit nommer chaque écart que l'élève a repéré dans son tableau (tous les écarts s'il n'en a repéré aucun) et proposer une suite.
  - La zone de calcul détaillé fait l'objet d'une remarque, sans critère ajouté.
- **Espace professeur** : « Paramètres UQ2 » (clients, canaux, nombre d'articles, 6 %).
- **Sauvegarde .json** : emporte aussi `papyrus_uq2` (historique, épreuve en cours) et `papyrus_uq2_cfg`.

### v43.7 – Calculatrice dans l'épreuve blanche (6 décembre 2026)
- Un bouton 🧮 accompagne chaque case où un calcul est demandé :
  - devis et commande confirmée : total HTVA de ligne, réduction (€), montant après réduction, sous-total, total HTVA, bases et montants de TVA, total TVAC ;
  - facture : montant de ligne, remises, sous-total, bases et montants de TVA, total à payer ;
  - fiche de lecture : retirée en v43.24 (aucune conversion dans les dossiers UQ2).
- La calculatrice reprend la formule écrite par l'élève dans la case voisine (« =25*4,10 »). L'élève vérifie, puis clique sur « Insérer » : le résultat arrondi à 2 décimales s'inscrit dans la case.
- La case reste modifiable au clavier : l'élève peut aussi utiliser sa vraie calculatrice. Le bouton « 🧮 Calculatrice » de la barre reste disponible pour un calcul libre.
- La fenêtre de la calculatrice se place sous la case, au-dessus ou à côté, sans jamais la cacher.
- Correction inchangée : la calculatrice ne donne pas de point.

### v43.8 – Épreuve blanche : menus déroulants et fenêtres de documents (6 décembre 2026)
- **Qui relit et signe ce devis ?** : menu déroulant (8 choix) et bouton « 👥 Organigramme » (fenêtre déplaçable ; clic sur un cadre = rôle et adresse e-mail).
- **Contrôle croisé** : colonnes « Élément contrôlé », « Ce que tu compares » (présence de l'article et quantité ; prix unitaire HTVA ; date de livraison), « Commande = devis ? » (Oui, identique / Non, écart), « Si écart : précise-le » (avec exemples).
- **E-mails** (message à Marc, bonus devis, bonus accusé de réception) : À, Cc et Cci en menus déroulants « Nom <adresse> » : l'équipe, le client, 3 autres clients et info@papyrus.be (une seule réponse correcte). Objet, message et signature restent à rédiger.
- **Enveloppe 2** : dans le recalcul de la commande, les codes et désignations du bon de commande sont déjà inscrits (vérifiés à l'enveloppe 1) ; l'enveloppe 3 les donnait déjà.
- **Fiche de transmission** : 4 menus déroulants de 10 choix (personnes, registres, fardes) et bouton « 👥 Organigramme ». « Registre des commandes fournisseurs » est refusé.
- **Documents** : chaque document reçu a un bouton « 🔍 Agrandir » qui l'ouvre dans une fenêtre :
  - déplaçable par sa barre de titre ;
  - redimensionnable par le coin ;
  - texte A− / A+ ;
  - plusieurs fenêtres en même temps.
- Étape 5 : « 🗗 Ouvrir les 3 documents côte à côte ». Les fenêtres se ferment à la remise d'une enveloppe et en quittant l'épreuve.
- Correction : critères inchangés ; la copie modèle obtient toujours 12/12 (1000 dossiers).

### v43.15 – Épreuve blanche : reprendre, recommencer, abandonner (6 décembre 2026)
- **Tuile du menu** (`uq2Entry`) :
  - sans épreuve en cours, elle ouvre directement l'écran de l'épreuve blanche, sans choix ;
  - avec une épreuve en cours, une fenêtre propose « ▶ Reprendre » ou « 🔄 Recommencer une nouvelle » ; elle rappelle le code, le client, l'enveloppe atteinte et les minutes restantes.
- **Bouton « 🏳 Abandonner »** dans la barre de l'épreuve, en rouge, à côté de « Remettre l'enveloppe ». L'écran de l'épreuve blanche propose aussi « L'abandonner et en commencer une nouvelle ».
- **Abandon** (`uq2Abandon`) :
  - confirmation obligatoire ;
  - le travail est effacé et n'est pas corrigé ; `cur` est remis à zéro, et le chronomètre est arrêté ;
  - une trace est gardée dans `papyrus_uq2.ab` (date, code, client, enveloppe atteinte) ;
  - les abandons apparaissent sous « Mes épreuves blanches » et dans le panneau enseignant (« n abandonnée(s) ») ;
  - un dossier abandonné compte pour l'anti-répétition (`uq2PickHist`) : la nouvelle épreuve est d'un autre client.

### v43.17 – Fenêtres de documents redimensionnables (6 décembre 2026)
- **Redimensionnement** par les 4 bords et les 4 coins, à la souris ou au doigt (pointer events) : largeur et hauteur, agrandir ou rétrécir.
  - Taille minimale : 260 × 160 px ; la fenêtre reste dans l'écran.
  - Le coin bas-droit porte une poignée visible.
- **Nouveaux boutons** dans la barre de la fenêtre :
  - « ↔ Ajuster » : le document occupe toute la largeur de la fenêtre, et suit quand on la redimensionne ; un 2e clic revient à 100 % ;
  - « ⛶ » : plein écran, puis retour à la taille précédente.
- Les boutons A− / A+ et le déplacement par la barre de titre ne changent pas.

### v43.20 – Suivi à distance via Teams (solution A, 6 décembre 2026)
- **Élève : « 📤 Envoyer ma progression à mon professeur »** (lien sur le menu principal et carte dans « 💾 Ma sauvegarde ») :
  - télécharge `Papyrus_Prénom_AAAA-MM-JJ.json` : toutes les clés `SAVE_KEYS`, avec `kind:'envoi-prof'` et `appVer` ;
  - affiche les 5 étapes pour le rendre dans le devoir Teams « Papyrus » ;
  - le fichier sert aussi de sauvegarde (« Reprendre » l'accepte).
- **Professeur : 🔒 Espace professeur › « 👥 Tableau de classe »** (`teacherClass`) :
  - on glisse (ou on choisit) tous les fichiers en une fois ;
  - les fichiers qui ne viennent pas de Papyrus sont signalés et ignorés ; pour un même prénom, seul le fichier le plus récent est gardé.
- **Contenu du tableau**, un élève par ligne :
  - formation avec Marc (état, mode, travail seul) ;
  - parcours d'apprentissage (n/17) ;
  - entraînement ciblé (dernière note par étape) ;
  - dossiers complets (niveau, nombre de dossiers, moyenne des 5 derniers) ;
  - épreuves blanches (nombre, O/N par compétence de la dernière, abandons) ;
  - indices et appels à l'aide ;
  - « À surveiller » (`classAlerts`) : fichier de plus de 7 jours, abandon, compétence non acquise, remédiation, 10 indices ou plus, 3 appels à l'aide ou plus, formation non terminée.
- **Détail d'un élève** (clic sur sa ligne) : les 17 savoir-faire (leçon, exercices, suite des tests, état), les derniers dossiers, toutes les épreuves blanches, les abandons et les cases les plus aidées.
- **Export** « Excel » (CSV, séparateur `;`, BOM UTF-8) et impression.
- **Confidentialité** : les fichiers sont lus en mémoire seulement et rien n'est enregistré. Le recalcul passe par `withData`, qui redirige temporairement `localStorage.getItem` vers le fichier ; la progression stockée sur l'ordinateur du professeur n'est pas touchée.

### v43.21 – Pièces jointes et classement dans toute l'application (6 décembre 2026)
- **Pièces jointes dans l'épreuve blanche.** Les 3 e-mails (à Marc, devis au client, accusé de réception) ont la même zone 📎 que les dossiers :
  - « Joindre un fichier » ouvre l'explorateur ; on peut aussi glisser le fichier, voir l'aperçu ou retirer la pièce jointe ;
  - l'explorateur est commun (`pjFiles`, `openFiles`, `pjSet`…) : la variable `PJU` désigne le champ visé ; elle vaut `null` pour les dossiers ;
  - la zone porte `data-pj` (pas `data-u`), pour ne pas fausser l'enregistrement des réponses.
- **Correction des pièces jointes** :
  - e-mail à Marc : « (hors grille) Pièce jointe : le bon de commande du client » ;
  - bonus du devis : le devis en PDF et rien d'autre ;
  - bonus de l'accusé : aucune pièce jointe inutile.
  - La valeur enregistrée est la liste des fichiers (« devis », « bc »…), comme dans les dossiers.
- **Classement (fiche B7) visible à chaque étape de l'épreuve**, de 2 à 6 (`UQ2_CL`, `uq2Classe`). On y retrouve l'étagère avec les fardes, comme dans les dossiers, et les mêmes questions :
  - étape 2 : agrafer la demande, ordre dans la farde ;
  - étape 3 : mention « Accepté » ;
  - étape 4 : accusé avec la commande ;
  - étape 5 : bon de livraison avec la commande ;
  - étape 6 : règle des trois documents.
  - Le classement est noté en ⭐ bonus (3 blocs) et ne change pas la grille UQ2. Il n'est plus caché dans les bonus repliés.
- **« 🗄️ Armoire de classement » revient dans le bandeau.** Elle est masquée pendant l'épreuve blanche, où seule la farde papier est autorisée.
- Vérifié : sur 200 dossiers, la copie modèle réussit les 12 indicateurs et tous les bonus.

### v43.22 – Accessibilité : troubles dys, TDA/H, élèves en intégration (validée le 6 décembre 2026)
Cadre : décret FWB du 7 décembre 2017 (aménagements raisonnables), protocoles et PIA des élèves. Principe : des aides pour tous, sans étiquette, et aucun diagnostic enregistré.

- **Étape 1 – « Aa Mon confort »** : bouton du bandeau, accessible à tous ; réglages gardés dans `papyrus_confort` et dans la sauvegarde.
  - Présentation :
    - taille du texte (1 ; 1,1 ; 1,2 ; 1,35 – zoom) ;
    - police plus lisible (Verdana, espacement des lettres et des mots) ;
    - interligne plus grand ;
    - fond crème ;
    - règle de lecture (bande qui suit la souris ou la case active) ;
    - grands boutons et grandes cases ;
    - mode concentration (aucune animation, seule la section active est bien visible, case active entourée) ;
    - chronomètre masqué dans l'épreuve blanche, avec alerte 10 minutes avant chaque heure limite.
  - Mots expliqués au survol (`GLOSS`, 18 termes : HTVA, TVAC, échéance, Cc, jours ouvrables…) : une explication par mot et par écran, jamais dans les documents.
  - **💬 Phrases types** dans tous les e-mails (dossiers et épreuve), insérées à l'endroit du curseur.
  - **📐 Aide-mémoire des calculs** et **📅 calendrier des jours ouvrables**, en fenêtres déplaçables.
  - Pendant l'épreuve blanche, les aides de contenu (mots expliqués, phrases, aide-mémoire, calendrier) ne sont permises qu'avec l'aménagement « aides ». La présentation reste libre.
- **Étape 2 – Aménagements réglés par le professeur** : Espace professeur › « ♿ Aménagements de l'élève » (`papyrus_amen`).
  - **Temps majoré d'un tiers** : remises à 93, 147 et 200 minutes (`cur.tt = 4/3`, figé au début de l'épreuve).
  - **Aides autorisées pendant l'épreuve blanche.**
  - **Lecture des consignes à voix haute** : bouton 🔊 sur les missions et les consignes (voix de l'appareil), seulement pour l'élève concerné.
  - **Tolérance orthographique** dans la correction (`orthoSoft` : un mot proche d'un mot attendu est accepté).
  - L'élève voit ses aménagements mais ne peut pas les changer.
  - Chaque épreuve garde ses aménagements (`hist.amen`). Le résultat affiche « Épreuve passée avec aménagements raisonnables : … ». Le tableau de classe et l'export Excel les indiquent.
- **À faire par le professeur** : reporter dans Papyrus les aménagements des PIA, élève par élève, sur son appareil.

### v43.24 – Épreuve blanche, fiche de lecture (8 décembre 2026)
- **Quantités** : la calculatrice 🧮 est retirée de la colonne « Quantité ». Les dossiers UQ2 ne demandent aucune conversion : le client écrit déjà le nombre de pièces. La case reste une saisie libre (clavier numérique sur tablette).
- **« Quelle question pose le client ? »** : menu déroulant (`UQ2_QOPT`) de 8 réponses. Elles reprennent les 5 questions possibles (frais de port, validité, délai de livraison, remise, paiement) et ajoutent 3 leurres (stock, TVA comprise, comment commander). Il y a une seule bonne réponse.
  - Correction : la réponse choisie est comparée à `s.question`. Une copie ancienne en texte libre (épreuve en cours, historique) est corrigée comme avant (`QRE`).
  - Le corrigé affiche la bonne réponse du menu et la phrase du client.
- Tolérance sur « Article demandé » : tranchée en v43.25.
- Tests : 500 dossiers, copie modèle 12/12, copie vide 0, ancienne réponse en texte libre toujours acceptée, mauvais choix refusé.
- `APP_VER = '43.24'` ; `sw.js` : cache `papyrus-v43-24`.

### v43.25 – « Article demandé » et Dossiers complets ouverts (8 décembre 2026, décisions de l'enseignant)
- **Règle validée** pour la colonne « Article demandé » de la fiche de lecture (indicateur « Articles » de l'enveloppe 1). Une désignation partielle est acceptée si elle contient :
  1. le nom de l'article (papier, cahier, feutre, classeur…) ;
  2. ce qui le distingue des articles voisins de la même famille du catalogue : format, couleur, taille, quadrillage, et le conditionnement quand c'est la seule différence (étui de 4 / de 8, à la pièce).
  - Le code de l'article suffit toujours.
  - On n'exige jamais plus que ce que le client a écrit : si sa propre formulation ne distingue pas deux articles, ils ne sont pas départagés.
  - Une désignation qui convient mieux à un autre article (« papier A3 » pour du A4) est refusée.
  - Code : `uq2ArtOk(code, réponse, mots du client)`, `uq2Tok`, `uq2Voc` (mots du client + désignation du catalogue).
- **Exemple sous le titre de la colonne** (`.uqartex`) : « papier blanc A4 ✔ – papier ✘ – papier A4 ✘ ».
- **Ancienne règle conservée pour les anciennes épreuves** : chaque épreuve mémorise `ar` (2 = nouvelle règle). Une épreuve commencée avant la v43.25 ou déjà dans l'historique est corrigée et revue avec l'ancienne règle (`UQ2_AR`).
- **Dossiers complets : 10 niveaux** : la condition « maîtriser une unité du parcours d'apprentissage » est supprimée. L'élève choisit librement. Seule la formation avec Marc reste demandée aux débutants, comme pour l'entraînement ciblé.
- Tests : toutes les formulations des clients sont acceptées pour leur propre article ; 500 dossiers, copie modèle 12/12 ; copie vide 0.
- `APP_VER = '43.25'` ; `sw.js` : cache `papyrus-v43-25`.

### v43.27 – Épreuve blanche : fiche de lecture fusionnée avec celle des Dossiers complets (8 décembre 2026, choix de l'enseignant : « fusion »)
- **Fiche de lecture de l'enveloppe 1** :
  - d'abord les 5 questions des Dossiers complets, dans le même ordre et avec les mêmes menus : canal (menu `CANAUX`, `e1.canal`), code du client (`e1.ccode`, déplacé depuis la fiche client), livraison ou retrait (menu, `e1.mode`), date (calendrier), question du client ;
  - puis, sous « Et pour l'épreuve UQ2 : », les questions de la grille : auteur, client concerné (nom), objet, quantités et articles, adresse en cas de livraison (`e1.livl`).
- **Menu de la question** : les 6 réponses des Dossiers complets (`UQ2_QOPT`). Les choix de la v43.24-25 (stock, TVA, commande) sont encore lisibles dans les anciennes copies (`UQ2_QOLD`).
- **Correction** :
  - critère « Livraison » (indicateur 4) : menu juste + date juste + adresse si livraison. Une ancienne copie sans menu est corrigée comme avant ;
  - canal : remarque « (hors grille) » dans l'indicateur 1 ;
  - les 12 indicateurs et leurs seuils sont inchangés.
- **Fiche client** : statut TVA, remise, conditions de paiement (le code est passé dans la fiche de lecture).
- Tests : 500 dossiers, copie modèle 12/12, copie vide 0, ancienne copie (texte « Retrait au magasin ») toujours acceptée, mauvais choix livraison/retrait refusé.
- `APP_VER = '43.27'` ; `sw.js` : cache `papyrus-v43-27`.

### v43.28 – Épreuve blanche : un seul tableau pour la demande et sa traduction (8 décembre 2026, demande de l'enseignant)
- Le tableau « Que demande le client ? » (fiche de lecture) contient maintenant 4 colonnes en 2 groupes :
  - « Ce que le client demande » : Quantité, Article demandé (avec l'exemple) ;
  - « Traduction en articles du catalogue (P3) » : Code, PU pro HTVA.
- L'ancienne section « 3. Traduis la demande en articles du catalogue » est supprimée. Les clés ne changent pas (`e1.lq`, `e1.la`, `e1.trc`, `e1.trp`) : correction, anciennes copies et historique inchangés.
- Les indicateurs 4 (fiche de lecture) et 6 (traduction) restent corrigés séparément.
- `APP_VER = '43.28'` ; `sw.js` : cache `papyrus-v43-28`.

### v43.29 – Épreuve blanche : report automatique entre les étapes d'une même enveloppe (8 décembre 2026, proposition de l'enseignant)
- **Ce qui est repris** (`uq2PfMap`) :
  - enveloppe 1, étape 1 → étape 2 (devis) : pour chaque ligne remplie de la fiche de lecture, le code, l'article (mots de l'élève, dans « Désignation »), la quantité et le PU ; les conditions de paiement de la fiche client → en-tête du devis ;
  - enveloppe 3, étape 5 → étape 6 (facture) : « Qté à facturer » → « Qté » de la facture ;
  - enveloppe 2 : rien à reprendre (la commande confirmée reprend déjà les codes et désignations).
- **Règle** (`uq2Prefill`, appelée à chaque affichage d'une étape) :
  - une case vide ou encore identique à la dernière valeur reprise suit sa source : si l'élève corrige l'étape 1, le devis se met à jour ;
  - une case modifiée par l'élève n'est plus jamais écrasée ;
  - tout reste modifiable jusqu'à la remise de l'enveloppe.
  - Mémoire des valeurs reprises : `cur.ans['_pf']` (JSON), sauvegardée avec l'épreuve.
- **Affichage** : cases reprises en bleu clair (`.uqpf`) tant qu'elles ne sont pas modifiées, et note « 🔁 Les cases en bleu clair reprennent ce que tu as écrit à l'étape n… ».
- Correction inchangée (les reprises sont le travail de l'élève ; principe de l'erreur non reportée).
- `APP_VER = '43.29'` ; `sw.js` : cache `papyrus-v43-29`.

### v43.30 – Retour avec Marc : correction en deux temps (8 décembre 2026, option B validée par l'enseignant)
- **Accès** : sur l'écran du résultat, un encadré de Marc propose « 🗣️ Commencer le retour avec Marc » (puis « Reprendre », puis « Revoir les explications »). Après une épreuve qui contient des erreurs, l'enchaînement automatique vers une nouvelle épreuve (30 s) est supprimé : Marc attend l'élève.
- **Écran** (`uq2Oral`) : un onglet par étape (nombre d'erreurs) ; à gauche, la production de l'élève en lecture seule, avec chaque case fausse entourée en rouge et numérotée ; à droite, les bulles de Marc, avec les mêmes numéros. En dessous de 1100 px, les deux colonnes s'empilent.
- **Temps 1 – l'élève corrige** : Marc montre la case (« Total TVAC : regarde bien cette case. Il y a une erreur. »), sans la solution. L'élève écrit sa correction et choisit dans un menu **où il a vérifié dans la farde** (13 sources : document reçu, P2, P3, P6, CGV art. 2, 4, 5 et 6, checklists B1, A3 et B3, règle des trois documents, règle du STOP). Tout est enregistré au fur et à mesure (`h.oral`). « ✅ J'ai fini : Marc m'explique » verrouille les corrections.
- **Temps 2 – Marc explique** : pour chaque erreur, le verdict (✅ corrigé et justifié / 🟡 correction juste mais mauvaise source, ou l'inverse / ❌), la réponse écrite, la correction et la source de l'élève, puis l'explication de Marc avec les chiffres du dossier et la source dans la farde. Les cases corrigées et justifiées passent au vert dans la copie.
- **Colonne « Après l'oral »** de la grille : un indicateur non acquis à l'écrit devient acquis si, en comptant les erreurs **corrigées et justifiées**, le critère de réussite officiel est atteint (même seuil qu'à l'écrit : `uq2Need`). La compétence est recalculée (`uq2Decide(G, oral)`, `h.resO`). L'écrit (`h.res`) n'est pas modifié.
- **Erreurs prises en compte** : tous les éléments de la grille faux à l'écrit (`uq2Points`), même dans un indicateur acquis. Les remarques « hors grille » restent dans le détail du résultat. Le message à Marc (tâche 4) forme un seul point : l'élève le réécrit.
- **Vérification d'une correction** (`uq2PtCheck`) : la copie est recorrigée avec la correction de l'élève (même règle qu'à l'écrit) ; pour un montant, la valeur exacte du dossier ; pour un article, le bon code et le bon prix pro.
- Fonctionne aussi pour l'entraînement sur une enveloppe. Une épreuve ancienne dont les réponses ne sont plus gardées (au-delà des 20 dernières) n'a pas de retour.
- `data-ro` ajouté aux cases en lecture seule (`UI`, `UDt`, `USel`, `USelA`, `UTx`) pour entourer les erreurs.
- Tests : 250 dossiers avec erreurs semées (1656 erreurs) : chaque erreur a une explication et une case repérée ; la bonne correction est toujours acceptée ; la réponse fausse de l'élève n'est jamais acceptée. Parcours complet testé (temps 1, temps 2, grille « après l'oral »).
- **À faire par l'enseignant** : relire les explications (annexe en fin de brief).
- Non fait : la colonne « Après l'oral » n'apparaît pas encore dans le tableau de classe de l'espace professeur.
- `APP_VER = '43.30'` ; `sw.js` : cache `papyrus-v43-30`.

### v43.32 – Corrections après test de l'enseignant (8 décembre 2026)
- **Étape 5, les 3 documents côte à côte** : la colonne « Montant HTVA » de la commande confirmée et du devis dépassait du cadre (jusqu'à 124 px masqués) et semblait vide. Les tableaux du trio sont resserrés (`.tri .tmini`, police 11 px, cellules plus étroites, montants sur une ligne). Mesuré : plus aucun débordement à 1366, 1280, 1180 et 1024 px.
- **Retour avec Marc, numérotation** : les pastilles suivent l'ordre des cases dans la copie, de haut en bas (avant : l'ordre des indicateurs, d'où un 6 et un 7 au-dessus du 1). Position calculée dans `uq2Points` à partir de la copie en lecture seule.
- **« (personne) »** : ce texte ne s'affiche plus que pour les champs Cc et Cci vides d'un e-mail. Un menu laissé vide (canal, livraison ou retrait) s'affiche vide dans la copie.
- `APP_VER = '43.32'` ; `sw.js` : cache `papyrus-v43-32`.

### v43.44 – Un seul modèle de facture dans toute l'application (8 décembre 2026, décision de l'enseignant)
- **Modèle unique** = la facture de l'épreuve blanche UQ2 (enveloppe 3), complétée pour couvrir les 18 niveaux : en-tête (Papyrus | client), « Facture n° », tableau Date de facturation / Date d'échéance / Référence client / Document d'origine, lignes (Description, Qté, Prix unit. HTVA, Remise %, TVA, [Formule], Montant HTVA), puis le pied complet : Sous-total des marchandises HTVA (après remises) • Frais de livraison • Frais accessoires (emballage perdu non repris, assurance…) • Remises accordées • Rabais accordés • TOTAL HTVA • Escompte … % • TVA à … % sur une base imposable de … (2 lignes, ou une par taux) • Emballages consignés (non soumis à la TVA) • TOTAL À PAYER (TVAC) • Total à payer à l'échéance ; bas de page : conditions, communication structurée, IBAN, réserve de propriété. Les lignes qui ne concernent pas la facture restent visibles (grisées « — » dans les leçons et exercices, vides dans l'épreuve et les dossiers).
- `factModel(o)` (exercices et leçons ; particulier : prix TVAC, « dont TVA ») ; `fmSample(o)` (petite facture pour les exercices de dates et de numéros) ; `u6InvDoc` réécrit ; SF 6.7 deux taux : TVA demandée par taux (`th`, `tl`) au lieu de la TVA totale.
- Convertis : SF 2.3, 2.5 (échéance), 6.2, 6.4, 6.5, 6.6, 6.7 (18 niveaux et exemples des leçons).
- **Épreuve blanche UQ2, enveloppe 3** (`uq2FactTable`) : nouvelles lignes `e3.smht`, `e3.acc`, `e3.trab`, `e3.escp`, `e3.esc`, `e3.cons`, `e3.tech` ; « Sous-total HTVA » devient « TOTAL HTVA » ; consigne « une ligne qui ne concerne pas cette facture reste vide ». **Correction inchangée** (12 indicateurs, mêmes clés notées) : les nouvelles lignes ne sont pas notées.
- **Dossiers complets** (devis, commande, facture : `quoteTable`) : la ligne escompte et la base imposable sont toujours affichées (notées seulement s'il y a un escompte) ; nouvelle ligne « Total à payer à l'échéance » (`tech`, notée s'il y a un escompte : total TVAC + escompte).
- Tests : t_q 500/500 (modèle 12/12), t_oral2, t_u6 (840 exercices), t_lv18 (3 600 factures), t_docs (1 680 documents), interfaces : sans erreur.
- `APP_VER = '43.44'` ; `sw.js` : cache `papyrus-v43-44`.

### v43.45 – Correction du tampon « Reçu le » (8 décembre 2026, bug signalé par l'enseignant)
- Bug : le tampon se déplaçait mais ne s'apposait pas quand l'élève posait la **face** du tampon sur le cadre (le test ne regardait que la position du pointeur, qui tient le manche, 70 à 90 px plus haut). De plus, le fantôme du tampon héritait de `bottom:16px` (classe `.bigstamp`) et s'étirait jusqu'au bas de l'écran.
- Correction : `stampZoneAt(x,y,ghost)` : le cadre est atteint si le pointeur est dedans **ou** si la face du tampon (bas du tampon, marge de 10 px) touche le cadre ; le cadre s'allume en vert dès qu'il est atteint ; fantôme sans `bottom`/`right`/animation. Valable partout où l'on tamponne (épreuve blanche UQ2, enveloppe 2 ; dossiers complets, étape 3). Le mode « clic sur le tampon puis clic sur le cadre » est inchangé.
- Tests : dépôt par la face (UQ2 et dossiers) ✓, dépôt par le pointeur ✓, dépôt loin du cadre refusé ✓.
- `APP_VER = '43.45'` ; `sw.js` : cache `papyrus-v43-45`.

### v43.48 – Épreuve blanche UQ2 : trois modes (9 décembre 2026, décisions de l'enseignant)
- **Choix du mode** à l'entrée de l'épreuve blanche complète : 3 cartes (`UQ2_MODES`), mémorisé dans `cur.am` et `h.am` (`acc`, `env`, `exam`). Le dossier est le même dans les trois modes ; seul change le moment de la correction. « Entraînement sur une enveloppe » reste inchangé.
  - 🤝 **Accompagné** : correction après chaque étape ; pas de chronomètre.
  - ✉️ **Par enveloppe** : correction après chaque enveloppe ; chronomètre **par enveloppe** de 70, 40 et 40 min (93, 53 et 53 avec le temps majoré), arrêté pendant la correction (`cur.et`, `UQ2_ENV_MIN`). Si le temps est écoulé : remise automatique, puis correction.
  - 🎓 **Conditions d'examen** : inchangé (grille officielle, « prêt(e) pour l'UQ2 », retour avec Marc) ; **+1 étoile Papyrus** (`h.bm`).
- **Correction active** (modes 1 et 2, `uq2FixOpen`, `uq2FixRender`, `uq2FixCheck`) : reprend la mécanique du retour avec Marc (`uq2Points`, `uq2PtCheck`, `uq2Expl`, `UQ2_SRC`).
  - Les cases fausses sont entourées et numérotées ; l'élève corrige et choisit **où il a vérifié dans la farde** (obligatoire avant de vérifier).
  - **2 essais** (`UQ2_FIX_TRIES`) ; une case est réglée si la correction **et** la source sont justes. Remarques après l'essai 1 : bonne correction mais mauvaise source, bonne source mais correction fausse, ou pas encore.
  - Puis Marc explique chaque erreur (réglée seul(e) à l'essai 1 ou 2, ou expliquée).
- **Valeurs corrigées reprises** (`uq2FixApply`) : les corrections justes de l'élève, sinon le corrigé (`uq2Model`). Si un article, une quantité ou une traduction reste faux, tout le tableau des articles de la fiche de lecture est remplacé par le corrigé (lignes cohérentes). Le report automatique (`uq2Prefill`) transmet ensuite ces valeurs : fiche de lecture → devis, quantités à facturer → facture. Les montants à plusieurs cases (remise par ligne, TVA) ne sont pas réécrits : les enveloppes suivantes donnent des documents justes.
- **Mode accompagné** : une étape corrigée est en **lecture seule** (relecture possible) ; l'étape suivante reste verrouillée tant que la précédente n'est pas corrigée (`uq2Work`, `cur.ok`).
- **Bilan des modes 1 et 2** (`uq2ResultG`) : **note au premier essai** (`cur.ans1` : réponses figées à l'ouverture de chaque correction ; grille des 12 indicateurs triée par tâche), tableau par étape (erreurs, corrigées seul(e) à l'essai 1 ou 2, expliquées : `h.flog`), bonus, remédiation, copie au premier essai, copie corrigée, corrigé. **Aucun verdict de compétence, ni retour avec Marc, ni enchaînement automatique.**
- **Conseil de Marc** (`uq2Reco`, `uq2RecoBox`) sur l'écran d'accueil (carte « 💡 Conseillé par Marc ») et dans chaque résultat :
  - aucune épreuve → Accompagné ;
  - Accompagné : 4 compétences au premier essai → Par enveloppe, sinon Accompagné (tâches à surveiller) ;
  - Par enveloppe : tout réussi → Conditions d'examen ; une ou deux enveloppes réussies → Par enveloppe (et l'entraînement sur l'enveloppe ratée) ; moins de la moitié des indicateurs → Accompagné ;
  - Conditions d'examen : prêt(e) → examen ; 1 compétence manquante → retour avec Marc puis examen ; 2 ou plus → Par enveloppe.
  - Le conseil reste dans les modes proposés par le professeur.
- **Espace professeur › Paramètres UQ2** : « Modes proposés aux élèves » (`uq2Cfg().modes`, au moins un). Ex. : seulement « Conditions d'examen » les dernières semaines.
- **Suivi** : colonne Mode dans « Mes épreuves blanches » (« 1er essai : n / 12 » pour les modes guidés), abandons avec le mode, tableau de classe (« + n guidée(s) »), détail de l'élève, export Excel (nouvelle colonne « Épreuves guidées »), panneau enseignant. « Dernière épreuve » et alertes ne tiennent compte que des conditions d'examen (`uq2IsCert`).
- Tests (`t_modes.py`, Playwright) : 55 vérifications des trois modes (correction, essais, sources, reprise des valeurs, lecture seule, chronomètre par enveloppe et remise automatique, bilan, conseil, réglage professeur, tableau de classe, abandon) ; régression : 300 dossiers, copie modèle 12/12.
- `APP_VER = '43.48'` ; `sw.js` : cache `papyrus-v43-48`.

### v43.49 – Correction sur place, farde flottante (9 décembre 2026, retours de l'enseignant après test du mode Accompagné)
- **Correction sur place** (modes Accompagné et Par enveloppe ; remplace l'écran de correction séparé de la v43.48) :
  - l'élève reste sur son document, avec les documents reçus à gauche ; chaque case fausse est entourée en rouge et numérotée ;
  - un panneau de Marc (collant en haut du travail) donne une **piste** par case : piste 1 avant l'essai 1, piste 2 (plus précise) avant l'essai 2. Clic sur une piste = aller à la case ;
  - l'élève corrige **directement dans la case** (plus de réponse à réécrire, plus de question « Où as-tu vérifié ? ») ; « 🔎 Vérifier mes corrections (essai n / 2) » ;
  - après 2 essais, Marc **inscrit la bonne réponse** (case en bleu) avec l'explication et la source dans la farde ; l'étape passe en lecture seule ; « Continuer ».
  - Mode Par enveloppe : onglets « Étape n » dans le panneau ; chronomètre arrêté pendant la correction.
- **Toutes les cases sont vérifiées** (`uq2Cells`, `uq2QCells`, `uq2FCells`), et plus seulement les éléments de la grille :
  - étape 1 : canal, code client, livraison/retrait, date, question, auteur, client, objet, chaque ligne de la demande (quantité, article, code, prix ; article manquant ; ligne en trop), adresse, statut TVA, remise, conditions ;
  - étapes 2 et 3 (devis, commande confirmée) : en-tête du devis (n°, validité, délai, conditions, signataire), chaque ligne (désignation, quantité, prix, formule, total, réduction %, réduction €, formule, total après réduction, taux TVA ; article manquant ou code faux), pied (sous-total, formule, frais de livraison, total HTVA, formule, taux, base, TVA, formule, total TVAC, formule) ; contrôle croisé, e-mail à Marc (destinataire, objet, contenu, formules d'appel et de politesse, signature) ;
  - étape 4 : préparation, validation, registre, farde ; étape 5 : les trois quantités par ligne ;
  - étape 6 : échéance, référence client, document d'origine, chaque ligne, pied ; lignes sans objet (escompte, emballages…) qui doivent rester vides.
  - Mêmes règles de tolérance que la grille (`uq2Grade`, `uq2ArtOk`, `uqCalc`) et règle de l'erreur non reportée pour les montants (un montant juste à partir des valeurs de l'élève est accepté). Formules : `isTabFx` + `evalExpr`, résultat égal au montant attendu.
  - Vérifié : sur 400 dossiers, la copie modèle ne déclenche aucune erreur (74 134 cases).
  - Bonus et classement (étoiles) : non vérifiés ici, inchangés.
- **Mode Accompagné : l'étape suivante reprend les bonnes réponses** (`uq2Prefill` lit le corrigé) : devis ← fiche de lecture, facture ← quantités à facturer. Message : « Les cases en bleu clair reprennent les bonnes réponses de l'étape n, corrigées avec Marc. »
- **Farde flottante pendant l'épreuve blanche** (`openFarde`, classe `.ffloat`) : fenêtre déplaçable par sa barre de titre, redimensionnable par les bords et les coins (souris ou doigt), sans voile gris : l'élève continue à écrire dans ses cases pendant que la farde est ouverte. Hors épreuve : tiroir comme avant.
- Libellés : « Quel est le client concerné ? » (« L'organisation qui demande le devis – entreprise, école, administration –, pas la personne. Écris son nom comme dans la fiche client P6. ») ; « Qui est l'auteur de la demande ? » (« La personne qui écrit ou qui appelle : son nom et sa fonction. ») ; délai de livraison : « … jours » dans la case.
- Note au premier essai, journal par étape (`flog`), bilan et conseil de Marc : inchangés.
- Édition « Épreuves blanches » reconstruite par le script `build_uq.py` (mêmes transformations qu'en v43.48-UQ).
- Tests : `t_modes.py` (56 vérifications, sur les deux éditions), `t_cells.py` (400 dossiers), `t_uq.py`.
- Correctif (9 décembre, après livraison) : l'onglet « ➕ Hors farde » plantait sur une règle sans source (`(r.src||[])`).
- V44 : plateforme UQ seule tirée de la v43.49 (voir `Papyrus-UQ-brief-V44.md`). D'abord appelée V40, renommée V44.
- `APP_VER = '43.49'` (édition : '43.49-UQ') ; `sw.js` : cache `papyrus-v43-49` (édition : `papyrusuq-v43-49`).

## Annexe – Les explications de Marc (à relire par l'enseignant)

Un exemple réel par type d'erreur (dossier indiqué entre parenthèses). Les montants, noms et dates changent selon le dossier ; le texte de la règle et la source dans la farde restent les mêmes. Code : `uq2Expl`, `uq2CalcTxt`, sources acceptées dans `uq2PtSpec` (`src`).

### Tâche 1 – auteur, client, objet
- **Auteur de la demande** (UQ2-AFLR0) : L'auteur est la personne qui a écrit ou appelé : M. Kevin Deneufbourg, gérant. Son nom et sa fonction se trouvent dans la signature ou dans le message noté. Attendu : M. Kevin Deneufbourg, gérant.
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison)
- **Client concerné** (UQ2-AFLR0) : Le client est l'organisation, pas la personne : C09 – Borinage Immo. Le code se trouve dans la fiche client (P6).
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison) ou P6 – Les fiches clients
- **Objet du message** (UQ2-AFLR0) : L'objet dit en quelques mots ce que veut le client : ici, une demande de prix (demande d'offre, de devis).
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison)

### Tâche 1 – éléments de la demande
- **Articles** (UQ2-AFLR0) : Relève chaque article avec les mots du client et ce qui le distingue des articles voisins (format, couleur, taille…). Le client demande : boîtes de 500 enveloppes recyclables 110 x 220 sans fenêtre ; classeurs à levier colorés dos 8 cm ; classeurs à levier gris dos 8 cm ; étuis de 4 surligneurs Stabilo Boss.
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison)
- **Livraison [livraison]** (UQ2-AFLR0) : Le client veut être livré à l'agence (Grand-Route 210, Quaregnon), au plus tard le 21/04/2027. Pour une livraison, note aussi l'adresse.
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison)
- **Livraison [retrait]** (UQ2-Q3ER6) : Le client écrit qu'il viendra chercher la marchandise : c'est un retrait au magasin, le 22/12/2026.
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison)
- **Quantités** (UQ2-AFLR0) : Une quantité par article, celle du client : 2 ; 3 ; 5 ; 3.
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison)
- **Question posée** (UQ2-AFLR0) : Le client demande : « Quelle est la durée de validité de votre devis ? ». La bonne réponse dans le menu : La durée de validité de l'offre. Ton devis devra répondre à cette question.
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison)

### Tâche 2 – fiche client
- **Conditions de paiement** (UQ2-AFLR0) : Fiche P6 de Borinage Immo : 30 jours date de facture.
  - Sources acceptées : P6 – Les fiches clients
- **Remise [C03]** (UQ2-PV391) : Fiche P6 : École fondamentale libre Sainte-Marie a une remise de 5 % dès 250 € HTVA. Note le taux et le seuil.
  - Sources acceptées : P6 – Les fiches clients
- **Remise [autres]** (UQ2-AFLR0) : La fiche P6 de Borinage Immo ne prévoit aucune remise. Écris « aucune » : une case vide ne dit rien.
  - Sources acceptées : P6 – Les fiches clients
- **Statut TVA** (UQ2-AFLR0) : Fiche P6 de Borinage Immo : Assujetti – BE 0082.947.074.
  - Sources acceptées : P6 – Les fiches clients

### Tâche 2 – traduction en articles
- **« article »** (UQ2-AFLR0) : Dans le catalogue P3, « boîtes de 500 enveloppes recyclables 110 x 220 sans fenêtre » correspond à l'article 702 – Enveloppes 100 % recyclables ; 80 g ; 110x220 ; sans fenêtre (500 pièces). Borinage Immo est un client professionnel : il paie le prix pro HTVA, 22,45 € (et pas le prix magasin TVAC).
  - Sources acceptées : P3 – Le catalogue

### Tâche 3 – calcul du devis
- **Frais de port [9,50]** (UQ2-AFLR0) : CGV, article 5 : la livraison est gratuite dès 150 € HTVA. Ici, les marchandises après remise font 115,20 € : moins de 150 €, on ajoute 9,50 € HTVA de frais de port.
  - Sources acceptées : P7 – CGV, article 5 (livraison et frais de port)
- **Frais de port [gratuit]** (UQ2-4BJR2) : CGV, article 5 : la livraison est gratuite dès 150 € HTVA. Ici, les marchandises après remise font 280,65 € : la livraison est gratuite (0,00 €).
  - Sources acceptées : P7 – CGV, article 5 (livraison et frais de port)
- **Frais de port [retrait]** (UQ2-Q3ER6) : Le client vient chercher la marchandise au magasin : le retrait est toujours gratuit (CGV, article 5). Frais de port : 0,00 €.
  - Sources acceptées : P7 – CGV, article 5 (livraison et frais de port)
- **Remise [C03 sous 250]** (UQ2-PV391) : La fiche P6 de École fondamentale libre Sainte-Marie prévoit 5 % de remise dès 250 € HTVA. Ici, les marchandises font 94,90 € : moins de 250 €, donc pas de remise (0,00 €).
  - Sources acceptées : P6 – Les fiches clients ou P8 – Checklist B1 (établir un devis)
- **Remise [aucune]** (UQ2-AFLR0) : La fiche P6 de Borinage Immo ne prévoit aucune remise : la remise est de 0,00 €.
  - Sources acceptées : P6 – Les fiches clients ou P8 – Checklist B1 (établir un devis)
- **Remise [remise]** (UQ2-4BJR2) : La fiche P6 de École fondamentale libre Sainte-Marie prévoit une remise de 5 % dès 250 € HTVA de marchandises. Ici, les marchandises font 295,42 € : la remise s'applique. Remise = 295,42 € × 5 % = 14,77 €.
  - Sources acceptées : P6 – Les fiches clients ou P8 – Checklist B1 (établir un devis)
- **TVA** (UQ2-AFLR0) : Le taux de TVA de chaque article est dans le catalogue P3 (colonne « Code TVA »). Les frais de port suivent le taux de 21 %. TVA = 124,70 € × 21 % = 26,19 €. Total TVA = 26,19 €.
  - Sources acceptées : P3 – Le catalogue ou P7 – CGV, article 4 (prix et TVA) ou P8 – Checklist B1 (établir un devis)
- **Total HTVA** (UQ2-AFLR0) : Total HTVA = marchandises 115,20 € − remise 0,00 € + frais de port 9,50 € = 124,70 €.
  - Sources acceptées : P8 – Checklist B1 (établir un devis) ou P3 – Le catalogue
- **Total TVAC** (UQ2-AFLR0) : Total TVAC = total HTVA 124,70 € + TVA 26,19 € = 150,89 €. Un professionnel paie le prix pro HTVA : la TVA s'ajoute toujours à la fin (CGV, article 4).
  - Sources acceptées : P8 – Checklist B1 (établir un devis)

### Tâche 4 – contrôle de la commande
- **Article (ligne de contrôle) [identique]** (UQ2-AFLR0) : Sur cette ligne, la commande reprend exactement le devis : il fallait choisir « Oui, identique ».
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison) ou P8 – Checklist A3 (une commande de client arrive)
- **Article (ligne de contrôle) [écart]** (UQ2-AFLR0) : Compare la commande au devis, ligne par ligne (checklist A3) : il y a un écart – remplacé par l'article 603. Choisis « Non, écart » et précise-le.
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison) ou P8 – Checklist A3 (une commande de client arrive)
- **La date de livraison demandée [identique]** (UQ2-PV391) : Sur cette ligne, la commande reprend exactement le devis : il fallait choisir « Oui, identique ».
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison) ou P8 – Checklist A3 (une commande de client arrive)
- **La date de livraison demandée [écart]** (UQ2-BMX95) : Compare la commande au devis, ligne par ligne (checklist A3) : il y a un écart – date de livraison : 15/12/2026 au lieu du 16/12/2026. Choisis « Non, écart » et précise-le.
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison) ou P8 – Checklist A3 (une commande de client arrive)
- **Les prix unitaires repris [identique]** (UQ2-AFLR0) : Sur cette ligne, la commande reprend exactement le devis : il fallait choisir « Oui, identique ».
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison) ou P8 – Checklist A3 (une commande de client arrive)
- **Les prix unitaires repris [écart]** (UQ2-HRZ93) : Compare la commande au devis, ligne par ligne (checklist A3) : il y a un écart – prix de l'article 201 : 3,87 € au lieu de 4,30 €. Choisis « Non, écart » et précise-le.
  - Sources acceptées : 📄 Le document reçu (demande, commande, bon de livraison) ou P8 – Checklist A3 (une commande de client arrive)

### Tâche 4 – message au responsable
- **Ton message à Marc Dupont** (UQ2-AFLR0) : Règle du STOP : tu ne modifies rien seul, tu préviens Marc. Ton message doit nommer chaque écart (l'article et la nature de l'écart) : article 604 remplacé par 603. Il doit aussi proposer une suite (par exemple : contacter le client pour confirmer).
  - Sources acceptées : P8 – Règle du STOP ou P8 – Checklist A3 (une commande de client arrive)

### Tâche 5 – recalcul de la commande
- **Nouveau total TVAC** (UQ2-AFLR0) : La commande confirmée reprend les articles et les quantités du bon de commande, aux prix du devis (réponse de Marc). On recalcule tout : marchandises 112,80 € − remise 0,00 € + port 9,50 € = 122,30 € HTVA ; TVA 25,68 € ; total TVAC 147,98 €. Les frais de port se décident sur le montant de la commande (CGV, article 5).
  - Sources acceptées : P8 – Checklist A3 (une commande de client arrive) ou P8 – Checklist B1 (établir un devis) ou P3 – Le catalogue

### Tâche 6 – qui prépare, qui valide
- **Prépare la commande** (UQ2-AFLR0) : C'est Enzo Russo, magasinier-livreur, qui prépare les commandes (organigramme P2, checklist A3).
  - Sources acceptées : P2 – L'équipe et l'organigramme ou P8 – Checklist A3 (une commande de client arrive)
- **Valide** (UQ2-AFLR0) : Règle des quatre yeux : la personne qui prépare n'est pas celle qui valide. C'est Sophie Lambert, cheffe magasinière, qui valide (organigramme P2, checklist A3).
  - Sources acceptées : P2 – L'équipe et l'organigramme ou P8 – Checklist A3 (une commande de client arrive)

### Tâche 6 – où inscrire, où classer
- **Où classer** (UQ2-AFLR0) : Checklist A3 : tant qu'elle n'est pas facturée, la commande se classe dans la farde « Commandes clients en cours ».
  - Sources acceptées : P8 – Checklist A3 (une commande de client arrive)
- **Où inscrire** (UQ2-AFLR0) : Checklist A3 : toute commande de client s'inscrit dans le registre des commandes clients (pas celui des fournisseurs).
  - Sources acceptées : P8 – Checklist A3 (une commande de client arrive)

### Tâche 7 – quantités à facturer
- **ligne de facture [abime]** (UQ2-5HV97) : Règle des trois documents : on facture seulement ce qui a été commandé, livré et accepté. Commandé et livré : 4 ; mais le bon de livraison signale 1 article(s) abîmé(s), refusé(s) et repris par le livreur : ils ne sont pas acceptés. Quantité à facturer : 3.
  - Sources acceptées : P8 – Règle des trois documents ou P8 – Checklist B3 (établir une facture de vente) ou 📄 Le document reçu (demande, commande, bon de livraison)
- **ligne de facture [erreur]** (UQ2-W7GR4) : Règle des trois documents : on facture seulement ce qui a été commandé, livré et accepté. Commandé : 2 ; mais le livreur a apporté un autre article (601), refusé et repris : l'article 607 n'a pas été livré. Quantité à facturer : 0.
  - Sources acceptées : P8 – Règle des trois documents ou P8 – Checklist B3 (établir une facture de vente) ou 📄 Le document reçu (demande, commande, bon de livraison)
- **ligne de facture [manque]** (UQ2-4BJR2) : Règle des trois documents : on facture seulement ce qui a été commandé, livré et accepté. Commandé : 2 (commande confirmée) ; livré : 1 seulement – la réserve du bon de livraison signale 1 manquant(s). Quantité à facturer : 1.
  - Sources acceptées : P8 – Règle des trois documents ou P8 – Checklist B3 (établir une facture de vente) ou 📄 Le document reçu (demande, commande, bon de livraison)
- **ligne de facture [normal]** (UQ2-AFLR0) : Règle des trois documents : on facture seulement ce qui a été commandé, livré et accepté. Commandé : 2 (commande confirmée) ; livré : 2 (bon de livraison). Quantité à facturer : 2.
  - Sources acceptées : P8 – Règle des trois documents ou P8 – Checklist B3 (établir une facture de vente) ou 📄 Le document reçu (demande, commande, bon de livraison)

### Tâche 8 – calcul de la facture
- **Date d'échéance** (UQ2-AFLR0) : Fiche P6 : Borinage Immo paie « 30 jours date de facture ». Facture du 22/04/2027 → échéance le 22/05/2027.
  - Sources acceptées : P6 – Les fiches clients ou P8 – Checklist B3 (établir une facture de vente) ou P7 – CGV, article 6 (paiement)
- **Remise [C03 sous 250]** (UQ2-PV391) : On facture ce qui a été livré et accepté (étape 5). La fiche P6 de École fondamentale libre Sainte-Marie prévoit 5 % de remise dès 250 € HTVA. Ici, les marchandises font 77,85 € : moins de 250 €, donc pas de remise (0,00 €).
  - Sources acceptées : P6 – Les fiches clients ou P8 – Checklist B3 (établir une facture de vente)
- **Remise [aucune]** (UQ2-AFLR0) : On facture ce qui a été livré et accepté (étape 5). La fiche P6 de Borinage Immo ne prévoit aucune remise : la remise est de 0,00 €.
  - Sources acceptées : P6 – Les fiches clients ou P8 – Checklist B3 (établir une facture de vente)
- **Remise [remise]** (UQ2-4BJR2) : On facture ce qui a été livré et accepté (étape 5). La fiche P6 de École fondamentale libre Sainte-Marie prévoit une remise de 5 % dès 250 € HTVA de marchandises. Ici, les marchandises font 282,65 € : la remise s'applique. Remise = 282,65 € × 5 % = 14,14 €.
  - Sources acceptées : P6 – Les fiches clients ou P8 – Checklist B3 (établir une facture de vente)
- **TVA** (UQ2-AFLR0) : On facture ce qui a été livré et accepté (étape 5). Le taux de TVA de chaque article est dans le catalogue P3 (colonne « Code TVA »). Les frais de port suivent le taux de 21 %. TVA = 122,30 € × 21 % = 25,68 €. Total TVA = 25,68 €.
  - Sources acceptées : P3 – Le catalogue ou P7 – CGV, article 4 (prix et TVA) ou P8 – Checklist B3 (établir une facture de vente)
- **Total HTVA** (UQ2-AFLR0) : On facture ce qui a été livré et accepté (étape 5). Total HTVA = marchandises 112,80 € − remise 0,00 € + frais de port 9,50 € = 122,30 €.
  - Sources acceptées : P8 – Checklist B3 (établir une facture de vente)
- **Total TVAC** (UQ2-AFLR0) : On facture ce qui a été livré et accepté (étape 5). Total TVAC = total HTVA 122,30 € + TVA 25,68 € = 147,98 €. Un professionnel paie le prix pro HTVA : la TVA s'ajoute toujours à la fin (CGV, article 4).
  - Sources acceptées : P8 – Checklist B3 (établir une facture de vente)
