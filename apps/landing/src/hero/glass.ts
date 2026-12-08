// A photo seen through fluted glass: vertical ribs refract and smear the image,
// the picture drifts slowly and leans toward the pointer. Plain WebGL, one quad.
// On big screens a looping clip of the same shot (rain, flicker) replaces the still once it plays.
// The right side of the pane is wet: beads of rain and a few runs on the outer face.
const vertex = `
attribute vec2 p;
varying vec2 v;
void main() { v = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

const fragment = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;
uniform sampler2D img;
uniform vec2 res;
uniform vec2 size;
uniform float t;
uniform vec2 lean;
uniform float rib;

float hash(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }

// Physics: rain sits on the smooth outer face; the ribs are on
// the inner face we look through. Ribs bend light sideways only and the bend grows with distance,
// so the far yard dissolves while water on the glass stays nearly sharp, shifted a little per rib,
// with the ribs' seams still faintly over it. A drop is a strong lens: it shows a flipped view of
// the scene, dark at the rim, bright low down. Drops are taller than wide with a flat bottom,
// land fast and evaporate slowly; runs stick and slip, keep to one wetted track and break into beads.

// one bead per grid cell, most of them small: xy is the offset from its centre in radii, z the mask
vec4 beads(vec2 p, float cell, float density, float seed) {
  vec2 id = floor(p / cell);
  vec2 o = (vec2(hash(id + seed + 1.3), hash(id + seed + 7.1)) - 0.5) * 0.55;
  float life = fract(t * mix(0.015, 0.05, hash(id + seed + 9.2)) + hash(id + seed + 4.4));
  float size = smoothstep(0.0, 0.02, life) * (1.0 - smoothstep(0.02, 1.0, life));
  float r = mix(0.07, 0.3, pow(hash(id + seed + 3.7), 2.2)) * size + 0.0001;
  vec2 d = (fract(p / cell) - 0.5 - o) / r;
  d.y *= 0.8;
  if (d.y < 0.0) d.y *= 1.35;
  float m = step(hash(id + seed), density) * step(0.02, size) * (1.0 - smoothstep(0.72, 1.0, length(d)));
  return vec4(d, m, r * cell);
}

// a drop running down its own wetted track in jerks. returns the cleared band in x;
// head is the running drop, bead the nearest droplet it left behind
float run(vec2 p, out vec4 head, out vec4 bead) {
  head = vec4(0.0);
  bead = vec4(0.0);
  float w = 74.0;
  float col = floor(p.x / w);
  if (hash(vec2(col, 11.0)) > 0.4) return 0.0;
  float span = 1500.0;
  float lap = span / mix(30.0, 75.0, hash(vec2(col, 23.0)));
  float steps = fract(t / lap + hash(vec2(col, 5.0))) * 16.0;
  // stick for most of each step, then slip
  float pos = (floor(steps) + smoothstep(0.55, 1.0, fract(steps))) / 16.0;
  float y = span * (1.0 - pos) - 300.0;
  float cx = (col + 0.5) * w;
  float pathX = cx + sin(p.y * 0.031 + col) * 7.0 + sin(p.y * 0.11 + col * 2.0) * 1.5;
  float headX = cx + sin(y * 0.031 + col) * 7.0 + sin(y * 0.11 + col * 2.0) * 1.5;
  float r = mix(4.5, 7.5, hash(vec2(col, 31.0)));
  vec2 d = (p - vec2(headX, y)) / r;
  d.y *= 0.75;
  if (d.y < 0.0) d.y *= 1.35;
  head = vec4(d, 1.0 - smoothstep(0.72, 1.0, length(d)), r);
  float above = p.y - y;
  float fade = step(0.0, above) * (1.0 - smoothstep(30.0, 420.0, above));
  // the trail breaks up into a line of small beads
  float seg = floor(above / 11.0);
  float by = y + (seg + 0.5) * 11.0;
  float bx = cx + sin(by * 0.031 + col) * 7.0 + sin(by * 0.11 + col * 2.0) * 1.5;
  bx += (hash(vec2(col, seg)) - 0.5) * 3.0;
  float br = mix(1.2, 2.8, hash(vec2(seg, col))) * (1.0 - above / 420.0);
  vec2 bd = (p - vec2(bx, by)) / max(br, 0.01);
  bd.y *= 0.8;
  bead = vec4(bd, fade * step(0.4, hash(vec2(seg, col + 3.0))) * (1.0 - smoothstep(0.7, 1.0, length(bd))), br);
  float dx = p.x - pathX;
  return exp(-dx * dx / 60.0) * fade;
}

// the scene softly out of focus, as it looks through water instead of the ribs
vec3 soft(vec2 uv) {
  vec3 c = texture2D(img, uv).rgb * 0.4;
  c += texture2D(img, uv + vec2(0.004, 0.003)).rgb * 0.15;
  c += texture2D(img, uv + vec2(-0.004, 0.003)).rgb * 0.15;
  c += texture2D(img, uv + vec2(0.003, -0.004)).rgb * 0.15;
  c += texture2D(img, uv + vec2(-0.003, -0.004)).rgb * 0.15;
  return c;
}

void main() {
  // cover-fit the image, with a slow drift and a little pointer parallax
  vec2 scale = vec2(res.x / res.y, 1.0) / vec2(size.x / size.y, 1.0);
  float s = max(scale.x, scale.y);
  vec2 uv = (v - 0.5) * scale / s * 0.92 + 0.5;
  uv += vec2(-0.17 + sin(t * 0.05) * 0.02, cos(t * 0.04) * 0.012) + lean * 0.015;
  vec2 base = uv;

  // ribs: each one bends the picture like a cylinder lens
  float px = v.x * res.x;
  float f = fract(px / rib);
  float bend = (f - 0.5);
  uv.x += bend * 0.032 + sin(px / rib * 0.7 + t * 0.15) * 0.002;

  // vertical smear inside the glass
  vec3 c = vec3(0.0);
  for (int k = -3; k <= 3; k++) {
    c += texture2D(img, uv + vec2(0.0, float(k) * 0.006 * (0.6 + abs(bend)))).rgb;
  }
  c /= 7.0;

  // rib shading: dark seams, a soft highlight on one side of each rib
  float seam = smoothstep(0.0, 0.08, f) * (1.0 - smoothstep(0.92, 1.0, f));
  float sheen = pow(max(0.0, 1.0 - abs(f - 0.32) * 2.2), 6.0) * 0.18;
  c = c * (0.62 + 0.38 * seam) + sheen * vec3(0.75, 1.0, 0.88);

  // rain on the outer face: nearly sharp, shifted a little by the rib it is seen through
  float wet = smoothstep(0.36, 0.8, v.x);
  if (wet > 0.0) {
    vec2 p = v * res / max(1.0, res.y / 900.0);
    p.x += bend * 3.0;
    vec4 head;
    vec4 trail;
    float clear = run(p, head, trail);
    c = mix(c, soft(base) * 0.9, clear * 0.4 * wet);
    vec4 b = beads(p, 20.0, 0.5, 0.0);
    vec4 b2 = beads(p, 36.0, 0.34, 17.0);
    if (b2.z > b.z) b = b2;
    vec4 b3 = beads(p, 64.0, 0.2, 41.0);
    if (b3.z > b.z) b = b3;
    if (trail.z > b.z) b = trail;
    if (head.z > b.z) b = head;
    // a lens: flipped view of the scene around it, dark rim, bright crescent low down
    float l = length(b.xy);
    vec3 drop = soft(base - b.xy * 0.03) * 1.15;
    drop *= 1.0 - 0.45 * smoothstep(0.6, 1.0, l);
    drop += drop * smoothstep(0.35, 0.9, l) * max(-b.y, 0.0) * 0.9;
    // still behind the ribbed inner face, so its seams and sheen stay faintly on top
    drop = drop * mix(1.0, 0.62 + 0.38 * seam, 0.5) + sheen * vec3(0.75, 1.0, 0.88) * 0.5;
    c = mix(c, drop, b.z * wet);
  }

  // keep the left side quiet for the headline, and a little grain
  float quiet = smoothstep(0.12, 0.7, v.x);
  c *= mix(0.22, 1.0, quiet) * mix(0.55, 1.0, smoothstep(0.0, 0.35, v.y));
  c += (hash(v * res + t) - 0.5) * 0.035;
  gl_FragColor = vec4(c, 1.0);
}`;

function shader(gl: WebGLRenderingContext, type: number, source: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, source);
  gl.compileShader(s);
  return s;
}

// phones, Save-Data and reduced motion keep the still: the loop is decoration, not content
function wantsVideo(reduced: boolean) {
  const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
  return !reduced && !saveData && matchMedia("(min-width: 768px) and (pointer: fine)").matches;
}

export function mountGlass(
  canvas: HTMLCanvasElement,
  src: string,
  reduced: boolean,
  loop?: string,
) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
  if (!gl) return null;
  const program = gl.createProgram()!;
  gl.attachShader(program, shader(gl, gl.VERTEX_SHADER, vertex));
  gl.attachShader(program, shader(gl, gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const u = (name: string) => gl.getUniformLocation(program, name);
  const [uRes, uSize, uT, uLean, uRib] = ["res", "size", "t", "lean", "rib"].map(u);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(3));
  let ready = false;
  const image = new Image();
  let disposed = false;
  image.onload = () => {
    if (disposed) return;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.uniform2f(uSize, image.width, image.height);
    ready = true;
    render(performance.now());
    // reveal only after the first frame is on the canvas
    canvas.dataset.ready = "true";
    if (loop && !disposed && wantsVideo(reduced)) startVideo(loop);
  };
  image.src = src;

  // the clip's first frame is the still, so swapping textures doesn't show
  let video: HTMLVideoElement | null = null;
  const startVideo = (url: string) => {
    const v = document.createElement("video");
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    if (!("requestVideoFrameCallback" in v)) return;
    v.preload = "auto";
    v.src = url;
    const upload = () => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v);
    };
    // upload only when the video has a new frame (24 fps), not on every animation frame
    const onFrame = () => {
      if (!video) return;
      upload();
      v.requestVideoFrameCallback(onFrame);
    };
    v.addEventListener(
      "playing",
      () => {
        gl.uniform2f(uSize, v.videoWidth, v.videoHeight);
        v.requestVideoFrameCallback(onFrame);
      },
      { once: true },
    );
    video = v;
    if (running) v.play().catch(() => {});
  };

  const lean = { x: 0, y: 0, tx: 0, ty: 0 };
  const pointer = (e: PointerEvent) => {
    lean.tx = (e.clientX / innerWidth - 0.5) * 2;
    lean.ty = (e.clientY / innerHeight - 0.5) * -2;
  };
  if (!reduced) addEventListener("pointermove", pointer);

  const start = performance.now();
  let frame = 0;
  let running = true;
  const render = (now: number) => {
    lean.x += (lean.tx - lean.x) * 0.04;
    lean.y += (lean.ty - lean.y) * 0.04;
    gl.uniform1f(uT, reduced ? 0 : (now - start) / 1000);
    gl.uniform2f(uLean, lean.x, lean.y);
    if (ready) gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const draw = (now: number) => {
    render(now);
    if (running && !reduced) frame = requestAnimationFrame(draw);
  };
  let inView = true;
  const update = () => {
    const next = inView && !document.hidden;
    if (next === running) return;
    running = next;
    if (running) {
      frame = requestAnimationFrame(draw);
      video?.play().catch(() => {});
    } else {
      cancelAnimationFrame(frame);
      video?.pause();
    }
  };
  document.addEventListener("visibilitychange", update);
  const seen = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    update();
  });
  seen.observe(canvas);
  const resize = () => {
    const scale = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uRib, Math.max(14, canvas.width / 72));
    if (reduced && ready) render(performance.now());
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  frame = requestAnimationFrame(draw);

  return () => {
    disposed = true;
    running = false;
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
      video = null;
    }
    cancelAnimationFrame(frame);
    observer.disconnect();
    seen.disconnect();
    removeEventListener("pointermove", pointer);
    document.removeEventListener("visibilitychange", update);
  };
}
