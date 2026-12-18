// studiomerci — scène 3D (Three.js) : les objets modélisés dans Blender, dans une brume rosée.
// API : const scene = await createScene(conteneur);
//       scene.setProgress(0..1) · scene.setRunning(bool) · scene.setPointer(x, y) en -1..1 · scene.setReduced(bool)
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { HueSaturationShader } from 'three/addons/shaders/HueSaturationShader.js';
import { BrightnessContrastShader } from 'three/addons/shaders/BrightnessContrastShader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

// ---------- RÉGLAGES DE L'IMAGE (à doser ici) ----------
export const REGLAGES = {
  exposition: 1.0,     // luminosité générale
  saturation: 0.18,    // 0 = couleurs d'origine, 0.3 = très vives, négatif = plus pâle
  contraste: 0.10,     // 0 = neutre, 0.2 = fort
  brume: 0.010,        // densité de la brume (0.035 = très laiteux)
  couleurBrume: '#EBC9C2',
  couleurSol: '#D7AE80',
  ambiance: 0.45,      // lumière d'ambiance réfléchie (plus haut = plus délavé)
  soleil: 3.2,         // lumière principale, qui sculpte les volumes
  halo: 0.12,          // halo lumineux sur les zones claires
  flou: 0.00015        // flou de profondeur
};

// ---------- COMPOSITION : quel modèle, où ----------
// Les .glb exportés depuis Blender vont dans le dossier « models/ ».
// [fichier, x (gauche − / droite +), hauteur, profondeur (vers le fond = −), échelle, rotation en degrés]
export const PLACEMENTS = [
  ['studiomerci_gant.glb',      -1.2, 0,   -2,  8, 20],
  ['studiomerci_gant.glb',      -1.8, 0,   -6, 10, 10],
  ['studiomerci_gant.glb',      -1.1, 0,  -11,  9, 30],
  ['studiomerci_raquette.glb',   1.4, 1.2, -3,  8, -30],
  ['studiomerci_banane.glb',     0.5, 1.8, -4,  8, 0],
  ['studiomerci_banane.glb',    -0.8, 2.2, -9,  8, 90],
  ['studiomerci_ventouse.glb',   1.2, 0,   -7,  5, 0],
  ['studiomerci_ventouse.glb',   1.9, 0,   -9,  4, 0],
  ['studiomerci_ventouse.glb',   1.1, 0,  -11,  6, 0],
  ['studiomerci_ventouse.glb',   2.2, 0,  -12,  5, 0],
  ['studiomerci_ventouse.glb',   1.4, 0,  -14,  5, 0],
  ['studiomerci_laptop.glb',     0,   0,  -18, 20, 0],
  ['studiomerci_scotch.glb',    -0.6, 0,   -1,  6, 40]
];

// ---------- TRAJET DE LA CAMÉRA : points de passage (position, point regardé) ----------
// Le dernier point cadre l'écran du laptop (laptop à l'échelle 20, placé en z = −18).
export const CAMERA = [
  { pos: [0, 0.9, 4],     regard: [0, 0.7, -2] },
  { pos: [0, 1.0, -4],    regard: [0, 0.9, -11] },
  { pos: [0, 1.6, -11],   regard: [0, 2.0, -20] },
  { pos: [0, 2.6, -16.1], regard: [0, 2.33, -20.5] }
];

export async function createScene(conteneur) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;      // garde les couleurs franches
  renderer.toneMappingExposure = REGLAGES.exposition;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  conteneur.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const brume = new THREE.Color(REGLAGES.couleurBrume);
  scene.background = brume;
  scene.fog = new THREE.FogExp2(brume, REGLAGES.brume);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.01, 200);

  // lumière
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = REGLAGES.ambiance;
  const soleil = new THREE.DirectionalLight('#fff1e2', REGLAGES.soleil);
  soleil.position.set(-3, 6, 4);
  soleil.castShadow = true;
  soleil.shadow.mapSize.set(2048, 2048);
  Object.assign(soleil.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, far: 50 });
  soleil.shadow.radius = 4;
  scene.add(soleil, soleil.target, new THREE.HemisphereLight('#a9c6ff', '#d9a98a', 0.35));

  // sol : plateau de bureau en bois clair
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.MeshStandardMaterial({ color: REGLAGES.couleurSol, roughness: 0.7 }));
  sol.rotation.x = -Math.PI / 2;
  sol.receiveShadow = true;
  scene.add(sol);

  // modèles
  const loader = new GLTFLoader();
  const cache = {};
  const charger = (f) => (cache[f] ||= loader.loadAsync('models/' + f));
  const animations = [];
  const ecrans = [];
  PLACEMENTS.forEach(([f, x, y, z, s, ry]) => {
    charger(f).then((gltf) => {
      const objet = SkeletonUtils.clone(gltf.scene);
      objet.position.set(x, y, z);
      objet.scale.setScalar(s);
      objet.rotation.y = THREE.MathUtils.degToRad(ry);
      objet.traverse((o) => {
        if (!o.isMesh) return;
        o.castShadow = true; o.receiveShadow = true;
        const m = o.material;
        if (m && 'sheen' in m) m.sheen = 0;                                // le « velours » de Blender blanchit les bords
        if (m && 'clearcoat' in m) m.clearcoat = Math.min(m.clearcoat, 0.3);
      });
      scene.add(objet);
      if (gltf.animations.length) {
        const mixer = new THREE.AnimationMixer(objet);
        gltf.animations.forEach((clip) => mixer.clipAction(clip).play());
        mixer.setTime(Math.random() * 3);
        animations.push(mixer);
      }
      const e = objet.getObjectByName('ecran');
      if (e) { e.material = new THREE.MeshBasicMaterial({ color: '#111111', toneMapped: false }); ecrans.push(e); }
    }).catch(() => console.warn('Modèle introuvable dans models/ :', f));
  });

  // post-traitement
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), REGLAGES.halo, 0.5, 0.95));
  const bokeh = new BokehPass(scene, camera, { focus: 6, aperture: REGLAGES.flou, maxblur: 0.004 });
  composer.addPass(bokeh);
  composer.addPass(new OutputPass());
  const sat = new ShaderPass(HueSaturationShader); sat.uniforms.saturation.value = REGLAGES.saturation; composer.addPass(sat);
  const con = new ShaderPass(BrightnessContrastShader); con.uniforms.contrast.value = REGLAGES.contraste; composer.addPass(con);

  // trajet de la caméra
  const courbePos = new THREE.CatmullRomCurve3(CAMERA.map((c) => new THREE.Vector3(...c.pos)));
  const courbeRegard = new THREE.CatmullRomCurve3(CAMERA.map((c) => new THREE.Vector3(...c.regard)));
  const regard = new THREE.Vector3();

  // taille
  const redimensionner = () => {
    const w = conteneur.clientWidth || innerWidth, h = conteneur.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%';
    composer.setSize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  new ResizeObserver(redimensionner).observe(conteneur);
  redimensionner();

  let progression = 0, px = 0, py = 0, reduit = false, actif = false;
  const horloge = new THREE.Clock();
  const blanc = new THREE.Color('#ffffff'), noir = new THREE.Color('#111111');

  const image = () => {
    const dt = horloge.getDelta();
    const t = progression < 0.5 ? 4 * progression ** 3 : 1 - (-2 * progression + 2) ** 3 / 2;
    camera.position.copy(courbePos.getPointAt(t));
    regard.copy(courbeRegard.getPointAt(t));
    const libre = 1 - THREE.MathUtils.smoothstep(t, 0.75, 1);   // la souris joue moins à l'approche de l'écran
    regard.x += px * 1.2 * libre; regard.y -= py * 0.6 * libre;
    camera.lookAt(regard);
    bokeh.uniforms.focus.value = camera.position.distanceTo(regard);
    if (!reduit) animations.forEach((m) => m.update(dt));
    const allume = THREE.MathUtils.smoothstep(t, 0.82, 0.95);   // l'écran du laptop s'allume
    ecrans.forEach((e) => e.material.color.copy(noir).lerp(blanc, allume));
    composer.render();
  };

  return {
    setProgress(v) { progression = v; },
    setPointer(x, y) { px = x; py = y; },
    setReduced(r) { reduit = r; },
    setRunning(r) {
      if (r === actif) return;
      actif = r;
      horloge.getDelta();
      renderer.setAnimationLoop(r ? image : null);
    }
  };
}
