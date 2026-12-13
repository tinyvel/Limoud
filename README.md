# Limoud

Appli d'étude (PWA) : socle commun + piliers (Talmud, Micra, Dirshu).

- `index.html` : coquille + numéro de version (`VERSION`, à changer à chaque mise à jour)
- `core/` : socle commun (notes, stockage, traduction, vocalisation, la'azim, abréviations, références bibliques cliquables (`refs.js`), commentateurs, réglages, choix du pilier)
- `piliers/talmud.js`, `piliers/torah.js` (pilier **Micra** : le nom affiché est « Micra », l'identifiant interne reste `torah` pour conserver notes, marque-pages et noms de fichiers), `piliers/dirshu.js` : tout ce qui est propre à chaque pilier
- `boot.js` : démarrage
- `dirshu/` : calendrier Dirshu (Michna Beroura) : `dirshu_manifest.json` (années disponibles, règle de conservation) + un fichier par année ; pour ajouter une année : déposer son fichier dans ce dossier et l'ajouter à `annees` dans le manifest
- `laazim/` : un .json par traité (Talmud)
- Textes modifiables sans toucher au code : `objectifs*.txt`, `atouts*.txt` (dont `*-dirshu.txt`), `commentateurs-talmud.txt`, `commentateurs-torah.txt`, `lexique-torah.txt`, `lexique-talmud.txt`, `lexique-dirshu.txt` (abréviations propres à chaque pilier : « abréviation = développement :: sens français », le sens français étant facultatif ; complète ou remplace le lexique intégré)

- Notes (`core/notes.js`) : écran « Mes notes personnelles » (plus récentes d’abord, recherche, export et partage des notes cochées, origine Micra/Talmud/Dirshu dans le titre, confirmation de suppression, aperçu limité à 10 lignes)
- Notes (`core/notes.js`) : écran « Mes notes personnelles » (plus récentes d’abord, recherche, export et partage des notes cochées, origine Micra/Talmud/Dirshu dans le titre, confirmation de suppression, aperçu limité à 10 lignes)
- Talmud : accueil > « les six ordres » (`tOrders`, `ORDRES` dans `piliers/talmud.js`) > traités de l’ordre > page du traité
- Références cliquables (`core/refs.js`) : livres bibliques (verset précisé grâce à la traduction anglaise de Sefaria quand elle le donne ; « שם י"ב » = même livre, chapitre 12) et passages du Talmud (traité + folio, ex. סנהדרין ס"ד), qui ne sont jamais lus comme des abréviations

- Abréviations (`core/abbr.js`, v0.14) : chaque sens s'affiche entre guillemets, d'abord le sens français du lexique (`:: …`), sinon la définition du dictionnaire de Sefaria (API `words`, mot-vedette identique au développement), sinon la traduction automatique « à vérifier »
