# Limoud

Appli d'étude (PWA) : socle commun + piliers (Talmud, Torah, Dirshu).

- `index.html` : coquille + numéro de version (`VERSION`, à changer à chaque mise à jour)
- `core/` : socle commun (notes, stockage, traduction, vocalisation, la'azim, abréviations, références bibliques cliquables (`refs.js`), commentateurs, réglages, choix du pilier)
- `piliers/talmud.js`, `piliers/torah.js`, `piliers/dirshu.js` : tout ce qui est propre à chaque pilier
- `boot.js` : démarrage
- `dirshu/` : calendrier Dirshu (Michna Beroura) : `dirshu_manifest.json` (années disponibles, règle de conservation) + un fichier par année ; pour ajouter une année : déposer son fichier dans ce dossier et l'ajouter à `annees` dans le manifest
- `laazim/` : un .json par traité (Talmud)
- Textes modifiables sans toucher au code : `objectifs*.txt`, `atouts*.txt` (dont `*-dirshu.txt`), `commentateurs-talmud.txt`, `commentateurs-torah.txt`, `lexique-torah.txt` (abréviations propres à la Torah : « abréviation = développement », complète ou remplace le lexique intégré)
