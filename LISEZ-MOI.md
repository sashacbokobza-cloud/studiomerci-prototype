# studiomerci.paris — prototype du site (scène 1 « De rien »)

La conversation, puis la scène 3D Three.js avec vos modèles Blender, jusqu'à l'écran du laptop.

## Installation

1. Copiez vos fichiers `.glb` exportés depuis Blender dans le dossier **`models/`** :
   `studiomerci_gant.glb`, `studiomerci_banane.glb`, `studiomerci_ventouse.glb`, `studiomerci_raquette.glb`, `studiomerci_laptop.glb` et `studiomerci_scotch.glb`. Un modèle absent ne bloque rien : il ne s'affiche simplement pas.
2. Dans le Terminal :
   ```bash
   cd "chemin/vers/studiomerci-site"     (ou : cd + espace, puis glissez le dossier)
   python3 -m http.server 8000
   ```
3. Ouvrez **http://localhost:8000** dans Chrome. Il faut une connexion internet, parce que Three.js et la police Poppins se chargent en ligne.

## Où régler quoi

| Pour changer… | Fichier | Où |
|---|---|---|
| le dialogue, les images du chat | `js/story.js` | `SCRIPT` |
| le rythme du scroll (chat / 3D) | `js/story.js` | `TIMING` |
| la taille des découpes dans le chat | `js/story.js` | `DECOUPES` (`hauteur`) |
| la position des objets 3D | `js/scene3d.js` | `PLACEMENTS` |
| le trajet de la caméra | `js/scene3d.js` | `CAMERA` (points de passage) |
| la lumière, la brume, les couleurs, le flou | `js/scene3d.js` | `REGLAGES` |

Après chaque modification : enregistrez, puis actualisez la page (⌘R).

## Déroulé

- **0 → 4 % du scroll :** le grand « De rien » glisse à sa place dans le chat.
- **4 → 48 % :** la conversation.
  - Studiomerci écrit « … », puis son texte et son image apparaissent ensemble.
  - Le visiteur répond après un palier de pause.
  - La dernière réplique reste toujours au milieu de l'écran.
  - Les images sont vos prises de vue réelles détourées, sur fond blanc.
- **50 → 100 % :** le chat bascule et s'efface. On avance dans la scène 3D jusqu'au laptop, dont l'écran s'allume, puis tout se fond en blanc : on arrive sur le site, avec le logo en haut à gauche.

## Contenu

```
studiomerci-site/
├── index.html
├── css/story.css
├── js/story.js          conversation et scroll
├── js/scene3d.js        scène 3D (Three.js)
├── assets/              logo et planches d'images des découpes (gant, raquette, banane, ventouse)
└── models/              ← vos .glb ici
```
