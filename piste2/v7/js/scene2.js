// studiomerci — « scène 2 » : un univers 3D très coloré, parcouru au scroll (Three.js).
// API : const s2 = creerScene2(conteneur);
//       s2.setProgress(0..1) · s2.setRunning(bool) · s2.setPointer(x, y) en -1..1 · s2.setAgrandissement(k)
//       (k > 1 : le rendu est vu sur la face carrée du cube, qui montre un cadre k fois plus grand que l'écran)
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

// ---------- COULEURS ----------
export const PALETTE = ['#ff4fa3', '#ffd23f', '#3a86ff', '#06d6a0', '#ff7a1a', '#8b5cf6', '#00c2ff'];
export const CIEL = { haut: '#6d4dff', horizon: '#ff9ad5', sol: '#ffe066' };

// ---------- COMPOSITION : [fichier, x, hauteur, profondeur, échelle, rotation°, couleur du socle] ----------
export const OBJETS = [
  ['studiomerci_gant.glb',      -2.6, 0.6,  -4,  9,  25, '#ff4fa3'],
  ['studiomerci_raquette.glb',   2.8, 1.4,  -9,  9, -30, '#3a86ff'],
  ['studiomerci_banane.glb',    -2.4, 1.6, -15,  9,  60, '#8b5cf6'],
  ['studiomerci_ventouse.glb',   2.6, 0.6, -20,  6,   0, '#ff7a1a'],
  ['studiomerci_ventouse.glb',   3.6, 0.6, -22,  5,  20, '#06d6a0'],
  ['studiomerci_gant.glb',      -3.0, 0.6, -27, 10, -20, '#ffd23f'],
  ['studiomerci_banane.glb',     2.4, 1.8, -32,  9, 120, '#ff4fa3'],
  ['studiomerci_raquette.glb',  -2.6, 1.4, -37,  9,  30, '#00c2ff'],
  ['studiomerci_laptop.glb',     0,   0.6, -47, 20,   0, '#ffffff'],
];

// ---------- TRAJET DE LA CAMÉRA (position, point regardé) ----------
export const CAMERA = [
  { pos: [0, 2.2, 6],     regard: [0, 1.6, -4] },
  { pos: [-1.2, 1.9, -3], regard: [0.8, 1.4, -12] },
  { pos: [1.2, 2.1, -13], regard: [-0.6, 1.5, -22] },
  { pos: [-1.0, 2.0, -24],regard: [0.6, 1.6, -33] },
  { pos: [0.8, 2.6, -34], regard: [0, 2.4, -44] },
  { pos: [0.35, 3.1, -43.6], regard: [0.35, 2.8, -49.5] },   // cadre l'écran du laptop, qui s'allume
];
const FOV = 50;   // champ de vision en plein écran (degrés, vertical)

export function creerScene2(conteneur) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  conteneur.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(CIEL.horizon, 18, 70);
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 300);

  // ciel en dégradé
  const ciel = new THREE.Mesh(new THREE.SphereGeometry(150, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { haut: { value: new THREE.Color(CIEL.haut) }, bas: { value: new THREE.Color(CIEL.horizon) } },
    vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'uniform vec3 haut; uniform vec3 bas; varying vec3 p; void main(){ float h = clamp(normalize(p).y * 1.6, 0., 1.); gl_FragColor = vec4(mix(bas, haut, pow(h, .7)), 1.); }'
  }));
  scene.add(ciel);

  // lumières
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.6;
  scene.add(new THREE.HemisphereLight('#ffe7ff', '#ffcf6b', 1.4));
  const soleil = new THREE.DirectionalLight('#fff4e0', 2.6);
  soleil.position.set(-6, 12, 4); soleil.castShadow = true;
  soleil.shadow.mapSize.set(2048, 2048);
  Object.assign(soleil.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, far: 60 });
  scene.add(soleil, soleil.target);

  // sol
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: CIEL.sol, roughness: 0.9 }));
  sol.rotation.x = -Math.PI / 2; sol.receiveShadow = true; scene.add(sol);
  // chemin en bandes colorées
  PALETTE.forEach((c, i) => {
    const bande = new THREE.Mesh(new THREE.PlaneGeometry(4, 60), new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 }));
    bande.rotation.x = -Math.PI / 2; bande.position.set(0, 0.005 + i * 0.001, -20); bande.scale.x = 1 - i * 0.13;
    bande.receiveShadow = true; scene.add(bande);
  });

  const mat = (c, r = 0.35) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0.05 });
  const anim = [];   // petites choses qui flottent

  // arches à traverser
  for (let i = 0; i < 8; i++) {   // la dernière arche s'arrête avant le laptop
    const a = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.28, 20, 64, Math.PI), mat(PALETTE[i % PALETTE.length]));
    a.position.set(0, 0, 1 - i * 5.5); a.castShadow = true; scene.add(a);
  }
  // formes géométriques qui flottent
  const formes = [
    () => new THREE.SphereGeometry(0.5, 32, 16), () => new THREE.ConeGeometry(0.45, 0.9, 32),
    () => new THREE.TorusGeometry(0.4, 0.16, 16, 40), () => new THREE.IcosahedronGeometry(0.5, 0),
    () => new THREE.BoxGeometry(0.7, 0.7, 0.7),
  ];
  let graine = 7; const hasard = () => (graine = (graine * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 70; i++) {
    const cote = hasard() < 0.5 ? -1 : 1;
    const m = new THREE.Mesh(formes[i % formes.length](), mat(PALETTE[(i * 3) % PALETTE.length]));
    m.position.set(cote * (4 + hasard() * 9), 0.8 + hasard() * 6, 6 - hasard() * 62);
    m.scale.setScalar(0.6 + hasard() * 1.4); m.castShadow = true;
    m.rotation.set(hasard() * 6, hasard() * 6, 0);
    scene.add(m); anim.push({ m, y: m.position.y, v: 0.4 + hasard(), ph: hasard() * 6 });
  }

  // les objets studiomerci, chacun sur un socle coloré
  const loader = new GLTFLoader();
  const cache = {};
  const charger = f => (cache[f] ||= loader.loadAsync((window.MODELES && window.MODELES[f]) || 'models/' + f));
  const ecrans = [], melangeurs = [], tournants = [];
  OBJETS.forEach(([f, x, y, z, s, ry, c]) => {
    const socle = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.0, y, 48), mat(c, 0.5));
    socle.position.set(x, y / 2, z); socle.castShadow = socle.receiveShadow = true; scene.add(socle);
    charger(f).then(gltf => {
      const o = SkeletonUtils.clone(gltf.scene);
      o.position.set(x, y, z); o.scale.setScalar(s); o.rotation.y = THREE.MathUtils.degToRad(ry);
      o.traverse(n => { if (n.isMesh) { n.castShadow = true; n.receiveShadow = true;
        if (n.material && 'sheen' in n.material) n.material.sheen = 0; } });
      scene.add(o);
      if (!f.includes('laptop')) tournants.push(o);
      if (gltf.animations.length) {
        const mx = new THREE.AnimationMixer(o); gltf.animations.forEach(cl => mx.clipAction(cl).play()); melangeurs.push(mx);
      }
      const e = o.getObjectByName('ecran');
      if (e) { e.material = new THREE.MeshBasicMaterial({ color: '#111111', toneMapped: false }); ecrans.push(e); }
    }).catch(() => console.warn('Modèle introuvable :', f));
  });

  // trajet
  const cPos = new THREE.CatmullRomCurve3(CAMERA.map(c => new THREE.Vector3(...c.pos)));
  const cReg = new THREE.CatmullRomCurve3(CAMERA.map(c => new THREE.Vector3(...c.regard)));
  const regard = new THREE.Vector3();

  let agrandissement = 1;
  const redimensionner = () => {
    const w = conteneur.clientWidth || 1, h = conteneur.clientHeight || 1;
    renderer.setPixelRatio(Math.min(3, devicePixelRatio * Math.max(1, agrandissement * innerHeight / h)));   // net même agrandi sur la face
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%';
    camera.aspect = w / h;
    // sur la face du cube, on montre un cadre plus grand que l'écran, pour que le passage en plein écran tombe pile
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * agrandissement));
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(redimensionner).observe(conteneur);

  let progression = 0, px = 0, py = 0, sx = 0, sy = 0, actif = false;
  const horloge = new THREE.Clock(), blanc = new THREE.Color('#fff'), noir = new THREE.Color('#111');
  const image = () => {
    const dt = Math.min(0.05, horloge.getDelta()), t = horloge.elapsedTime;
    sx += (px - sx) * 0.06; sy += (py - sy) * 0.06;
    const u = Math.min(0.9999, Math.max(0, progression));
    camera.position.copy(cPos.getPointAt(u));
    regard.copy(cReg.getPointAt(u));
    regard.x += sx * 1.4; regard.y -= sy * 0.8;
    camera.lookAt(regard);
    anim.forEach(a => { a.m.position.y = a.y + Math.sin(t * a.v + a.ph) * 0.25; a.m.rotation.y += dt * a.v * 0.5; });
    tournants.forEach((o, i) => { o.rotation.y += dt * (0.25 + (i % 3) * 0.1); });
    melangeurs.forEach(m => m.update(dt));
    const allume = THREE.MathUtils.smoothstep(u, 0.88, 0.98);
    ecrans.forEach(e => e.material.color.copy(noir).lerp(blanc, allume));
    renderer.render(scene, camera);
  };

  return {
    setProgress(v) { progression = v; },
    setPointer(x, y) { px = x; py = y; },
    setAgrandissement(k) { if (Math.abs(k - agrandissement) > 1e-3) { agrandissement = k; redimensionner(); } },
    redimensionner,
    setRunning(r) { if (r === actif) return; actif = r; horloge.getDelta(); renderer.setAnimationLoop(r ? image : null); },
  };
}
