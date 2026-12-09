'use client'

import { useEffect, useRef } from 'react'
import { isSkyPaused, SKY_PAUSED_ATTRIBUTE } from '@/lib/sky'

// An architectural torsion sculpture of 28 bevelled folio plates, lit by a grazing
// warm horizon key and cool slate fill. Rendered with raw WebGL1: a seamless studio
// light wash behind one static solid mesh with analytic normals and inter-leaf occlusion.
const LEAVES = 28
const SEGMENTS = 64

const BACKDROP_VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;

void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.999, 1.0);
}
`

const BACKDROP_FRAG = `
precision mediump float;
uniform mediump float u_aspect;
uniform mediump vec2 u_look;
uniform mediump float u_phase;
varying vec2 v_uv;

float grain(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  float wide = smoothstep(0.75, 1.35, u_aspect);
  vec2 center = mix(vec2(0.52, 0.60), vec2(0.64, 0.56), wide);
  center += vec2(u_look.x * 0.045, -u_look.y * 0.03) + vec2(cos(u_phase) * 0.015, sin(u_phase) * 0.01);

  vec2 delta = v_uv - center;
  delta.x *= mix(0.85, u_aspect * 0.72, wide);
  float r2 = dot(delta, delta);

  // Soft warm grazing penumbra behind the sculpture; fades cleanly to zero before edges.
  float glow = exp(-r2 * 4.4) * 0.68 + exp(-r2 * 13.0) * 0.32;
  float edgeFade = smoothstep(0.04, 0.34, v_uv.y) * smoothstep(0.0, 0.25, v_uv.x);
  float strength = glow * edgeFade;

  // Fine luminance dither prevents 8-bit banding across dark tones.
  float dither = (grain(gl_FragCoord.xy) - 0.5) * 0.008;
  vec3 wash = vec3(0.185, 0.175, 0.158) + dither;
  gl_FragColor = vec4(wash, strength * 0.26);
}
`

const SCULPT_VERT = `
attribute vec4 a_coord;
attribute vec3 a_norm;

uniform mediump float u_aspect;
uniform mediump vec2 u_look;
uniform mediump float u_phase;

varying vec3 v_normal;
varying vec3 v_worldPos;
varying vec3 v_localNorm;
varying vec2 v_uv;
varying float v_leaf;

mat3 rotX(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c);
}

mat3 rotY(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

mat3 rotZ(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0);
}

vec3 spinePoint(float u, float s, float breath) {
  float span = 2.62 * (0.76 + 0.24 * cos(s * 1.24));
  float px = u * span + 0.26 * sin(s * 1.32);
  float py = s * 1.30 + 0.34 * sin(u * 1.48 + s * 0.64 + breath * 0.14) - 0.16 * u * u;
  float pz = 0.46 * cos(u * 1.28 - s * 0.52) - 0.34 * s;
  return vec3(px, py, pz);
}

void main() {
  float u = a_coord.x;
  float v = a_coord.y;
  float w = a_coord.z;
  float s = a_coord.w;
  float breath = sin(u_phase);

  // Evaluate smooth spine and exact local orthonormal frame.
  vec3 center = spinePoint(u, s, breath);
  vec3 pAhead = spinePoint(u + 0.015, s, breath);
  vec3 pBehind = spinePoint(u - 0.015, s, breath);
  vec3 tangent = normalize(pAhead - pBehind);
  vec3 refUp = vec3(0.0, 1.0, 0.0);
  vec3 binormal0 = normalize(cross(tangent, refUp));
  vec3 normal0 = normalize(cross(binormal0, tangent));

  // Continuous helical torsion across both length and leaf index.
  float twist = 0.36 * sin(u * 1.26 + s * 0.82) + 0.22 * s + 0.14 * u + breath * 0.045 * cos(s * 1.4);
  float ct = cos(twist);
  float st = sin(twist);
  vec3 binormal = binormal0 * ct + normal0 * st;
  vec3 normal = -binormal0 * st + normal0 * ct;

  // Superellipse chord taper creates poised sculptural tips instead of sawtooth corners.
  float uAbs = abs(u);
  float u4 = uAbs * uAbs * uAbs * uAbs;
  float tipTaper = pow(max(0.018, 1.0 - u4), 0.42);
  float halfChord = 0.56 * (0.82 + 0.18 * cos(s * 1.1)) * tipTaper;
  float halfThick = 0.0105 * (0.72 + 0.28 * tipTaper);

  vec3 pos = center + binormal * (v * halfChord) + normal * (w * halfThick);
  vec3 surfNormal = normalize(tangent * a_norm.x + binormal * a_norm.y + normal * a_norm.z);

  // Poised three-quarter architectural framing with subtle pointer response.
  mat3 pose = rotZ(0.11) * rotX(0.27 + u_look.y * 0.085) * rotY(-0.34 + u_look.x * 0.15 + cos(u_phase) * 0.025);
  pos = pose * pos;
  surfNormal = normalize(pose * surfNormal);

  float camZ = 10.6;
  float depth = camZ - pos.z;
  float wide = smoothstep(0.75, 1.35, u_aspect);
  float focal = mix(min(u_aspect * 3.7, 2.5), 3.75, wide);

  vec2 projected = pos.xy * focal / depth;
  projected.x /= u_aspect;
  projected += mix(vec2(0.02, 0.17), vec2(0.24, 0.11), wide);

  // Full [-1, 1] depth mapping between near=4 and far=20 prevents Z-fighting on thin leaves.
  float nearZ = 4.0;
  float farZ = 20.0;
  float clipZ = ((farZ + nearZ) * depth - 2.0 * farZ * nearZ) / (farZ - nearZ);

  gl_Position = vec4(projected * depth, clipZ, depth);
  v_normal = surfNormal;
  v_worldPos = pos;
  v_localNorm = a_norm;
  v_uv = vec2(u, v);
  v_leaf = s;
}
`

const SCULPT_FRAG = `
precision mediump float;

uniform mediump vec2 u_look;
uniform mediump float u_phase;

varying vec3 v_normal;
varying vec3 v_worldPos;
varying vec3 v_localNorm;
varying vec2 v_uv;
varying float v_leaf;

float grain(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec3 n = normalize(v_normal);
  vec3 eye = normalize(vec3(0.0, 0.0, 10.6) - v_worldPos);

  // Warm Honolulu grazing key light (upper right) + cool Pacific slate fill (lower left).
  vec3 keyDir = normalize(vec3(2.6 + u_look.x * 2.2 + cos(u_phase) * 0.35, 3.6 - u_look.y * 1.4, 4.1));
  vec3 fillDir = normalize(vec3(-3.8, -1.2, 2.0));

  float keyDiff = max(dot(n, keyDir), 0.0);
  float keyWrap = max((dot(n, keyDir) + 0.25) / 1.25, 0.0);
  float fillDiff = max(dot(n, fillDir), 0.0);

  vec3 halfKey = normalize(keyDir + eye);
  float specTight = pow(max(dot(n, halfKey), 0.0), 42.0);
  float specBroad = pow(max(dot(n, halfKey), 0.0), 9.0);
  float fresnel = pow(1.0 - max(dot(n, eye), 0.0), 3.2);

  // Analytical inter-leaf ambient occlusion: exposed front edges (v -> +1) and upper leaves breathe openly,
  // while deep recessed inner folds (v -> -1) fall into quiet velvet shadow.
  float openFront = smoothstep(-0.95, 0.95, v_uv.y);
  float stackReveal = 0.42 + 0.58 * smoothstep(-1.05, 1.0, v_leaf);
  float leafShadow = mix(0.24, 1.0, openFront) * stackReveal;

  // Identify bevelled leading edge vs folio plane.
  float isFrontEdge = smoothstep(0.5, 0.9, v_localNorm.y);
  float isTopFace = smoothstep(0.5, 0.9, v_localNorm.z);
  float chamfer = smoothstep(0.88, 1.0, v_uv.y) * abs(v_localNorm.z);

  // Second-look detail: blind-debossed folio rules and a single margin line on top planes,
  // visible only where grazing light catches the surface.
  float ruleWave = abs(fract((v_uv.y + 1.0) * 6.5) - 0.5);
  float ruleLine = 1.0 - smoothstep(0.03, 0.09, ruleWave);
  float marginLine = 1.0 - smoothstep(0.008, 0.022, abs(v_uv.x + 0.54));
  float inBounds = (1.0 - smoothstep(0.76, 0.84, abs(v_uv.x))) * (1.0 - smoothstep(0.76, 0.86, abs(v_uv.y)));
  float ruling = max(ruleLine * 0.45, marginLine * 0.85) * inBounds * isTopFace;

  // Satin dark obsidian-basalt planes with warm key + cool slate architectural chiaroscuro.
  vec3 planeBase = vec3(0.175, 0.169, 0.159);
  vec3 keyTint = vec3(1.0, 0.96, 0.89);
  vec3 fillTint = vec3(0.60, 0.67, 0.76);

  vec3 planeColor = planeBase * (0.26 + 0.88 * keyWrap * keyTint) * leafShadow;
  planeColor += planeBase * fillDiff * fillTint * 0.42 * (0.45 + 0.55 * openFront);
  planeColor += keyTint * (0.20 * specBroad + 0.24 * specTight) * leafShadow;
  planeColor += mix(fillTint, keyTint, keyDiff) * fresnel * 0.14 * leafShadow;

  // Blind-debossed rules subtly modulate the grazing highlight without cluttering shadow tones.
  planeColor += keyTint * ruling * (0.045 + 0.09 * specBroad) * leafShadow;

  // Warm parchment-ivory leading edge catches the light as a sweeping calligraphic ribbon.
  float tipSoft = 1.0 - 0.36 * smoothstep(0.55, 1.0, abs(v_uv.x));
  vec3 edgeBase = vec3(0.78, 0.75, 0.68);
  vec3 edgeColor = edgeBase * (0.30 + 0.78 * keyWrap) * keyTint * (0.58 + 0.42 * stackReveal) * tipSoft;
  edgeColor += keyTint * (0.28 * specTight + 0.16 * fresnel) * tipSoft;
  edgeColor += fillTint * fillDiff * 0.10;

  // Blend plane, subtle chamfer glint, and solid leading edge.
  vec3 color = mix(planeColor, edgeColor * 0.82, chamfer * 0.55);
  color = mix(color, edgeColor, isFrontEdge);

  // Subtle atmospheric depth integration toward the obsidian backdrop.
  float depthFade = smoothstep(-0.9, 1.35, -v_worldPos.z);
  vec3 bgTone = vec3(0.060, 0.055, 0.049);
  color = mix(color, bgTone, depthFade * 0.42);

  // Micro film grain removes tonal banding.
  color += (grain(gl_FragCoord.xy) - 0.5) * 0.009;
  gl_FragColor = vec4(color, 1.0);
}
`

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader
  gl.deleteShader(shader)
  return null
}

function linkProgram(gl: WebGLRenderingContext, vertSource: string, fragSource: string) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertSource)
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragSource)
  const program = gl.createProgram()
  if (!vertex || !fragment || !program) {
    if (vertex) gl.deleteShader(vertex)
    if (fragment) gl.deleteShader(fragment)
    if (program) gl.deleteProgram(program)
    return null
  }
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }
  return program
}

function buildSculptureGeometry(): Float32Array {
  // 7 floats per vertex: (u, v, w, s, nx, ny, nz)
  const data: number[] = []
  const push = (u: number, v: number, w: number, s: number, nx: number, ny: number, nz: number) => {
    data.push(u, v, w, s, nx, ny, nz)
  }

  for (let leaf = 0; leaf < LEAVES; leaf++) {
    const s = (leaf / (LEAVES - 1)) * 2 - 1

    for (let seg = 0; seg < SEGMENTS; seg++) {
      const u0 = (seg / SEGMENTS) * 2 - 1
      const u1 = ((seg + 1) / SEGMENTS) * 2 - 1

      // Top face (w = +1, outward normal +N)
      push(u0, -1, 1, s, 0, 0, 1)
      push(u0, 1, 1, s, 0, 0, 1)
      push(u1, 1, 1, s, 0, 0, 1)
      push(u0, -1, 1, s, 0, 0, 1)
      push(u1, 1, 1, s, 0, 0, 1)
      push(u1, -1, 1, s, 0, 0, 1)

      // Bottom face (w = -1, outward normal -N)
      push(u0, -1, -1, s, 0, 0, -1)
      push(u1, 1, -1, s, 0, 0, -1)
      push(u0, 1, -1, s, 0, 0, -1)
      push(u0, -1, -1, s, 0, 0, -1)
      push(u1, -1, -1, s, 0, 0, -1)
      push(u1, 1, -1, s, 0, 0, -1)

      // Front leading edge (v = +1, outward normal +B)
      push(u0, 1, -1, s, 0, 1, 0)
      push(u1, 1, -1, s, 0, 1, 0)
      push(u1, 1, 1, s, 0, 1, 0)
      push(u0, 1, -1, s, 0, 1, 0)
      push(u1, 1, 1, s, 0, 1, 0)
      push(u0, 1, 1, s, 0, 1, 0)

      // Back trailing edge (v = -1, outward normal -B)
      push(u0, -1, -1, s, 0, -1, 0)
      push(u1, -1, 1, s, 0, -1, 0)
      push(u1, -1, -1, s, 0, -1, 0)
      push(u0, -1, -1, s, 0, -1, 0)
      push(u0, -1, 1, s, 0, -1, 0)
      push(u1, -1, 1, s, 0, -1, 0)
    }

    // Right end cap (u = +1, outward normal +T)
    push(1, -1, -1, s, 1, 0, 0)
    push(1, -1, 1, s, 1, 0, 0)
    push(1, 1, 1, s, 1, 0, 0)
    push(1, -1, -1, s, 1, 0, 0)
    push(1, 1, 1, s, 1, 0, 0)
    push(1, 1, -1, s, 1, 0, 0)

    // Left end cap (u = -1, outward normal -T)
    push(-1, -1, -1, s, -1, 0, 0)
    push(-1, 1, 1, s, -1, 0, 0)
    push(-1, -1, 1, s, -1, 0, 0)
    push(-1, -1, -1, s, -1, 0, 0)
    push(-1, 1, -1, s, -1, 0, 0)
    push(-1, 1, 1, s, -1, 0, 0)
  }

  return new Float32Array(data)
}

export function Folio({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' })
    if (!gl) return

    const bgProgram = linkProgram(gl, BACKDROP_VERT, BACKDROP_FRAG)
    const sculptProgram = linkProgram(gl, SCULPT_VERT, SCULPT_FRAG)
    if (!bgProgram || !sculptProgram) {
      if (bgProgram) gl.deleteProgram(bgProgram)
      if (sculptProgram) gl.deleteProgram(sculptProgram)
      return
    }

    const bgBuffer = gl.createBuffer()
    const sculptBuffer = gl.createBuffer()
    if (!bgBuffer || !sculptBuffer) {
      if (bgBuffer) gl.deleteBuffer(bgBuffer)
      if (sculptBuffer) gl.deleteBuffer(sculptBuffer)
      gl.deleteProgram(bgProgram)
      gl.deleteProgram(sculptProgram)
      return
    }

    // Full-screen triangle for studio backdrop wash.
    gl.bindBuffer(gl.ARRAY_BUFFER, bgBuffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)

    const geometry = buildSculptureGeometry()
    const vertexCount = geometry.length / 7
    gl.bindBuffer(gl.ARRAY_BUFFER, sculptBuffer)
    gl.bufferData(gl.ARRAY_BUFFER, geometry, gl.STATIC_DRAW)

    const bgPosAttr = gl.getAttribLocation(bgProgram, 'a_pos')
    const bgAspectLoc = gl.getUniformLocation(bgProgram, 'u_aspect')
    const bgLookLoc = gl.getUniformLocation(bgProgram, 'u_look')
    const bgPhaseLoc = gl.getUniformLocation(bgProgram, 'u_phase')

    const sculptCoordAttr = gl.getAttribLocation(sculptProgram, 'a_coord')
    const sculptNormAttr = gl.getAttribLocation(sculptProgram, 'a_norm')
    const sculptAspectLoc = gl.getUniformLocation(sculptProgram, 'u_aspect')
    const sculptLookLoc = gl.getUniformLocation(sculptProgram, 'u_look')
    const sculptPhaseLoc = gl.getUniformLocation(sculptProgram, 'u_phase')

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const target = { x: 0, y: 0 }
    const look = { x: 0, y: 0 }
    let aspectRatio = 1.6
    let phase = 0
    let visible = false
    let lost = false
    let frame = 0
    let previous = 0
    let sizeDirty = true

    gl.clearColor(0, 0, 0, 0)
    gl.enable(gl.CULL_FACE)
    gl.cullFace(gl.BACK)
    gl.enable(gl.BLEND)
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    function canAnimate() {
      return visible && !document.hidden && !lost && !isSkyPaused()
    }

    function stop() {
      if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
      previous = 0
    }

    function requestDraw() {
      if (!frame && canAnimate()) {
        frame = requestAnimationFrame(draw)
      }
    }

    function draw(now: number) {
      frame = 0
      if (!canAnimate()) return

      if (sizeDirty) {
        const { width, height } = canvas!.getBoundingClientRect()
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        canvas!.width = Math.max(1, Math.round(width * dpr))
        canvas!.height = Math.max(1, Math.round(height * dpr))
        gl!.viewport(0, 0, canvas!.width, canvas!.height)
        aspectRatio = width / Math.max(1, height)
        sizeDirty = false
      }

      const dtMs = previous ? Math.min(now - previous, 64) : 16
      previous = now

      if (reduced.matches) {
        look.x = 0
        look.y = 0
        phase = 0
      } else {
        const ease = 1 - Math.exp(-dtMs / 180)
        look.x += (target.x - look.x) * ease
        look.y += (target.y - look.y) * ease
        // Slow 24-second architectural light & torsion breath, wrapped to keep mediump exact.
        phase = (phase + (dtMs * 0.001 * Math.PI * 2) / 24) % (Math.PI * 2)
      }

      gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT)

      // Pass 1: seamless studio light wash (no depth test/write).
      gl!.disable(gl!.DEPTH_TEST)
      gl!.depthMask(false)
      gl!.useProgram(bgProgram)
      gl!.bindBuffer(gl!.ARRAY_BUFFER, bgBuffer)
      if (sculptCoordAttr >= 0 && sculptCoordAttr !== bgPosAttr) gl!.disableVertexAttribArray(sculptCoordAttr)
      if (sculptNormAttr >= 0 && sculptNormAttr !== bgPosAttr) gl!.disableVertexAttribArray(sculptNormAttr)
      gl!.enableVertexAttribArray(bgPosAttr)
      gl!.vertexAttribPointer(bgPosAttr, 2, gl!.FLOAT, false, 0, 0)
      gl!.uniform1f(bgAspectLoc, aspectRatio)
      gl!.uniform2f(bgLookLoc, look.x, look.y)
      gl!.uniform1f(bgPhaseLoc, phase)
      gl!.drawArrays(gl!.TRIANGLES, 0, 3)

      // Pass 2: solid 3D bevelled torsion sculpture.
      gl!.enable(gl!.DEPTH_TEST)
      gl!.depthMask(true)
      gl!.useProgram(sculptProgram)
      gl!.bindBuffer(gl!.ARRAY_BUFFER, sculptBuffer)
      if (bgPosAttr >= 0 && bgPosAttr !== sculptCoordAttr && bgPosAttr !== sculptNormAttr) {
        gl!.disableVertexAttribArray(bgPosAttr)
      }
      gl!.enableVertexAttribArray(sculptCoordAttr)
      gl!.vertexAttribPointer(sculptCoordAttr, 4, gl!.FLOAT, false, 28, 0)
      gl!.enableVertexAttribArray(sculptNormAttr)
      gl!.vertexAttribPointer(sculptNormAttr, 3, gl!.FLOAT, false, 28, 16)
      gl!.uniform1f(sculptAspectLoc, aspectRatio)
      gl!.uniform2f(sculptLookLoc, look.x, look.y)
      gl!.uniform1f(sculptPhaseLoc, phase)
      gl!.drawArrays(gl!.TRIANGLES, 0, vertexCount)

      canvas!.dataset.ready = ''

      if (!reduced.matches) {
        requestDraw()
      } else {
        previous = 0
      }
    }

    function onPointer(event: PointerEvent) {
      if (reduced.matches || !fine.matches) return
      const rect = canvas!.getBoundingClientRect()
      target.x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1))
      target.y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1))
      requestDraw()
    }

    function resetPointer() {
      target.x = 0
      target.y = 0
      requestDraw()
    }

    function onVisibility() {
      if (document.hidden || isSkyPaused()) stop()
      else requestDraw()
    }

    function onContextLost(event: Event) {
      event.preventDefault()
      lost = true
      stop()
      delete canvas!.dataset.ready
    }

    const resize = new ResizeObserver(() => {
      sizeDirty = true
      requestDraw()
    })
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) requestDraw()
      else stop()
    })
    const pauseObserver = new MutationObserver(() => {
      if (isSkyPaused()) stop()
      else requestDraw()
    })

    const surface = canvas.parentElement!
    resize.observe(canvas)
    intersection.observe(canvas)
    pauseObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [SKY_PAUSED_ATTRIBUTE]
    })
    surface.addEventListener('pointermove', onPointer, { passive: true })
    surface.addEventListener('pointerleave', resetPointer)
    document.addEventListener('visibilitychange', onVisibility)
    reduced.addEventListener('change', resetPointer)
    canvas.addEventListener('webglcontextlost', onContextLost)

    return () => {
      stop()
      resize.disconnect()
      intersection.disconnect()
      pauseObserver.disconnect()
      surface.removeEventListener('pointermove', onPointer)
      surface.removeEventListener('pointerleave', resetPointer)
      document.removeEventListener('visibilitychange', onVisibility)
      reduced.removeEventListener('change', resetPointer)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      gl.deleteBuffer(bgBuffer)
      gl.deleteBuffer(sculptBuffer)
      gl.deleteProgram(bgProgram)
      gl.deleteProgram(sculptProgram)
    }
  }, [])

  return <canvas aria-hidden="true" className={className} ref={canvasRef} />
}
