// Test bench for gun models. Run `npm run dev` and open /temp%20models/index.html
// Query: ?gun=mp5&optic=scope2&view=side
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { buildGun, loadGunModels, type GunAsset } from '../src/guns';
import { ATTACHMENTS, cleanLoadout, GUNS, GUN_ORDER, SLOTS, SLOT_LABEL, type GunId, type Loadout } from '../src/guns/catalog';

type Built = Exclude<GunId, 'g17'>;
const guns = GUN_ORDER.filter((g): g is Built => g !== 'g17');
const q = new URLSearchParams(location.search);
let gun = (guns.find((g) => g === q.get('gun')) ?? 'mp5') as Built;
let loadout: Loadout = cleanLoadout(gun, Object.fromEntries(q));

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2a2f32);
const env = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
const key = new THREE.DirectionalLight(0xffffff, 2.6);
key.position.set(-1.5, 2.5, 1);
const rim = new THREE.DirectionalLight(0x9cc4ff, 1.4);
rim.position.set(2, 1, -2);
scene.add(key, rim, new THREE.HemisphereLight(0xcfd8dc, 0x2a2622, 0.8));
const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 20);
const orbit = new OrbitControls(camera, renderer.domElement);
const views: Record<string, [number, number, number]> = { side: [1.75, 0.12, 0], left: [-1.75, 0.12, 0], front: [0.9, 0.35, -1.25], rear: [0.75, 0.45, 1.25], top: [0.01, 1.7, 0] };
let asset: GunAsset | null = null;

function rebuild(): void {
  if (asset) {
    scene.remove(asset.root);
    asset.dispose();
  }
  asset = buildGun(gun, loadout, env);
  scene.add(asset.root);
  const c = new THREE.Box3().setFromObject(asset.root).getCenter(new THREE.Vector3());
  orbit.target.copy(c);
  camera.position.copy(c).add(new THREE.Vector3(...(views[q.get('view') ?? 'front'] ?? views.front)));
  let tris = 0;
  let calls = 0;
  asset.root.traverseVisible((o) => {
    if (o instanceof THREE.Mesh) {
      calls++;
      tris += (o.geometry.index?.count ?? o.geometry.getAttribute('position').count) / 3;
    }
  });
  const s = asset.stats;
  info.value = `${tris} triangles, ${calls} draw calls\nmag ${s.magSize}, recoil ${s.recoil.toFixed(2)}, zoom ${s.zoom}x`;
}

const panel = document.querySelector<HTMLFormElement>('#panel')!;
const info = document.createElement('output');
info.style.whiteSpace = 'pre';
function select(label: string, value: string, options: [string, string][], on: (v: string) => void): void {
  const l = document.createElement('label');
  l.textContent = label;
  const s = document.createElement('select');
  s.id = l.htmlFor = `pick-${label}`;
  for (const [v, t] of options) s.add(new Option(t, v, false, v === value));
  s.onchange = () => on(s.value);
  panel.append(l, s);
}
function menu(): void {
  panel.replaceChildren();
  select('Gun', gun, guns.map((g) => [g, GUNS[g].name]), (v) => {
    gun = v as Built;
    loadout = cleanLoadout(gun, loadout);
    menu();
    rebuild();
  });
  for (const slot of SLOTS) {
    const ids = GUNS[gun].slots[slot];
    if (!ids) continue;
    select(SLOT_LABEL[slot], loadout[slot] ?? '', [['', 'Standard'], ...ids.map((i): [string, string] => [i, ATTACHMENTS[i].name])], (v) => {
      loadout = { ...loadout, [slot]: v || undefined };
      rebuild();
    });
  }
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = 'Download as GLB';
  b.onclick = async () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([await exportGlb()], { type: 'model/gltf-binary' }));
    a.download = `${gun}.glb`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  panel.append(b, info);
}
async function exportGlb(): Promise<ArrayBuffer> {
  return (await new GLTFExporter().parseAsync(asset!.root, { binary: true, onlyVisible: true })) as ArrayBuffer;
}
Object.assign(window, { __viewer: { exportGlb, show: (g: Built, l: Loadout, view: string) => { gun = g; loadout = cleanLoadout(g, l); q.set('view', view); menu(); rebuild(); renderer.render(scene, camera); } } });

function resize(): void {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();
await loadGunModels(env);
menu();
rebuild();
renderer.setAnimationLoop(() => {
  orbit.update();
  renderer.render(scene, camera);
});
