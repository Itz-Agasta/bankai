import {
  AdditiveBlending,
  CanvasTexture,
  IcosahedronGeometry,
  Mesh,
  ShaderMaterial,
  Sprite,
  SpriteMaterial,
} from "three";

// Soft round glow, reused for the core halo, nodes and packets.
let glowMap: CanvasTexture | null = null;
export function glow(color: string, size: number, opacity = 1) {
  if (!glowMap) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d")!;
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,0.45)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    glowMap = new CanvasTexture(c);
  }
  const s = new Sprite(
    new SpriteMaterial({
      map: glowMap,
      color,
      transparent: true,
      opacity,
      blending: AdditiveBlending,
      depthWrite: false,
    }),
  );
  s.scale.setScalar(size);
  return s;
}

const vertex = /* glsl */ `
uniform float t;
varying vec3 vN;
varying vec3 vV;
varying vec3 vP;
void main() {
  vec3 p = position;
  float wobble = 0.012 * sin(p.y * 7.0 + t * 1.4) + 0.01 * sin(p.x * 9.0 - t * 1.1);
  p += normal * wobble;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  vP = p;
  gl_Position = projectionMatrix * mv;
}`;

const fragment = /* glsl */ `
uniform float t;
uniform float busy;
varying vec3 vN;
varying vec3 vV;
varying vec3 vP;
void main() {
  float fres = pow(1.0 - abs(dot(vN, vV)), 2.2);
  float flow = 0.5 + 0.5 * sin(vP.y * 9.0 + t * 1.8 + 2.0 * sin(vP.x * 3.0 + t * 0.7));
  vec3 deep = vec3(0.02, 0.16, 0.09);
  vec3 green = vec3(0.24, 0.81, 0.56);
  vec3 c = mix(deep, green, 0.35 + flow * 0.45 + busy * 0.2) * (0.55 + 0.8 * fres);
  c += vec3(0.85, 1.0, 0.93) * pow(fres, 4.0) * (0.6 + 0.5 * busy);
  gl_FragColor = vec4(c, 1.0);
}`;

// Amber: a living orb that brightens while it waits on a tool.
export function createCore() {
  const uniforms = { t: { value: 0 }, busy: { value: 0 } };
  const orb = new Mesh(
    new IcosahedronGeometry(0.6, 32),
    new ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment }),
  );
  const halo = glow("#3ECF8E", 3.4, 0.35);
  orb.add(halo);
  return {
    orb,
    update(time: number, busy: number) {
      uniforms.t.value = time;
      uniforms.busy.value = busy;
      halo.material.opacity = 0.3 + 0.25 * busy;
    },
  };
}
