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
- **v7** : `piste2/v7/` — la boîte s'incline vers la souris et se fait tourner en la tirant (elle revient en place quand on la lâche).
  Après la face 3, elle bascule de haut en bas : sa face du dessus montre la « scène 2 », un univers 3D très coloré (`js/scene2.js`,
  avec les modèles de `models/`), dans lequel on entre puis on avance au scroll jusqu'au laptop dont l'écran s'allume.
  Si le site n'est pas chargé à la fin du salut, le I salue de nouveau en attendant. Le chargement compte aussi les modèles 3D.
- **v8** : `piste2/v8/` — plus d'effets de souris. Vrai cube (hauteur = largeur = profondeur), 1,6 fois plus large que le logo pour
  contenir toute son animation. Face 2 rouge gant « Manifeste Studiomerci » + bouton Lire (toute la face est un lien, `#manifeste` pour l'instant),
  face 3 bleu électrique « Nos références », face du dessus creuse avec un fin bord blanc et un halo au début de la bascule.
- **v9** : `piste2/v9/` — comme la v8, avec la base line « votre boîte à idées 100% humain » sous le logo (face 1), en fondu à la fin du salut.
- **v10** : `piste2/v10/` — comme la v9, et un clic sur la face 3 « Nos références » ouvre la grille des références
  (essai `essais/references-v15/`, copié dans `piste2/v10/references/`) : la face bascule, la grille se déplie case par case,
  on s'y déplace à la souris (inclinaison, lumière bleue, élan), la croix referme et rend la main au cube.
  Les cases de la grille ont la taille du cube.
- **v11** : `piste2/v11/` — comme la v10, avec un léger voile noir en fondu lent au survol des faces 2 et 3, et un dézoom
  pendant que la grille se déplie : on finit avec trois cases et demie en largeur (un quart de case coupé de chaque côté).
- **v12** : `piste2/v12/` — plus de scroll de page ni d'entrée dans la face du dessus (pour l'instant). La boîte se tourne
  à la souris (glisser, elle se pose sur la face la plus proche), à la molette, aux flèches du clavier ou par le menu.
  Six faces = six rubriques du menu : Accueil (logo), Manifeste (rouge), Nos références (bleu, ouvre la grille),
  Qui sommes-nous (jaune banane, à gauche du logo), Contact (vert ping-pong, dessous), Dans la boîte (dessus creux, univers 3D).
- **v13** : `piste2/v13/` — la face du dessus « Dans la boîte » devient une couleur (orange lessive), plus de scène 3D
  (et plus de modèles 3D à charger). Texture de carton usé sur toutes les faces (fibres, taches, encre un peu passée,
  bords et coins usés), y compris la face bleue de la grille des références.
- **v14** : `piste2/v14/` — la v13 sans la texture carton (faces en aplats de couleur, face du dessus orange sans scène 3D).
- **v15** : `piste2/v15/` — la v14 avec une texture de carton ondulé (cannelures verticales et fibres de kraft qui se devinent
  sous les aplats de couleur ; la face du logo prend un léger ton kraft), y compris sur la face bleue de la grille.
