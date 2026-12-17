# NoMetaNoMate — L’art ASCII en mouvement

Portfolio personnel statique de **NoMetaNoMate**, UX/UI Designer. Une galerie éditoriale de neuf pièces cinétiques en art ASCII, construite en **HTML, CSS et JavaScript purs** — sans framework, sans build, sans dépendance à l’exécution.

**Site en ligne :** [https://nometanomate.github.io/](https://nometanomate.github.io/)

![Aperçu du portfolio — L’art ASCII en mouvement](assets/og-cover.jpg)

---

## Direction artistique

- **Minimalisme éditorial & références Nothing OS** : noir profond par défaut, blanc cassé, grille de points discrète, typographie de revue, micro-labels techniques et accents rouges rares.
- **Typographie** : *Instrument Serif* (titres et italiques), *Geist* (textes), *Geist Mono* (labels, index, données). Polices auto-hébergées au format WOFF2, sous-ensemble latin.
- **Mode clair / sombre** : sombre par défaut, bascule animée dans l’en-tête, préférence mémorisée dans `localStorage`.
- **Détails** : ticker défilant, sphère ASCII générée en `<canvas>` (~30 i/s), grain éditorial, révélations au scroll, transitions de filtres par morphing (`View Transitions API`, avec repli animé), survol des cartes, modale cinéma plein écran.
- **Respect de `prefers-reduced-motion`** : animations neutralisées, lecture au survol et sphère animée désactivées.

## Fonctionnalités

| Fonctionnalité | Détail |
| --- | --- |
| Galerie | 9 vidéos `.mp4` existantes, grille **3 colonnes** sur desktop, 2 sur tablette, 1 sur mobile |
| Filtres | Tout (9), Original (1), Anime (2), Dark Fantasy (2), Nature/Espace (4) |
| Lecture au survol | Sur pointeur fin uniquement, délai anti-clignotement de 140 ms, une seule vidéo à la fois, arrêt et libération du tampon à la sortie |
| Modale plein écran | `<dialog>` natif : vidéo avec contrôles, titre, description, tags, fiche technique, crédit, bouton de téléchargement du `.mp4` original, navigation précédente/suivante (boutons et flèches ←/→) |
| Accessibilité | Structure sémantique, lien d’évitement, focus visible, piège à focus dans la modale, fermeture par Échap, libellés ARIA, `aria-live` sur les filtres, contrastes AA (0 violation axe-core) |
| Liens profonds | `#piece-malenia`, `#piece-aurora`, etc. ouvrent directement la pièce |
| Sans JavaScript | Les posters restent visibles et un message explique les fonctions indisponibles |

## Optimisation du chargement

- **Aucun `.mp4` n’est téléchargé au chargement initial** : toutes les balises `<video>` portent `preload="metadata"` et un poster WebP, mais leur source (`data-src`) n’est attachée qu’au premier survol (ou par la modale au clic).
- Poids initial mesuré (HTML, CSS, JS, 4 polices, 9 posters WebP) : **moins de 900 Ko** (≈ 770 Ko mesurés sur GitHub Pages), sans aucune requête vidéo.
- Sortie de survol : `pause()` puis retrait de la source et `load()`, ce qui annule les requêtes en cours et réaffiche le poster.
- Les fichiers `.mp4` d’origine sont conservés tels quels, sans ré-encodage ni doublon.
- Les vidéos sont silencieuses (aucune piste audio) et les fichiers 4K restent sous la limite de 100 Mo par fichier de GitHub.

## Les neuf pièces

| N° | Titre | Catégorie | Fichier source | Format | Poids |
| --- | --- | --- | --- | --- | --- |
| 01 | Scarlet Darkness | Original | `scarlet-darkness-ascii-1080p.mp4` | 1920 × 1080 · 12,6 s | 14,2 Mo |
| 02 | Aurora Boréale | Nature/Espace | `aurora-ascii-1080p.mp4` | 1920 × 1080 · 10,0 s | 13,7 Mo |
| 03 | Malenia l’Écarlate | Dark Fantasy | `malenia-ascii-4k.mp4` | 3840 × 2160 · 17,0 s | 74,9 Mo |
| 04 | Goth Girl Violette | Dark Fantasy | `goth-girl-violet-moewalls-com-ascii-couleurs-1080p.mp4` | 1920 × 1080 · 7,7 s | 15,1 Mo |
| 05 | Singularité Dorée | Nature/Espace | `blackhole-ascii-1080p.mp4` | 1920 × 1080 · 10,0 s | 9,5 Mo |
| 06 | Madara Uchiha | Anime | `madara-uchiha-silver-surfer-moewalls-com-ascii-couleurs-1080p.mp4` | 1920 × 1080 · 15,8 s | 33,3 Mo |
| 07 | Betta Nocturne | Nature/Espace | `betta-fish-ascii-1080p.mp4` | 1920 × 1080 · 10,0 s | 6,4 Mo |
| 08 | Vegeta Ultra Ego | Anime | `vegeta-ultra-ego-ascii-1080p.mp4` | 1920 × 1080 · 20,0 s | 50,7 Mo |
| 09 | Méduse Fantôme | Nature/Espace | `jellyfish-ascii-1080p.mp4` | 1920 × 1080 · 10,0 s | 6,2 Mo |

## Structure du projet

```text
portfolio/
├── index.html                  # Page unique (hero, galerie, démarche, footer, modale)
├── styles.css                  # Feuille de style complète (tokens, thèmes, responsive, motion)
├── app.js                      # Thème, filtres, aperçu au survol, modale, sphère canvas
├── .nojekyll                   # Publication GitHub Pages sans traitement Jekyll
├── README.md
├── *.mp4                       # Les 9 vidéos originales (non modifiées)
└── assets/
    ├── favicon.svg             # Icône matrice de points
    ├── og-cover.jpg            # Image Open Graph / Twitter 1200 × 630
    ├── fonts/                  # Instrument Serif (romain + italique), Geist, Geist Mono
    └── posters/                # 9 posters WebP 1120 × 630 extraits des vidéos
```

## Lancer localement

Aucun build n’est nécessaire. Un simple serveur statique suffit (pour que les requêtes Range et `dialog` fonctionnent correctement) :

```powershell
cd C:\Users\0xRoot\Desktop\portfolio
python -m http.server 8000
# puis ouvrir http://localhost:8000/
```

Ou avec Node : `npx serve .`

## Déploiement GitHub Pages

Le dépôt `NoMetaNoMate.github.io` publie la branche `main` à la racine :

1. Les fichiers sont poussés sur `main`.
2. GitHub Pages sert le site à l’adresse **https://nometanomate.github.io/**.
3. Toute modification poussée sur `main` est publiée automatiquement après reconstruction.

Pour mettre à jour manuellement :

```powershell
git add -A
git commit -m "Mise à jour du portfolio"
git push origin main
```

## Crédits & droits

- **Vidéos et direction artistique** : NoMetaNoMate. Les neuf `.mp4` fournis sont utilisés tels quels.
- **Personnages et univers cités** : Malenia — *Elden Ring* (FromSoftware) ; Madara Uchiha — *Naruto* (Masashi Kishimoto) ; Vegeta — *Dragon Ball* (Akira Toriyama). Ces références appartiennent à leurs ayants droit respectifs et sont citées à titre de crédit.
- **Trames sources** : les pièces 04 et 06 citent `moewalls.com` d’après les noms de fichiers d’origine.
- **Polices** : Instrument Serif, Geist et Geist Mono, distribuées sous licence SIL Open Font License 1.1 via Google Fonts.
- **Outils** : ffmpeg (extraction des posters et conversion WebP), HTML/CSS/JS natifs, aucune bibliothèque front-end.
