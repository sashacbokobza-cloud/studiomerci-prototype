# Piste 2 — storyscroll « Merci »

Fond blanc, grand logo au centre qui se range dans un header sticky (logo à gauche, burger 2 barres à droite),
puis la définition du mot *merci* tapée lettre par lettre, qui se range en petit en arrière-plan en haut à gauche,
puis l'étymologie tapée de la même façon.

Tout est dans `index.html` : le rythme du scroll se règle dans `TIMING`, la taille et l'opacité de la définition rangée dans `DEF_PETITE`.
La version 1 du prototype (à la racine du dépôt) n'est pas modifiée.

## Versions

- **v1** : `piste2/index.html`
- **v2** : `piste2/v2/index.html` — même déroulé, avec en entrée l'animation du logo (essai v14 retenu, angle 22°, vitesse 50 %) :
  STUDIO apparaît en fondu, MERCI glisse de la gauche, le I salue (le O fait la tête), puis on reste sur le logo entier.
  Le scroll est bloqué pendant l'intro ; le bouton « Défiler » apparaît à la fin. Réglages en tête du dernier script (`ANGLE`, `VITESSE`, `FONDU_STUDIO`).
- **v3** : `piste2/v3/index.html` — même intro du logo ; plus de définitions. Au scroll, l'écran pivote comme les faces d'un cube :
  face 1 le logo, face 2 le GIF du ping-pong et « Nous sommes Studiomerci… », face 3 la vidéo de la ventouse et le texte sur le savoir-faire.
  Les textes s'écrivent seuls en « text-machine » dès que leur face est de face (`FRAPPE` = lettres par seconde, `ROTATIONS` = rythme du scroll).
- **v4** : `piste2/v4/index.html` — le cube a exactement la largeur et la hauteur du logo (faces 2 et 3 mises en page à ce format) ;
  le bouton « Défiler » apparaît (et le scroll se débloque) dès que la tête du O est penchée.
- **v5** : `piste2/v5/index.html` — pendant l'animation du logo, un pourcentage et une barre noire suivent le chargement réel
  des médias (GIF, vidéo) et des polices. « Défiler » n'apparaît que lorsque la tête est penchée ET le site chargé.
- **v6** : `piste2/v6/index.html` — comme la v5, mais le bouton « Défiler » reste affiché tout du long du site.
