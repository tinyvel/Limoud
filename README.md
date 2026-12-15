# Limoud

Appli d'étude (PWA) : socle commun + trois piliers.

## Glossaire (un seul nom par notion — à respecter dans le code, les fichiers et les textes)

| Pilier (l'œuvre) | Identifiant interne | Préfixes du code | Programme quotidien associé |
|---|---|---|---|
| Talmud | `talmud` | `ta…` (partiel : voir plus bas) | Daf Yomi (`dy…`) |
| Micra (Torah, Houmach) | `micra` | `mi…` / `MI_…` | Chnayim mikra |
| Michna Beroura | `michna-beroura` | `mb…` / `MB_…` | Dirshu (dossier `dirshu/`) |

- L'identifiant interne sert aux clés de stockage (`limoud-<id>-…`), aux écrans, aux compteurs et au nom des fichiers de pilier (`piliers/<id>.js`, `lexique-<id>.txt`, `objectifs-<id>.txt`, `atouts-<id>.txt`, `commentateurs-<id>.txt`, `img/<id>_cover.*`).
- « Dirshu » désigne uniquement le programme d'étude quotidien (calendrier dans `dirshu/`), jamais le pilier.
- « Torah » désigne le texte (Sefaria, `laazim/Torah.json`), jamais le pilier.
- Avant la v1.00, aucune compatibilité n'est garantie : notes et marque-pages peuvent être perdus d'une version à l'autre.
- Reste à harmoniser plus tard (non fait en v0.15 ni en v0.16) : les identifiants HTML/CSS (`#tsel`, `#dend`, `.dsub`…), et les noms de fonctions du Talmud sans préfixe (`bar`, `step`, `showDaf`…).

## Règles de maintenance
- **Style** : il est dans le bloc `<style>` de `index.html` (plus de fichier `css/limoud.css` : GitHub Pages servait une copie vide du fichier séparé en v0.15). Une seule source, pas de double.
- **Nouvelle version** : changer `VERSION` ET le `?v=…` des balises `<script>` de `index.html` (même numéro), pour que les téléphones ne gardent pas d'anciens fichiers en mémoire.
- **Diagnostic** : un petit script au début de `index.html` n'affiche rien en temps normal ; si l'accueil reste vide, il montre à l'écran l'erreur ou le fichier qui ne charge pas (à conserver).

- `index.html` (structure, **style**, chargement des scripts) : coquille + numéro de version (`VERSION`, à changer à chaque mise à jour)
- `core/` : socle commun (notes, stockage, traduction, vocalisation, la'azim, abréviations, références bibliques cliquables (`refs.js`), commentateurs, réglages, choix du pilier)
- `piliers/talmud.js`, `piliers/micra.js`, `piliers/michna-beroura.js` : tout ce qui est propre à chaque pilier
- `boot.js` : démarrage
- `dirshu/` : calendrier Dirshu (Michna Beroura) : `dirshu_manifest.json` (années disponibles, règle de conservation) + un fichier par année ; pour ajouter une année : déposer son fichier dans ce dossier et l'ajouter à `annees` dans le manifest
- `laazim/` : un .json par traité (Talmud)
- Textes modifiables sans toucher au code : `objectifs-<pilier>.txt`, `atouts-<pilier>.txt`, `commentateurs-<pilier>.txt`, `lexique-<pilier>.txt` (abréviations propres à chaque pilier : « abréviation = développement :: sens français », le sens français étant facultatif ; complète ou remplace le lexique intégré)

- Notes (`core/notes.js`) : écran « Mes notes personnelles » (plus récentes d’abord, recherche, export et partage des notes cochées, origine Micra/Talmud/Michna Beroura dans le titre, confirmation de suppression, aperçu limité à 10 lignes)
- Notes (`core/notes.js`) : écran « Mes notes personnelles » (plus récentes d’abord, recherche, export et partage des notes cochées, origine Micra/Talmud/Michna Beroura dans le titre, confirmation de suppression, aperçu limité à 10 lignes)
- Talmud : accueil > « les six ordres » (`tOrders`, `ORDRES` dans `piliers/talmud.js`) > traités de l’ordre > page du traité
- Références cliquables (`core/refs.js`) : livres bibliques (verset précisé grâce à la traduction anglaise de Sefaria quand elle le donne ; « שם י"ב » = même livre, chapitre 12) et passages du Talmud (traité + folio, ex. סנהדרין ס"ד), qui ne sont jamais lus comme des abréviations

- Abréviations (`core/abbr.js`, v0.14) : chaque sens s'affiche entre guillemets, d'abord le sens français du lexique (`:: …`), sinon la définition du dictionnaire de Sefaria (API `words`, mot-vedette identique au développement), sinon la traduction automatique « à vérifier »

- Michna Beroura, navigation libre (v0.16, `piliers/michna-beroura.js`, section « Navigation libre ») : accueil du pilier > « Navigation libre » (`mbVolumes`, six volumes `MB_VOLS` + accès direct à un siman) > simanim du volume (`mbVolume`) > siman (`mbFreeOpen`, `mbFreeDraw`) avec ◀ ▶ de siman en siman et sélecteur de se’if (`mbSeifPick`). Chaque se’if du Choulhan Aroukh est suivi des paragraphes de la Michna Beroura que Sefaria lui relie (champ `anchorRef` des liens) ; les paragraphes non rattachés sont placés en fin de siman. Mêmes identifiants de notes que le mode quotidien (`Shulchan Arukh, Orach Chayim s:k` / `Mishnah Berurah s:k`). Dernier siman ouvert : clé `limoud-michna-beroura-free`.
- Les bornes des six volumes (`MB_VOLS` : 1–127, 128–241, 242–344, 345–428, 429–529, 530–697) sont la répartition classique, à ajuster si l’édition de référence diffère.
- Michna Beroura, carte du siman (v0.17, `piliers/michna-beroura.js`) : bandeau = volume · numéro du siman (français + hébreu) · titre du siman (extrait du 1er se’if, traduction à la demande en touchant le titre, `TRD['t0']`) · nombre de se’ifim. Dans le texte de chaque se’if du Choulhan Aroukh, les balises invisibles de Sefaria `<i data-commentator="Mishnah Berurah" data-label="א">` deviennent des repères (א) (ב)… cliquables (`mbSeifParse`, `mbKTok`, `mbKJump`) ; la lettre donne le numéro du se’if katan (numérotation continue sur tout le siman, `heVal`). Les balises viennent de l’API v3 de Sefaria (`mbV3`, qui conserve les balises). Chaque se’if katan est placé sous son se’if, avec sa lettre en tête et un bouton ↑ pour revenir au se’if. Repli sans repères : liens Sefaria (`anchorRef`), puis paragraphes en fin de siman. Les repères ne sont pas vocalisés (`core/voc.js`).
