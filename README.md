# NoMetaNoMate — L’art ASCII en mouvement

Portfolio personnel statique de **NoMetaNoMate**, UX/UI Designer. Une galerie éditoriale de neuf pièces cinétiques en art ASCII, chacune portée par sa propre bande originale, construite en **HTML, CSS et JavaScript purs** — sans framework, sans build, sans dépendance à l’exécution.

**Site en ligne :** [https://nometanomate.github.io/](https://nometanomate.github.io/)

![Aperçu du portfolio — L’art ASCII en mouvement](assets/og-cover.jpg)

---

## Direction artistique

- **Minimalisme éditorial & références Nothing OS** : noir profond par défaut, blanc cassé, grille de points discrète, typographie de revue, micro-labels techniques et accents rouges rares.
- **Typographie** : *Instrument Serif* (titres et italiques), *Geist* (textes), *Geist Mono* (labels, index, données). Polices auto-hébergées au format WOFF2, sous-ensemble latin.
- **Mode clair / sombre** : sombre par défaut, bascule animée dans l’en-tête, préférence mémorisée dans `localStorage`.
- **Son** : bouton pilule `Son` à égaliseur dans l’en-tête et la modale. Coupé par défaut, jamais imposé, mémorisé dans `localStorage`. Le survol des cartes reste toujours silencieux.
- **Détails** : ticker défilant, sphère ASCII générée en `<canvas>` (~30 i/s), grain éditorial, révélations au scroll, transitions de filtres par morphing (`View Transitions API`, avec repli animé), survol des cartes, modale cinéma plein écran.
- **Respect de `prefers-reduced-motion`** : animations neutralisées, lecture au survol, égaliseur et sphère animée désactivés.

## Fonctionnalités

| Fonctionnalité | Détail |
| --- | --- |
| Galerie | 9 vidéos `.mp4` remasterisées avec bande originale AAC, grille **3 colonnes** sur desktop, 2 sur tablette, 1 sur mobile |
| Filtres | Tout (9), Original (1), Anime (2), Dark Fantasy (2), Nature/Espace (4) |
| Lecture au survol | Sur pointeur fin uniquement, délai anti-clignotement de 140 ms, une seule vidéo à la fois, **toujours muette**, arrêt et libération du tampon à la sortie |
| Son | Coupé par défaut ; activable dans l’en-tête ou la modale ; lecture synchronisée avec la vidéo, navigation entre pièces conservée, égaliseur animé seulement quand le son joue réellement |
| Modale plein écran | `<dialog>` natif : vidéo avec contrôles et son, titre, description, tags, fiche technique, crédit, bouton de téléchargement du `.mp4` complet, navigation précédente/suivante (boutons et flèches ←/→) |
| Accessibilité | Structure sémantique, lien d’évitement, focus visible, piège à focus dans la modale, fermeture par Échap, libellés ARIA, `aria-live` sur les filtres, contrastes AA (0 violation axe-core) |
| Liens profonds | `#piece-malenia`, `#piece-aurora`, etc. ouvrent directement la pièce |
| Sans JavaScript | Les posters restent visibles et un message explique les fonctions indisponibles |

## Optimisation du chargement

- **Aucun `.mp4` n’est téléchargé au chargement initial** : toutes les balises `<video>` portent `preload="metadata"` et un poster WebP, mais leur source (`data-src`) n’est attachée qu’au premier survol (ou par la modale au clic).
- Poids initial (HTML, CSS, JS, 4 polices, 9 posters WebP) : **moins de 900 Ko** (≈ 840 Ko mesurés en local), sans aucune requête vidéo ni audio.
- Les bandes originales sont **intégrées aux `.mp4`** (AAC-LC 192 kbps, 48 kHz stéréo) : aucun fichier audio séparé à charger, synchronisation native lecture/pause/seek/boucle.
- Sortie de survol : `pause()` puis retrait de la source et `load()`, ce qui annule les requêtes en cours et réaffiche le poster.
- Tous les fichiers sont encodés en H.264 High, `yuv420p`, métadonnées couleur BT.709, `faststart` et keyframes toutes les 2 secondes pour un streaming rapide.
- **Aucun fichier ne dépasse 50 Mo** (le plus lourd : Malenia 4K, 44,8 Mo).

## Remaster 2026 des neuf pièces

Les neuf vidéos ont été retravaillées à partir des `.mp4` d’origine, sans source externe :

| Pièce | Travail réalisé |
| --- | --- |
| **Scarlet Darkness** | Étalonnage « braise » (rouge contenu, saturation 0,80, gamma 0,93, vignettage), respiration lente 2,4 %, boucle fondue 0,5 s |
| **Aurora Boréale** | Boucle d’origine déjà propre, recompression H.264 optimisée |
| **Malenia l’Écarlate** | Courbe de lumière (blancs et contraste relevés sans laver les noirs), boucle fondue 0,5 s, recompression 4K maîtrisée |
| **Goth Girl Violette** | Boucle fondue 0,5 s (raccord 5,7× → 2,2×), recompression 60 i/s |
| **Singularité Dorée** | Recadrage 1,33×, courbe lumineuse et saturation de l’or |
| **Madara Uchiha** | Boucle fondue 0,5 s (raccord 3,7× → 1,1×), recompression 60 i/s |
| **Betta Nocturne** | Recadrage 1,5×, courbe lumineuse, rose et vert renforcés |
| **Vegeta Ultra Ego** | Boucle fondue 0,6 s, recompression H.264 |
| **Méduse Fantôme** | Recadrage 1,54×, courbe lumineuse, cyan et magenta renforcés |

**Bilan : 224,1 Mo → 169,0 Mo (−25 %), cinq boucles réparées, trois sujets recadrés et éclaircis, une pièce originale transfigurée.** Les posters WebP et l’image Open Graph ont été régénérés en conséquence.

## Bandes originales (2026)

Neuf compositions originales ont été synthétisées intégralement pour le portfolio (Python / NumPy / SciPy), sans aucun échantillon ni musique tierce, puis muxées dans les `.mp4` avec **copie du flux vidéo** (`-c:v copy`) :

| Pièce | Identité sonore | Cible de loudness |
| --- | --- | --- |
| **Scarlet Darkness** | Braises, battement lent (39,5 BPM), violoncelle grave en ré mineur | −16,5 LUFS |
| **Aurora Boréale** | Nappe aérienne en ré majeur add9, carillon de verre, souffle polaire | −17,0 LUFS |
| **Malenia l’Écarlate** | Chœur ré mineur → si bémol → la, cordes en lamentation, tambours de guerre, éclats d’acier | −16,0 LUFS |
| **Goth Girl Violette** | Trip-hop feutré à 67 BPM, Rhodes FM, basse ronde, vinyle | −15,5 LUFS |
| **Singularité Dorée** | Drone cosmique en do# mineur, pulsations gravitationnelles, cloches dorées | −16,0 LUFS |
| **Madara Uchiha** | Taikos, vent, shakuhachi en gamme in-sen (ré, mi♭, sol, la, do) | −15,5 LUFS |
| **Betta Nocturne** | Groove liquide à 96 BPM, marimba FM, bulles | −16,0 LUFS |
| **Vegeta Ultra Ego** | Industriel à 148 BPM, basse saturée, lead héroïque, glitchs | −14,2 LUFS |
| **Méduse Fantôme** | Abysses en la mineur add9, kalimba bioluminescente, chant de baleine, bulles | −17,0 LUFS |

- **Format** : AAC-LC 192 kbps, 48 kHz, stéréo ; loudness mesurée à ±0,1 LU de la cible ; crête vraie entre −6,7 et −2,4 dBTP ; aucun limiteur nécessaire.
- **Boucles** : structures périodiques et envois de réverbération circulaires, raccord de boucle contrôlé (continuité au sample près).
- **Comportement web** : son coupé par défaut ; le bouton `Son` de l’en-tête ou de la modale active le son de la pièce en cours ; la préférence est conservée entre les sessions ; en cas de lien profond ouvert sans geste utilisateur, la lecture démarre muette et le premier appui dans la modale rétablit le son.

## Les neuf pièces

| N° | Titre | Catégorie | Fichier source | Format | Durée | Son | Poids |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Scarlet Darkness | Original | `scarlet-darkness-ascii-1080p.mp4` | 1920 × 1080 · 30 i/s | 12,1 s | AAC 192 kbps | 13,7 Mo |
| 02 | Aurora Boréale | Nature/Espace | `aurora-ascii-1080p.mp4` | 1920 × 1080 · 30 i/s | 10,0 s | AAC 192 kbps | 10,6 Mo |
| 03 | Malenia l’Écarlate | Dark Fantasy | `malenia-ascii-4k.mp4` | 3840 × 2160 · 30 i/s | 16,5 s | AAC 192 kbps | 44,8 Mo |
| 04 | Goth Girl Violette | Dark Fantasy | `goth-girl-violet-moewalls-com-ascii-couleurs-1080p.mp4` | 1920 × 1080 · 60 i/s | 7,2 s | AAC 192 kbps | 11,2 Mo |
| 05 | Singularité Dorée | Nature/Espace | `blackhole-ascii-1080p.mp4` | 1920 × 1080 · 30 i/s | 10,0 s | AAC 192 kbps | 10,7 Mo |
| 06 | Madara Uchiha | Anime | `madara-uchiha-silver-surfer-moewalls-com-ascii-couleurs-1080p.mp4` | 1920 × 1080 · 60 i/s | 15,3 s | AAC 192 kbps | 27,5 Mo |
| 07 | Betta Nocturne | Nature/Espace | `betta-fish-ascii-1080p.mp4` | 1920 × 1080 · 30 i/s | 10,0 s | AAC 192 kbps | 8,3 Mo |
| 08 | Vegeta Ultra Ego | Anime | `vegeta-ultra-ego-ascii-1080p.mp4` | 1920 × 1080 · 30 i/s | 19,4 s | AAC 192 kbps | 34,2 Mo |
| 09 | Méduse Fantôme | Nature/Espace | `jellyfish-ascii-1080p.mp4` | 1920 × 1080 · 30 i/s | 10,0 s | AAC 192 kbps | 8,1 Mo |

## Structure du projet

```text
Portfolio ASCII/
├── index.html                  # Page unique (hero, galerie, démarche, footer, modale)
├── styles.css                  # Feuille de style complète (tokens, thèmes, responsive, son, motion)
├── app.js                      # Thème, son, filtres, aperçu au survol, modale, sphère canvas
├── .nojekyll                   # Publication GitHub Pages sans traitement Jekyll
├── README.md
├── *.mp4                       # Les 9 vidéos remasterisées avec leur bande originale AAC
└── assets/
    ├── favicon.svg             # Icône matrice de points
    ├── og-cover.jpg            # Image Open Graph / Twitter 1200 × 630
    ├── fonts/                  # Instrument Serif (romain + italique), Geist, Geist Mono
    └── posters/                # 9 posters WebP 1120 × 630 extraits des vidéos remasterisées
```

## Lancer localement

Aucun build n’est nécessaire. Un simple serveur statique suffit :

```powershell
cd "C:\Users\0xRoot\Documents\Portfolio ASCII"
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
cd "C:\Users\0xRoot\Documents\Portfolio ASCII"
git add -A
git commit -m "Mise à jour du portfolio"
git push origin main
```

## Crédits & droits

- **Vidéos, bandes originales et direction artistique** : NoMetaNoMate. Les neuf `.mp4` d’origine ont été remasterisés (étalonnage, recadrage, boucles, recompression) et complétés par neuf compositions sonores originales ; les versions antérieures restent dans l’historique Git.
- **Bandes originales** : synthèse numérique intégrale (Python / NumPy / SciPy), sans échantillon ni musique tiers.
- **Personnages et univers cités** : Malenia — *Elden Ring* (FromSoftware) ; Madara Uchiha — *Naruto* (Masashi Kishimoto) ; Vegeta — *Dragon Ball* (Akira Toriyama). Ces références appartiennent à leurs ayants droit respectifs et sont citées à titre de crédit.
- **Trames sources** : les pièces 04 et 06 citent `moewalls.com` d’après les noms de fichiers d’origine.
- **Polices** : Instrument Serif, Geist et Geist Mono, distribuées sous licence SIL Open Font License 1.1 via Google Fonts.
- **Outils** : Python / NumPy / SciPy (synthèse et mastering audio), ffmpeg (remaster vidéo, muxage AAC, posters WebP), HTML/CSS/JS natifs, aucune bibliothèque front-end.
