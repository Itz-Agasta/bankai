// A photo seen through fluted glass: vertical ribs refract and smear the image,
// the picture drifts slowly and leans toward the pointer. Plain WebGL, one quad.
// On big screens a looping clip of the same shot (rain, flicker) replaces the still once it plays.
// Rain sits on the far side of the glass, so the ribs slice and smear it like the yard behind it:
// wet patches only bend and lift the picture a little more than the dry glass around them.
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

// a splash on the outer surface, at most one per grid cell: xy is the offset from its centre
// in radii, z a soft mask (water edges blur through the ribs, so no hard rim)
vec3 bead(vec2 p, float cell, float density, float seed) {
  vec2 id = floor(p / cell);
  if (hash(id + seed) > density) return vec3(0.0);
  vec2 o = (vec2(hash(id + seed + 1.3), hash(id + seed + 7.1)) - 0.5) * 0.4;
  float r = mix(0.14, 0.3, hash(id + seed + 3.7));
  vec2 d = (fract(p / cell) - 0.5 - o) / r;
  d.y *= 0.8;
  return vec3(d, smoothstep(1.0, 0.2, length(d)));
}

// a slow trickle running down the outside: its sideways wobble and strength
vec2 trickle(vec2 p) {
  float w = 90.0;
  float col = floor(p.x / w);
  if (hash(vec2(col, 11.0)) > 0.18) return vec2(0.0);
  float span = res.y + 500.0;
  float speed = mix(18.0, 45.0, hash(vec2(col, 23.0)));
  float head = span - mod(t * speed + hash(vec2(col, 5.0)) * span, span) - 250.0;
  float x = (col + 0.3 + 0.4 * hash(vec2(col, 2.0))) * w + sin(p.y * 0.02 + col) * 6.0;
  float above = p.y - head;
  float m = smoothstep(-12.0, 0.0, above) * (1.0 - smoothstep(0.0, 380.0, above));
  float dx = (p.x - x) / 7.0;
  m *= exp(-dx * dx);
  return vec2(dx * m, m);
}

void main() {
  // cover-fit the image, with a slow drift and a little pointer parallax
  vec2 scale = vec2(res.x / res.y, 1.0) / vec2(size.x / size.y, 1.0);
  float s = max(scale.x, scale.y);
  vec2 uv = (v - 0.5) * scale / s * 0.92 + 0.5;
  uv += vec2(-0.14 + sin(t * 0.05) * 0.02, cos(t * 0.04) * 0.012) + lean * 0.015;

  // ribs: each one bends the picture like a cylinder lens
  float px = v.x * res.x;
  float f = fract(px / rib);
  float bend = (f - 0.5);
  uv.x += bend * 0.032 + sin(px / rib * 0.7 + t * 0.15) * 0.002;

  // water on the far side, seen through the same rib: each rib shows it shifted
  vec2 q = vec2(px + bend * rib * 1.6, v.y * res.y);
  vec3 drop = bead(q, 70.0, 0.32, 0.0);
  vec3 small = bead(q, 34.0, 0.22, 17.0);
  if (small.z > drop.z) drop = small;
  vec2 run = trickle(q);
  float wet = smoothstep(0.3, 0.75, v.x);
  float water = max(drop.z, run.y) * wet;
  uv += (drop.xy * drop.z * vec2(0.012, 0.018) + vec2(run.x * 0.01, 0.0)) * wet;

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

  // wet glass catches a little more of the floodlight
  c = mix(c, c * 1.18 + vec3(0.012, 0.02, 0.016), water * 0.55);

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
  image.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.uniform2f(uSize, image.width, image.height);
    ready = true;
    render(performance.now());
    // reveal only after the first frame is on the canvas
    canvas.dataset.ready = "true";
    if (loop && wantsVideo(reduced)) startVideo(loop);
  };
  image.src = src;

  // the clip's first frame is the still, so swapping textures doesn't show
  let video: HTMLVideoElement | null = null;
  const startVideo = (url: string) => {
    const v = document.createElement("video");
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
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
    if (!("requestVideoFrameCallback" in v)) return;
    v.addEventListener(
      "playing",
      () => {
        gl.uniform2f(uSize, v.videoWidth, v.videoHeight);
        v.requestVideoFrameCallback(onFrame);
      },
      { once: true },
    );
    video = v;
    if (running) v.play().catch(() => (video = null));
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
