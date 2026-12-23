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
- **v14** : `piste2/v14/` — la face du dessus « Dans la boîte » devient une couleur (orange lessive), plus de scène 3D
  (et plus de modèles 3D à charger). Faces en aplats de couleur, sans texture.
  (Les essais de texture carton v13 et v15 ont été supprimés à la demande de Sasha ; ils restent dans l'historique git, étiquettes piste2-v13 et piste2-v15.)

- **v16** : `piste2/v16/` — la v14 sans l'animation du logo pour le moment : la face 1 affiche directement le logo entier
  et sa base line (le code du salut reste dans la page, désactivé par `ANIMATION_LOGO = false`).
- **v17** : `piste2/v17/` — la v16, et un clic sur « Dans la boîte » (face du dessus) l'ouvre comme une porte, charnière à gauche :
  d'abord timidement, elle hésite, puis grand ouvert d'un coup. On voit l'intérieur en 3D (parois blanches, sans fond, qui se perd
  dans le brouillard) avec 13 objets qui flottent : banane, ventouse, ordinateur fermé, ciseaux, tubes de peinture, raquette,
  boule à neige, appareil photo, cerveau, œil (il suit la souris), feuilles de croquis, pinces à linge, barres de chocolat.
  Clic dans la boîte : le premier objet sort et se pose sur le côté ; clic sur un objet sorti : il retourne au fond.
  Quand les places autour sont prises, le plus ancien rentre tout seul : la boîte ne se vide jamais. Croix orange en bas à droite
  (ou Échap) pour tout ranger et refermer. Code : `piste2/v17/js/boite.js` (Three.js).
- **v18** : `piste2/v18/` — comme la v17, mais quand la porte s'ouvre, tous les objets jaillissent d'un coup comme des confettis
  et flottent dans l'écran (ils dérivent et rebondissent sur les bords). Glisser un objet le fait tourner (avec de l'élan) ;
  un clic l'amène au premier plan, en grand ; re-clic ou clic dans le vide : il retourne flotter. La croix range tout et referme.
- **v19** : `piste2/v19/` — comme la v18, avec un rendu 3D amélioré : éclairage de studio photo (HDRI Poly Haven, CC0),
  ombres de contact dans les creux (GTAO), ombres plus douces, plastiques laqués (vernis brillant), arêtes arrondies
  (ordinateur, appareil photo, chocolat), et un vrai cerveau anatomique (BodyParts3D © DBCLS, CC BY 4.0, crédité en bas de l'écran).
- **v20** : `piste2/v20/` — comme la v19, mais dans la grille des références, la case Marie Darrieussecq affiche au survol
  le GIF de l'eau (fourni par Sasha) en fond, en fondu, derrière le logo.
- **v21** : `piste2/v21/` — comme la v20, mais dans la grille des références, les cases du GIF ping-pong montrent
  la vidéo de la ventouse (« GO ! », reprise des premières versions de la piste 2).
- **v22** : `piste2/v22/` — comme la v21, mais au survol de la case Domaine Les Serrals, la bouteille de vin qui oscille
  (GIF fourni par Sasha, converti en petite vidéo carrée) remplace le logo, en fondu.
- **v23** : `piste2/v23/` — comme la v22, mais les trois cases vidéo de la grille montrent chacune autre chose :
  le ping-pong (en haut), la ventouse « GO ! » (à droite) et le gant « Présent ! » (en bas à gauche).
- **v24** : `piste2/v24/` — comme la v23, mais le liseré noir des cases reste visible par-dessus les images, GIF et vidéos
  (il disparaissait au survol des Serrals et autour des vidéos).
- **v25** : `piste2/v25/` — comme la v24, mais le logo STUDIOMERCI est effacé des vidéos ping-pong, ventouse et gant
  (le GIF ping-pong est devenu une vidéo), et au survol de Marie Darrieussecq, le nom s'efface en fondu : il ne reste que l'eau.
- **v26** : `piste2/v26/` — comme la v25, mais un clic sur une référence fait grandir sa case, en repoussant toute la grille,
  jusqu'à remplir l'écran (liseré noir tout autour). Dedans : titre, croix pour fermer, diaporama de 3 diapositives
  (image + texte, lien du site), flèches et compteur ; contenu provisoire. Glisser, la molette ou Échap : la case reprend sa taille.
- **v27** : `piste2/v27/` — comme la v26, mais dans la case agrandie, la croix est à gauche du titre,
  et la pagination (1 / 3) est entre les deux flèches.
- **v28** : `piste2/v28/` — comme la v27, mais le bouton « précédent » du navigateur (ou le geste retour sur mobile) ferme ce qui
  est ouvert, comme la croix, au lieu de quitter le site : une référence ouverte reprend sa taille, la grille se referme sur la
  face bleue, la boîte ouverte se referme, le menu se ferme. Fermer à la croix retire l'étape de l'historique.
- **v29** : `piste2/v29/` — comme la v28, mais la boîte fait un tour de présentation : un tour complet sur elle-même
  (les quatre côtés, puis le dessus et le dessous) avant de se reposer sur le logo. Il se joue tout seul en boucle avec une pause de 3 s
  sur le logo, et un coup de molette le lance. Dès qu'on prend la main (glisser, flèches, menu, clic), le tour automatique s'arrête.
  À la main : lâchée loin d'une face, la boîte reste entre deux faces ; à moins de 22° d'une face (ou lancée), elle s'y cale, à plat
  et dans le sens de lecture. Au survol d'une arête : halo bleu électrique diffus et curseur main. « Défiler » est retiré.
- **v30** : `piste2/v30/` — comme la v29, mais seules les arêtes que le visiteur voit s'allument au survol
  (celles des faces tournées vers lui, contour compris ; plus aucune arête cachée derrière la boîte).
- **v31** : `piste2/v31/` — comme la v30, mais la boîte se tourne librement dans tous les sens, y compris depuis le dessus
  (orange) et le dessous (vert) : elle tourne autour des axes de l'écran (orientation en quaternion, sans blocage).
  Une face presque en face (à moins de 22°), même de travers, se cale à plat et dans le sens de lecture.
  La molette (ou le pavé tactile) fait tourner la boîte en 3D, comme à la main : vertical = elle tourne sur elle-même,
  horizontal = elle bascule ; à l'arrêt, même règle de calage. Le tour automatique se joue tant qu'on n'a pas pris la main.
- **v32** : `piste2/v32/` — comme la v31, mais les textes de la boîte ne se surlignent plus quand on la fait tourner,
  et quand la boîte est de biais, un clic sur une face la fait venir en face (à plat, dans le sens de lecture) ; un second clic l'ouvre.
- **v33** : `piste2/v33/` — comme la v32, mais le tour de présentation fait un tour complet vers la droite,
  puis, sans s'arrêter, un tour complet vers le haut, jusqu'à revenir sur le logo (7 s).
- **v34** : `piste2/v34/` — comme la v33, mais le tour de présentation change de sens une fois sur deux :
  à droite puis vers le haut, puis à gauche puis vers le bas, et ainsi de suite.
- **v35** : `piste2/v35/` — comme la v34, avec la séquence demandée : vers la gauche puis vers le haut, pause de 3 s sur le logo,
  vers la droite puis vers le bas, pause de 3 s sur le logo, et on boucle.
- **v36** : `piste2/v36/` — comme la v35, mais au survol d'une arête, le halo bleu est remplacé par un trait noir de 2 px
  qui se déploie depuis le milieu de l'arête (et s'y résorbe quand on la quitte).
- **v37** : `piste2/v37/` — comme la v36, mais un clic sur une arête tourne la boîte vers la face qui est de l'autre côté
  (des deux faces qui bordent l'arête, celle qui est le moins tournée vers nous), à plat et dans le sens de lecture.
- **v38** : `piste2/v38/` — comme la v37, avec un petit bruit électronique discret (« tchip » synthétisé dans la page)
  quand le trait noir apparaît sur une arête. Le son n'est possible qu'après un premier clic ou une touche (règle des navigateurs).
- **v39** : `piste2/v39/` — comme la v38, avec un petit coin de page relevé en bas à droite (seulement quand la boîte est fermée),
  qui se soulève au survol. Au clic, toute la page (sauf le menu) se tourne en diagonale vers le haut à gauche — pli, revers
  de papier ombré en courbe, ombre portée — et dévoile « Composition du site » : titre bleu, liste d'ingrédients, tableau
  2 colonnes × 6 lignes (pictos et textes à venir), sur une grille en pointillés bleu électrique très fine qui ondule comme
  un tissu et se creuse sous la souris. Croix, Échap ou « précédent » : la page se rabat.
- **v40** : `piste2/v40/` — comme la v39, mais le son de l'arête est celui fourni par Sasha (`medias/arete.mp3`, ~1 s).
- **v41** : `piste2/v41/` — comme la v40, mais le son de l'arête est plus discret (30 %) et beaucoup plus aigu
  (joué 2,4 fois plus vite, graves retirés).
- **v42** : `piste2/v42/` — comme la v41, mais chaque arête joue sa propre note (12 notes d'une gamme pentatonique).
- **v43** : `piste2/v43/` — comme la v42, mais une fois la page tournée, un bout de la page soulevée reste visible en haut
  à gauche (un clic dessus rabat la page). La grille flotte comme un tissu pris par le vent (vagues en diagonale, par rafales),
  et le titre, le texte et chaque ligne du tableau suivent son mou (déplacement et pente du tissu sous eux).
  Bruit de feuille très léger (synthétisé) quand le coin se soulève, quand la page se tourne et quand elle se rabat.
- **v44** : `piste2/v44/` — comme la v43, mais le pli est courbe, comme une feuille qu'on soulève (bord bombé, verso enroulé
  plus court qu'un simple pliage, bords arrondis), et le verso de la page est un aplat bleu électrique ombré en cylindre.
- **v45** : `piste2/v45/` — la page se tourne comme une page de livre dont la reliure est le bord gauche de la fenêtre : le coin part vers la gauche en se soulevant un peu, puis la page passe juste derrière le bord gauche (elle sort du champ). Verso bleu électrique mat, sans reflet ; plus d'effet brillant sur la page. Ombre portée régulière le long du pli, qui finit en fine ombre de reliure contre le bord gauche.
- **v46** : `piste2/v46/` — comme la v45, mais le bruit des arêtes utilise les trois rebonds fournis par Sasha
  (`medias/rebond-1.mp3`, `rebond-2.mp3`, `rebond-3.mp3`, découpés dans son fichier), joués tels quels.
  Chaque arête a son rebond, réparti pour que les trois sons se retrouvent sur chaque face.
- **v47** : `piste2/v47/` — comme la v46, mais le trait du pli est presque droit (courbure divisée par six) : la feuille paraît ferme et non plus molle.
- **v48** : `piste2/v48/` — comme la v47, avec huit sons d'arêtes : les trois rebonds de la v46, plus cinq sons 8 bits
  découpés dans le second fichier de Sasha (`medias/8bit-1.mp3` à `8bit-5.mp3`, volumes égalisés ; les deux sons longs
  du fichier sont réduits à un court extrait). Les quatre arêtes d'une même face ont toujours quatre sons différents.
- **v49** : `piste2/v49/` — comme la v48, avec un son au clic sur une face de la boîte (`medias/face.mp3`, fourni par Sasha,
  réduit à sa partie audible de 0,3 s ; le reste du fichier était du silence).
- **v50** : `piste2/v50/` — comme la v49, sans le son 8 bits à deux notes (`8bit-2`, jugé de trop par Sasha) :
  les deux arêtes qui l'avaient prennent un autre son. Les quatre arêtes d'une même face ont toujours quatre sons différents.
- **v51** : `piste2/v51/` — comme la v50, mais l'accord 8 bits (`8bit-5`, le plus aigu, sur une arête de la face « Nos références ») est joué une octave plus bas.
- **v52** : `piste2/v52/` — comme la v51, mais l'accord 8 bits (`8bit-5`) est retiré : partout où il était (l’arête du haut de la face bleue
  « Nos références » et celle du bas de la face du logo), on entend le son du haut de la face jaune (`8bit-1`).
- **v53** : `piste2/v53/` — comme la v52, sans le son au clic sur une face (retiré pour le moment ; il reste dans la v49 à la v52).
- **v54** : `piste2/v54/` — comme la v53, mais les ombres de la page qui se tourne sont presque sans diffusion
  (bande le long du pli de 6 à 14 px au lieu de 26 à 96 px ; flou de l'ombre du verso 4 px au lieu de 16).
- **v55** : `piste2/v55/` — comme la v54, mais le bruit de la page est le son de page de livre fourni par Sasha (`medias/page.mp3`) :
  très léger quand le coin se soulève au survol, franc quand la page se tourne, un peu plus grave quand elle se rabat.
- **v56** : `piste2/v56/` — comme la v55, mais la page « Composition du site » n'a plus l'effet de tissu flottant :
  la grille en pointillés est bien droite et immobile, et le titre, le texte et le tableau ne bougent plus.
- **v57** : `piste2/v57/` — comme la v56 (grille droite), mais avec le bruit de page d'avant (le souffle de papier synthétisé de la v54),
  préféré par Sasha au son de page de livre de la v55.
- **v58** : `piste2/v58/` — comme la v57, mais la page tournée n'est pas complètement ouverte : elle reste soulevée et on voit
  une bande de son verso bleu contre le bord gauche (72 px, moins sur petit écran). Un clic sur cette bande rabat la page.
- **v59** : `piste2/v59/` — comme la v58, avec un menu plus petit (-20 %) et plus serré ; au survol, chaque item prend la couleur
  de sa face du cube (Accueil gris, Manifeste rouge, Nos références bleu, Qui sommes-nous jaune, Contact vert, dessus orange).
  « Dans la boîte » devient « Sous le couvercle » (sur la face, dans le menu et dans la boîte ouverte).
- **v60** : `piste2/v60/` — comme la v59, avec un petit picto haut-parleur discret en bas à gauche pour couper ou remettre
  tous les sons du site (arêtes, « oui » de l'intro, bruit de page). Le choix est gardé d'une visite à l'autre.
- **v61** : `piste2/v61/` — comme la v60 (menu réduit et coloré, picto son), mais « Sous le couvercle » redevient « Dans la boîte » en attendant mieux.
- **v62** : `piste2/v62/` — comme la v61, mais « Nos références » dans le menu tourne la boîte vers la face bleue puis ouvre la grille des références
  (« précédent » dans le navigateur la referme, comme d'habitude).
- **v63** : `piste2/v63/` — comme la v62, avec le picto son un peu plus grand (42 px au lieu de 34) et d'un gris plus foncé.
- **v64** : `piste2/v64/` — comme la v63, avec la vraie liste d'ingrédients de Sasha dans « Composition du site »
  (philosophie, sémiologie… 25 ans de pratique… Peut contenir des traces d'IA).
- **v65** : `piste2/v65/` — comme la v64, sans la ligne « Pour 100 % de site » ; le tableau de la composition est rempli :
  Images, Vidéos, Son, Idées humaines, Texte, Code.
- **v66** : `piste2/v66/` — comme la v65, avec sous le tableau la note « Ce site a été conçu en seulement 3 jours grâce à l'assistance de l'IA. »
  et un petit tableau « Conception détaillée » (direction artistique, gestion de projet, ergo-design, développement : part humaine / IA).
- **v67** : `piste2/v67/` — comme la v66, sans le tableau Images / Vidéos / Son / Idées humaines / Texte / Code :
  la composition garde le titre, les ingrédients, la note sur les 3 jours et la « Conception détaillée ».
- **v68** : `piste2/v68/` — comme la v67, mais la « Conception détaillée » devient un graphique : une barre 100 % par métier,
  part humaine en bleu franc et part de l'IA en bleu clair, avec légende et pourcentages écrits à droite.
- **v69** : `piste2/v69/` — comme la v68, avec la nouvelle liste d'ingrédients de Sasha (images, textes… réunions clients, devis… eurékas, emails, vocaux).
- **v70** : `piste2/v70/` — comme la v69 : au-dessus de « Conception détaillée », la barre bleue devient un filet noir de 1 px avec de l'espace avant et après ;
  la barre épaisse du bas du graphique est retirée ; la part de l'IA est blanche avec un liseré bleu.
- **v71** : `piste2/v71/` — comme la v70, la phrase sur les 3 jours passe tout en bas, après le graphique, suivie de « Gain de temps : 60 % ».
- **v72** : `piste2/v72/` — composition du site remise en page d'après la maquette de Sasha (petit titre espacé, ingrédients, note « 3 jours / gain de temps 60 % », graphique en deux colonnes avec légende à droite) ; grille en arrière-plan retirée ; mise en page mobile ajustée.
- **v73** : `piste2/v73/` — comme la v72, le filet bleu passe au-dessus de la phrase « Ce site a été conçu… » (entre les ingrédients et la note).
- **v74** : `piste2/v74/` — comme la v73, le bloc de la composition ne s'élargit plus au-delà de 1060 px et la taille du texte reste fixe (14 px, note 17 px) ; elle ne diminue qu'en version mobile.
- **v75** : `piste2/v75/` — comme la v74, le coin de page est un peu plus grand (repos 26 px au lieu de 18, survol 54 au lieu de 42, zone de clic 92 px) et la croix de fermeture est collée dans le coin, là où on a cliqué pour ouvrir.
- **v76** : `piste2/v76/` — comme la v75, le graphique de la composition s'anime à l'ouverture : les barres bleu foncé progressent l'une après l'autre et les % montent avec elles (remis à zéro à la fermeture).
- **v77** : `piste2/v77/` — comme la v76, le bouton son est redessiné d'après le pictogramme de Sasha (haut-parleur aux angles arrondis, petite croix quand le son est coupé, deux ondes quand il est actif).
- **v78** : `piste2/v78/` — comme la v77, les ingrédients finissent par « Peut contenir des traces d'IA, mais seulement dans le code. Droits d'auteur 100 % respectés. »
- **v79** : `piste2/v79/` — comme la v78, quand personne ne bouge ni ne clique pendant 2,5 s, la boîte revient sur le logo, s'y pose 2,5 s et relance son tour depuis le début (même si on avait pris la main).
- **v80** : `piste2/v80/` — comme la v79, « Lire » sur la face Manifeste : le carré rouge rétrécit et file en bas à droite (même taille, même mouvement et même croix que le carré bleu des références), son texte devient une croix ; la page « Manifeste Studiomerci — Nos engagements et valeurs » apparaît en colonne étroite (faux texte provisoire). La croix, Échap ou « précédent » font l'animation inverse.
- **v81** : `piste2/v81/` — comme la v80, la page Manifeste reprend la maquette de Sasha : titre, chapeau (Cheval de Troie), puis deux volets dépliables ; « Nos 7 principes fondateurs » est ouvert et « Et l'IA dans tout ça ? » fermé à chaque ouverture de la page.
- **v82** : `piste2/v82/` — comme la v81, « Manifeste » dans le menu tourne la boîte vers la face rouge puis ouvre le manifeste, comme un clic sur « Lire ».
- **v83** : `piste2/v83/` — comme la v82, depuis les références, une rubrique du menu (ex. Manifeste) referme d'abord la grille sur la face bleue, puis la boîte tourne vers la face choisie et ouvre sa page (sans cliquer sur « Lire »).
- **v84** : `piste2/v84/` — comme la v83, le menu suit deux règles sur toutes les pages : choisir la page où l'on est déjà ferme seulement le menu ; choisir une autre rubrique referme d'abord la page ouverte comme sa croix (Manifeste, Références, Dans la boîte, Composition), retour sur le cube, puis la boîte tourne vers la rubrique et ouvre sa page.
- **v85** : `piste2/v85/` — comme la v84, manifeste : « Remercier (parce qu'on est très poli) » ajouté après un saut sous les 7 principes ; « L'IA est un outil formidable, un super accélérateur de création. » ajouté au premier paragraphe sur l'IA.
- **v86** : `piste2/v86/` — comme la v85, le bouton de la face Contact (verte) dit « Lire » au lieu de « Écrire ».
- **v87** : `piste2/v87/` — comme la v86, « Remercier » suit les 7 principes sans espace supplémentaire.
- **v88** : `piste2/v88/` — comme la v87, quand on quitte les références alors que le carré bleu est collé dans le coin (croix ou menu), il revient d'abord à sa place sous la case de départ pendant que la grille se recentre, puis la grille se replie et la face se rabat sur la boîte (même fermeture que sans déplacement).
- **v89** : `piste2/v89/` — comme la v88, la face jaune « Qui sommes-nous ? » a un bouton « Lire » (contour noir ; au survol, fond noir et texte jaune).
- **v90** : `piste2/v90/` — comme la v89, un bouton sur chaque face : « Voir » sur Nos références (aussi sur la face de la grille, pour une ouverture sans saut) et « Ouvrir » sur Dans la boîte (aussi dessiné sur le couvercle 3D) ; « Lire » sur Qui sommes-nous confirmé.
- **v91** : `piste2/v91/` — comme la v90, « Lire » sur Qui sommes-nous (jaune) et Contact (vert) ouvre une page comme le Manifeste : le carré de la couleur de la face file dans le coin en bas à droite et devient une croix (noire sur le jaune), page de texte provisoire ; la croix, Échap, « précédent » et le menu les referment comme le Manifeste.
- **v92** : `piste2/v92/` — comme la v91, la page Contact a son vrai texte (demande de devis ou d'information ; téléphone et email cliquables).
- **v93** : `piste2/v93/` — comme la v92, la page Contact commence par « Bonjour et merci pour votre visite ! » et la page Qui sommes-nous a son vrai texte (studio de créations graphiques et animées à Paris…).
- **v94** : `piste2/v94/` — comme la v93, au survol du logo un faisceau arc-en-ciel (lumière de prisme) traverse l'arrière-plan en diagonale, passe derrière la boîte et s'éteint en 0,7 s comme une étoile filante (direction au hasard, un toutes les 1,2 s au plus).
- **v95** : `piste2/v95/` — comme la v94, le faisceau devient un arc-en-ciel courbe et diffus (violet dedans, rouge dehors) qui file de bas à droite vers le haut à gauche derrière la boîte, puis s'éteint.
- **v96** : `piste2/v96/` — comme la v95, quand on sort de Nos références les cases de la grille s'effacent en léger fondu pendant qu'elles se replient.
- **v97** : `piste2/v97/` — repart de la v95 (sans le fondu de la v96) : l'arc-en-ciel est deux fois plus large et part au hasard de la droite (bas droite → haut gauche) ou de la gauche (bas gauche → haut droite) à chaque survol du logo.
- **v98** : `piste2/v98/` — comme la v97, la note de « Composition du site » devient « Ce site a été conçu grâce à l'assistance de l'IA. » (sans « en seulement 3 jours » ni la ligne « Gain de temps »).
- **v99** : `piste2/v99/` — comme la v98, au survol de la face 1 (logo) la boîte pivote un peu vers la droite puis vers la gauche et revient (1,1 s), pour donner envie de la faire tourner.
- **v100** : `piste2/v100/` — comme la v99, le délai sans mouvement ni clic passe de 2,5 s à 1,25 s : la boîte revient plus vite sur le logo, s'y pose 1,25 s puis relance son tour.
- **picto-v1** : `piste2/picto-v1/` — planche de 3 pictos animés « faire tourner la boîte » (cube qui pivote, main qui glisse, flèches en orbite), à intégrer plus tard au lancement du site.
- **picto-v2** : `piste2/picto-v2/` — mix des pictos 1 et 2 : la main (index tendu, trois doigts pliés) se pose sur la boîte, appuie, glisse à droite puis revient, et la boîte tourne avec elle ; sans flèche ni trait.
- **picto-v3** : `piste2/picto-v3/` — comme le picto-v2, la main est une seule silhouette blanche fermée : plus aucun petit trait à l'intérieur (ni lignes des doigts, ni arêtes de la boîte qui transparaissaient).
- **v101** : `piste2/v101/` — comme la v100, le picto animé « faire tourner la boîte » (picto-v3) apparaît en fondu sous le cube à la fin de l'intro, et s'efface pour de bon au premier geste sur la boîte (caché aussi quand une page ou le menu est ouvert).
- **v102** : `piste2/v102/` — comme la v101, la face orange (Dans la boîte) a un effet de carte holographique : reflets arc-en-ciel, fines hachures scintillantes et tache de lumière qui glissent selon l'inclinaison de la boîte et la souris ; le texte reste net au-dessus.
- **v103** : `piste2/v103/` — comme la v102, la face du dessus devient un papier argenté holographique à éclats (type « verre brisé ») plus grands, sans teinte orange : les éclats changent de couleur et s'allument selon l'inclinaison de la boîte et la souris ; texte et bouton « Ouvrir » en noir.
- **v104** : `piste2/v104/` — comme la v103, tant que la souris est posée sur la face qu'on regarde (même sans bouger), la boîte reste dessus ; elle ne revient sur le logo qu'après 1,25 s sans mouvement avec la souris hors de la face.
- **v105** : `piste2/v105/` — comme la v104, « Dans la boîte » devient « Secrets de fabrication » (face du dessus, menu) : titre en typo rétro années 80 (Shrikhand), en sticker blanc découpé autour des lettres, légèrement penché avec une ombre.
- **v106** : `piste2/v106/` — comme la v105, le titre « Secrets de fabrication » prend le style sticker rétro de la référence : lettres crème (Lobster + Shrikhand) cernées de bleu nuit, bandes rouge, moutarde et vert d'eau décalées, bord blanc découpé, sans ombre portée.
- **v107** : `piste2/v107/` — comme la v106, le titre de la face du dessus devient « nos petits SECRETS ! » façon sticker de la référence : « nos petits » au pinceau noir (Kaushan Script), « SECRETS ! » en blocs pastel (Luckiest Guy) cernés et épaissis de noir, un peu de travers, le tout dans un sticker blanc.
- **v108** : `piste2/v108/` — comme la v107, le sticker « nos petits SECRETS ! » est « mal collé » : de travers, décalé, il déborde un peu sur le haut du bouton « Ouvrir » (qui reste lisible et cliquable) ; il est brillant (reflets d'un filtre SVG) et légèrement plissé à un endroit.
- **v109** : `piste2/v109/` — comme la v108, la face Manifeste (rouge) prend un style d'affiche : titre « MANIFESTE STUDIOMERCI » en capitales grasses blanches (Archivo Black, bords légèrement imprimés), un poing dessiné à gros trait noir qui sort d'une manche blanche et brandit un gros marqueur noir sans bouchon, bouton « Lire » en bas à gauche.
- **v110** : `piste2/v110/` — comme la v109, quand on clique sur « Ouvrir », le couvercle 3D garde l'aspect de la face (papier holographique, sticker « nos petits SECRETS ! », bouton) au lieu de devenir gris uni, et ses éclats changent de couleur pendant qu'il bascule.
- **v111** : `piste2/v111/` — comme la v110, la face Manifeste reprend le style d'une affiche sérigraphiée de Mai 68 : rouge sur papier crème, lettres peintes (Londrina Solid), « MANIFESTE » en réserve dans le bâtiment, « STUDIOMERCI » en rouge dessous ; l'usine devient un crayon (cheminée) et trois livres ouverts (toits) avec le drapeau ; bouton « Lire » en coup de tampon. Le carré qui part dans le coin devient crème avec une croix rouge.
- **v112** : `piste2/v112/` — comme la v111, la pointe du crayon est redessinée comme un vrai crayon de couleur (mine arrondie, bois taillé, peinture qui remonte en arrondis) et toute l'affiche de la face Manifeste est plus petite et penchée.
- **v113** : `piste2/v113/` — comme la v112, l'affiche de la face Manifeste reprend le placement et la légère inclinaison du modèle de Sasha (vers la droite) ; le bouton « Lire » redevient la pilule habituelle (rouge sur crème), centrée en bas.
- **v114** : `piste2/v114/` — comme la v113, la face Manifeste a une texture de papier légèrement abîmé (grain, taches claires) ; son bord droit est usé et effiloché, et le coin en haut à droite porte la trace d'un pli.
- **v115** : `piste2/v115/` — comme la v114, le drapeau de la face Manifeste flotte en continu (une onde qui part du mât et s'amplifie vers le bout ; immobile si l'animation réduite est demandée).
- **v116** : `piste2/v116/` — comme la v115, le bouton « Lire » de la face Manifeste est le même que sur la face jaune : filet noir et texte noir au repos, fond noir au survol.
- **v117** : `piste2/v117/` — comme la v116 (drapeau qui flotte, bouton à filet noir), sans la texture de papier abîmé ni le coin plié.
- **v118** : `piste2/v118/` — comme la v117, la face Manifeste reprend le montage de Sasha : fond de papier kraft froissé (`medias/kraft.jpg`, tiré du montage), encre rouge déposée en « produit » sur le papier (les réserves laissent voir le kraft), dessin plus grand et penché, calé sur le montage ; drapeau toujours animé ; bouton « Lire » à filet noir en haut à droite.
- **v119** : `piste2/v119/` — comme la v118, la face Manifeste est recalée sur le nouveau montage de Sasha : dessin plus petit et à peine penché, centré, papier kraft tiré de ce montage, bouton « LIRE » en capitales espacées, plus grand, centré sous « STUDIOMERCI ».
- **v120** : `piste2/v120/` — comme la v119, sur la face Manifeste le bouton « LIRE » ne se remplit de noir que quand la souris passe sur le bouton lui-même, plus sur toute la face.
- **v121** : `piste2/v121/` — texture cuir (grain en relief, mode « overlay ») sur la face bleue Nos références, qui reste bleue.
- **v122** : `piste2/v122/` — grain cuir de la face bleue 1,5× plus petit (tuile sans couture répétée).
- **v123** : `piste2/v123/` — grain cuir de la face bleue 4× plus petit que la v122.
- **v124** : `piste2/v124/` — « Nos références » embossé en creux dans le cuir (filtre SVG `#creuxCuir` : ombre interne + lèvre claire).
- **v125** : `piste2/v125/` — face bleue recomposée d'après le modèle de Sasha : « NOS / RÉFÉRENCES » en Poppins Black capitales calé à gauche, filet dessous, bouton « voir » en bas à droite ; titre et filet embossés dans le cuir ; grain cuir un peu plus grand (25 %). Même chose sur la face qui bascule à l'ouverture des références.
- **v126** : `piste2/v126/` — lettres et filet de la face bleue éclaircis (calque blanc en overlay qui laisse passer le grain du cuir), creux conservé.
- **v127** : `piste2/v127/` — bouton « voir » plus petit, calé à droite sur le S de RÉFÉRENCES ; sur une face choisie, la boîte attend 20 s sans activité avant de revenir au logo (le tour sur le logo garde 1,25 s).
- **v128** : `piste2/v128/` — « NOS RÉFÉRENCES » et son filet en dorure à chaud (dégradé or), toujours en creux dans le cuir.
- **v129** : `piste2/v129/` — dorure du titre et du filet reprise du R de Sasha (dégradé vertical or clair, recalé sur chaque ligne).
- **v130** : `piste2/v130/` — dorure mate prise dans le grain du cuir, un peu usée (réf. « Album of Authors ») : texture `medias/or.png` sur le titre et le filet.
- **v131** : `piste2/v131/` — la dorure de la face bleue brille selon l'orientation de la boîte, comme sous un spot placé en haut à droite du site (reflet calculé à chaque image).
- **v132** : `piste2/v132/` — faces Manifeste et Références revenues en aplats simples (rouge / bleu, texte et bouton) ; bruitages des arêtes coupés (`SONS_ARETES = false`) ; au survol d'une face, fond de page en dégradé de sa couleur, du bas vers le blanc ; fond pailleté au survol de la face Secrets ; essai : rubriques du menu en fond, calées à droite, sur la vue cube.
- **v133** : `piste2/v133/` — maquette « étiquettes » : onglets de couleur + noms en capitales espacées sur les 4 bords (À propos en haut, Manifeste à droite, Références en bas, Contact à gauche), qui se tirent vers le centre au survol, font tourner la boîte puis ouvrent la page, et triplent de taille quand leur page est ouverte ; 4 pictos ronds dans les coins (boîte → accueil, sticker holographique « ? » → secrets, son, « lavable en machine » → composition) ; petit écran : étiquettes masquées et burger, grand écran : sans burger ; cube un peu plus petit.
- **v134** : `piste2/v134/` — molette / pavé tactile fluides : chaque cran donne de l'élan, la boîte tourne en continu, ralentit en douceur et se pose toujours sur la face la plus proche (plus de retour sur la face de départ).
- **v135** : `piste2/v135/` — plus de fond coloré au survol des étiquettes (gardé au survol des faces) ; filets des étiquettes fins, texte plus gras ; page ouverte : l'étiquette ne grandit plus, son filet s'étire et encadre toute la page ; pictos des coins plus petits, « ? » en rond simple (sans paillettes) ; molette : vertical = bascule, horizontal = tour.
- **v136** : `piste2/v136/` — typo des étiquettes calée sur la maquette de Sasha : Poppins SemiBold (graisse chargée), 1,48 vw, approche 0,345 em.
- **v137** : `piste2/v137/` — page ouverte : les étiquettes, leurs titres et les pictos ronds (son compris) s'effacent ; seul l'encadré de couleur reste ; le carré de fermeture reprend le coin.
- **v138** : `piste2/v138/` — retour du coin de page bleu (plus de picto « lavable en machine ») ; en haut à gauche, le picto animé de la boîte qui tourne (sans cercle) ; picto son d'origine, sans cercle.
- **v139** : `piste2/v139/` — site allégé : les modèles 3D (1,3 Mo) et la grille des références se chargent après l'intro, GIF d'eau (2 Mo) remplacé par une vidéo de 120 Ko, police inutilisée retirée, boucle d'animation allégée ; picto animé du cube plus grand en haut à gauche, picto du centre retiré.
- **v140** : `piste2/v140/` — bouton fermer des pages (carré de couleur, références, boîte, composition) moitié plus petit sur ordinateur, deux fois plus grand sur mobile.
- **v141** : `piste2/v141/` — picto cube grand au départ, qui rétrécit et se range dans le coin dès la première prise en main de la boîte ; coin de page bleu agrandi.
- **v142** : `piste2/v142/` — dégradés d'arrière-plan au survol des faces traités en trame de points (pointilliste), avec des points perdus à la lisière.
- **v143** : `piste2/v143/` — la 3D des secrets se charge à la demande (survol ou clic de la face) ; drapeau, picto animé, reflets holo et coin de page en pause quand ils ne se voient pas.
- **v144** : `piste2/v144/` — dégradés de fond animés en bulles de champagne : petits points et petites croix fins qui montent en ondulant, couleur plus lumineuse.
- **v145** : `piste2/v145/` — le fond de bulles reste sur la face choisie (sans survol) ; la souris remue les bulles comme de l'eau.
- **v146** : `piste2/v146/` — base line « petite boîte, grandes idées » ; fond des faces en lampe à lave (gouttes molles qui montent, se collent et se séparent, nappe au fond), toujours remuées par la souris.
- **v147** : `piste2/v147/` — slogan agrandi de deux corps ; lampe à lave « pétillante » : quelques grosses gouttes lentes et beaucoup de petites bulles rondes qui montent plus vite et se fondent.
- **v148** : `piste2/v148/` — lampe à lave retirée ; fond des faces en animation ASCII art (caractères de plus en plus légers en montant, vagues, ronds dans l'eau au passage de la souris).
- **v149** : `piste2/v149/` — caractères ASCII trois fois plus petits ; des bulles en ASCII (anneau, cœur clair, reflet) montent dans la trame.
- **v150** : `piste2/v150/` — les bulles ASCII deviennent des lettres de différentes typos (moitié moins nombreuses).
- **v151** : `piste2/v151/` — titres des pages (manifeste, qui sommes-nous, contact, composition, fiches références) en Sanchez.
- **v152** : `piste2/v152/` — plus de lettres dans le fond ASCII ; ronds sous la souris plus discrets et plus rapides.
- **v153** : `piste2/v153/` — fond ASCII : une seule houle douce, trame plus claire en bas.
- **v154** : `piste2/v154/` — page Manifeste composée en grille de 9 principes avec les pictos de la série v3 (maquette de Sasha), sous-titre et étiquettes en Courier Prime ; le volet IA reste en dessous.
- **v155** : `piste2/v155/` — manifeste : la grille tient dans la hauteur de l'écran, les pictos s'adaptent à leur case, paragraphe plus petit ; pictos animés en boucle au survol (chapeau qui salue, poids sur le ressort, loupe, inversion, flèche, poisson qui marche, banane au vent, éclats sur la banane, calculette qui tourne).
- **v156** : `piste2/v156/` — fiche Prix Médicis (modèle des fiches) : sans titre, logo animé centré en grand, texte de présentation, puis les six animations des dessins de Gala Barbisan ; la fiche défile.
- **v157** : `piste2/v157/` — fiche Prix Médicis en 4 diapos qui glissent vers la gauche (défilement sur le côté ou vers le bas, flèches, glisser au doigt, pagination 1-4) : présentation, logotype, site internet, animations. Images provisoires tirées des maquettes.
- **v158** : `piste2/v158/` — fiche Médicis : plus de retour bloqué sur la grille quand on redimensionne la fenêtre ; les vraies images (dessin, captures du site) ; le grand dessin d'un seul tenant entre les diapos 1 et 2, bord à bord ; logo dans sa typo d'origine ; animations à la taille de la maquette.
- **v159** : `piste2/v159/` — fiche Médicis : le bouton « visiter le site » ouvre https://prixmedicis.com/ dans un nouvel onglet.
