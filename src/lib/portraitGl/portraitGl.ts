const VERTEX = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

/**
 * Two effects on one textured quad:
 * - "resolve": while uResolve < 1 the photo is sampled on a coarse grid, from a
 *   handful of big blocks up to full resolution, with a little colour fringing;
 * - "liquid": around the pointer the image is smeared along its velocity and
 *   rippled, with the colour channels pulled apart in the direction of travel.
 */
const FRAGMENT = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTexture;
uniform float uResolve;
uniform float uHover;
uniform float uTime;
uniform float uAspect;
uniform vec2 uPointer;
uniform vec2 uVelocity;

void main() {
  vec2 uv = vUv;
  vec2 square = vec2(uAspect, 1.0);

  vec2 fromPointer = (uv - uPointer) * square;
  float dist = length(fromPointer);
  float reach = smoothstep(0.5, 0.0, dist) * uHover;
  uv -= uVelocity * reach * 1.5;
  uv += (fromPointer / (dist + 0.0001)) / square * sin(dist * 32.0 - uTime * 4.5) * 0.008 * reach;

  float rough = 1.0 - uResolve;
  float rows = mix(640.0, 7.0, pow(rough, 0.5));
  vec2 grid = vec2(rows * uAspect, rows);
  vec2 blocky = (floor(uv * grid) + 0.5) / grid;
  uv = mix(uv, blocky, step(0.004, rough));

  vec2 travel = uVelocity / (length(uVelocity) + 0.0001);
  float fringe = reach * min(length(uVelocity) * 4.0, 0.03) + rough * 0.014;
  vec3 colour = vec3(
    texture2D(uTexture, uv + travel * fringe).r,
    texture2D(uTexture, uv).g,
    texture2D(uTexture, uv - travel * fringe).b
  );
  gl_FragColor = vec4(colour, 1.0);
}`;

export interface PortraitFrame {
  /** 0 = big blocks, 1 = the full-resolution photo. */
  resolve: number;
  /** 0..1 strength of the pointer effect. */
  hover: number;
  /** Pointer position in UV space (0,0 bottom-left). */
  pointerX: number;
  pointerY: number;
  /** Pointer travel since the last frame, in UV units. */
  velocityX: number;
  velocityY: number;
  /** Seconds. */
  time: number;
}

export interface PortraitGl {
  resize: () => void;
  render: (frame: PortraitFrame) => void;
  destroy: () => void;
}

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Sets up the WebGL portrait on `canvas` from an already-loaded `image`.
 * Returns `null` when WebGL is unavailable or a shader fails, so the caller
 * can keep showing the plain <img>.
 */
export function createPortraitGl(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
): PortraitGl | null {
  const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
  if (!gl) return null;

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  // biome-ignore lint/correctness/useHookAtTopLevel: WebGL's useProgram, not a hook.
  gl.useProgram(program);

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "aPosition");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  // The photo is not power-of-two: clamp and skip mipmaps.
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uResolve = uniform("uResolve");
  const uHover = uniform("uHover");
  const uTime = uniform("uTime");
  const uAspect = uniform("uAspect");
  const uPointer = uniform("uPointer");
  const uVelocity = uniform("uVelocity");

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform1f(uAspect, width / height);
  };
  resize();

  return {
    resize,
    render(frame) {
      gl.uniform1f(uResolve, frame.resolve);
      gl.uniform1f(uHover, frame.hover);
      gl.uniform1f(uTime, frame.time);
      gl.uniform2f(uPointer, frame.pointerX, frame.pointerY);
      gl.uniform2f(uVelocity, frame.velocityX, frame.velocityY);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    destroy() {
      gl.deleteTexture(texture);
      gl.deleteBuffer(quad);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    },
  };
}
