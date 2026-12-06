# Papyrus – Brief de reprise (v43 : Mode UQ2, 1re livraison)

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
  - code `UQ2-XXXX` qui redonne le même dossier (`uq2Gen(code)`, graine fixe, version `UQ2_GEN = 1`) ;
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

## Technique
- Bloc « VERSION C — MODE UQ2 » juste avant l'initialisation (`$('regdate')…; goHome();`).
- Données de la farde papier : `FARDE0` (HTML généré depuis la Séquence 0).
- `APP_VER = '43'` ; `sw.js` : cache `papyrus-v43`.
- Tests réalisés :
  - 1000 dossiers : solution cohérente, même dossier pour un même code, copie modèle = 12/12, copie vide = 0 ;
  - anti-répétition sur 60 dossiers ;
  - erreur non reportée (900 cas) ;
  - chronomètre simulé (70 et 151 min, application fermée) ;
  - enchaînement et pause ;
  - tablettes 1024, 1180 et 1366 px sans débordement ;
  - hors connexion ;
  - sauvegarde et restauration .json ;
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
