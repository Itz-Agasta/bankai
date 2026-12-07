import { Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial } from "three";

// Soft vertical columns of green that reach down from the top right and drift slowly.
const fragment = /* glsl */ `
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

export function createBands() {
  const uniforms = { t: { value: 0 }, aspect: { value: 1 } };
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const material = new ShaderMaterial({
    uniforms,
    depthTest: false,
    vertexShader: "varying vec2 v; void main() { v = uv; gl_Position = vec4(position, 1.0); }",
    fragmentShader: fragment,
  });
  scene.add(new Mesh(new PlaneGeometry(2, 2), material));
  return {
    scene,
    camera,
    set(time: number, aspect: number) {
      uniforms.t.value = time;
      uniforms.aspect.value = aspect;
    },
    dispose() {
      material.dispose();
    },
  };
}
