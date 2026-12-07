// The green band field behind the hero: soft vertical columns that reach down
// from the top right, drift sideways and shimmer. Plain WebGL, one quad.
const vertex = `
attribute vec2 p;
varying vec2 v;
void main() { v = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

const fragment = `
precision mediump float;
varying vec2 v;
uniform float t;
uniform float aspect;
float h(float n) { return fract(sin(n * 127.1) * 43758.5453); }
void main() {
  float x = v.x * aspect * 26.0 + t * 0.06;
  float id = floor(x);
  float f = fract(x);
  float w = 0.25 + 0.7 * h(id);
  float column = smoothstep(0.0, 0.5 * w, f) * smoothstep(1.0, 1.0 - 0.5 * w, f);
  float edge = 1.05 - 0.75 * v.x + 0.08 * sin(v.x * 5.0 + t * 0.6);
  float drip = (h(id + 3.0) - 0.5) * 0.35 + 0.12 * sin(t * (0.5 + h(id + 5.0)) + id * 1.7);
  float reach = smoothstep(edge - 0.05, edge + 0.45, v.y + drip);
  float shimmer = 0.75 + 0.25 * sin(t * (0.8 + h(id + 11.0)) + id);
  float glow = column * reach * (0.45 + 0.55 * h(id + 9.0)) * shimmer;
  vec3 c = vec3(0.02, 0.12, 0.07) * reach + vec3(0.24, 0.81, 0.56) * glow * 0.85;
  c *= smoothstep(0.05, 0.55, v.x);
  gl_FragColor = vec4(c, 1.0);
}`;

function shader(gl: WebGLRenderingContext, type: number, source: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, source);
  gl.compileShader(s);
  return s;
}

export function mountField(canvas: HTMLCanvasElement, reduced: boolean) {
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
  const uT = gl.getUniformLocation(program, "t");
  const uAspect = gl.getUniformLocation(program, "aspect");

  const resize = () => {
    const scale = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  const start = performance.now();
  let frame = 0;
  let running = true;
  const draw = (now: number) => {
    gl.uniform1f(uT, reduced ? 8 : (now - start) / 1000);
    gl.uniform1f(uAspect, canvas.width / Math.max(1, canvas.height) / 1.6);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (running && !reduced) frame = requestAnimationFrame(draw);
  };
  const setRunning = (next: boolean) => {
    if (next === running) return;
    running = next;
    if (running) frame = requestAnimationFrame(draw);
    else cancelAnimationFrame(frame);
  };
  const visibility = () => setRunning(!document.hidden);
  document.addEventListener("visibilitychange", visibility);
  const seen = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting));
  seen.observe(canvas);
  frame = requestAnimationFrame(draw);

  return () => {
    running = false;
    cancelAnimationFrame(frame);
    observer.disconnect();
    seen.disconnect();
    document.removeEventListener("visibilitychange", visibility);
  };
}
