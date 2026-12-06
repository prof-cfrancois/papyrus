# Papyrus – Brief de reprise (v43.5 : Mode UQ2, 1re livraison)

À joindre au premier message d'une nouvelle conversation, avec `index.html` (v43), `sw.js` et le brief « Mode UQ2 » (feuille de route). Il complète les briefs « version A » et v42 : garder les trois.

## Décisions de l'enseignant (6 décembre 2026)
1. Clients des dossiers UQ2 : C02 à C12. Pas d'articles à 6 % dans les dossiers UQ2. La fiche « Classer et archiver » devient **B7**.
2. Arrondi des montants : 3e décimale de 0 à 4 → on garde ; de 5 à 9 → +1 cent (règle de l'application).
3. Critères « 3 sur 4 » et « 5 sur 6 » quand le nombre d'éléments varie : seuil = nombre d'éléments × proportion officielle, **arrondi vers le haut**. L'épreuve complète compte 4 articles par défaut (réglable).
4. La farde de classement qui fait foi : **« Commandes clients en cours »**.
5. Auteur de la demande : **noms fictifs + fonction** (2 contacts par client, C02 à C12, `UQ2_CONTACTS`).
6. Livraison en deux temps : v43, puis v44.

## Proposition pour les cas que la farde ne tranche pas (à valider)
- **Remise C03 et frais de port après une livraison partielle** : le générateur UQ2 écarte les dossiers où la livraison changerait la réponse (seuil de 250 € ou de 150 €). La règle n'intervient donc jamais dans une épreuve blanche. En partie 1, la v42 garde sa règle : la remise et les frais de port se décident sur la commande.
- **« Comptant à la livraison » (C12)** : la date d'échéance de la facture est la date de la facture. La réponse « comptant » est aussi acceptée.

## Ce que contient la v43
**Ajouté en v43.5 (6 décembre 2026, demande de l'enseignant)**
- **Accueil – « 🎯 Entraînement ciblé : une étape au choix »** (`cibleCard`, `cibleStart`, `cibleDone`) :
  - l'élève choisit l'une des 6 étapes du Mode défi et une difficulté (4 niveaux → paliers 1, 3, 5 et 10) ;
  - les étapes précédentes sont déjà faites, l'élève travaille seulement l'étape choisie, avec Vérifier et Coup de pouce ;
  - en fin d'étape : note au premier essai et bouton « Encore une fois cette étape (nouveau client) » ;
  - les dernières notes par étape s'affichent sur la carte ; clé `papyrus_cible`, emportée par la sauvegarde .json.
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
- **Corrections de la v42** :
  - l'escompte est retiré des fiches C08, C10 et C11 ; en partie 1 (palier 7 et plus), il est donné par une consigne du patron, marquée [hors UQ2] ;
  - les ajouts aux articles 5 et 6 des CGV et au glossaire sont retirés de la farde ;
  - B4 devient B7 ;
  - la référence FESeC est retirée ;
  - les savoir-faire sont renommés « SF 2.1 » et accompagnés du code et du classement du profil de formation (`PF`, `SF_PF`), avec l'étiquette [UQ2] / [hors UQ2] ;
  - les paliers sont étiquetés ;
  - le n° de devis suit l'année du devis (DEV-AAAA-NNN).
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
  - enveloppe 1 : fiche de lecture, fiche client, devis avec zone de calcul ;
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

### v43.6 – Nouvelle arborescence (validée le 6 décembre 2026)
- **Page d'accueil « Papyrus »** à chaque ouverture (`showWelcome`) : logo, prénom, « Une stagiaire / Un stagiaire », question « As-tu déjà suivi des cours commerciaux ? », liens « 📂 J'ai une sauvegarde » et « 🔑 J'ai un code ».
- Élève déjà connu : « Bonjour X 👋 – Continuer » et « Ce n'est pas moi » (`notMe`) : proposition de sauvegarder sa progression, puis effacement des clés `papyrus_*` après double confirmation.
- **Menu** (`goHome`) : 4 tuiles dans l'ordre de l'apprentissage, avec la progression de chacune :
  1. Ma carte de compétences (barre « x / 17 ») ;
  2. Entraînement ciblé (dernières notes par étape) → écran `cibleScreen` ;
  3. Mode défi (palier en cours ; 🔒 avec la raison écrite) → écran `defiScreen`, qui contient l'Armoire de classement ;
  4. Épreuve blanche UQ2 (J – n, dernier résultat ; toujours ouverte).
- Lien « 🎬 Voir ou revoir l'introduction » : l'introduction ne démarre plus seule (`?intro` dans l'adresse la lance toujours).
- Débutant : bandeau « Ta première mission : la formation avec Marc » ; entraînement ciblé et Mode défi verrouillés jusqu'à la fin de la formation.
- Supprimés : « 🎲 Entraînement libre » (plus de bouton ; la fonction reste dans le code) et la liste « Mes dossiers de cette séance ».
- Bandeau réduit à « 🏠 Menu », « 📁 Ma farde Papyrus », « 💾 Ma sauvegarde ». L'armoire est dans le Mode défi (écran et dossier), le tableur dans la carte.
- **Fil d'Ariane** (`crumb`) sous le bandeau : Menu › Ma carte › Unité 2 › SF 2.2…, Menu › Épreuve blanche UQ2 › Enveloppe 1…, etc.

### v43.7 – Calculatrice dans l'épreuve blanche (6 décembre 2026)
- Un bouton 🧮 accompagne chaque case où un calcul est demandé :
  - devis et commande confirmée : total HTVA de ligne, réduction (€), montant après réduction, sous-total, total HTVA, bases et montants de TVA, total TVAC ;
  - facture : montant de ligne, remises, sous-total, bases et montants de TVA, total à payer ;
  - fiche de lecture : quantités à convertir (le résultat est inséré sans arrondi).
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

### v43.9 – Voix off dans l'introduction animée (6 décembre 2026)
- Toute la cinématique est lue à voix haute :
  - la bande-annonce (« Papyrus SRL présente… ») ;
  - le titre ;
  - chaque réplique entre les personnages ;
  - la narration au poste de travail ;
  - la carte de fin.
- La synthèse vocale est celle du navigateur (`speechSynthesis`), sans fichier audio. Les voix françaises sont choisies dans cet ordre : belges, puis françaises ; voix installées sur l'appareil d'abord, car elles fonctionnent hors connexion.
- Une voix par rôle quand l'appareil en a plusieurs :
  - les femmes (Nadia, Sophie, Julie) ;
  - les hommes (Cédric, Karim, Marc, Enzo, Lucas) ;
  - la ou le stagiaire, selon le personnage choisi ;
  - le narrateur.
- Avec une seule voix, la hauteur change selon le rôle.
- La réplique suivante attend la fin de la lecture (lecture auto : 0,7 s après la voix). Un clic passe à la suite et coupe la voix.
- Bouton « 🔊 Voix off : oui / non » dans la cinématique, mémorisé (`introGet().voice`). Sans voix française sur l'appareil : « 🔇 Voix off indisponible » et l'introduction fonctionne comme avant.
- Ce que la voix lit est un peu adapté : « 8 h 25 » devient « 8 heures 25 », les émojis et les guillemets sont retirés.

### v43.10 – Voix off enregistrée (6 décembre 2026)
- **Abandon de la synthèse vocale du navigateur** : elle était jugée trop robotique, et ses changements de hauteur la rendaient artificielle.
- **Voix neuronale française unique**, féminine et sans accent régional : Kokoro v1.0, voix « ff_siwis », licence Apache 2.0, générée hors ligne. Elle lit toute la cinématique comme une vraie voix off.
- **Fichiers audio** :
  - 47 extraits MP3 (40 kbit/s, 3 min 35 au total) intégrés à `index.html` (`<script id="voxdata">`, 1,5 Mo) ;
  - même rendu sur tous les appareils ;
  - fonctionne hors connexion, sans rien installer.
- **Le prénom de l'élève n'est pas prononcé** : il est seulement affiché, parce qu'il ne peut pas être enregistré à l'avance (« Ah, c'est toi ! », « Entre ! »…).
- **Notifications du poste de travail** : elles sont lues sans les noms variables. Exemples : « Quelqu'un décroche à l'accueil… », « une lettre d'un client ».
- **Prononciations corrigées** : Mons (« monss »), Enzo (« ènzo »), e-mail, S.R.L., 8 heures 25, papyrus point bé.
- **Rythme** :
  - la bande-annonce enchaîne les phrases sans les couper ;
  - le titre attend la fin de la voix ;
  - les étapes du poste de travail sont espacées pour laisser finir chaque phrase.
- **Modifier un texte de la cinématique** : il faut regénérer son extrait (script `gen_vox.py`, Kokoro). Sinon, la réplique s'affiche sans voix.

### v43.11 – Introduction sans voix off, contenu précisé (6 décembre 2026)
- **Voix off supprimée** (jugée trop artificielle) : plus de bouton, plus de son, `index.html` revient à 0,85 Mo. La v43.10 est abandonnée ; l'introduction se lit à l'écran, avec la « Lecture auto ».
- **Scénario précisé** d'après la présentation de l'entreprise donnée par l'enseignant :
  - **Nadia** : elle sert les particuliers au comptoir ; horaires du magasin (lu–ve 8 h 30 – 17 h 30, sa 9 h – 13 h).
  - **Cédric François** :
    - propriétaire et directeur général (CEO), il assure la gestion quotidienne ;
    - activité : papeterie, fournitures scolaires, matériel de bureau ; services : photocopies, impressions de livres et de prospectus ;
    - clients pros (écoles, administrations, entreprises) facturés au prix pro HTVA ; particuliers au comptoir ou sur la boutique en ligne, au prix magasin TTC ;
    - PME de 9 personnes, « toi compris(e) » accordé selon le personnage : 8 membres du personnel dont un étudiant jobiste, et la ou le stagiaire.
  - **Karim** : les pros commandent par téléphone, par e-mail, sur la boutique en ligne ou auprès du délégué commercial, ou se servent en libre-service (cash & carry).
  - **Enzo** : livraison en camionnette dans la région de Mons, sinon par bpost.
  - **Lucas** : présent le samedi et à la rentrée.
  - **Julie** : photocopies, impressions de livres et de prospectus.
- **Bande-annonce** : « Des écoles. Des administrations. Des entreprises. Des particuliers. »
- **Correction** : les noms de famille composés s'affichent correctement dans les bulles (« Karim El Amrani »).

### v43.12 – TVA dans l'introduction, fin d'introduction au choix, sortie de la formation (6 décembre 2026)
- **Cédric François, sur la TVA** (correction demandée par l'enseignant) :
  - les professionnels paient le prix pro, hors TVA (HTVA) : sur la facture, on ajoute la TVA ;
  - le total de la facture est donc toujours TVA comprise (TVAC) ;
  - les particuliers paient le prix magasin, déjà TVA comprise (TVAC).
- ⚠ **À valider** : la farde (P1, « Sa clientèle », texte de la Séquence 0) contient encore « reçoivent une facture au prix pro (HTVA) ». Elle n'a pas été modifiée, car elle reproduit le document papier mot pour mot.
- **Fin de l'introduction** : elle ne lance plus de séquence d'apprentissage.
  - Le bouton principal « 🏠 Aller au menu » mène au menu, où l'élève choisit.
  - Pour un débutant, un bouton secondaire propose « Commencer tout de suite ma formation avec Marc ».
- **Formation avec Marc** :
  - un bouton « ✕ Quitter » est toujours visible dans la bulle de Marc ;
  - il demande une confirmation, puis ramène au menu ;
  - la formation recommence au début du dossier.

### v43.13 – Formation avec Marc : « Essaie d'abord, Marc t'aide si tu bloques » (validée le 6 décembre 2026)
- **Choix du mode** au premier lancement, mémorisé dans `papyrus_tuto.mode` :
  - « 🤝 Accompagne-moi » : Marc remplit la 1re ligne d'articles aux étapes 1 et 2 ;
  - « 🚀 Je me lance » : aucun exemple.
- **Déroulé de chaque étape** :
  1. mission en une bulle ;
  2. 2 ou 3 questions de réflexion en un clic (`TUTO_Q`) ; une mauvaise réponse donne une piste, sans la solution ;
  3. tampon (étape 3) ;
  4. ligne modèle (mode « Accompagne-moi », étapes 1 et 2) ;
  5. **travail libre** : l'élève remplit tout ; un bandeau en bas de l'écran affiche le nombre de cases remplies ;
  6. **relecture** : 3 points à cocher (`TUTO_CHK`) avant « Je fais vérifier » ;
  7. correction des cases en rouge, si besoin ;
  8. **bilan** : réussite du premier coup ou nombre de vérifications, indices utilisés, point à surveiller.
- **Indices à la demande** (bouton 💡), case par case :
  - niveau 1 : où chercher ;
  - niveau 2 : comment faire ;
  - niveau 3 : Marc remplit la case ;
  - aux étapes 5 et 6, le niveau 3 n'est plus disponible.
- **Volume** : environ 30 bulles au lieu de 110 ; plus aucune case n'est dictée.
- **Progression enregistrée par étape** (`papyrus_tuto.at`) : « Reprendre à l'étape X » ou « Recommencer ». « ✕ Quitter » garde la progression.
- **Indices** (`papyrus_tuto.hints` par étape, `hb` par case) :
  - visibles dans le bilan d'étape, sur l'écran de fin de formation et dans le panneau enseignant (total, détail par étape, 3 cases les plus aidées) ;
  - **pas dans la carte de compétences** : la carte mesure la maîtrise (tests), les indices sont une aide d'apprentissage ;
  - « Faire refaire la formation » remet les indices à zéro.
- L'ancien parcours pas à pas reste dans le code (`buildTutoItemsV1`), mais il n'est plus utilisé.

### v43.14 – Nouveaux noms des modules (6 décembre 2026)
- « Ma carte de compétences » devient **« 🧭 Mon parcours d'apprentissage »** : 17 savoir-faire, un à la fois (leçon, exercices, mise en pratique, test).
- « Mode défi : les 10 paliers » devient **« 🏆 Dossiers complets : 10 niveaux »** : des dossiers entiers, de la demande de prix à la facture, de plus en plus difficiles.
  - « palier » devient « niveau » dans tous les textes visibles ; le code garde `palier`, `PALIERS` et `CAMP`.
  - Le bilan des dossiers (`campReport`) devient « 📋 Mon bilan », pour ne pas le confondre avec « Mon parcours ».
- Dans un savoir-faire, la phase « Mise en situation » devient **« Mise en pratique »**, pour ne pas la confondre avec les dossiers complets.
- Menu, dans l'ordre : 1. Apprendre – Mon parcours d'apprentissage · 2. S'exercer – Entraînement ciblé · 3. S'entraîner – Dossiers complets · 4. Se tester – Épreuve blanche UQ2.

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

### v43.16 – Menu principal par chapitres (6 décembre 2026)
- **🏠 Menu** (`goHome`) : la liste des chapitres, puis une carte en pointillés « D'autres chapitres arriveront ici ».
- **Chapitre 1** : « 🤝 Assurer la gestion des clients – depuis la demande d'offre jusqu'à la facture de vente ».
  - Sa carte résume l'avancement (savoir-faire maîtrisés, niveau des dossiers complets, épreuves blanches). Pour un débutant, elle affiche aussi « Commence par ta formation avec Marc ».
  - L'écran du chapitre (`goChap`) contient les 4 tuiles (Mon parcours d'apprentissage, Entraînement ciblé, Dossiers complets, Épreuve blanche UQ2) et le bandeau de formation.
- **Fil d'Ariane** : le chapitre s'insère automatiquement (« Menu › Gestion des clients › … »). Les boutons « retour » des écrans du chapitre ramènent au chapitre.
- **Ajouter un chapitre** :
  1. ajouter une entrée au tableau `CHAPITRES` (id, ic, t, st, court, go, stat) ;
  2. écrire la fonction de son écran, sur le modèle de `goChap`.
  - Limite actuelle : `crumb()` insère toujours `CHAPITRES[0]`. Un 2e chapitre devra mémoriser le chapitre courant.

### v43.17 – Fenêtres de documents redimensionnables (6 décembre 2026)
- **Redimensionnement** par les 4 bords et les 4 coins, à la souris ou au doigt (pointer events) : largeur et hauteur, agrandir ou rétrécir.
  - Taille minimale : 260 × 160 px ; la fenêtre reste dans l'écran.
  - Le coin bas-droit porte une poignée visible.
- **Nouveaux boutons** dans la barre de la fenêtre :
  - « ↔ Ajuster » : le document occupe toute la largeur de la fenêtre, et suit quand on la redimensionne ; un 2e clic revient à 100 % ;
  - « ⛶ » : plein écran, puis retour à la taille précédente.
- Les boutons A− / A+ et le déplacement par la barre de titre ne changent pas.

### v43.18 – Formation : « Je me débrouille » / « J'ai besoin d'aide » (6 décembre 2026)
- **Bouton « 🙋 Je me débrouille »** dans la bulle de Marc :
  - Marc se retire, et le message « Marc te laisse travailler seul(e)… » s'affiche quelques secondes ;
  - l'élève avance seul avec les boutons habituels (Vérifier, Étape suivante) ;
  - le choix est mémorisé (`papyrus_tuto.solo`) ; il reste valable aux étapes suivantes et après une reprise ;
  - la progression par étape est toujours enregistrée (`nextStep` appelle `tutoProg`).
- **Bouton rond « 🆘 J'ai besoin d'aide »** (avatar de Marc), en bas à droite, tant que l'élève travaille seul :
  - Marc revient là où en est l'élève : travail en cours, correction des cases rouges ou bilan de l'étape ;
  - les indices sont tout de suite disponibles ;
  - Marc reste jusqu'au prochain « Je me débrouille ».
- **Panneau enseignant**, ligne « Travail en autonomie » : Marc renvoyé ou non, et nombre d'appels à l'aide (`papyrus_tuto.help`).

### v43.19 – En autonomie, l'élève garde la relecture et le bilan (6 décembre 2026)
- **Choix** : en mode « Je me débrouille », les questions de réflexion sautent (elles guident, et l'élève a choisi de ne plus être guidé). La relecture et le bilan restent.
- **Relecture** (`tutoSoloGate` et `tutoSoloCheck`) :
  - au premier clic sur « Vérifier », ou sur « Étape suivante », une fenêtre affiche les 3 points de relecture de l'étape (`TUTO_CHK`) ;
  - la vérification ne part qu'une fois les 3 points cochés ;
  - elle est demandée une seule fois par étape.
- **Bilan** (`tutoSoloBilan`) : quand l'étape est réussie, une fenêtre indique le nombre d'essais, le travail en autonomie et les indices éventuels.
  - Elle ajoute un conseil : autonomie justifiée, appel à Marc si l'élève doute, ou cases rouges à revoir.
  - Elle propose ensuite « Étape suivante → ».
- Avec Marc présent, rien ne change (bulle de relecture et bilan de Marc).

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

## Technique
- Bloc « VERSION C — MODE UQ2 » juste avant l'initialisation (`$('regdate')…; goHome();`).
- Données de la farde papier : `FARDE0` (HTML généré depuis la Séquence 0).
- `APP_VER = '43.22'` ; `sw.js` : cache `papyrus-v43-22`.
- Tests réalisés :
  - 1000 dossiers : solution cohérente, même dossier pour un même code, copie modèle = 12/12, copie vide = 0 ;
  - anti-répétition sur 60 dossiers ;
  - erreur non reportée (900 cas) ;
  - chronomètre simulé (70 et 151 min, application fermée) ;
  - enchaînement et pause ;
  - tablettes 1024, 1180 et 1366 px sans débordement ;
  - hors connexion ;
  - sauvegarde et restauration .json ;
  - v43.6 : page d'accueil, menu, verrous, fil d'Ariane, « Ce n'est pas moi » ;
  - partie 1 : correction à 100 % sur 30 dossiers (paliers 1 à 10) et exercices des 17 SF.
- Les 55 tests Playwright de la v42 n'étaient pas disponibles dans cette conversation : à relancer de votre côté.

## Suite : v44
- **Retour oral avec Marc** : repérer l'erreur, la corriger, la justifier par la farde (choix, puis rédaction), en s'appuyant sur le catalogue `ERR`. Cela remplit la colonne « Après l'oral ».
- **Remédiation ciblée** : 3 exercices facultatifs choisis selon les erreurs types de l'épreuve.
- **Espace professeur** :
  - saisie d'un code de dossier, puis impression vierge ou corrigée ;
  - lecture des sauvegardes .json des élèves ;
  - gabarits A4 vierges ;
  - fiche « Lire un document Papyrus ».
- Puis la version D : unités 6 à 8 (Peppol, note de crédit, paiement).
