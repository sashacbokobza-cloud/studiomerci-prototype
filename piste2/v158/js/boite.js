/* ==========================================================================
   « Dans la boîte » (v18) : la face du dessus s'ouvre comme une porte (charnière à gauche),
   d'abord timidement puis d'un coup, et tous les objets jaillissent comme des confettis.
   Ils flottent ensuite dans l'écran. On fait tourner un objet en le glissant à la souris ;
   un clic l'amène au premier plan, un autre clic (ou un clic dans le vide) le renvoie flotter.

   Tout est en pixels CSS : la caméra est placée comme la perspective CSS du cube (2200 px),
   donc la face 3D a exactement la taille et la place de la face HTML au moment où on la remplace.
   ========================================================================== */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import HDRI_STUDIO from './hdri-studio.js';   // éclairage de studio photo (Poly Haven, CC0, via @pmndrs/assets)

const PERSPECTIVE = 2200;          // la même que .scene { perspective } dans la page
const PROFONDEUR = 9;              // profondeur du tunnel, en largeurs de boîte (elle se perd dans le brouillard)
const ENTREPOSES = 6;              // objets qu'on voit flotter dans la boîte
const TIMIDE = { angle: -16, duree: 650, pause: 420 };   // l'entrouverture
const OUVERTURE = { angle: -118, duree: 520 };            // puis complètement, vite

const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const easeOut = t => 1 - (1 - t) ** 3;
const easeOutBack = t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;
const alea = (a, b) => a + Math.random() * (b - a);

/* --------------------------------------------------------------------------
   Les objets. Chacun est construit à l'échelle 1 (environ 1 unité de long),
   puis mis à la taille voulue. Les modèles .glb existants servent pour la banane,
   la ventouse et la raquette ; les autres sont modelés ici.
   -------------------------------------------------------------------------- */
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .5, metalness: 0, ...o });
// plastique laqué : un vernis qui accroche la lumière du studio
const laque = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .32, metalness: 0, clearcoat: .8, clearcoatRoughness: .12, ...o });

function centrer(o, taille = 1) {
  const b = new THREE.Box3().setFromObject(o), s = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
  const k = taille / Math.max(s.x, s.y, s.z);
  const g = new THREE.Group(); o.position.sub(c); g.add(o); g.scale.setScalar(k);
  const h = new THREE.Group(); h.add(g); return h;
}

function ordinateurFerme() {
  const g = new THREE.Group(), alu = mat('#c9cdd3', { metalness: .75, roughness: .28 });
  const base = new THREE.Mesh(new RoundedBoxGeometry(1, .045, .7, 3, .02), alu); g.add(base);
  const capot = new THREE.Mesh(new RoundedBoxGeometry(1, .03, .7, 3, .014), mat('#b9bec6', { metalness: .75, roughness: .25 }));
  capot.position.y = .04; g.add(capot);
  const joint = new THREE.Mesh(new THREE.BoxGeometry(.98, .012, .68), mat('#2a2a2e')); joint.position.y = .02; g.add(joint);
  const logo = new THREE.Mesh(new THREE.CircleGeometry(.06, 32), mat('#eef0f3', { metalness: .9, roughness: .15 }));
  logo.rotation.x = -Math.PI / 2; logo.position.y = .0565; g.add(logo);
  g.rotation.x = .5;
  return g;
}

function ciseaux() {
  const g = new THREE.Group(), acier = mat('#d7dbe0', { metalness: .9, roughness: .2 }), rouge = laque('#ff3b30');
  const lame = new THREE.Shape(); lame.moveTo(0, -.035); lame.lineTo(.62, -.004); lame.lineTo(.62, .004); lame.lineTo(0, .035); lame.closePath();
  const geoLame = new THREE.ExtrudeGeometry(lame, { depth: .012, bevelEnabled: false });
  const geoAnneau = new THREE.TorusGeometry(.1, .028, 12, 32);
  for (const s of [1, -1]) {
    const bras = new THREE.Group();
    const l = new THREE.Mesh(geoLame, acier); bras.add(l);
    const a = new THREE.Mesh(geoAnneau, rouge); a.position.set(-.16, 0, .006); a.scale.set(1.25, .85, 1); bras.add(a);
    const m = new THREE.Mesh(new THREE.BoxGeometry(.08, .05, .02), rouge); m.position.set(-.04, 0, .006); bras.add(m);
    bras.rotation.z = s * .22; bras.position.z = s * .008; g.add(bras);
  }
  const vis = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .05, 16), acier); vis.rotation.x = Math.PI / 2; g.add(vis);
  return g;
}

function tubesDePeinture() {
  const g = new THREE.Group();
  [['#e5241b', -.2], ['#1f3dff', 0], ['#ffc800', .2]].forEach(([c, x], i) => {
    const t = new THREE.Group();
    const profil = [[0, -.3], [.07, -.3], [.085, -.25], [.085, .14], [.06, .22], [.03, .25], [.03, .3], [0, .3]].map(([a, b]) => new THREE.Vector2(a, b));
    const corps = new THREE.Mesh(new THREE.LatheGeometry(profil, 32), mat('#eceae4', { metalness: .55, roughness: .35 })); t.add(corps);
    const etiquette = new THREE.Mesh(new THREE.CylinderGeometry(.0865, .0865, .26, 32, 1, true), mat(c, { roughness: .6 }));
    etiquette.position.y = -.04; t.add(etiquette);
    const bouchon = new THREE.Mesh(new THREE.CylinderGeometry(.04, .045, .1, 32), laque('#1b1b1b'));
    bouchon.position.y = .34; t.add(bouchon);
    const pli = new THREE.Mesh(new THREE.BoxGeometry(.19, .05, .02), mat('#d6d3cc', { metalness: .55, roughness: .35 }));
    pli.position.y = -.31; t.add(pli);
    t.position.x = x; t.rotation.z = (i - 1) * -.18; t.position.y = Math.abs(i - 1) * -.03;
    g.add(t);
  });
  return g;
}

function bouleANeige() {
  const g = new THREE.Group();
  const verre = new THREE.Mesh(new THREE.SphereGeometry(.4, 48, 32),
    new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: 1, thickness: .3, roughness: .04, ior: 1.3, transparent: true, opacity: .35 }));
  verre.position.y = .18; g.add(verre);
  const socle = new THREE.Mesh(new THREE.CylinderGeometry(.33, .4, .2, 64), laque('#d4241c'));
  socle.position.y = -.25; g.add(socle);
  const neige = new THREE.Mesh(new THREE.SphereGeometry(.36, 32, 12, 0, Math.PI * 2, Math.PI * .62, Math.PI * .38), mat('#ffffff', { roughness: .9 }));
  neige.position.y = .18; g.add(neige);
  const sapin = new THREE.Group();
  [[.13, .16, .02], [.1, .13, .11], [.07, .1, .19]].forEach(([r, h, y]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 16), mat('#1f8a3b')); c.position.y = y; sapin.add(c); });
  sapin.position.y = -.02; g.add(sapin);
  const pos = [];
  for (let i = 0; i < 70; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(Math.cbrt(Math.random()) * .34); pos.push(v.x, v.y + .18, v.z); }
  const flocons = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)),
    new THREE.PointsMaterial({ color: '#ffffff', size: .025 }));
  g.add(flocons); g.userData.flocons = flocons;
  return g;
}

function appareilPhoto() {
  const g = new THREE.Group(), noir = mat('#1d1d1f', { roughness: .7 }), chrome = mat('#d9dce0', { metalness: .9, roughness: .2 });
  const corps = new THREE.Mesh(new RoundedBoxGeometry(1, .58, .32, 4, .05), noir); g.add(corps);
  const plaque = new THREE.Mesh(new RoundedBoxGeometry(1.01, .14, .33, 3, .03), chrome); plaque.position.y = .23; g.add(plaque);
  const viseur = new THREE.Mesh(new THREE.BoxGeometry(.3, .14, .2), chrome); viseur.position.set(-.2, .36, 0); g.add(viseur);
  const bague = new THREE.Mesh(new THREE.CylinderGeometry(.2, .22, .2, 40), chrome); bague.rotation.x = Math.PI / 2; bague.position.set(.05, -.04, .25); g.add(bague);
  const fut = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .16, 40), noir); fut.rotation.x = Math.PI / 2; fut.position.set(.05, -.04, .4); g.add(fut);
  const verre = new THREE.Mesh(new THREE.CircleGeometry(.13, 40), mat('#2a3c66', { metalness: .3, roughness: .05 })); verre.position.set(.05, -.04, .481); g.add(verre);
  const declencheur = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .05, 20), mat('#ff3b30')); declencheur.position.set(.33, .32, 0); g.add(declencheur);
  g.rotation.y = -.35;
  return g;
}

function cerveau() {
  const g = new THREE.Group(), rose = mat('#f2a6b4', { roughness: .55 });
  for (const s of [-1, 1]) {
    const geo = new THREE.SphereGeometry(.5, 96, 64), p = geo.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const n = v.clone().normalize();
      // des circonvolutions : des sillons sinueux
      const plis = Math.sin(n.x * 14 + Math.sin(n.y * 9) * 2.2) * Math.sin(n.y * 12 + Math.cos(n.z * 11) * 2) + .5 * Math.sin(n.z * 17 + n.x * 6);
      v.multiplyScalar(1 + .045 * plis);
      v.x *= .62; v.y *= .78; v.z *= 1.05;
      p.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    const h = new THREE.Mesh(geo, rose); h.position.x = s * .33; g.add(h);
  }
  const tronc = new THREE.Mesh(new THREE.CylinderGeometry(.08, .11, .35, 20), rose); tronc.position.set(0, -.4, -.12); tronc.rotation.x = .3; g.add(tronc);
  g.rotation.y = .5;
  return g;
}

// le cerveau : un vrai modèle anatomique (BodyParts3D © DBCLS, CC BY 4.0, via open-anatomy-3d), simplifié pour le web
async function cerveauAnatomique() {
  try {
    await window.modelesPrets;   // v139 : les modèles arrivent après l'ouverture du site
    const url = (window.MODELES && window.MODELES['cerveau.glb']) || 'models/cerveau.glb';
    const g = (await new GLTFLoader().loadAsync(url)).scene;
    const rose = new THREE.MeshPhysicalMaterial({ color: '#f3a7b5', roughness: .48, sheen: .6, sheenColor: '#ffd0da', clearcoat: .25, clearcoatRoughness: .4 });
    g.traverse(m => { if (m.isMesh) m.material = rose; });
    g.rotation.set(-Math.PI / 2, 0, Math.PI * .5);   // le modèle est rangé « debout » (axe Z vers le haut) : on le couche de profil
    return g;
  } catch (e) { return cerveau(); }
}

function oeil() {
  const g = new THREE.Group();
  const blanc = new THREE.Mesh(new THREE.SphereGeometry(.5, 64, 48), laque('#fbfbfb', { roughness: .2, clearcoat: 1, clearcoatRoughness: .03 })); g.add(blanc);
  const iris = new THREE.Mesh(new THREE.SphereGeometry(.503, 48, 16, 0, Math.PI * 2, 0, .5), mat('#2f8fd8', { roughness: .25 }));
  iris.rotation.x = Math.PI / 2; g.add(iris);
  const pupille = new THREE.Mesh(new THREE.SphereGeometry(.506, 48, 8, 0, Math.PI * 2, 0, .22), mat('#050505', { roughness: .05 }));
  pupille.rotation.x = Math.PI / 2; g.add(pupille);
  const reflet = new THREE.Mesh(new THREE.SphereGeometry(.035, 16, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  reflet.position.set(.08, .1, .49); g.add(reflet);
  // quelques vaisseaux
  const veine = mat('#e0626a', { roughness: .5 });
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2 + alea(-.2, .2), pts = [];
    for (let k = 0; k <= 8; k++) { const t = .55 + k * .1, r = .5025; pts.push(new THREE.Vector3(Math.cos(a + Math.sin(k) * .08) * Math.sin(t) * r, Math.sin(a + Math.sin(k) * .08) * Math.sin(t) * r, Math.cos(t) * r)); }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, .004, 5), veine));
  }
  g.userData.regard = true;
  return g;
}

function feuillesDeCroquis() {
  const g = new THREE.Group();
  const dessins = [
    ctx => { ctx.beginPath(); ctx.arc(256, 280, 120, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(196, 390); ctx.lineTo(206, 470); ctx.lineTo(306, 470); ctx.lineTo(316, 390); ctx.stroke();
             for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(210, 490 + i * 18); ctx.lineTo(302, 490 + i * 18); ctx.stroke(); }
             ctx.beginPath(); ctx.moveTo(226, 300); ctx.lineTo(240, 250); ctx.lineTo(256, 300); ctx.lineTo(272, 250); ctx.lineTo(286, 300); ctx.stroke(); },
    ctx => { ctx.strokeRect(110, 150, 292, 200); ctx.beginPath(); ctx.moveTo(110, 150); ctx.lineTo(180, 90); ctx.lineTo(472, 90); ctx.lineTo(402, 150); ctx.moveTo(472, 90); ctx.lineTo(472, 290); ctx.lineTo(402, 350); ctx.stroke();
             ctx.font = '42px "Caveat", "Comic Sans MS", cursive'; ctx.fillText('boîte à idées', 130, 450); },
    ctx => { for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(80, 120 + i * 46); ctx.bezierCurveTo(200, 100 + i * 46 + alea(-20, 20), 320, 140 + i * 46 + alea(-20, 20), 430, 120 + i * 46); ctx.stroke(); } },
  ];
  dessins.forEach((dessin, i) => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 724;
    const ctx = c.getContext('2d'); ctx.fillStyle = '#fffdf7'; ctx.fillRect(0, 0, 512, 724);
    ctx.strokeStyle = 'rgba(40,40,48,.85)'; ctx.fillStyle = 'rgba(40,40,48,.85)'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    dessin(ctx);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const f = new THREE.Mesh(new THREE.PlaneGeometry(.7, .99), new THREE.MeshStandardMaterial({ map: tex, roughness: .9, side: THREE.DoubleSide }));
    f.position.set((i - 1) * .1, (i - 1) * -.05, i * .012); f.rotation.z = (i - 1) * .16;
    g.add(f);
  });
  return g;
}

function pincesALinge() {
  const g = new THREE.Group(), ressort = mat('#c8ccd2', { metalness: .9, roughness: .25 });
  ['#ff5fa2', '#20c997', '#ffc800'].forEach((c, i) => {
    const p = new THREE.Group(), m = laque(c);
    for (const s of [-1, 1]) {
      const forme = new THREE.Shape(); forme.moveTo(0, 0); forme.lineTo(.8, 0); forme.lineTo(.8, .06); forme.quadraticCurveTo(.4, .1, .05, .06); forme.lineTo(0, .03); forme.closePath();
      const b = new THREE.Mesh(new THREE.ExtrudeGeometry(forme, { depth: .09, bevelEnabled: true, bevelSize: .008, bevelThickness: .008, bevelSegments: 2 }), m);
      b.position.set(-.4, s > 0 ? .004 : -.004, -.045); if (s < 0) b.scale.y = -1; p.add(b);
    }
    const r = new THREE.Mesh(new THREE.TorusGeometry(.05, .012, 8, 20), ressort); r.position.set(.05, 0, 0); r.rotation.y = Math.PI / 2; p.add(r);
    p.position.set(0, (i - 1) * .2, (i - 1) * .05); p.rotation.z = (i - 1) * .35;
    g.add(p);
  });
  return g;
}

function barresDeChocolat() {
  const g = new THREE.Group(), choco = new THREE.MeshPhysicalMaterial({ color: '#4a2716', roughness: .38, sheen: .4, sheenColor: '#8a5a3c' });
  [['#6b2fa6', 0], ['#d4241c', 1]].forEach(([emballage, i]) => {
    const b = new THREE.Group();
    const socle = new THREE.Mesh(new THREE.BoxGeometry(1, .5, .04), choco); b.add(socle);
    for (let x = 0; x < 3; x++) for (let y = 0; y < 2; y++) {
      const carre = new THREE.Mesh(new RoundedBoxGeometry(.22, .2, .05, 2, .015), choco); carre.position.set(-.37 + x * .245, -.11 + y * .23, .03); b.add(carre);
    }
    const papier = new THREE.Mesh(new THREE.BoxGeometry(.4, .54, .1), mat(emballage, { roughness: .4 })); papier.position.set(.32, 0, .01); b.add(papier);
    const alu = new THREE.Mesh(new THREE.BoxGeometry(.06, .53, .09), mat('#e7e9ee', { metalness: .9, roughness: .3 })); alu.position.set(.1, 0, .01); b.add(alu);
    b.position.set(i * .12, i * -.14, i * .1); b.rotation.z = i * .2 - .1;
    g.add(b);
  });
  return g;
}

/* --------------------------------------------------------------------------
   La boîte
   -------------------------------------------------------------------------- */
export function creerBoite(conteneur) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  conteneur.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#ffffff');   // le fond de la page
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;   // en attendant la photo du studio
  new EXRLoader().loadAsync(HDRI_STUDIO).then(t => { t.mapping = THREE.EquirectangularReflectionMapping; scene.environment = pmrem.fromEquirectangular(t).texture; t.dispose(); }).catch(() => {});
  scene.environmentIntensity = .85;
  const camera = new THREE.PerspectiveCamera(30, 1, 10, 40000);
  const lumiereDouce = new THREE.HemisphereLight('#ffffff', '#d8d2c8', .55); scene.add(lumiereDouce);
  const soleil = new THREE.DirectionalLight('#ffffff', 1.5); soleil.castShadow = true; soleil.shadow.mapSize.set(2048, 2048); soleil.shadow.bias = -0.0004; soleil.shadow.radius = 5;
  // post-traitement : une ombre douce dans les recoins (occlusion ambiante), puis la sortie en couleurs sRGB
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const ao = new GTAOPass(scene, camera, 1, 1);
  ao.updateGtaoMaterial({ radius: .25, distanceExponent: 1, thickness: 1, scale: 1.2, samples: 12 });
  ao.blendIntensity = .9;
  composer.addPass(ao);
  composer.addPass(new OutputPass());
  const dessiner = () => composer.render();
  scene.add(soleil, soleil.target);

  const monde = new THREE.Group(); scene.add(monde);
  let L = 500, couvercle = null, pivot = null, tunnel = null, cadre = null;
  const objets = [];          // tous les objets, dans l'ordre de la liste
  let devant = null;          // l'objet amené au premier plan
  let tenu = null;            // l'objet qu'on fait tourner à la souris
  let jailli = false;
  let etat = 'ferme', tAnim = 0, actif = false, surFin = null, fermerApres = false;   // tAnim : temps de l'animation du couvercle, en ms (sans à-coups)
  const souris = new THREE.Vector2(9, 9), cible = new THREE.Vector2(), regard = new THREE.Vector2();

  /* ---- couvercle : la face « Dans la boîte », dessinée comme la face HTML ---- */
  let peintre = null;   // { peindre, ctx, cote, tex } : quand la page fournit un peintre, le couvercle est repeint à chaque angle
  function faceTexture(couleur, titre, mise, peindre) {
    const k = Math.min(2, devicePixelRatio), c = document.createElement('canvas');
    c.width = c.height = Math.round(L * k);
    const ctx = c.getContext('2d');
    if (peindre) {
      peindre(ctx, c.width, 0);
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      peintre = { peindre, ctx, cote: c.width, tex, angle: 0 };
      return tex;
    }
    peintre = null;
    ctx.fillStyle = couleur; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `500 ${L * .09 * k}px Poppins, system-ui, sans-serif`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${-0.035 * L * .09 * k}px`;
    // titre et bouton aux places qu'ils ont sur la face HTML (mise en page mesurée, en fraction du côté)
    const yT = mise ? mise.titre * c.height : c.height / 2;
    ctx.fillText(titre, c.width / 2, yT + L * .09 * k * .04);
    if (mise?.bouton) {
      const { x, y, w, h, texte } = mise.bouton, X = x * c.width, Y = y * c.height, W = w * c.width, H = h * c.height;
      ctx.letterSpacing = '0px';
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5 * k;
      ctx.beginPath(); ctx.roundRect(X + ctx.lineWidth / 2, Y + ctx.lineWidth / 2, W - ctx.lineWidth, H - ctx.lineWidth, H / 2); ctx.stroke();
      ctx.font = `500 ${L * .032 * k}px Poppins, system-ui, sans-serif`;
      ctx.fillText(texte, X + W / 2, Y + H / 2 + L * .032 * k * .05);
    }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    return tex;
  }

  function construire(couleur, titre, mise, peindre) {
    monde.clear();
    // le couvercle, sur sa charnière à gauche
    pivot = new THREE.Group(); pivot.position.set(-L / 2, 0, 0); monde.add(pivot);
    const matFace = new THREE.MeshBasicMaterial({ map: faceTexture(couleur, titre, mise, peindre), color: '#ffffff' });
    couvercle = new THREE.Mesh(new THREE.PlaneGeometry(L, L), matFace); couvercle.position.x = L / 2; pivot.add(couvercle);
    const dos = new THREE.Mesh(new THREE.PlaneGeometry(L, L), mat('#ffffff', { roughness: .9 })); dos.rotation.y = Math.PI; dos.position.x = L / 2; dos.position.z = -.5; pivot.add(dos);
    // l'intérieur : quatre parois blanches, sans fond
    tunnel = new THREE.Group(); monde.add(tunnel);
    const D = L * PROFONDEUR, blanc = mat('#ffffff', { roughness: .95, emissive: '#ffffff', emissiveIntensity: .38 });   // parois bien blanches malgré l'éclairage du studio
    // tout au bout, un panneau que le brouillard efface : on ne voit jamais le fond
    const bout = new THREE.Mesh(new THREE.PlaneGeometry(L, L), new THREE.MeshBasicMaterial({ color: '#ffffff' })); bout.position.z = -D; tunnel.add(bout);
    const paroi = (w, h, px, py, rx, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), blanc); m.position.set(px, py, -D / 2); m.rotation.set(rx, ry, 0); m.receiveShadow = true; tunnel.add(m); };
    paroi(L, D, 0, -L / 2, -Math.PI / 2, 0);   // la paroi du bas
    paroi(L, D, 0, L / 2, Math.PI / 2, 0);     // le haut
    paroi(D, L, -L / 2, 0, 0, Math.PI / 2);    // la gauche
    paroi(D, L, L / 2, 0, 0, -Math.PI / 2);    // la droite
    // un fin bord de carton, pour dessiner l'ouverture
    const bord = new THREE.Shape(); const e = L * .012;
    bord.moveTo(-L / 2 - e, -L / 2 - e); bord.lineTo(L / 2 + e, -L / 2 - e); bord.lineTo(L / 2 + e, L / 2 + e); bord.lineTo(-L / 2 - e, L / 2 + e);
    const trou = new THREE.Path(); trou.moveTo(-L / 2, -L / 2); trou.lineTo(-L / 2, L / 2); trou.lineTo(L / 2, L / 2); trou.lineTo(L / 2, -L / 2); bord.holes.push(trou);
    cadre = new THREE.Mesh(new THREE.ShapeGeometry(bord), mat('#f1eee8', { roughness: .9 })); cadre.position.z = .2; monde.add(cadre);
    cadre.visible = false;   // l'intérieur est là dès le début, caché derrière le couvercle
    // brouillard : le fond se perd, la boîte paraît sans fin
    scene.fog = new THREE.Fog('#ebe7e0', PERSPECTIVE + L * 1.2, PERSPECTIVE + L * PROFONDEUR * .8);
    // lumière : de devant, en haut à gauche, elle fait des ombres dans la boîte
    soleil.position.set(-L * .6, L * 1.1, L * 2.4); soleil.target.position.set(0, 0, -L * 2);
    const sc = soleil.shadow.camera; sc.left = -L * 1.5; sc.right = L * 1.5; sc.top = L * 1.5; sc.bottom = -L * 1.5; sc.near = 10; sc.far = L * 8; sc.updateProjectionMatrix();
    // les objets
    objets.forEach((o, i) => { monde.add(o.groupe); o.groupe.scale.setScalar(L * o.taille); rangerDedans(o, i); });
    devant = tenu = null;
  }

  /* ---- les objets ---- */
  const loader = new GLTFLoader();
  const glb = async f => {
    await window.modelesPrets;
    const url = (window.MODELES && window.MODELES[f]) || 'models/' + f;
    const g = await loader.loadAsync(url);
    return g.scene;
  };
  const LISTE = [
    ['banane', () => glb('studiomerci_banane.glb'), .34],
    ['ventouse', () => glb('studiomerci_ventouse.glb'), .32],
    ['ordinateur', ordinateurFerme, .36],
    ['ciseaux', ciseaux, .36],
    ['tubes de peinture', tubesDePeinture, .32],
    ['raquette', () => glb('studiomerci_raquette.glb'), .38],
    ['boule à neige', bouleANeige, .3],
    ['appareil photo', appareilPhoto, .34],
    ['cerveau', cerveauAnatomique, .34],
    ['œil', oeil, .22],
    ['feuilles de croquis', feuillesDeCroquis, .34],
    ['pinces à linge', pincesALinge, .3],
    ['barres de chocolat', barresDeChocolat, .34],
  ];
  const pret = Promise.all(LISTE.map(async ([nom, fabrique, taille], i) => {
    let o;
    try { o = await fabrique(); } catch (e) { o = new THREE.Mesh(new THREE.IcosahedronGeometry(.5), mat('#ff6a13')); }
    const groupe = centrer(o);
    groupe.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = false; } });
    objets.push({ nom, groupe, taille, i, phase: Math.random() * 10, spin: new THREE.Vector3(), vitesse: new THREE.Vector3(),
                  vol: null, etat: 'dedans', manipule: false, regard: !!o.userData?.regard,
                  rot0: new THREE.Euler(alea(-.6, .6), alea(0, 6), alea(-.4, .4)) });
  })).then(() => objets.sort((a, b) => a.i - b.i));

  // dans la boîte : les objets attendent, serrés, à différentes profondeurs
  function rangerDedans(o, n) {
    const a = o.i * 2.4;
    o.groupe.position.set(Math.cos(a) * L * .24, Math.sin(a) * L * .19, -L * (.55 + n * .6));
    o.groupe.quaternion.setFromEuler(o.rot0);
    o.vol = null; o.etat = 'dedans'; o.vitesse.set(0, 0, 0); o.spin.set(0, 0, 0);
  }
  // les bords de l'écran, à la profondeur z (plus on est près, plus l'écran est petit)
  const bords = z => { const k = (PERSPECTIVE - z) / PERSPECTIVE; return [innerWidth / 2 * k, innerHeight / 2 * k]; };

  // l'ouverture : tout le monde jaillit, l'un après l'autre très vite, dans toutes les directions
  function jaillir() {
    objets.forEach((o, n) => {
      const z = alea(-L * .15, L * .75), [bx, by] = bords(z), r = L * o.taille * .55;
      const ang = alea(0, Math.PI * 2);
      const vers = new THREE.Vector3(Math.cos(ang) * alea(.35, .9) * (bx - r), Math.sin(ang) * alea(.35, .9) * (by - r), z);
      setTimeout(() => {
        o.etat = 'vol';
        o.vol = { t0: performance.now(), duree: alea(800, 1150), de: o.groupe.position.clone(),
                  milieu: new THREE.Vector3(vers.x * .35, vers.y * .35 + L * .25, L * alea(.6, 1.1)), vers,
                  q0: o.groupe.quaternion.clone(), axe: new THREE.Vector3().randomDirection(), tours: alea(1.5, 3.5), fin: 'flotte' };
      }, n * 45);
    });
  }
  // revenir flotter (depuis le premier plan)
  function relacher(o) {
    const z = alea(-L * .1, L * .6), [bx, by] = bords(z), r = L * o.taille * .55;
    const vers = new THREE.Vector3(alea(-1, 1) * (bx - r) * .8, alea(-1, 1) * (by - r) * .8, z);
    o.etat = 'vol';
    o.vol = { t0: performance.now(), duree: 750, de: o.groupe.position.clone(), milieu: null, vers, q0: o.groupe.quaternion.clone(), axe: null, fin: 'flotte' };
  }
  // au premier plan : l'objet vient au centre, en grand
  function approcher(o) {
    if (devant && devant !== o) relacher(devant);
    devant = o;
    const taille = L * o.taille, voulu = Math.min(innerWidth, innerHeight) * .55;   // taille à l'écran
    const z = PERSPECTIVE * (1 - taille / voulu);
    o.etat = 'vol';
    o.vol = { t0: performance.now(), duree: 700, de: o.groupe.position.clone(), milieu: null, vers: new THREE.Vector3(0, 0, Math.min(z, PERSPECTIVE * .7)),
              q0: o.groupe.quaternion.clone(), axe: null, fin: 'devant' };
    o.spin.set(0, .25, 0);
  }
  // tout le monde rentre dans la boîte (avant de refermer)
  function toutRentrer() {
    devant = tenu = null;
    objets.forEach((o, n) => setTimeout(() => {
      const a = o.i * 2.4;
      o.etat = 'vol';
      o.vol = { t0: performance.now(), duree: 700, de: o.groupe.position.clone(), milieu: new THREE.Vector3(o.groupe.position.x * .3, o.groupe.position.y * .3, L * .5),
                vers: new THREE.Vector3(Math.cos(a) * L * .24, Math.sin(a) * L * .19, -L * (.55 + n * .6)), q0: o.groupe.quaternion.clone(), axe: new THREE.Vector3().randomDirection(), tours: 1, fin: 'dedans' };
    }, n * 30));
    return objets.length * 30 + 700;
  }

  /* ---- taille, caméra ---- */
  function dimensionner() {
    renderer.setSize(innerWidth, innerHeight);
    composer.setPixelRatio(Math.min(1.5, devicePixelRatio)); composer.setSize(innerWidth, innerHeight);
    ao.updateGtaoMaterial({ radius: L * .08 });   // le rayon de l'ombre des recoins suit la taille de la boîte (en pixels)
    camera.aspect = innerWidth / innerHeight;
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(innerHeight / 2 / PERSPECTIVE));
    camera.position.set(0, 0, PERSPECTIVE); camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', () => { if (actif) dimensionner(); });

  /* ---- souris : glisser un objet le fait tourner, cliquer l'amène au premier plan ---- */
  const rayon = new THREE.Raycaster();
  const objetSous = e => {
    souris.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    rayon.setFromCamera(souris, camera);
    const touches = objets.filter(o => o.etat === 'flotte' || o.etat === 'devant')
      .map(o => ({ o, h: rayon.intersectObject(o.groupe, true)[0] })).filter(x => x.h).sort((a, b) => a.h.distance - b.h.distance);
    return touches[0]?.o || null;
  };
  let prise = null;
  const cnv = renderer.domElement;
  cnv.style.touchAction = 'none';
  cnv.addEventListener('pointerdown', e => {
    if (etat !== 'ouvert') return;
    const o = objetSous(e);
    prise = { o, x: e.clientX, y: e.clientY, px: e.clientX, py: e.clientY, t: e.timeStamp, bouge: false };
    if (o) { tenu = o; o.spin.set(0, 0, 0); cnv.setPointerCapture(e.pointerId); }
  });
  cnv.addEventListener('pointermove', e => {
    cible.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    if (etat !== 'ouvert') return;
    if (prise) {
      const dx = e.clientX - prise.px, dy = e.clientY - prise.py, dt = Math.max(1, e.timeStamp - prise.t);
      if (Math.hypot(e.clientX - prise.x, e.clientY - prise.y) > 5) prise.bouge = true;
      if (prise.o && prise.bouge) {
        // on fait tourner l'objet comme une boule sous la main
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(dy * .012, dx * .012, 0, 'XYZ'));
        prise.o.groupe.quaternion.premultiply(q);
        prise.o.spin.set(dy * .012 / dt * 1000 * .5, dx * .012 / dt * 1000 * .5, 0);   // l'élan, pour le lâcher
        prise.o.manipule = true;
      }
      prise.px = e.clientX; prise.py = e.clientY; prise.t = e.timeStamp;
      cnv.style.cursor = prise.o ? 'grabbing' : '';
    } else cnv.style.cursor = objetSous(e) ? 'grab' : '';
  });
  const lacher = e => {
    if (!prise) return;
    const { o, bouge } = prise; prise = null; tenu = null;
    if (o && e.timeStamp - (o.dernierMouvement || 0) > 120 && !bouge) o.spin.set(0, 0, 0);
    if (!bouge) {
      if (o && o === devant) { devant = null; relacher(o); }      // re-clic : il retourne flotter
      else if (o) approcher(o);                                   // clic : au premier plan
      else if (devant) { const d = devant; devant = null; relacher(d); }   // clic dans le vide
    }
    cnv.style.cursor = '';
  };
  cnv.addEventListener('pointerup', lacher);
  cnv.addEventListener('pointercancel', lacher);

  /* ---- animation ---- */
  const horloge = new THREE.Clock();
  function angleCouvercle(t) {
    // 0 → timide → pause → grand ouvert
    if (t < TIMIDE.duree) return TIMIDE.angle * ease(t / TIMIDE.duree);
    t -= TIMIDE.duree;
    if (t < TIMIDE.pause) return TIMIDE.angle + Math.sin(t / TIMIDE.pause * Math.PI) * 1.5;   // elle hésite
    t -= TIMIDE.pause;
    return TIMIDE.angle + (OUVERTURE.angle - TIMIDE.angle) * easeOutBack(Math.min(1, t / OUVERTURE.duree));
  }
  const DUREE_OUVRE = TIMIDE.duree + TIMIDE.pause + OUVERTURE.duree;
  function image() {
    const now = performance.now(), dt = Math.min(.05, horloge.getDelta()), temps = now / 1000;
    tAnim += Math.min(dt * 1000, 34);   // si une image prend du retard, l'animation ne saute pas d'étape
    const t = tAnim;
    if (etat === 'ouvre') {
      pivot.rotation.y = THREE.MathUtils.degToRad(angleCouvercle(t));
      if (t > 40) cadre.visible = true;
      if (!jailli && t >= TIMIDE.duree + TIMIDE.pause + OUVERTURE.duree * .35) { jailli = true; jaillir(); }   // dès que la porte s'ouvre en grand
      if (t >= DUREE_OUVRE) { etat = 'ouvert'; if (fermerApres) { fermerApres = false; setTimeout(() => api.fermer(), 600); } }
    } else if (etat === 'ferme-anim') {
      const k = Math.min(1, t / 650);
      pivot.rotation.y = THREE.MathUtils.degToRad(OUVERTURE.angle * (1 - ease(k)));
      if (k >= 1) { etat = 'ferme'; cadre.visible = false; dessiner(); arreter(); surFin?.(); return; }
    }
    // le couvercle holographique : ses reflets bougent avec son angle
    if (peintre) {
      const deg = THREE.MathUtils.radToDeg(pivot.rotation.y);
      if (Math.abs(deg - peintre.angle) > .4) { peintre.angle = deg; peintre.peindre(peintre.ctx, peintre.cote, deg); peintre.tex.needsUpdate = true; }
    }
    // ombre du couvercle : il s'assombrit en tournant
    const a = Math.abs(pivot.rotation.y);
    couvercle.material.color.setScalar(1 - Math.min(.35, Math.sin(Math.min(a, Math.PI / 2)) * .35));

    // les objets
    for (const o of objets) {
      const g = o.groupe;
      if (o.vol) {
        const v = o.vol, k = Math.min(1, (now - v.t0) / v.duree), e = easeOut(k);
        if (v.milieu) {   // courbe : départ → passage par l'ouverture → arrivée
          const a1 = new THREE.Vector3().lerpVectors(v.de, v.milieu, e), a2 = new THREE.Vector3().lerpVectors(v.milieu, v.vers, e);
          g.position.lerpVectors(a1, a2, e);
        } else g.position.lerpVectors(v.de, v.vers, ease(k));
        if (v.axe) g.quaternion.copy(v.q0).premultiply(new THREE.Quaternion().setFromAxisAngle(v.axe, v.tours * Math.PI * 2 * e));
        if (k >= 1) {
          o.vol = null; o.etat = v.fin;
          if (v.fin === 'flotte') {   // il dérive doucement, dans une direction au hasard
            const ang = alea(0, Math.PI * 2), vit = L * alea(.03, .07);
            o.vitesse.set(Math.cos(ang) * vit, Math.sin(ang) * vit, 0);
            if (!o.manipule) o.spin.set(alea(-.3, .3), alea(.2, .5) * (Math.random() < .5 ? -1 : 1), alea(-.2, .2));
          }
        }
      } else if (o.etat === 'flotte' && o !== tenu) {
        // dérive, et rebond sur les bords de l'écran
        g.position.addScaledVector(o.vitesse, dt);
        const [bx, by] = bords(g.position.z), r = L * o.taille * .5;
        if (Math.abs(g.position.x) > bx - r) { o.vitesse.x = -Math.sign(g.position.x) * Math.abs(o.vitesse.x); g.position.x = Math.sign(g.position.x) * (bx - r); }
        if (Math.abs(g.position.y) > by - r) { o.vitesse.y = -Math.sign(g.position.y) * Math.abs(o.vitesse.y); g.position.y = Math.sign(g.position.y) * (by - r); }
        g.position.y += Math.sin(temps * .9 + o.phase) * L * .0006;
      } else if (o.etat === 'dedans') {
        g.position.y += Math.sin(temps * .9 + o.phase) * L * .0004;
      }
      // rotation : son élan propre, qui ralentit après une manipulation, sans jamais s'arrêter tout à fait
      if (o !== tenu && !(o.vol && o.vol.axe)) {
        const n = o.spin.length();
        if (n > 1e-4) g.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(o.spin.clone().normalize(), n * dt));
        if (o.manipule && n > .4) o.spin.multiplyScalar(Math.pow(.25, dt));
      }
      if (o.regard && (o.etat === 'flotte' || o.etat === 'devant') && o !== tenu && !o.manipule) {   // l'œil suit la souris tant qu'on ne l'a pas touché
        g.lookAt(camera.position.x + regard.x * 900, camera.position.y + regard.y * 600, camera.position.z);
      }
    }
    // la caméra suit un peu la souris : on sent la profondeur
    regard.lerp(cible, .06);
    camera.position.set(regard.x * L * .18, regard.y * L * .12, PERSPECTIVE);
    camera.lookAt(0, 0, -L * .8);
    dessiner();
  }
  const demarrer = () => { actif = true; horloge.getDelta(); renderer.setAnimationLoop(image); };
  const arreter = () => { actif = false; renderer.setAnimationLoop(null); };

  const api = {
    pret,
    async ouvrir({ largeur, couleur, titre, mise, peindre, fin }) {
      await pret;
      L = largeur; surFin = fin;
      dimensionner(); regard.set(0, 0); cible.set(0, 0);
      construire(couleur, titre, mise, peindre);
      pivot.rotation.y = 0; camera.position.set(0, 0, PERSPECTIVE); camera.lookAt(0, 0, 0);
      renderer.compile(scene, camera);          // les matériaux sont prêts avant le premier mouvement
      dessiner();           // première image identique à la face HTML
      etat = 'ouvre'; tAnim = 0; jailli = false; demarrer();
    },
    fermer() {
      if (etat === 'ouvre') { fermerApres = true; return; }   // demandé pendant l'ouverture (croix, Échap, « précédent ») : on referme juste après
      if (etat !== 'ouvert') return;
      // tout le monde rentre, puis le couvercle se referme
      etat = 'rentre';
      setTimeout(() => { etat = 'ferme-anim'; tAnim = 0; }, toutRentrer());
      cible.set(0, 0);
    },
  };
  return api;
}
