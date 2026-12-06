import fragmentSource from "./achilles-bands.glsl?raw";

const vertexSource = `#version 300 es
out vec2 v_uv;

void main() {
    vec2 uv = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
    v_uv = uv;
    gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}
`;

const settings = {
  u_dispersionStrength: 0,
  u_edgeDisp: 0,
  u_ephemeralAmp: 0,
  u_lensRadius: 0.41,
  u_lensScale: 3.7,
  u_lensSpacingX: 1,
  u_lensSpacingY: 0.01,
  u_seed: 210,
  u_speed: 0.3,
};

function compileShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;

  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;

  console.warn("Failed to compile the hero shader", gl.getShaderInfoLog(shader));
  gl.deleteShader(shader);
  return null;
}

export function createHeroShader(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
  if (!gl) return null;

  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = vertex && fragment ? gl.createProgram() : null;

  if (program && vertex && fragment) {
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
  }
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  if (!program) return null;
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Failed to link the hero shader", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }

  gl.useProgram(program);
  for (const [name, value] of Object.entries(settings)) {
    gl.uniform1f(gl.getUniformLocation(program, name), value);
  }
  gl.uniform4fv(gl.getUniformLocation(program, "u_colors[0]"), [
    0,
    1,
    136 / 255,
    1,
    17 / 255,
    17 / 255,
    17 / 255,
    1,
    8 / 255,
    8 / 255,
    8 / 255,
    1,
  ]);
  gl.uniform1i(gl.getUniformLocation(program, "u_colors_length"), 3);

  const resolution = gl.getUniformLocation(program, "u_resolution");
  const time = gl.getUniformLocation(program, "u_time");

  return {
    draw(seconds: number, width: number, height: number) {
      if (gl.isContextLost()) return false;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(resolution, width, height);
      gl.uniform1f(time, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },
    dispose() {
      gl.useProgram(null);
      gl.deleteProgram(program);
    },
  };
}
