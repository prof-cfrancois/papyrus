# Papyrus – Brief de reprise (après la version B, v42)

À joindre au premier message d'une nouvelle conversation, avec `index.html` (version 42). Il complète le brief « version A » (contexte, décisions du 4 décembre 2026, conventions) : garder les deux.

## Ce que contient la v41 (version A livrée le 4 décembre 2026)
- **Carte de compétences = parcours principal** (bouton « 🗺️ Ma carte »). Cycle 1, unités 0 à 8 : 0 = formation avec Marc ; 2 à 5 actives ; 1, 6, 7, 8 affichées « bientôt » (8 : facultatif en 5e).
- **17 compétences** : 2.1 montant d'une ligne · 2.2 remise · 2.3 TVA · 2.4 pied du devis · 2.5 dates et échéances · 2.6 calculer avec un tableur (CM 7.3.2) — 3.1 lire une demande · 3.2 trouver l'article · 3.3 règles du devis · 3.4 l'offre en droit — 4.1 réceptionner · 4.2 contrôler avec le devis · 4.3 date de livraison · 4.4 contrat conclu — 5.1 lire un BL · 5.2 règle des trois documents · 5.3 réserves, réclamations, propriété (CM 3.4.1).
- **Boucle par compétence** : leçon avec Marc (3-4 écrans + « À retenir ») → exercices générés (3 réussis ouvrent le test) → mise en situation (étape ciblée d'un dossier, ou situation au tableur pour 2.6 ; recommandée, non bloquante) → test (5 questions, 2 tableaux pour 2.6, sans aide) → si I ou TI : remédiation (rappel, erreurs du test, 3 exercices guidés du même type), puis nouveau test. 3 remédiations sans succès = compétence signalée (espace professeur).
- **Seuils du test** : TB ≥ 90 % · B ≥ 75 % · S ≥ 50 % · I ≥ 30 % · TI en dessous. Les dossiers affichent aussi TB/B/S/I/TI (anciennes étiquettes IG et F supprimées).
- **Mini-tableur** hors connexion (formules belges : `=C2*D2`, `=SOMME(E2:E5)`, `=ARRONDI(x;2)`, `=SI(…;…;…)`, `21%`), clic sur une cellule pour insérer son adresse, « Recopier vers le bas », export .xlsx (formules converties pour Excel) et .csv. « Mon tableur » libre gardé dans le navigateur.
- **Leçons imprimables** : version élève (leçon, à retenir, exercices, auto-évaluation) et version professeur (ancrage EPL + FESeC, corrigé, grille indicateur · descripteur · réponse attendue · niveau · commentaire, erreurs fréquentes). Mêmes exercices dans les deux versions (graine fixe).
- **Espace professeur** : carte de l'élève (imprimable), levée d'un signalement, 17 leçons en deux versions.
- **Les 10 paliers = « Mode défi »** : s'ouvre quand une unité est maîtrisée (ou si l'élève a déjà un parcours, ou si le professeur le place à un palier).
- **Sauvegarde .json** : emporte aussi `papyrus_comp` (carte) et `papyrus_tableur`.

## Choix validés par l'enseignant (4 décembre 2026, après la v41)
1. « Appliquer » est conseillé, pas obligatoire, avant le test.
2. Le mode défi reste fermé tant qu'aucune unité n'est maîtrisée (sauf parcours déjà commencé ou palier fixé par le professeur).
3. Les dossiers utilisent l'échelle TB/B/S/I/TI.
4. À vérifier : les noms des icônes dans `sw.js` (`manifest.webmanifest`, `apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`) doivent correspondre aux fichiers du dépôt.

## Ce qu'ajoute la v42 (version B : remédiation par type d'erreur, 4 décembre 2026)
- **Catalogue de 64 erreurs types** (`ERR`) : nom, « ce que tu as fait », règle, exemple, variantes d'exercices qui l'entraînent. Exemples : mauvaise colonne de prix, unité de vente, TVA comprise calculée à 21 %, TVA oubliée sur les frais, seuil des 150 €, week-end compté, 30 jours ≠ 1 mois, confusion validité/relance, pas de formule au tableur, nombres au lieu des adresses, plage E2;E4, écart non vu, règle du STOP, réserve non lue, facturer ce qui est commandé, réserve de propriété…
- **Diagnostic** : chaque case connaît ses réponses fausses typiques (`err`) et son erreur par défaut (`ed`) ; sinon erreurs générales (arrondi, ordre de grandeur, un jour d'écart, case vide, mauvais article des CGV). Cellules du tableur diagnostiquées à part.
- **Exercices** : sous chaque case fausse, Papyrus nomme l'erreur reconnue et rappelle la règle.
- **Test raté** : erreurs reconnues affichées ; la remédiation montre une fiche par erreur (ce qui s'est passé, règle, exemple), puis 3 à 5 exercices guidés, chacun ciblé sur une erreur (« Objectif : ne plus faire l'erreur … »), avec une variante qui l'entraîne. Si l'élève refait la même erreur, Papyrus le lui signale.
- **Professeur** : tableau « Erreurs types de l'élève » (en exercice, en test, dernière fois, piste de remédiation) dans la carte de l'élève ; colonne « Erreurs types » dans la carte imprimée ; leçons professeur avec le tableau des erreurs types reconnues par compétence.
- Les erreurs sont gardées dans `papyrus_comp` (champ `errs` de chaque compétence) : elles voyagent avec la sauvegarde .json.

## Technique
- Code de la version A regroupé à la fin du script principal (blocs « VERSION A », « MINI-TABLEUR », « RÉFÉRENTIEL », « ÉCRANS », « LEÇONS IMPRIMABLES »). Une compétence = un objet de `COMPS` (leçon, à retenir, erreurs, grille, générateur `gen(i)`).
- `APP_VER = '42'` ; `sw.js` : cache `papyrus-v42`, page en « réseau d'abord » (mise à jour immédiate), icônes facultatives.
- Code de la version B : bloc « VERSION B — REMÉDIATION PAR TYPE D'ERREUR » (catalogue `ERR`, `diagField`, `diagCell`, `errRecord`).
- Tests Playwright (55) : 823 réponses fausses typiques reconnues, retour ciblé, remédiation par type d'erreur, tableau professeur ; correction 100 % sur 30 dossiers (paliers 1-10), tutoriel complet, hors connexion, tablettes 1024/1180/1366 px sans débordement, cohérence de 680 exercices générés, boucle complète, signalement, export .xlsx relu par openpyxl.

## Suite prévue
- ~~B : remédiation par type d'erreur~~ (fait, v42) · C : unités 6 à 8 (facture Peppol, note de crédit, paiement) · D : écran professeur de classe (carte de classe, erreurs fréquentes, missions, export des grilles) · E : atelier de contenus et pont vers Odoo.
- Unité 1 « Le client » (3.2.1, 5.2.1) à construire.
- Idée notée pendant la version A : inclure la carte dans le code de progression.
