/**
 * planeScene.ts
 * Dependency-free WebGL scene: a glowing red paper plane hovering and slowly
 * rotating above a perspective grid floor. ~10 KB unminified, no libraries.
 *
 * Framework-agnostic: call createPlaneScene(canvas, options) and keep the
 * returned handle to destroy() it. The React wrapper is PaperPlaneScene.tsx.
 */

export interface PlaneSceneOptions {
  /** Plane + glow colour. */
  color?: string;
  /** Background / fog colour (match your section background). */
  background?: string;
  /** Grid line colour. */
  gridColor?: string;
  /** Viewport width (px) at and above which the plane sits in the right half. */
  breakpoint?: number;
  /** Gentle tilt toward the mouse on desktop. */
  interactive?: boolean;
  /** Rotation speed multiplier (1 = one turn every ~25 s). */
  speed?: number;
  /** Max device-pixel-ratio to render at (performance cap). */
  maxDpr?: number;
  /**
   * Set this to make the plane dive out of the bottom of the hero as the page scrolls
   * (35%–60% of the hero), handing over to the flight path at 60%. Only at or above this
   * viewport width; omit it to keep the plane in place.
   */
  exitMinWidth?: number;
}

export interface PlaneSceneHandle {
  destroy(): void;
}

type V3 = [number, number, number];
type M4 = Float32Array;

/* ------------------------------------------------------------------ math */

const m4 = (): M4 => {
  const m = new Float32Array(16);
  m[0] = m[5] = m[10] = m[15] = 1;
  return m;
};

function mul(a: M4, b: M4): M4 {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++)
      o[c * 4 + r] =
        a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  return o;
}

function perspective(fovy: number, aspect: number, near: number, far: number): M4 {
  const f = 1 / Math.tan(fovy / 2);
  const m = new Float32Array(16);
  m[0] = f / aspect;
  m[5] = f;
  m[10] = (far + near) / (near - far);
  m[11] = -1;
  m[14] = (2 * far * near) / (near - far);
  return m;
}

function lookAt(e: V3, t: V3, u: V3): M4 {
  let zx = e[0] - t[0], zy = e[1] - t[1], zz = e[2] - t[2];
  let l = Math.hypot(zx, zy, zz);
  zx /= l; zy /= l; zz /= l;
  let xx = u[1] * zz - u[2] * zy, xy = u[2] * zx - u[0] * zz, xz = u[0] * zy - u[1] * zx;
  l = Math.hypot(xx, xy, xz);
  xx /= l; xy /= l; xz /= l;
  const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
  const m = new Float32Array(16);
  m[0] = xx; m[4] = xy; m[8] = xz;
  m[1] = yx; m[5] = yy; m[9] = yz;
  m[2] = zx; m[6] = zy; m[10] = zz;
  m[12] = -(xx * e[0] + xy * e[1] + xz * e[2]);
  m[13] = -(yx * e[0] + yy * e[1] + yz * e[2]);
  m[14] = -(zx * e[0] + zy * e[1] + zz * e[2]);
  m[15] = 1;
  return m;
}

function rot(axis: 0 | 1 | 2, a: number): M4 {
  const m = m4(), c = Math.cos(a), s = Math.sin(a);
  if (axis === 0) { m[5] = c; m[6] = s; m[9] = -s; m[10] = c; }
  else if (axis === 1) { m[0] = c; m[2] = -s; m[8] = s; m[10] = c; }
  else { m[0] = c; m[1] = s; m[4] = -s; m[5] = c; }
  return m;
}

function translate(x: number, y: number, z: number): M4 {
  const m = m4();
  m[12] = x; m[13] = y; m[14] = z;
  return m;
}

function hex(h: string): V3 {
  let s = h.replace('#', '');
  if (s.length === 3) s = s.split('').map((c) => c + c).join('');
  const n = parseInt(s, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/* -------------------------------------------------------------- geometry */

/**
 * Solid paper plane (the logo's cut-outs closed up). Nose points +Z.
 * Two flat, straight wings sit on top of a V-shaped body; seen from behind
 * the cross-section reads  ‾‾\/‾‾ .
 */
function buildPlane() {
  const L = 1.25, T = -1.25;
  const N: V3 = [0, 0, L];             // nose
  const BL: V3 = [-0.24, 0, T];        // left wing root (top of the V)
  const BR: V3 = [0.24, 0, T];         // right wing root
  const K: V3 = [0, -0.5, T];          // bottom of the V
  const WL: V3 = [-1.3, 0, T];         // wing tips, level with the roots
  const WR: V3 = [1.3, 0, T]; 

  const tris: V3[][] = [
    [N, WL, BL],   // left wing
    [N, BR, WR],   // right wing
    [N, BL, K],    // body, left side of the V
    [N, K, BR],    // body, right side of the V
  ];
  const edges: V3[][] = [
    [N, WL], [N, WR], [N, BL], [N, BR], [N, K],
    [WL, BL], [BR, WR], [BL, K], [K, BR],
  ];
  const zc = 0.42; // recentre on the area centroid so it spins about its middle
  const pos: number[] = [], nrm: number[] = [], lines: number[] = [];
  for (const [a, b, c] of tris) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz);
    nx /= l; ny /= l; nz /= l;
    for (const p of [a, b, c]) {
      pos.push(p[0], p[1], p[2] + zc);
      nrm.push(nx, ny, nz);
    }
  }
  for (const [a, b] of edges) lines.push(a[0], a[1], a[2] + zc, b[0], b[1], b[2] + zc);
  return { pos: new Float32Array(pos), nrm: new Float32Array(nrm), lines: new Float32Array(lines) };
}

/* --------------------------------------------------------------- shaders */

const FLOOR_VS = `
attribute vec3 aP;
uniform mat4 uVP;
varying vec3 vW;
void main(){ vW = aP; gl_Position = uVP * vec4(aP,1.0); }`;

const FLOOR_FS = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
varying vec3 vW;
uniform vec3 uBg, uLine, uRed, uCam;
uniform vec2 uGlowPos;
uniform float uCell, uGlowR, uGlowAmt, uFogN, uFogF, uDpr;
// Interleaved-gradient-noise dither: ~1 shade of random offset per pixel, which
// dissolves the visible rings (banding) that 8-bit colour causes in dark gradients.
float dither(){
  float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  return (n - 0.5) * (2.0 / 255.0);
}
void main(){
  vec2 c = vW.xz / uCell;
  vec2 fw = fwidth(c);
  vec2 g = abs(fract(c - 0.5) - 0.5) / fw;
  float line = 1.0 - min(min(g.x, g.y) / (0.75 * uDpr), 1.0);
  float moire = 1.0 - smoothstep(0.12, 0.5, max(fw.x, fw.y));
  float fog = 1.0 - smoothstep(uFogN, uFogF, length(vW.xz - uCam.xz));
  vec2 gp = vW.xz - uGlowPos;
  float glow = exp(-dot(gp, gp) / (uGlowR * uGlowR)) * uGlowAmt;
  vec3 col = uBg + uRed * glow * 0.10;
  vec3 lc = mix(uLine, uRed * 0.9, clamp(glow, 0.0, 1.0));
  col = mix(col, lc, line * moire * fog * (0.75 + 0.25 * glow));
  gl_FragColor = vec4(col + dither(), 1.0);
}`;

const PLANE_VS = `
attribute vec3 aP;
attribute vec3 aN;
uniform mat4 uVP, uM;
varying vec3 vN;
varying vec3 vW;
void main(){
  vec4 w = uM * vec4(aP, 1.0);
  vW = w.xyz;
  vN = mat3(uM) * aN;
  gl_Position = uVP * w;
}`;

const PLANE_FS = `
precision mediump float;
varying vec3 vN;
varying vec3 vW;
uniform vec3 uRed, uCam, uL;
void main(){
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(uCam - vW);
  float diff = max(dot(n, uL), 0.0);
  float rim = pow(1.0 - abs(dot(n, v)), 2.5);
  vec3 col = uRed * (0.40 + 0.72 * diff);
  col += uRed * max(-n.y, 0.0) * 0.12;            // glow bouncing off the floor
  col += vec3(1.0, 0.62, 0.56) * rim * 0.22;      // soft rim light
  gl_FragColor = vec4(col, 1.0);
}`;

const LINE_VS = `
attribute vec3 aP;
uniform mat4 uVP, uM;
void main(){ gl_Position = uVP * uM * vec4(aP, 1.0); }`;

const LINE_FS = `
precision mediump float;
uniform vec3 uC;
void main(){ gl_FragColor = vec4(uC, 1.0); }`;

const HALO_VS = `
attribute vec2 aQ;
uniform mat4 uV, uP;
uniform vec3 uCenter;
uniform float uSize;
varying vec2 vQ;
void main(){
  vQ = aQ;
  vec4 p = uV * vec4(uCenter, 1.0);
  p.xy += aQ * uSize;
  gl_Position = uP * p;
}`;

const HALO_FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vQ;
uniform vec3 uRed;
uniform float uAmt;
// Interleaved-gradient-noise dither: ~1 shade of random offset per pixel, which
// dissolves the visible rings (banding) that 8-bit colour causes in dark gradients.
float dither(){
  float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  return (n - 0.5) * (2.0 / 255.0);
}
void main(){
  float d2 = dot(vQ, vQ);
  // Wide soft glow plus a brighter core, in one pass. (1-d2)^2 takes the falloff
  // smoothly to exactly zero at the edge, so there is no ring where the quad ends.
  float edge = 1.0 - min(d2, 1.0);
  edge *= edge;
  float a = uAmt * (exp(-d2 * 4.0) * edge + exp(-d2 * 16.0));
  float mask = clamp(a * 255.0, 0.0, 1.0);  // no noise outside the glow
  gl_FragColor = vec4(max(uRed * a + dither() * mask, 0.0), 1.0);
}`;

/* ----------------------------------------------------------------- scene */

export function createPlaneScene(canvas: HTMLCanvasElement, options: PlaneSceneOptions = {}): PlaneSceneHandle {
  const o = {
    color: '#FF2828',
    background: '#1E1E1E',
    gridColor: '#474747',
    breakpoint: 900,
    interactive: true,
    speed: 1,
    maxDpr: 2,
    ...options,
  };
  const noop = { destroy() {} };

  const gl = canvas.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'low-power' }) as
    | WebGLRenderingContext
    | null;
  if (!gl || !gl.getExtension('OES_standard_derivatives')) return noop;

  const RED = hex(o.color), BG = hex(o.background), LINE = hex(o.gridColor);
  const EDGE: V3 = [Math.min(1, RED[0] * 1.0 + 0.0), Math.min(1, RED[1] + 0.32), Math.min(1, RED[2] + 0.28)];

  function program(vs: string, fs: string) {
    const p = gl!.createProgram()!;
    for (const [type, src] of [[gl!.VERTEX_SHADER, vs], [gl!.FRAGMENT_SHADER, fs]] as const) {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS)) throw new Error(gl!.getShaderInfoLog(s) || 'shader');
      gl!.attachShader(p, s);
    }
    gl!.linkProgram(p);
    const u: Record<string, WebGLUniformLocation | null> = {};
    const n = gl!.getProgramParameter(p, gl!.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const name = gl!.getActiveUniform(p, i)!.name;
      u[name] = gl!.getUniformLocation(p, name);
    }
    return { p, u, a: (name: string) => gl!.getAttribLocation(p, name) };
  }

  function buffer(data: Float32Array) {
    const b = gl!.createBuffer()!;
    gl!.bindBuffer(gl!.ARRAY_BUFFER, b);
    gl!.bufferData(gl!.ARRAY_BUFFER, data, gl!.STATIC_DRAW);
    return b;
  }

  function attrib(loc: number, buf: WebGLBuffer, size: number) {
    gl!.bindBuffer(gl!.ARRAY_BUFFER, buf);
    gl!.enableVertexAttribArray(loc);
    gl!.vertexAttribPointer(loc, size, gl!.FLOAT, false, 0, 0);
  }

  let floorP, planeP, lineP, haloP;
  try {
    floorP = program(FLOOR_VS, FLOOR_FS);
    planeP = program(PLANE_VS, PLANE_FS);
    lineP = program(LINE_VS, LINE_FS);
    haloP = program(HALO_VS, HALO_FS);
  } catch {
    return noop;
  }

  const F = 120;
  const floorBuf = buffer(new Float32Array([-F, 0, -F, F, 0, -F, -F, 0, F, F, 0, F]));
  const geo = buildPlane();
  const posBuf = buffer(geo.pos), nrmBuf = buffer(geo.nrm), lineBuf = buffer(geo.lines);
  const haloBuf = buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
  const triCount = geo.pos.length / 3, lineCount = geo.lines.length / 3;

  const L: V3 = (() => { const v: V3 = [-0.75, 0.55, 0.4]; const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l]; })();

  /* -------- state */
  const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, dpr = 1;
  let raf = 0, last = 0, t = 0, running = false, visible = true;
  let mx = 0, my = 0, tx = 0, ty = 0;
  let exitYaw: number | null = null;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, o.maxDpr);
    const r = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(r.width * dpr));
    h = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    if (!running) draw();
  }

  function onPointer(e: PointerEvent) {
    if (e.pointerType === 'touch') return;
    const r = canvas.getBoundingClientRect();
    tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
  }
  function onLeave() { tx = 0; ty = 0; }

  function draw() {
    const aspect = w / h;
    const cssW = w / dpr;
    const split = cssW >= o.breakpoint;
    const fov = (34 * Math.PI) / 180;
    const tanH = Math.tan(fov / 2);
    const SPAN = 3.0; // plane's largest dimension while turning

    // Distance so the plane fills ~30% of the width (split) or ~60% (stacked), never too tall.
    const fracW = split ? 0.34 : 0.66;
    const fracH = split ? 0.42 : 0.36;
    const d = Math.max(SPAN / (fracW * 2 * tanH * aspect), SPAN / (fracH * 2 * tanH));

    const bob = reduced ? 0 : Math.sin(t * 0.9) * 0.14;
    const planeY = 1.9 + bob;
    const target: V3 = [0, 1.55, 0];
    const eye: V3 = [mx * 0.5, target[1] + d * 0.42 - my * 0.25, d];
    const view = lookAt(eye, target, [0, 1, 0]);
    const proj = perspective(fov, aspect, 0.1, 400);
    // Shift the whole scene in screen space: right half on desktop, upper area on mobile.
    const sx = split ? 0.46 : 0;
    const sy = split ? -0.04 : 0.36;
    proj[8] = -sx;
    proj[9] = -sy;
    const vp = mul(proj, view);

    // Exit dive: between 35% and 60% of the hero scrolled, the plane turns its nose
    // down, shrinks and slides out of the bottom where the flight path takes over.
    let e = 0;
    if (o.exitMinWidth !== undefined && cssW >= o.exitMinWidth && !reduced) {
      const r = canvas.getBoundingClientRect();
      const v = Math.min(1, Math.max(0, (-r.top / r.height - 0.35) / 0.25));
      e = v * v * (3 - 2 * v);
    }

    let yaw = t * 0.25 * o.speed + 0.6 + mx * 0.35;
    if (e > 0) {
      if (exitYaw === null) exitYaw = Math.round(yaw / (Math.PI * 2)) * Math.PI * 2 + 0.7; // nose toward the viewer, slightly turned so the wings stay visible
      yaw += (exitYaw - yaw) * e;
    } else exitYaw = null;
    const pitch = (-0.16 + my * 0.18 + Math.sin(t * 0.7) * 0.04) * (1 - e) + 0.75 * e; // positive = nose down, top surface toward the viewer
    const roll = Math.sin(t * 0.55) * 0.12 * (1 - e);
    const sc = 1 - 0.83 * e; // ends at the flat plane's size
    const scaleM = m4();
    scaleM[0] = scaleM[5] = scaleM[10] = sc;
    const model = mul(translate(0, planeY, 0), mul(rot(1, yaw), mul(rot(0, pitch), mul(rot(2, roll), scaleM))));

    // The plane (and its glow) slide down the screen on their own projection.
    const projP = new Float32Array(proj);
    projP[9] = -(sy - 0.66 * e); // ends 85% down the hero, where the flight path starts
    const vpP = mul(projP, view);

    gl!.viewport(0, 0, w, h);
    gl!.clearColor(BG[0], BG[1], BG[2], 1);
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    gl!.enable(gl!.DEPTH_TEST);
    gl!.disable(gl!.BLEND);
    gl!.disable(gl!.CULL_FACE);

    // floor
    gl!.useProgram(floorP!.p);
    const fu = floorP!.u;
    gl!.uniformMatrix4fv(fu.uVP, false, vp);
    gl!.uniform3fv(fu.uBg, BG);
    gl!.uniform3fv(fu.uLine, LINE);
    gl!.uniform3fv(fu.uRed, RED);
    gl!.uniform3fv(fu.uCam, eye);
    gl!.uniform2f(fu.uGlowPos, 0, 0);
    gl!.uniform1f(fu.uCell, 1.25);
    gl!.uniform1f(fu.uGlowR, 2.0);
    gl!.uniform1f(fu.uGlowAmt, (0.85 - bob * 1.2) * (1 - e));
    gl!.uniform1f(fu.uFogN, d * 0.55);
    gl!.uniform1f(fu.uFogF, d * 2.6);
    gl!.uniform1f(fu.uDpr, dpr);
    attrib(floorP!.a('aP'), floorBuf, 3);
    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);

    if (e >= 1) return; // plane has left the hero
    // The plane always draws over the floor (during the dive it slides over nearer floor).
    gl!.clear(gl!.DEPTH_BUFFER_BIT);

    // plane faces
    gl!.useProgram(planeP!.p);
    const pu = planeP!.u;
    gl!.uniformMatrix4fv(pu.uVP, false, vpP);
    gl!.uniformMatrix4fv(pu.uM, false, model);
    gl!.uniform3fv(pu.uRed, RED);
    gl!.uniform3fv(pu.uCam, eye);
    gl!.uniform3fv(pu.uL, L);
    attrib(planeP!.a('aP'), posBuf, 3);
    attrib(planeP!.a('aN'), nrmBuf, 3);
    gl!.enable(gl!.POLYGON_OFFSET_FILL);
    gl!.polygonOffset(1, 1);
    gl!.drawArrays(gl!.TRIANGLES, 0, triCount);
    gl!.disable(gl!.POLYGON_OFFSET_FILL);
    gl!.disableVertexAttribArray(planeP!.a('aN'));

    // crisp fold lines
    gl!.useProgram(lineP!.p);
    gl!.uniformMatrix4fv(lineP!.u.uVP, false, vpP);
    gl!.uniformMatrix4fv(lineP!.u.uM, false, model);
    gl!.uniform3fv(lineP!.u.uC, EDGE);
    attrib(lineP!.a('aP'), lineBuf, 3);
    gl!.drawArrays(gl!.LINES, 0, lineCount);

    // glow (additive halos)
    gl!.useProgram(haloP!.p);
    const hu = haloP!.u;
    gl!.disable(gl!.DEPTH_TEST);
    gl!.enable(gl!.BLEND);
    gl!.blendFunc(gl!.ONE, gl!.ONE);
    gl!.uniformMatrix4fv(hu.uV, false, view);
    gl!.uniformMatrix4fv(hu.uP, false, projP);
    gl!.uniform3f(hu.uCenter, 0, planeY, 0);
    gl!.uniform3fv(hu.uRed, RED);
    attrib(haloP!.a('aQ'), haloBuf, 2);
    const pulse = 1 + Math.sin(t * 1.3) * 0.06;
    gl!.uniform1f(hu.uSize, 4.8 * (1 - 0.75 * e));
    gl!.uniform1f(hu.uAmt, 0.2 * pulse * (1 - 0.5 * e));
    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
  }

  function frame(now: number) {
    raf = 0;
    if (!running) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    t += dt;
    const k = 1 - Math.exp(-dt * 2.5);
    mx += (tx - mx) * k;
    my += (ty - my) * k;
    draw();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running || lost || reduced || !visible || document.hidden) return;
    running = true;
    last = 0;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    visible ? start() : stop();
  });
  io.observe(canvas);
  const onVis = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVis);
  let lost = false;
  const onLost = (e: Event) => { e.preventDefault(); lost = true; stop(); };
  canvas.addEventListener('webglcontextlost', onLost);
  if (o.interactive && !reduced) {
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
  }

  t = 2.2; // start on a flattering angle
  resize();
  draw();
  start();

  return {
    destroy() {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      canvas.removeEventListener('webglcontextlost', onLost);
      window.removeEventListener('pointermove', onPointer);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      // Free GPU resources but keep the context alive: React Strict Mode (dev) and
      // hot reload mount the same <canvas> again, and a deliberately lost context
      // would leave that second mount blank.
      for (const b of [floorBuf, posBuf, nrmBuf, lineBuf, haloBuf]) gl!.deleteBuffer(b);
      for (const prog of [floorP, planeP, lineP, haloP]) gl!.deleteProgram(prog!.p);
    },
  };
}
