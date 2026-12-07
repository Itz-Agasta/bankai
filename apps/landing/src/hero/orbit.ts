import {
  BoxGeometry,
  BufferGeometry,
  EdgesGeometry,
  Fog,
  Group,
  IcosahedronGeometry,
  Line,
  LineBasicMaterial,
  LineDashedMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { tools } from "@/content";
import { createBands } from "./bands";
import { slabTexture } from "./slab-texture";

type Options = { reduced: boolean; onFront: (index: number) => void };

const RADIUS = 3.5;
const SLAB = new BoxGeometry(1.9, 1.15, 0.06);
const GREEN = 0x3ecf8e;

// Kaya's tools orbit Amber's core; Bankai drops into the one empty slot.
export function mountOrbit(canvas: HTMLCanvasElement, { reduced, onFront }: Options) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "low-power" });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.autoClear = false;

  const bands = createBands();
  const scene = new Scene();
  scene.fog = new Fog(0x000000, 10, 15.5);
  const camera = new PerspectiveCamera(36, 1, 0.1, 50);
  const ring = new Group();
  scene.add(ring);

  const core = new Group();
  core.add(
    new LineSegments(
      new EdgesGeometry(new IcosahedronGeometry(0.72, 1)),
      new LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }),
    ),
    new Mesh(new IcosahedronGeometry(0.44, 2), new MeshBasicMaterial({ color: 0x0c0c0c })),
  );
  ring.add(core);

  const slabs = tools.map((tool, i) => {
    const angle = (i / tools.length) * Math.PI * 2;
    const slot = new Vector3(Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS);
    const side = new MeshBasicMaterial({ color: tool.see ? 0x06140d : 0x0b0b0b });
    const face = new MeshBasicMaterial({ map: slabTexture(tool) });
    const group = new Group();
    group.add(
      new Mesh(SLAB, [side, side, side, side, face, side]),
      new LineSegments(
        new EdgesGeometry(SLAB),
        new LineBasicMaterial({
          color: tool.see ? GREEN : 0x5a5a5a,
          transparent: true,
          opacity: tool.see ? 1 : 0.7,
        }),
      ),
    );
    group.position.copy(slot);
    const link = new Line(
      new BufferGeometry().setFromPoints([new Vector3(), slot.clone().multiplyScalar(0.8)]),
      new LineBasicMaterial({
        color: tool.see ? GREEN : 0x333333,
        transparent: true,
        opacity: tool.see ? 0 : 0.9,
      }),
    );
    ring.add(link, group);
    return { tool, group, slot, link };
  });

  const bankai = slabs[slabs.length - 1];
  const ghost = new LineSegments(
    new EdgesGeometry(SLAB),
    new LineDashedMaterial({
      color: GREEN,
      dashSize: 0.08,
      gapSize: 0.08,
      transparent: true,
      opacity: 0.6,
    }),
  );
  ghost.computeLineDistances();
  ghost.position.copy(bankai.slot);
  ring.add(ghost);
  const pulse = new Mesh(new SphereGeometry(0.05, 12, 12), new MeshBasicMaterial({ color: GREEN }));
  pulse.visible = false;
  ring.add(pulse);

  let narrow = false;
  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    narrow = width < 900;
    camera.aspect = width / height;
    camera.fov = narrow ? 50 : 36;
    camera.updateProjectionMatrix();
    ring.position.set(narrow ? 0 : 3.6, narrow ? -3.4 : -0.25, narrow ? 0 : -0.6);
    ring.scale.setScalar(narrow ? 0.78 : 0.86);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  let rotation = reduced ? -Math.atan2(bankai.slot.x, bankai.slot.z) : 0.6;
  let velocity = 0;
  let dragging = false;
  let lastX = 0;
  const down = (e: PointerEvent) => {
    dragging = true;
    lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!dragging) return;
    velocity = (e.clientX - lastX) * 0.004;
    lastX = e.clientX;
    rotation += velocity;
  };
  const up = () => (dragging = false);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);

  let front = -1;
  let frame = 0;
  let running = true;
  const world = new Vector3();
  const start = performance.now();

  const tick = (now: number) => {
    const t = (now - start) / 1000;
    if (!dragging) {
      velocity *= 0.95;
      rotation += velocity + (reduced ? 0 : 0.0016);
    }
    ring.rotation.y = rotation;

    const k = reduced ? 1 : Math.min(1, Math.max(0, (t - 1.4) / 1.1));
    const eased = 1 - (1 - k) ** 3;
    bankai.group.position.set(bankai.slot.x, (1 - eased) * 4.5, bankai.slot.z);
    bankai.group.visible = k > 0;
    (ghost.material as LineDashedMaterial).opacity = 0.6 * (1 - eased);
    (bankai.link.material as LineBasicMaterial).opacity = eased;
    if (eased >= 1 && !reduced) {
      pulse.visible = true;
      pulse.position.copy(bankai.slot).multiplyScalar(0.8 * (1 - ((t * 0.6) % 1)));
    }
    core.rotation.set(0.3, -rotation + (reduced ? 0 : t * 0.15), 0);

    camera.position.set(0, 1.6, 11);
    camera.lookAt(0, narrow ? -1.8 : 0, 0);
    for (const s of [...slabs.map((x) => x.group), ghost]) {
      s.getWorldPosition(world);
      s.lookAt(camera.position.x, world.y, camera.position.z);
    }

    let best = -1;
    let bestZ = -Infinity;
    slabs.forEach((s, i) => {
      if (!s.group.visible) return;
      s.group.getWorldPosition(world);
      if (world.z > bestZ) {
        bestZ = world.z;
        best = i;
      }
    });
    if (best !== front && best >= 0) {
      front = best;
      onFront(best);
    }

    const { width, height } = renderer.domElement;
    bands.set(reduced ? 8 : t, width / height / 1.6);
    renderer.clear();
    renderer.render(bands.scene, bands.camera);
    renderer.render(scene, camera);
    if (running) frame = requestAnimationFrame(tick);
  };

  const setRunning = (next: boolean) => {
    if (next === running) return;
    running = next;
    if (running) frame = requestAnimationFrame(tick);
    else cancelAnimationFrame(frame);
  };
  const visibility = () => setRunning(!document.hidden);
  document.addEventListener("visibilitychange", visibility);
  const seen = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting));
  seen.observe(canvas);
  frame = requestAnimationFrame(tick);

  return () => {
    running = false;
    cancelAnimationFrame(frame);
    observer.disconnect();
    seen.disconnect();
    document.removeEventListener("visibilitychange", visibility);
    canvas.removeEventListener("pointerdown", down);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerup", up);
    canvas.removeEventListener("pointercancel", up);
    bands.dispose();
    renderer.dispose();
  };
}
