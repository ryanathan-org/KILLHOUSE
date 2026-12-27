"""Write src/net/map.json: the collision boxes and spawn points the room server uses.

Run it after changing walls, props or doors, with a preview of the current
build running (npm run build, then npx vite preview --port 5198):
    python tools/export_map.py http://127.0.0.1:5198
Needs: pip install playwright, and Chrome.
"""
import json
import pathlib
import sys

from playwright.sync_api import sync_playwright

JS = """() => {
  const k = __killhouse, P = k.physics, V = P.position.constructor;
  const r = (x) => Math.round(x * 1000) / 1000;
  // The seventh number is the breakable prop the box belongs to, or -1.
  const props = k.map.breakables.props;
  const boxes = P.colliders.map((c) => [...[c.min.x, c.max.x, c.min.y, c.max.y, c.min.z, c.max.z].map(r), props.find((p) => p.collider === c)?.id ?? -1]);
  // One open spot near the middle of every room, facing the longest clear view.
  const rooms = [[-13,-4.6,3.4,11],[-4.6,4.6,3.4,11],[4.6,13,3.4,11],[-13,-3,-3.4,3.4],[-3,4.2,-3.4,3.4],[4.2,13,-3.4,3.4],
    [-13,-3.2,-11,-3.4],[-3.2,4.4,-11,-3.4],[4.4,13,-11,-3.4],[-17,-6,-27,-11],[6,17,-27,-11],[-29,-17,-19,-11],[-29,-17,-27,-19],[17,29,-19,-11],[17,29,-27,-19]];
  const spawns = rooms.map(([x0, x1, z0, z1]) => {
    let best = null, score = 1e9;
    for (let x = x0 + 1; x < x1 - 0.9; x += 0.25) for (let z = z0 + 1; z < z1 - 0.9; z += 0.25) {
      if (!P.canOccupy(x, z, 0.6)) continue;
      const d = Math.hypot(x - (x0 + x1) / 2, z - (z0 + z1) / 2);
      if (d < score) { score = d; best = [x, z]; }
    }
    if (!best) throw new Error('no open spot in room ' + [x0, x1, z0, z1]);
    let yaw = 0, far = 0;
    for (let a = 0; a < 16; a++) {
      const y = (a / 16) * Math.PI * 2;
      const d = P.raycastDistance(new V(best[0], 1.4, best[1]), new V(-Math.sin(y), 0, -Math.cos(y)), 40);
      if (d > far) { far = d; yaw = y; }
    }
    return [r(best[0]), r(best[1]), r(yaw)];
  });
  return { boxes, spawns, props: props.length };
}"""

url = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:5198"
out = pathlib.Path(__file__).resolve().parent.parent / "src" / "net" / "map.json"
with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", headless=True, args=["--mute-audio"])
    page = browser.new_page(viewport={"width": 320, "height": 180})
    page.goto(url + "/?autostart=1")
    page.wait_for_function("window.__killhouse && window.__killhouse.hud.isPlayingVisible", timeout=60000)
    data = page.evaluate(JS)
    browser.close()
rows = lambda items: ",\n".join("    " + json.dumps(i) for i in items)
out.write_text('{\n  "boxes": [\n%s\n  ],\n  "spawns": [\n%s\n  ],\n  "props": %d\n}\n' % (rows(data["boxes"]), rows(data["spawns"]), data["props"]), encoding="utf-8")
print(out, len(data["boxes"]), "boxes", len(data["spawns"]), "spawns")
