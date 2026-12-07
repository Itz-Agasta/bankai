import {
  BufferAttribute,
  BufferGeometry,
  EllipseCurve,
  Group,
  Line,
  LineBasicMaterial,
  LineDashedMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  type Sprite,
  Vector3,
  WebGLRenderer,
} from "three";
import { bankaiCalls, tools } from "@/content";
import { createBands } from "./bands";
import { createCore, glow } from "./core";
import { label } from "./label";

export type Phase = "call" | "answer" | "idle";
type Options = {
  reduced: boolean;
  card: HTMLElement;
  onCall: (index: number, phase: Phase) => void;
};

const GREEN = 0x3ecf8e;
const RINGS = [
  { r: 2.2, tilt: 1.02, roll: 0.35, speed: 0.11 },
  { r: 3.1, tilt: 1.18, roll: -0.22, speed: 0.07 },
  { r: 4.0, tilt: 1.08, roll: 0.12, speed: 0.05 },
];
// [ring, start angle] per tool, in `tools` order. Bankai (last) rides the middle orbit.
const SEATS = [
  [0, 0],
  [0, Math.PI],
  [1, 0.4],
  [2, 1.2],
  [2, 3.4],
  [2, 5.2],
  [1, 3.6],
];
// Bankai call loop, in seconds from the start of each cycle.
const CALL_OUT = 0.8;
const ANSWER_BACK = 2.4;
const CYCLE = 6;

function circle(radius: number, dashed: boolean, color = 0xffffff, opacity = 0.14) {
  const pts = new EllipseCurve(0, 0, radius, radius, 0, Math.PI * 2).getPoints(180);
  const material = dashed
    ? new LineDashedMaterial({ color, dashSize: 0.1, gapSize: 0.1, transparent: true, opacity })
    : new LineBasicMaterial({ color, transparent: true, opacity });
  const line = new Line(
    new BufferGeometry().setFromPoints(pts.map((p) => new Vector3(p.x, p.y, 0))),
    material,
  );
  line.computeLineDistances();
  return line;
}

// Amber at the centre calls Kaya's tools; Bankai joins the empty seat and answers with citations.
export function mountOrbit(canvas: HTMLCanvasElement, { reduced, card, onCall }: Options) {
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
  const camera = new PerspectiveCamera(36, 1, 0.1, 60);
  camera.position.set(0, 0.8, 11);
  camera.lookAt(0, 0, 0);
  const system = new Group();
  scene.add(system);
  const core = createCore();
  system.add(core.orb);
  const coreTag = label("Amber", false);
  coreTag.scale.set(1.3, 0.325, 1);
  scene.add(coreTag);

  const rings = RINGS.map((cfg, i) => {
    const g = new Group();
    g.rotation.set(cfg.tilt, 0, cfg.roll);
    g.add(circle(cfg.r, i === 1));
    system.add(g);
    return g;
  });

  const nodes = tools.map((tool, i) => {
    const [ring, seat] = SEATS[i];
    const see = !!tool.see;
    const node = new Group();
    node.add(
      new Mesh(
        new SphereGeometry(see ? 0.12 : 0.075, 16, 16),
        new MeshBasicMaterial({ color: see ? GREEN : 0xffffff }),
      ),
      glow(see ? "#3ECF8E" : "#ffffff", see ? 1.1 : 0.6, see ? 0.7 : 0.35),
    );
    rings[ring].add(node);
    const tag = label(tool.name, see);
    tag.scale.set(1.1, 0.275, 1);
    scene.add(tag);
    return { node, ring, seat, tag, see, world: new Vector3() };
  });
  const BANKAI = nodes.length - 1;
  const bankai = nodes[BANKAI];
  const ghost = circle(0.32, true, GREEN, 0.8);
  rings[bankai.ring].add(ghost);

  // Links from Amber to Kaya's tools, rewritten each frame as the nodes move.
  const linkGeo = new BufferGeometry();
  linkGeo.setAttribute("position", new BufferAttribute(new Float32Array(BANKAI * 6), 3));
  const links = new LineSegments(
    linkGeo,
    new LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16 }),
  );
  const bankaiLink = new Line(
    new BufferGeometry().setFromPoints([new Vector3(), new Vector3()]),
    new LineBasicMaterial({ color: GREEN, transparent: true, opacity: 0 }),
  );
  scene.add(links, bankaiLink);

  type Packet = { sprite: Sprite; target: number; out: boolean; start: number; dur: number };
  const packets: Packet[] = [];
  const send = (target: number, out: boolean, now: number, dur: number) => {
    const see = nodes[target].see;
    const sprite = glow(see ? "#3ECF8E" : "#ffffff", see ? 0.7 : 0.42);
    scene.add(sprite);
    packets.push({ sprite, target, out, start: now, dur });
  };

  let width = 1;
  let height = 1;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    width = r.width;
    height = r.height;
    renderer.setSize(width, height, false);
    const narrow = width < 900;
    camera.aspect = width / height;
    camera.fov = narrow ? 52 : 36;
    camera.updateProjectionMatrix();
    system.position.set(narrow ? 0 : 3.1, narrow ? -3.5 : 0, 0);
    system.scale.setScalar(narrow ? 0.5 : 0.62);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  let spin = 0;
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
    spin += velocity;
  };
  const up = () => (dragging = false);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);

  const corePos = new Vector3();
  const screen = new Vector3();
  const lift = new Vector3();
  const start = performance.now();
  let frame = 0;
  let running = true;
  let nextChatter = 0.8;
  let cycleStart = 3;
  let step = 0;
  let callIndex = -1;
  let phase: Phase = "idle";

  const setPhase = (next: Phase) => {
    if (next === phase) return;
    phase = next;
    card.dataset.phase = next;
    onCall(callIndex, next);
  };

  const tick = (now: number) => {
    const t = (now - start) / 1000;
    const motion = reduced ? 0 : t;
    if (!dragging) {
      velocity *= 0.94;
      spin += velocity;
    }
    system.rotation.y = spin + motion * 0.04;

    // Bankai joins its empty seat after the system settles.
    const join = reduced ? 1 : Math.min(1, Math.max(0, (t - 1.2) / 0.8));
    bankai.node.scale.setScalar((1 - (1 - join) ** 3) * (1 + 0.6 * Math.sin(Math.PI * join)));
    bankai.node.visible = join > 0;
    (ghost.material as LineDashedMaterial).opacity = 0.8 * (1 - join);
    (bankaiLink.material as LineBasicMaterial).opacity = 0.55 * join;

    core.orb.getWorldPosition(corePos);
    coreTag.position.set(corePos.x, corePos.y + 0.75, corePos.z);
    lift.set(0, 0.5 * system.scale.x, 0);
    const pos = linkGeo.attributes.position as BufferAttribute;
    nodes.forEach((n, i) => {
      const cfg = RINGS[n.ring];
      const a = n.seat + motion * cfg.speed;
      n.node.position.set(Math.cos(a) * cfg.r, Math.sin(a) * cfg.r, 0);
      n.node.getWorldPosition(n.world);
      n.tag.position.copy(n.world).add(lift);
      n.tag.visible = n.node.visible;
      if (i === BANKAI) {
        ghost.position.copy(n.node.position);
        return;
      }
      pos.setXYZ(i * 2, corePos.x, corePos.y, corePos.z);
      pos.setXYZ(i * 2 + 1, n.world.x, n.world.y, n.world.z);
    });
    pos.needsUpdate = true;
    bankaiLink.geometry.setFromPoints([corePos, bankai.world]);

    if (!reduced) {
      if (t > nextChatter) {
        send(Math.floor(Math.random() * BANKAI), true, t, 0.7);
        nextChatter = t + 0.6 + Math.random() * 0.9;
      }
      const c = t - cycleStart;
      if (step === 0 && c >= 0) {
        callIndex = (callIndex + 1) % bankaiCalls.length;
        send(BANKAI, true, t, CALL_OUT);
        step = 1;
      } else if (step === 1 && c >= CALL_OUT) {
        setPhase("call");
        step = 2;
      } else if (step === 2 && c >= ANSWER_BACK) {
        send(BANKAI, false, t, CALL_OUT);
        step = 3;
      } else if (step === 3 && c >= ANSWER_BACK + CALL_OUT) {
        setPhase("answer");
        step = 4;
      } else if (step === 4 && c >= CYCLE - 0.4) {
        setPhase("idle");
        cycleStart = t + 0.4;
        step = 0;
      }
    } else if (phase === "idle") {
      callIndex = 0;
      setPhase("answer");
    }

    let busy = phase === "call" ? 1 : 0;
    for (let i = packets.length - 1; i >= 0; i--) {
      const p = packets[i];
      const k = (t - p.start) / p.dur;
      if (k >= 1) {
        scene.remove(p.sprite);
        p.sprite.material.dispose();
        packets.splice(i, 1);
        if (p.out && p.target !== BANKAI) send(p.target, false, t, p.dur);
        continue;
      }
      const e = k * k * (3 - 2 * k);
      const far = nodes[p.target].world;
      p.sprite.position.lerpVectors(p.out ? corePos : far, p.out ? far : corePos, e);
      if (p.target === BANKAI) busy = 1;
    }
    core.update(motion, busy);

    // pin the call card beside Bankai, on the side away from Amber
    screen.copy(corePos).project(camera);
    const coreX = (screen.x * 0.5 + 0.5) * width;
    screen.copy(bankai.world).project(camera);
    const x = (screen.x * 0.5 + 0.5) * width;
    const y = (-screen.y * 0.5 + 0.5) * height;
    const left = x < coreX ? x - card.offsetWidth - 24 : x + 24;
    // never over the headline column on wide screens
    const floor = width >= 900 ? width * 0.5 : 8;
    const clamped = Math.min(Math.max(left, floor), width - card.offsetWidth - 8);
    card.style.transform = `translate(${Math.round(clamped)}px, ${Math.round(y - card.offsetHeight - 16)}px)`;

    const { width: w, height: h } = renderer.domElement;
    bands.set(reduced ? 8 : t, w / h / 1.6);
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
