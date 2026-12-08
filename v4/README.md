# GARDIAN'S ASSISTANCE - site v4

Version 4 du site : copie de la version 2 (maquette Claude Design, décembre 2026) dont le hero de l'accueil a un fond bleu marine `#061433` (jeton `--hero-bg`) au lieu du fond noir. Les en-têtes des pages intérieures restent noirs. Site statique HTML, CSS et JavaScript, sans build ni dépendance. Indépendant de la version 1 (racine du dépôt).

## Lancer en local

Depuis la racine du dépôt :

```
python3 -m http.server 8000
```

puis ouvrir http://127.0.0.1:8000/v4/

## Structure

```
v4/
  index.html             Accueil
  services.html          Services (ancres #gardiennage #protection #rondes #acces #evenementiel #chantiers)
  implantations.html     Nos implantations
  a-propos.html          À propos
  temoignages.html       Témoignages clients (13)
  contact.html           Contact et recrutement (ancres #devis #coordonnees #recrutement)
  mentions-legales.html  Page provisoire (non maquettée)
  confidentialite.html   Page provisoire (non maquettée)
  404.html               Page d'erreur (chemins depuis la racine, pour Cloudflare Pages)
  _headers               En-tête X-Robots-Tag noindex (Cloudflare Pages)
  css/tokens.css         Couleurs, polices, espacements
  css/site.css           Base, en-tête, pied de page, composants partagés, formulaires
  css/pages/*.css        Styles propres à chaque page
  js/content.js          TEXTES À RENSEIGNER PAR LE CLIENT (fichier unique)
  js/config.js           Configuration des formulaires (Formspree, limites des CV)
  js/forms.js            Validation et envoi des formulaires
  js/nav.js              Menu repliable
  js/map.js              Carte Google Maps chargée après clic (recherche réglée dans js/config.js)
  js/implantations.js    Carte des implantations : surbrillance de la ville cliquée
  outils/version-assets.py  Ajoute ?v=<empreinte> aux liens CSS et JS (à lancer avant chaque commit qui modifie un CSS ou un JS)
  fonts/                 Barlow et Barlow Condensed (woff2, hébergées localement)
  images/                Visuels de la maquette, optimisés (2 tailles par photo)
```

L'en-tête et le pied de page sont recopiés dans chaque page HTML. Une modification se reporte dans les 9 fichiers. Seul l'attribut `aria-current="page"` du menu change d'une page à l'autre.

## Textes à renseigner

Tous les textes entre crochets de la maquette sont dans `js/content.js`. Remplacer la valeur entre guillemets, sans changer la clé. Ne pas inventer de valeur : laisser le crochet tant que l'information n'est pas validée.

Les pages Mentions légales et Confidentialité contiennent leurs propres mentions `[À COMPLÉTER]`, directement dans le HTML.

## Formulaires (Formspree)

1. Créer deux formulaires sur formspree.io (devis et candidature) et y régler l'adresse de destination.
2. Copier leurs identifiants (partie après `https://formspree.io/f/`) dans `js/config.js`.
3. Tant qu'un identifiant est vide, le formulaire affiche un message invitant à appeler ou à écrire.

Les CV sont limités aux formats PDF, DOC et DOCX, 5 Mo maximum (réglable dans `js/config.js`). L'envoi de pièces jointes par Formspree demande, à notre connaissance, une offre payante : à vérifier avant la mise en service.

Un champ caché `_gotcha` sert de piège anti-spam reconnu par Formspree.

## Publication

Projet Cloudflare Pages dédié (adresse à définir), branche `feat/v4`, répertoire racine `v4`, aucune commande de build. Configuration à faire avant la publication.

## Indexation

Pendant la phase de comparaison, toutes les pages portent `noindex, nofollow` (balise meta et en-tête `_headers`). À retirer à la mise en production.

## Cache des navigateurs

Cloudflare demande aux navigateurs de garder les fichiers CSS et JS 4 heures en cache. Pour qu'une modification soit visible tout de suite, chaque lien porte un numéro de version calculé à partir du contenu du fichier (`site.css?v=514b8534`). Après toute modification d'un CSS ou d'un JS, lancer :

```
python3 v4/outils/version-assets.py
```

