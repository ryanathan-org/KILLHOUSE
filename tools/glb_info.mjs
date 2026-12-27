// Quick GLB inspector: prints scene stats, images, materials, bounds.
import fs from 'node:fs';

for (const file of process.argv.slice(2)) {
  const buf = fs.readFileSync(file);
  const magic = buf.toString('ascii', 0, 4);
  const version = buf.readUInt32LE(4);
  const total = buf.readUInt32LE(8);
  let off = 12;
  let json = null;
  let binLen = 0;
  while (off < buf.length) {
    const len = buf.readUInt32LE(off);
    const type = buf.toString('ascii', off + 4, off + 8);
    if (type === 'JSON') json = JSON.parse(buf.toString('utf8', off + 8, off + 8 + len));
    if (type.startsWith('BIN')) binLen = len;
    off += 8 + len;
  }
  const g = json;
  const images = (g.images || []).map((im) => `${im.mimeType || '?'}:${im.name || '?'}${im.uri ? '[ext]' : ''}`);
  const mats = (g.materials || []).map((m) => m.name);
  let tris = 0;
  for (const mesh of g.meshes || []) {
    for (const prim of mesh.primitives || []) {
      if (prim.indices !== undefined) tris += (g.accessors[prim.indices].count || 0) / 3;
    }
  }
  // overall bounds from POSITION accessors (node transforms ignored, still useful)
  let mn = [1e9, 1e9, 1e9];
  let mx = [-1e9, -1e9, -1e9];
  for (const mesh of g.meshes || []) {
    for (const prim of mesh.primitives || []) {
      const acc = g.accessors[prim.attributes.POSITION];
      if (acc && acc.min && acc.max) {
        for (let i = 0; i < 3; i++) {
          mn[i] = Math.min(mn[i], acc.min[i]);
          mx[i] = Math.max(mx[i], acc.max[i]);
        }
      }
    }
  }
  console.log('=== ' + file);
  console.log(`  magic=${magic} v${version} size=${(total / 1048576).toFixed(2)}MB bin=${(binLen / 1048576).toFixed(2)}MB`);
  console.log(`  scenes=${(g.scenes || []).length} nodes=${(g.nodes || []).length} meshes=${(g.meshes || []).length} tris~${Math.round(tris)} materials=${mats.length} textures=${(g.textures || []).length} images=${(g.images || []).length} cameras=${(g.cameras || []).length} lightsExt=${g.extensions?.KHR_lights_punctual ? 'yes' : 'no'}`);
  console.log(`  bounds(local acc): min=${mn.map((v) => v.toFixed(2))} max=${mx.map((v) => v.toFixed(2))}`);
  console.log(`  materials: ${mats.join(', ')}`);
  console.log(`  images: ${images.join(', ')}`);
  const nodeNames = (g.nodes || []).map((n) => n.name).filter(Boolean);
  console.log(`  sample nodes (${nodeNames.length}): ${nodeNames.slice(0, 14).join(', ')} ...`);
}
