'use client'

import { useEffect, useRef } from 'react'
import { honoluluSky } from '@/lib/ephemeris'
import { isSkyPaused, SKY_PAUSED_ATTRIBUTE, sweepLeft, sweepMoment } from '@/lib/sky'

// A folio of 28 loose leaves bound along a narrow spine, leafed through by hand.
// On arrival the sun runs through six hours of a December afternoon over Honolulu and comes
// to rest as one fixed, low late-afternoon light raking across the sheets from the headline's
// side. Scrolling on leafs a page or two over.
//
// Raw WebGL1. Each leaf arches as it crosses the middle and squares up at either end.
// The floor keeps its single soft shadow. Once the light and interaction settle, rendering stops.
//
// World axes: +x west, +y up, +z north. A compass bearing b points along (-sin b, 0, cos b).

const LEAVES = 28
const RAD = Math.PI / 180
const INNER = 0.055 // gutter radius; matches INNER in the fragment shader
const SPINE_RADIUS = 0.052 // slim cloth binding tucked just inside the gutter
const OUTER = 1.14
const HEIGHT = 1.42
const EDGE = 0.0065 // paper thickness, drawn on the top and fore-edge
const HALF_SPAN = 72 * RAD // the folio opens 144°, centred on due south
const SIN_SPAN_SQ = Math.sin(HALF_SPAN) ** 2 // matches SIN_SPAN_SQ in the fragment shader
const MAX_BEND = 0.13 // resting arch on the turning centre leaves; passed to the shader as u_bend
const BEND_BASE = 0.7 // curve at the bottom edge resting on the table
const BEND_TOP_DELTA = 0.45 // additional give at the free upper edge
const LEAVES_PER_SCROLL = 1.5 // pages leafed over as the hero scrolls away
const FOCAL = 1 / Math.tan(12 * RAD)
const TARGET_HEIGHT = 0.6
const FLOOR_REACH = 6.2
const FLOATS = 14 // position 3, normal 3, local 4, id 4
const RADIAL_SEGS = 10
const VERT_SEGS = 2
const SPINE_SEGS = 12
const FLOOR_VERTICES = 6
const SPINE_VERTICES = SPINE_SEGS * 6 + SPINE_SEGS * 3
const LEAF_VERTICES = (RADIAL_SEGS * VERT_SEGS + RADIAL_SEGS + VERT_SEGS) * 6
const STATIC_VERTICES = FLOOR_VERTICES + SPINE_VERTICES
const CORNERS = [0, 1, 2, 0, 2, 3]

const VERTEX = `
attribute vec3 a_pos;
attribute vec3 a_nrm;
attribute vec4 a_local;
attribute vec4 a_id;

uniform vec3 u_camEye;
uniform vec3 u_camRight;
uniform vec3 u_camUp;
uniform vec3 u_camFwd;
uniform vec4 u_lens;

varying vec3 v_pos;
varying vec3 v_nrm;
varying vec4 v_local;
varying vec4 v_id;

void main() {
  vec3 d = a_pos - u_camEye;
  float depth = dot(d, u_camFwd);
  vec2 plane = vec2(dot(d, u_camRight), dot(d, u_camUp)) * u_lens.xy;

  // Near 3, far 24. u_lens.zw moves the subject off centre without turning the camera.
  gl_Position = vec4(plane + u_lens.zw * depth, (27.0 * depth - 144.0) / 21.0, depth);
  v_pos = a_pos;
  v_nrm = a_nrm;
  v_local = a_local;
  v_id = a_id;
}
`

// No uniform is shared with the vertex shader, so their precisions can never disagree at link time.
const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec4 u_leaf[28];
uniform vec3 u_eye;
uniform vec3 u_key;
uniform vec3 u_keyColor;
uniform vec3 u_ambient;
uniform vec3 u_fill;
uniform vec4 u_frame;
uniform float u_bend;

varying vec3 v_pos;
varying vec3 v_nrm;
varying vec4 v_local;
varying vec4 v_id;

const float INNER = 0.055;
const float SIN_SPAN_SQ = 0.9045085;
const vec3 PAPER = vec3(0.87, 0.842, 0.785);
const vec3 THROUGH = vec3(0.55, 0.445, 0.315);
const vec3 GROUND = vec3(0.145, 0.138, 0.128);
const vec3 SPINE = vec3(0.135, 0.128, 0.12);
const float FAN_RADIUS = 1.14;
const float FAN_HEIGHT = 1.42;
const vec2 FAN_EDGE = vec2(0.9510565, 0.3090170);
const vec3 SHADE = vec3(0.1, 0.085, 0.07);

float grain(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

// How much of the key light reaches p. Each curved leaf in the way lets a warm fraction through,
// and its shadow softens with distance. u_leaf[k] = radial direction (x, z), height, outer radius.
vec3 keyLight(vec3 p, float own) {
  vec3 lit = vec3(1.0);

  for (int k = 0; k < 28; k++) {
    vec4 leaf = u_leaf[k];
    float nl = leaf.y * u_key.x - leaf.x * u_key.z;
    if (abs(float(k) - own) < 0.5 || abs(nl) < 0.0002) continue;

    float t = (leaf.x * p.z - leaf.y * p.x) / nl;
    if (t < -0.18) continue;

    float c = max(0.0, 1.0 - (leaf.x * leaf.x) / SIN_SPAN_SQ);
    float bend = u_bend * c * c;
    vec3 q = p + u_key * t;
    float span = leaf.w - INNER;
    float r = q.x * leaf.x + q.z * leaf.y;
    float along = u_key.x * leaf.x + u_key.z * leaf.y;
    float climb = u_key.y;
    float denom = nl;
    float slopeSq = 0.0;

    // One Newton step locks the shadow cleanly onto the curved paper surface.
    if (abs(bend) > 0.0004) {
      float u = clamp((r - INNER) / span, 0.0, 1.0);
      float v = clamp(q.y / leaf.z, 0.0, 1.0);
      float flex = 0.7 + 0.45 * v;
      float s = bend * u * u * flex;
      float sr = (2.0 * bend * u / span) * flex;
      float sy = bend * u * u * (0.45 / leaf.z);
      float nextDenom = nl - sr * along - sy * climb;
      // Fade the step in as the light leaves grazing incidence and cap its reach, so a moving
      // leaf never makes its shadow jump between frames.
      // It also fades out before the leaf plane turns edge-on, so trust never flips in one frame.
      float trust = smoothstep(0.02, 0.08, abs(nextDenom)) * step(0.0, nextDenom * nl) *
        smoothstep(0.0, 0.04, abs(nl));
      denom = mix(nl, nextDenom, trust);
      slopeSq = (sr * sr + sy * sy) * trust;
      if (trust > 0.0) t += trust * clamp(s / nextDenom, -0.12, 0.12);
      q = p + u_key * t;
      r = q.x * leaf.x + q.z * leaf.y;
    }

    if (t < 0.0) continue;

    float blur = 0.028 * t + 0.004;
    float nCos = max(abs(denom) / sqrt(1.0 + slopeSq), 0.06);
    float invCosSq = 1.0 / (nCos * nCos);
    float wr = min(blur * sqrt(1.0 + along * along * invCosSq), 0.45);
    float wy = min(blur * sqrt(1.0 + climb * climb * invCosSq), 0.45);
    float cover = smoothstep(0.0, 0.03, t) *
      smoothstep(-wr, wr, r - INNER) * smoothstep(-wr, wr, leaf.w - r) * smoothstep(-wy, wy, leaf.z - q.y);

    lit *= 1.0 - cover * (1.0 - THROUGH);
  }

  return lit;
}

// Signed distance to the folio taken as one solid: its 144 degree fan of leaves, floor to top edge.
// Only called inside the fan's radius. The shape is convex, so the distance is convex along a ray.
float folioDist(vec3 q) {
  vec2 p = vec2(abs(q.x), -q.z);
  float arc = length(p) - FAN_RADIUS;
  float side = length(p - FAN_EDGE * max(dot(p, FAN_EDGE), 0.0)) * sign(FAN_EDGE.y * p.x - FAN_EDGE.x * p.y);

  return max(max(arc, side), q.y - FAN_HEIGHT);
}

// Leaves standing between the fan's centre line and bearing phi, as a smooth count: loose in the
// middle, packed at both ends. The inverse of fan() in the geometry, without its small linear term.
float leavesTo(float phi) {
  float u = min(abs(phi) / 1.2566371, 1.0);

  return 14.0 * sign(phi) * (1.0 - pow(max(1.0 - u, 1e-6), 0.238));
}

// How much of the key light the folio keeps off floor point p: one soft shadow for the whole
// book. Separate shadows from 28 translucent leaves stack into bands and creases that slide past
// each other as the sun moves; the floor wants a single calm shape. How deep the ray runs inside
// the solid, measured against a penumbra that widens with distance, sets the outline: crisp where
// the paper meets the floor, soft far from it. How dark it gets follows how many leaves the ray
// crosses, counted smoothly, so sun shining into the open fan still reaches the floor between
// the leaves.
float folioShade(vec3 p) {
  // The stretch of the ray inside the fan's radius and height. The penumbra only reaches inward,
  // so a ray that misses this cylinder is fully lit.
  vec2 k2 = u_key.xz;
  float k2Sq = max(dot(k2, k2), 1e-6);
  float along = dot(p.xz, k2);
  float disc = along * along - k2Sq * (dot(p.xz, p.xz) - FAN_RADIUS * FAN_RADIUS);
  if (disc <= 0.0) return 0.0;

  float root = sqrt(disc);
  float enter = max((-along - root) / k2Sq, 0.0);
  float leave = min((-along + root) / k2Sq, FAN_HEIGHT / max(u_key.y, 0.001));
  if (leave <= enter) return 0.0;

  // A long low-sun shadow thins out with distance instead of ending in a hard edge.
  float fade = 1.0 - smoothstep(1.8, 3.8, 0.5 * (enter + leave));
  if (fade <= 0.0) return 0.0;

  // The fan stands wholly on the z <= 0 side.
  vec2 from = p.xz + k2 * enter;
  vec2 to = p.xz + k2 * leave;
  if (from.y >= 0.0 && to.y >= 0.0) return 0.0;

  // Golden-section search for the lowest depth-to-penumbra ratio. Convex depth over a positive
  // linear width has a single minimum, even where the light runs parallel to a face of the fan,
  // so the result moves smoothly with the light and nothing can pop between frames.
  float a = enter;
  float b = min(leave, 3.9);
  float t1 = b - 0.618034 * (b - a);
  float t2 = a + 0.618034 * (b - a);
  float r1 = folioDist(p + u_key * t1) / (0.04 + 0.26 * t1);
  float r2 = folioDist(p + u_key * t2) / (0.04 + 0.26 * t2);

  for (int i = 0; i < 10; i++) {
    bool lower = r1 < r2;
    if (lower) {
      b = t2;
      t2 = t1;
      r2 = r1;
    } else {
      a = t1;
      t1 = t2;
      r1 = r2;
    }
    float t = lower ? b - 0.618034 * (b - a) : a + 0.618034 * (b - a);
    float r = folioDist(p + u_key * t) / (0.04 + 0.26 * t);
    if (lower) {
      t1 = t;
      r1 = r;
    } else {
      t2 = t;
      r2 = r;
    }
  }

  float outline = 1.0 - smoothstep(-1.0, 0.0, min(r1, r2));
  if (outline <= 0.0) return 0.0;

  // The bearings the ray runs between give the leaves it crosses.
  float phi = atan(from.x, 1e-5 - from.y);
  float turn = atan(to.x, 1e-5 - to.y) - phi;
  turn -= 6.2831853 * floor((turn + 3.1415927) / 6.2831853);
  float crossed = abs(leavesTo(phi + turn) - leavesTo(phi));
  // A ray through the gutter meets the spine, where every leaf comes together.
  vec2 nearest = p.xz + k2 * clamp(-along / k2Sq, enter, leave);
  crossed += 10.0 * (1.0 - smoothstep(0.04, 0.2, length(nearest)));

  return outline * (1.0 - exp(-0.6 * crossed)) * fade;
}

void main() {
  float kind = v_id.y;

  // Floor: honed graphite surface catching sunlight and resting shadows, melting into the page.
  if (kind < 0.5) {
    vec2 uv = gl_FragCoord.xy * u_frame.xy;
    float reach = dot(v_pos.xz, v_pos.xz);
    float pool = exp(-reach / 4.6) * smoothstep(0.05, 0.3, uv.y) * mix(1.0, smoothstep(0.02, 0.4, uv.x), u_frame.z);
    if (pool < 0.003) discard;

    float contact = 1.0;
    float inFan = 0.0;

    // Ground the folio with footprint occlusion and per-leaf contact shadows along y = 0.
    if (reach < 2.2) {
      float ang = atan(max(abs(v_pos.x), 0.0001), -v_pos.z);
      float rad = sqrt(reach);
      inFan = (1.0 - smoothstep(1.16, 1.46, ang)) * (1.0 - smoothstep(0.92, 1.34, rad));
      float spineAO = exp(-reach / 0.13);
      contact = clamp(1.0 - 0.58 * inFan - 0.32 * spineAO, 0.12, 1.0);

      if (reach < 1.75) {
        for (int k = 0; k < 28; k++) {
          vec4 leaf = u_leaf[k];
          float r = v_pos.x * leaf.x + v_pos.z * leaf.y;
          if (r < INNER - 0.05 || r > leaf.w + 0.06) continue;
          float u = clamp((r - INNER) / (leaf.w - INNER), 0.0, 1.0);
          float c = max(0.0, 1.0 - (leaf.x * leaf.x) / SIN_SPAN_SQ);
          float s = u_bend * c * c * u * u * 0.7;
          float perp = abs((v_pos.x * leaf.y - v_pos.z * leaf.x) - s);
          float alongMask = smoothstep(INNER - 0.04, INNER + 0.03, r) * (1.0 - smoothstep(leaf.w - 0.02, leaf.w + 0.05, r));
          contact *= 1.0 - 0.34 * exp(-perp * 28.0) * alongMask;
        }
      }
    }

    // No key light at all (a moonless night) means no shadow to find.
    float shade = u_keyColor.r + u_keyColor.g + u_keyColor.b > 0.003 ? folioShade(v_pos) : 0.0;
    vec3 keyReach = mix(vec3(1.0), SHADE, shade);
    vec3 viewDir = normalize(u_eye - v_pos);
    vec3 halfVec = normalize(viewDir + u_key);
    float sheen = pow(max(halfVec.y, 0.0001), 20.0) * 0.055;
    // u_fill is skylight on the floor after dark, so the folio still rests on something at night.
    vec3 sunlit = (GROUND + vec3(sheen)) * u_keyColor * u_frame.w * keyReach;
    vec3 glow = (sunlit + GROUND * u_fill) * contact * pool;
    glow = 1.0 - exp(-glow * 1.28);
    glow += (grain(gl_FragCoord.xy) - 0.5) * 0.006 * pool;
    glow = max(glow, 0.0);
    float alpha = (0.48 * exp(-reach / 1.7) + 0.38 * inFan) * pool;
    // The canvas is premultiplied, so alpha may never fall below the colour. Where it did, at the
    // dim rim of the pool, 8-bit alpha rounded to zero under a still-visible colour and some
    // compositors cut the light off there in a hard arc.
    alpha = max(alpha, max(glow.r, max(glow.g, glow.b)));
    gl_FragColor = vec4(glow, min(alpha, 0.85));
    return;
  }

  vec3 lit = keyLight(v_pos, v_id.x);
  vec3 nrm = normalize(v_nrm);
  vec3 viewDir = normalize(u_eye - v_pos);
  vec3 paper = PAPER;
  vec3 light;

  if (kind < 1.5) {
    // A curved cotton-rag leaf, seen from either side. Backlit sheets glow warmly through.
    float r = v_local.x;
    float y = v_local.y;
    float side = dot(nrm, viewDir) < 0.0 ? -1.0 : 1.0;
    vec3 faceNrm = nrm * side;
    float toward = dot(faceNrm, u_key);
    vec3 direct = toward > 0.0 ? vec3(toward) : THROUGH * (-toward);

    // Subtle velvet scatter along grazing curves of archival paper.
    float ndotv = max(dot(faceNrm, viewDir), 0.0);
    float rim = 0.055 * pow(max(1.0 - ndotv, 0.0001), 2.4) * max(toward + 0.35, 0.0);

    // Sky reaches a point through the gap to the neighbouring leaf; less of it deep in the gutter.
    float gap = r * (side > 0.0 ? v_id.z : v_id.w);
    float buried = max(min(v_local.z - y, v_local.w - r), 0.0);
    float gutter = smoothstep(INNER, INNER + 0.14, r);
    float sky = (0.06 + 0.94 * gap / (gap + 0.52 * buried + 0.0001)) * (0.45 + 0.55 * gutter);
    float bounce = 0.15 * u_frame.w * exp(-1.85 * y) * (0.28 + 0.72 * sky);
    light = u_keyColor * (lit * (direct + vec3(rim)) + bounce) + u_ambient * sky;

    // Tactile laid-paper grain fixed in sheet coordinates, plus slight sheet-to-sheet warmth.
    float sheet = floor((kind - 1.0) * 64.0 + 0.5);
    float sheetTone = fract(sin(sheet * 41.3 + 2.1) * 43758.5453) - 0.5;
    float laid = sin(y * 165.0 + sheet * 1.7) * 0.0055;
    float fiber = (grain(floor(vec2(r * 90.0, y * 120.0) + sheet * 13.7)) - 0.5) * 0.015;
    paper *= vec3(1.0 + sheetTone * 0.018, 1.0 + sheetTone * 0.014, 1.0 + sheetTone * 0.008);
    paper *= 1.0 + laid + fiber;

    // Faint lines of type, indented like code and ragged like a brief, beside a subtle margin rule.
    float line = y * 22.0;
    float row = floor(line);
    float band = fract(line);
    float seed = fract(sin(row * 12.9898 + sheet * 78.233) * 43758.5453);
    float start = 0.13 + 0.07 * floor(seed * 3.0);
    float stop = min(start + 0.28 + 0.5 * fract(seed * 7.13), 0.9);
    float across = (r - INNER) / (v_local.w - INNER);
    float ink = smoothstep(0.3, 0.4, band) * (1.0 - smoothstep(0.6, 0.7, band));
    ink *= smoothstep(start - 0.01, start + 0.01, across) * (1.0 - smoothstep(stop - 0.01, stop + 0.01, across));
    ink *= step(0.13, fract(seed * 3.71)) * step(3.0, row) * step(row, 27.0);
    float yNorm = y / v_local.z;
    float marginRule = exp(-pow((across - 0.105) / 0.004, 2.0)) * step(0.08, yNorm) * step(yNorm, 0.92);
    paper *= 1.0 - 0.095 * ink - 0.03 * marginRule;
  } else if (kind < 2.5) {
    // The cut edge of a sheet catches grazing sunlight cleanly along its curve.
    float edgeFace = max(dot(nrm, u_key), 0.0);
    paper *= 1.03;
    light = u_keyColor * lit * (0.28 + 0.78 * edgeFace) + u_ambient * 0.95;
  } else {
    // Slim dark cloth binding tucked into the spine gutter.
    paper = SPINE;
    float facing = max(dot(nrm, u_key), 0.0);
    light = u_keyColor * lit * (0.18 + 0.82 * facing) + u_ambient * 0.55;
  }

  vec3 colour = 1.0 - exp(-paper * light * 1.24);
  colour += (grain(gl_FragCoord.xy) - 0.5) * 0.007;
  gl_FragColor = vec4(colour, 1.0);
}
`

type Vector = [number, number, number]

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount

function smooth(from: number, to: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)))

  return t * t * (3 - 2 * t)
}

// Each sheet differs a little in height and width, as hand-cut sheets do. Fractions of full size.
const SHEETS = Array.from({ length: LEAVES }, (_, id) => {
  const a = Math.sin(id * 12.9898 + 1.7) * 43758.5453
  const b = Math.sin(id * 78.233 + 4.1) * 12543.817

  return { tall: 0.024 * (a - Math.floor(a) - 0.5), wide: 0.024 * (b - Math.floor(b) - 0.5) }
})

// Where a leaf stands in the opening, from -1 (right-hand block) to 1 (left-hand block): loose in
// the middle, packed tight at both ends.
function fan(v: number) {
  const a = Math.abs(v)

  return Math.sign(v) * (0.94 * (1 - (1 - a) ** 4.2) + 0.06 * a)
}

function writeFloorAndSpine(data: Float32Array) {
  const corners = [-1, -1, 1, -1, 1, 1, -1, 1]

  CORNERS.forEach((corner, i) => {
    const offset = i * FLOATS

    data[offset] = corners[corner * 2] * FLOOR_REACH
    data[offset + 2] = corners[corner * 2 + 1] * FLOOR_REACH
    data[offset + 4] = 1
    data[offset + 10] = -1
  })

  // Slim cloth-bound spine cylinder seated inside the gutter so the pages meet a real binding.
  let cursor = FLOOR_VERTICES * FLOATS
  const spineTop = HEIGHT * 0.992

  const writeSpineVertex = (x: number, y: number, z: number, nx: number, ny: number, nz: number) => {
    data[cursor++] = x
    data[cursor++] = y
    data[cursor++] = z
    data[cursor++] = nx
    data[cursor++] = ny
    data[cursor++] = nz
    data[cursor++] = SPINE_RADIUS
    data[cursor++] = y
    data[cursor++] = spineTop
    data[cursor++] = SPINE_RADIUS
    data[cursor++] = -1
    data[cursor++] = 3
    data[cursor++] = 1
    data[cursor++] = 1
  }

  for (let seg = 0; seg < SPINE_SEGS; seg++) {
    const a0 = (seg / SPINE_SEGS) * Math.PI * 2
    const a1 = ((seg + 1) / SPINE_SEGS) * Math.PI * 2
    const x0 = Math.cos(a0)
    const z0 = Math.sin(a0)
    const x1 = Math.cos(a1)
    const z1 = Math.sin(a1)

    // Cylinder side quad (2 triangles).
    writeSpineVertex(x0 * SPINE_RADIUS, 0, z0 * SPINE_RADIUS, x0, 0, z0)
    writeSpineVertex(x1 * SPINE_RADIUS, 0, z1 * SPINE_RADIUS, x1, 0, z1)
    writeSpineVertex(x1 * SPINE_RADIUS, spineTop, z1 * SPINE_RADIUS, x1, 0, z1)
    writeSpineVertex(x0 * SPINE_RADIUS, 0, z0 * SPINE_RADIUS, x0, 0, z0)
    writeSpineVertex(x1 * SPINE_RADIUS, spineTop, z1 * SPINE_RADIUS, x1, 0, z1)
    writeSpineVertex(x0 * SPINE_RADIUS, spineTop, z0 * SPINE_RADIUS, x0, 0, z0)

    // Top cap triangle.
    writeSpineVertex(0, spineTop, 0, 0, 1, 0)
    writeSpineVertex(x0 * SPINE_RADIUS, spineTop, z0 * SPINE_RADIUS, 0, 1, 0)
    writeSpineVertex(x1 * SPINE_RADIUS, spineTop, z1 * SPINE_RADIUS, 0, 1, 0)
  }
}

const bearings = new Float32Array(LEAVES)
// Envelope sample points (6 per leaf: inner/mid/outer at bottom and top) for fast exact framing.
const envelope = new Float32Array(LEAVES * 6 * 3)

// Stands the leaves at `phase` (one unit turns one leaf) with live curvature `bendAmount`
// and an optional localized parting breath (`breathCenter` in [-1, 1], `breathAmount` in [0, 1])
// where a fine pointer rests over the open fan, and writes their curved vertices and planes.
function writeLeaves(
  data: Float32Array,
  planes: Float32Array,
  phase: number,
  bendAmount: number,
  breathCenter: number,
  breathAmount: number
) {
  const turned = Math.floor(phase)
  const part = phase - turned
  const half = EDGE / 2
  let cursor = STATIC_VERTICES * FLOATS
  let envCursor = 0

  for (let slot = 0; slot < LEAVES; slot++) {
    let f = fan((2 * (slot + part)) / LEAVES - 1)
    if (breathAmount > 0.001) {
      // Gently part leaves around the hovered angle while clamping strictly inside the outer
      // blocks so leaves never cross and the floor shadow envelope stays undisturbed.
      const d = f - breathCenter
      const edgeFade = Math.max(0, 1 - f * f)
      const spread = 0.42 * breathAmount * edgeFade * d * Math.exp(-(d * d) / (0.34 * 0.34))
      f = Math.max(-1, Math.min(1, f + spread))
    }
    bearings[slot] = Math.PI + HALF_SPAN * f
  }

  for (let slot = 0; slot < LEAVES; slot++) {
    // A sheet keeps its identity as it moves from slot to slot. Its trim shows only in the open
    // middle: at either end the sheets square up, so one joining or leaving the block is not seen.
    const sheet = (((slot - turned) % LEAVES) + LEAVES) % LEAVES
    const loose = 1 - smooth(0.8, 0.92, Math.abs((2 * (slot + part)) / LEAVES - 1))
    // Microscopic height step prevents coplanar depth fighting on the top edge in packed blocks.
    const height = HEIGHT * (1 + SHEETS[sheet].tall * loose) + slot * 0.00018
    const outer = OUTER * (1 + SHEETS[sheet].wide * loose)
    const span = outer - INNER
    const outX = -Math.sin(bearings[slot])
    const outZ = Math.cos(bearings[slot])
    const faceX = outZ
    const faceZ = -outX
    const gapLow = slot > 0 ? bearings[slot] - bearings[slot - 1] : 1.2
    const gapHigh = slot < LEAVES - 1 ? bearings[slot + 1] - bearings[slot] : 1.2
    const center = Math.max(0, 1 - (outX * outX) / SIN_SPAN_SQ)
    const bend = bendAmount * center * center
    const faceKind = 1 + sheet / 64

    planes[slot * 4] = outX
    planes[slot * 4 + 1] = outZ
    planes[slot * 4 + 2] = height
    planes[slot * 4 + 3] = outer

    const write = (x: number, y: number, z: number, nx: number, ny: number, nz: number, r: number, kind: number) => {
      data[cursor++] = x
      data[cursor++] = y
      data[cursor++] = z
      data[cursor++] = nx
      data[cursor++] = ny
      data[cursor++] = nz
      data[cursor++] = r
      data[cursor++] = y
      data[cursor++] = height
      data[cursor++] = outer
      data[cursor++] = slot
      data[cursor++] = kind
      data[cursor++] = gapLow
      data[cursor++] = gapHigh
    }

    const writeSurface = (u: number, v: number) => {
      const r = INNER + u * span
      const y = v * height
      const flex = BEND_BASE + BEND_TOP_DELTA * v
      const s = bend * u * u * flex
      const sr = ((2 * bend * u) / span) * flex
      const sy = (bend * u * u * BEND_TOP_DELTA) / height
      // Exact analytic normal of P(r, y) = r*d + s*f + y*Y: normalize(f - sr*d - sy*Y).
      const nx = faceX - sr * outX
      const ny = -sy
      const nz = faceZ - sr * outZ
      const invLen = 1 / Math.hypot(nx, ny, nz)

      write(outX * r + faceX * s, y, outZ * r + faceZ * s, nx * invLen, ny * invLen, nz * invLen, r, faceKind)
    }

    // Record 6 envelope points on the curved leaf for vertical fit.
    for (const u of [0, 0.5, 1]) {
      const r = INNER + u * span
      for (const v of [0, 1]) {
        const s = bend * u * u * (BEND_BASE + BEND_TOP_DELTA * v)
        envelope[envCursor++] = outX * r + faceX * s
        envelope[envCursor++] = v * height
        envelope[envCursor++] = outZ * r + faceZ * s
      }
    }

    // Curved leaf body tessellated radially and vertically for smooth light gradients.
    for (let iv = 0; iv < VERT_SEGS; iv++) {
      const v0 = iv / VERT_SEGS
      const v1 = (iv + 1) / VERT_SEGS

      for (let iu = 0; iu < RADIAL_SEGS; iu++) {
        const u0 = iu / RADIAL_SEGS
        const u1 = (iu + 1) / RADIAL_SEGS

        writeSurface(u0, v0)
        writeSurface(u1, v0)
        writeSurface(u1, v1)
        writeSurface(u0, v0)
        writeSurface(u1, v1)
        writeSurface(u0, v1)
      }
    }

    // Curved top edge, tapering gently into the gutter to keep the spine crisp.
    const topFlex = BEND_BASE + BEND_TOP_DELTA
    for (let iu = 0; iu < RADIAL_SEGS; iu++) {
      const u0 = iu / RADIAL_SEGS
      const u1 = (iu + 1) / RADIAL_SEGS
      const r0 = INNER + u0 * span
      const r1 = INNER + u1 * span
      const s0 = bend * u0 * u0 * topFlex
      const s1 = bend * u1 * u1 * topFlex
      const h0 = half * (0.28 + 0.72 * u0)
      const h1 = half * (0.28 + 0.72 * u1)

      write(outX * r0 + faceX * (s0 - h0), height, outZ * r0 + faceZ * (s0 - h0), 0, 1, 0, r0, 2)
      write(outX * r1 + faceX * (s1 - h1), height, outZ * r1 + faceZ * (s1 - h1), 0, 1, 0, r1, 2)
      write(outX * r1 + faceX * (s1 + h1), height, outZ * r1 + faceZ * (s1 + h1), 0, 1, 0, r1, 2)
      write(outX * r0 + faceX * (s0 - h0), height, outZ * r0 + faceZ * (s0 - h0), 0, 1, 0, r0, 2)
      write(outX * r1 + faceX * (s1 + h1), height, outZ * r1 + faceZ * (s1 + h1), 0, 1, 0, r1, 2)
      write(outX * r0 + faceX * (s0 + h0), height, outZ * r0 + faceZ * (s0 + h0), 0, 1, 0, r0, 2)
    }

    // Fore-edge following the subtle vertical twist at u = 1.
    for (let iv = 0; iv < VERT_SEGS; iv++) {
      const v0 = iv / VERT_SEGS
      const v1 = (iv + 1) / VERT_SEGS
      const y0 = v0 * height
      const y1 = v1 * height
      const s0 = bend * (BEND_BASE + BEND_TOP_DELTA * v0)
      const s1 = bend * (BEND_BASE + BEND_TOP_DELTA * v1)
      const sr0 = ((2 * bend) / span) * (BEND_BASE + BEND_TOP_DELTA * v0)
      const sr1 = ((2 * bend) / span) * (BEND_BASE + BEND_TOP_DELTA * v1)
      const inv0 = 1 / Math.hypot(1, sr0)
      const inv1 = 1 / Math.hypot(1, sr1)
      const nx0 = (outX + sr0 * faceX) * inv0
      const nz0 = (outZ + sr0 * faceZ) * inv0
      const nx1 = (outX + sr1 * faceX) * inv1
      const nz1 = (outZ + sr1 * faceZ) * inv1

      write(outX * outer + faceX * (s0 - half), y0, outZ * outer + faceZ * (s0 - half), nx0, 0, nz0, outer, 2)
      write(outX * outer + faceX * (s0 + half), y0, outZ * outer + faceZ * (s0 + half), nx0, 0, nz0, outer, 2)
      write(outX * outer + faceX * (s1 + half), y1, outZ * outer + faceZ * (s1 + half), nx1, 0, nz1, outer, 2)
      write(outX * outer + faceX * (s0 - half), y0, outZ * outer + faceZ * (s0 - half), nx0, 0, nz0, outer, 2)
      write(outX * outer + faceX * (s1 + half), y1, outZ * outer + faceZ * (s1 + half), nx1, 0, nz1, outer, 2)
      write(outX * outer + faceX * (s1 - half), y1, outZ * outer + faceZ * (s1 - half), nx1, 0, nz1, outer, 2)
    }
  }
}

// The key light: a low late-afternoon sun from the west-southwest, its warmth held back toward
// bone so the paper matches the headline. It never moves.
const KEY_ALTITUDE = 14 * RAD
const KEY_BEARING = 240 * RAD
const LIGHT = {
  ambient: [0.25, 0.275, 0.32] as Vector,
  fill: [0, 0, 0] as Vector,
  colour: [0.92, 0.84, 0.73] as Vector,
  direction: [
    -Math.cos(KEY_ALTITUDE) * Math.sin(KEY_BEARING),
    Math.sin(KEY_ALTITUDE),
    Math.cos(KEY_ALTITUDE) * Math.cos(KEY_BEARING)
  ] as Vector,
  floor: 0.45
}

type Light = typeof LIGHT

// The sun's own light at an instant of the opening sweep, eased into the resting LIGHT as the
// sweep ends so the last frame is exactly the light the hero keeps.
function sweptLight(left: number): Light {
  const { sun } = honoluluSky(new Date(sweepMoment(left)))
  const altitude = Math.max(sun.altitude, 3) * RAD
  const bearing = sun.azimuth * RAD
  const low = 1 - smooth(4, 30, sun.altitude)
  const strength = smooth(-5, 6, sun.altitude) * (1 - 0.18 * low)
  const tint: Vector = [1, mix(0.965, 0.82, low), mix(0.91, 0.62, low)]
  const rest = 1 - left * left * (3 - 2 * left)
  const direction = [
    -Math.cos(altitude) * Math.sin(bearing),
    Math.sin(altitude),
    Math.cos(altitude) * Math.cos(bearing)
  ].map((axis, i) => mix(axis, LIGHT.direction[i], rest))
  const length = Math.hypot(direction[0], direction[1], direction[2]) || 1

  return {
    ambient: LIGHT.ambient,
    fill: LIGHT.fill,
    colour: tint.map((channel, i) => mix(channel * strength, LIGHT.colour[i], rest)) as Vector,
    direction: direction.map((axis) => axis / length) as Vector,
    floor: mix(0.3 + 0.7 * Math.sin(altitude), LIGHT.floor, rest)
  }
}

// Gentle pointer-responsive tilt around the fixed late-afternoon sun anchor.
// Always returns to the exact resting LIGHT when the pointer leaves.
function nudgedLight(base: Light, lx: number, ly: number, weight: number): Light {
  if (weight <= 0.001 || (Math.abs(lx) < 0.0005 && Math.abs(ly) < 0.0005)) return base
  const altitude = Math.min(20 * RAD, Math.max(9.5 * RAD, KEY_ALTITUDE - ly * 3.5 * RAD * weight))
  const bearing = KEY_BEARING + lx * 11 * RAD * weight
  const nx = -Math.cos(altitude) * Math.sin(bearing)
  const ny = Math.sin(altitude)
  const nz = Math.cos(altitude) * Math.cos(bearing)
  const dx = mix(base.direction[0], nx, weight)
  const dy = mix(base.direction[1], ny, weight)
  const dz = mix(base.direction[2], nz, weight)
  const length = Math.hypot(dx, dy, dz) || 1

  return {
    ambient: base.ambient,
    colour: base.colour,
    direction: [dx / length, dy / length, dz / length],
    fill: base.fill,
    floor: base.floor
  }
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader
  gl.deleteShader(shader)
  return null
}

function linkProgram(gl: WebGLRenderingContext, vertexSource: string, fragmentSource: string) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource)
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource)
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

export function Folio({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const controlRef = useRef<HTMLButtonElement>(null)
  const cueRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLSpanElement>(null)
  const sheetLabelRef = useRef<HTMLSpanElement>(null)
  const progressFillRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const control = controlRef.current
    const cue = cueRef.current
    const track = trackRef.current
    if (!canvas || !control || !cue || !track) return
    const stepButtons = Array.from(cue.querySelectorAll<HTMLButtonElement>('[data-step]'))
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' })
    if (!gl) return

    // If anything here fails the canvas stays transparent over the hero's static backdrop.
    const program = linkProgram(gl, VERTEX, FRAGMENT)
    const buffer = gl.createBuffer()
    if (!program || !buffer) {
      if (program) gl.deleteProgram(program)
      if (buffer) gl.deleteBuffer(buffer)
      return
    }

    const data = new Float32Array((STATIC_VERTICES + LEAVES * LEAF_VERTICES) * FLOATS)
    const planes = new Float32Array(LEAVES * 4)
    const leafData = data.subarray(STATIC_VERTICES * FLOATS)

    writeFloorAndSpine(data)
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW)
    gl.useProgram(program)

    let offset = 0
    for (const [name, size] of [
      ['a_pos', 3],
      ['a_nrm', 3],
      ['a_local', 4],
      ['a_id', 4]
    ] as const) {
      const location = gl.getAttribLocation(program, name)
      if (location >= 0) {
        gl.enableVertexAttribArray(location)
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, FLOATS * 4, offset * 4)
      }
      offset += size
    }

    const uniform = (name: string) => gl.getUniformLocation(program, name)
    const at = {
      ambient: uniform('u_ambient'),
      bend: uniform('u_bend'),
      camEye: uniform('u_camEye'),
      camFwd: uniform('u_camFwd'),
      camRight: uniform('u_camRight'),
      camUp: uniform('u_camUp'),
      eye: uniform('u_eye'),
      fill: uniform('u_fill'),
      frame: uniform('u_frame'),
      key: uniform('u_key'),
      keyColor: uniform('u_keyColor'),
      leaf: uniform('u_leaf'),
      lens: uniform('u_lens')
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const target = { x: 0, y: 0 }
    const look = { x: 0, y: 0 }
    let breathTarget = 0
    let breath = 0
    let breathCenterTarget = 0
    let breathCenter = 0
    let aspect = 1.6
    let width = 1
    let height = 1
    let cueWidth = 0
    let turn = 0
    let turnTarget = 0
    let turnVel = 0
    let velocity = 0
    let needsSnap = false
    let bend = MAX_BEND
    let prevPhase = 0.37
    let hasDrawn = false
    let lastSheet = -1
    let lastProgress = -1
    let drag: { id: number; x: number; y: number; phase: number; width: number; lastX: number; time: number } | null =
      null
    let trackDrag: { id: number; cycleBase: number; left: number; width: number } | null = null
    let wheelSnapTimer: ReturnType<typeof setTimeout> | null = null
    let suppressClick = false
    let visible = false
    let lost = false
    let frame = 0
    let previous = 0
    let sizeDirty = true
    let ceiling = 1
    let floor = -1
    let baseLight: Light = LIGHT
    let sweepDone = false
    let leafed = 0
    let scrollSpan = Infinity

    const surface = canvas.parentElement ?? canvas
    const topBoundary = surface.querySelector<HTMLElement>('[data-folio-top]')
    const bottomBoundary = surface.querySelector<HTMLElement>('[data-folio-bottom]')

    gl.clearColor(0, 0, 0, 0)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    const canAnimate = () => visible && !document.hidden && !lost && !isSkyPaused()

    const stop = () => {
      if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
      previous = 0
    }

    const requestDraw = () => {
      if (!frame && canAnimate()) frame = requestAnimationFrame(draw)
    }

    const markInteracted = () => {
      if (!('interacted' in cue.dataset)) cue.dataset.interacted = ''
    }

    const draw = (now: number) => {
      frame = 0
      if (!canAnimate()) return

      const still = reduced.matches
      const left = sweepDone ? 0 : sweepLeft()
      const sweeping = left > 0 || baseLight !== LIGHT
      if (left === 0) sweepDone = true
      const scrolled = Math.min(1, Math.max(0, window.scrollY / scrollSpan))
      if (sizeDirty) {
        const rect = canvas.getBoundingClientRect()
        width = rect.width
        height = rect.height
        const top = rect.top
        const density = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3_400_000 / Math.max(1, width * height)))
        canvas.width = Math.max(1, Math.round(width * density))
        canvas.height = Math.max(1, Math.round(height * density))
        gl.viewport(0, 0, canvas.width, canvas.height)
        aspect = width / Math.max(1, height)
        // Reserve real text bounds, including wrapped lines and loaded fonts. The canvas stays
        // full size while the projection fits into this clear vertical space.
        const topEdge = topBoundary?.getBoundingClientRect().bottom ?? top
        const bottomEdge = bottomBoundary?.getBoundingClientRect().top ?? top + height
        ceiling = 1 - (2 * (topEdge - top + 16)) / Math.max(1, height)
        floor = 1 - (2 * (bottomEdge - top - 52)) / Math.max(1, height)
        scrollSpan = Math.max(1, height * 0.8)
        sizeDirty = false
      }

      const delta = previous ? Math.min(now - previous, 100) : 16
      previous = now

      if (still) {
        look.x = 0
        look.y = 0
        breath = 0
        breathTarget = 0
        breathCenter = 0
        breathCenterTarget = 0
        leafed = 0
        turn = 0
        turnTarget = 0
        turnVel = 0
        velocity = 0
        needsSnap = false
        bend = MAX_BEND
      } else {
        const ease = 1 - Math.exp(-delta / 210)
        look.x += (target.x - look.x) * ease
        look.y += (target.y - look.y) * ease
        const breathEase = 1 - Math.exp(-delta / 160)
        breath += ((drag || trackDrag ? 0 : breathTarget) - breath) * breathEase
        breathCenter += (breathCenterTarget - breathCenter) * (1 - Math.exp(-delta / 130))
        leafed += (scrolled - leafed) * ease

        if (drag || trackDrag) {
          const prevTurn = turn
          turn += (turnTarget - turn) * (1 - Math.exp(-delta / 48))
          turnVel = (turn - prevTurn) / Math.max(0.008, delta / 1000)
        } else {
          if (velocity !== 0) {
            const decay = Math.exp(-delta / 240)
            turnTarget += velocity * 240 * (1 - decay)
            velocity *= decay
            if (Math.abs(velocity) < 0.00022) {
              velocity = 0
              needsSnap = true
            }
          }
          if (needsSnap && velocity === 0) {
            turnTarget = Math.round(turnTarget)
            needsSnap = false
          }

          // Lightly damped spring gives every page snap and release a crisp rag-paper settle.
          const steps = delta > 20 ? 2 : 1
          const stepDt = Math.min(delta, 40) / (1000 * steps)
          for (let s = 0; s < steps; s++) {
            const force = (turnTarget - turn) * 112 - turnVel * 17.8
            turnVel += force * stepDt
            turn += turnVel * stepDt
          }
          if (Math.abs(turnTarget - turn) < 0.0006 && Math.abs(turnVel) < 0.002) {
            turn = turnTarget
            turnVel = 0
          }
        }
      }

      if (sweeping) baseLight = left > 0 ? sweptLight(left) : LIGHT
      const restWeight = still ? 0 : 1 - left * left * (3 - 2 * left)
      const light = still ? LIGHT : nudgedLight(baseLight, look.x, look.y, restWeight)

      // Gentle opening riffle synchronized with the sun sweep so pages visibly settle open on load.
      const openingEase = left * left * (3 - 2 * left)
      const openingTurn = still ? 0 : -2.6 * openingEase
      const actualPhase = 0.37 + openingTurn + turn + look.x * 0.85 + leafed * LEAVES_PER_SCROLL

      // Dynamic aerodynamic paper flex: brisk turns billow the turning sheets and spring softly back.
      if (still) {
        bend = MAX_BEND
      } else {
        const phaseRate = hasDrawn ? (actualPhase - prevPhase) / Math.max(8, delta) : 0
        const targetBend = Math.max(-0.04, Math.min(0.24, MAX_BEND + phaseRate * 14))
        bend += (targetBend - bend) * (1 - Math.exp(-delta / 110))
      }
      prevPhase = actualPhase
      hasDrawn = true

      // Frame the folio by its own size: right of centre on a wide hero, centred above the text on a phone.
      const reach = Math.min(0.62, 0.773 * aspect)
      const size = reach / 0.62
      const wide = smooth(0.85, 1.3, aspect)
      const centre = Math.max(0, Math.min((0.71 / aspect) * wide, 0.95 - (0.69 * size) / aspect))
      const bearing = (200 + look.x * 4.5) * RAD
      const tilt = (24 - look.y * 2.2) * RAD
      const distance = FOCAL / reach
      const backX = -Math.cos(tilt) * Math.sin(bearing)
      const backY = Math.sin(tilt)
      const backZ = Math.cos(tilt) * Math.cos(bearing)
      const eyeX = backX * distance
      const eyeY = TARGET_HEIGHT + backY * distance
      const eyeZ = backZ * distance
      const flat = Math.hypot(backX, backZ)
      const rightX = backZ / flat
      const rightZ = -backX / flat
      const upX = rightZ * backY
      const upY = rightX * backZ - rightZ * backX
      const upZ = -rightX * backY

      writeLeaves(data, planes, actualPhase, bend, breathCenter, breath)
      gl.bufferSubData(gl.ARRAY_BUFFER, STATIC_VERTICES * FLOATS * 4, leafData)

      // Update the live folio sheet counter & hairline progress without triggering React renders.
      // The index belongs to the reader: hovering or the opening sweep must not change it.
      const wrapped = ((turn % LEAVES) + LEAVES) % LEAVES
      const sheetNum = (Math.round(wrapped) % LEAVES) + 1
      if (sheetNum !== lastSheet && sheetLabelRef.current) {
        lastSheet = sheetNum
        sheetLabelRef.current.textContent = `${String(sheetNum).padStart(2, '0')} / ${LEAVES}`
      }
      const progress = Math.round((sheetNum / LEAVES) * 1000) / 1000
      if (progress !== lastProgress && progressFillRef.current) {
        lastProgress = progress
        progressFillRef.current.style.transform = `scaleX(${progress})`
      }

      // Fit the actual projected paper bounds, including the current curve and pointer angle.
      let low = Infinity
      let high = -Infinity
      let leftEdge = Infinity
      let rightEdge = -Infinity
      for (let i = 0; i < envelope.length; i += 3) {
        const x = envelope[i] - eyeX
        const y = envelope[i + 1] - eyeY
        const z = envelope[i + 2] - eyeZ
        const depth = -(x * backX + y * backY + z * backZ)
        const projected = (FOCAL * (x * upX + y * upY + z * upZ)) / depth
        const horizontal = (FOCAL * (x * rightX + z * rightZ)) / (depth * aspect)
        low = Math.min(low, projected)
        high = Math.max(high, projected)
        leftEdge = Math.min(leftEdge, horizontal)
        rightEdge = Math.max(rightEdge, horizontal)
      }
      const fit = Math.min(1, Math.max(0.01, ceiling - floor) / (high - low))
      const lift = Math.min(ceiling - high * fit, Math.max(floor - low * fit, 0.2 + 0.04 * wide))
      const shift = centre - (0.048 * size) / aspect

      // The hit area follows the projected paper, leaving navigation, text and normal scrolling alone.
      const controlLeft = Math.max(0, ((leftEdge * fit + shift + 1) * width) / 2 - 8)
      const controlRight = Math.min(width, ((rightEdge * fit + shift + 1) * width) / 2 + 8)
      control.style.left = `${controlLeft}px`
      control.style.top = `${((1 - high * fit - lift) * height) / 2}px`
      control.style.width = `${controlRight - controlLeft}px`
      control.style.height = `${((high - low) * fit * height) / 2}px`
      control.hidden = still
      cue.hidden = still
      cue.style.top = `${((1 - low * fit - lift) * height) / 2 + 6}px`
      const cueHalf = cueWidth / 2
      cue.style.left = `${Math.max(cueHalf + 12, Math.min(width - cueHalf - 12, (controlLeft + controlRight) / 2))}px`

      gl.uniform3f(at.camEye, eyeX, eyeY, eyeZ)
      gl.uniform3f(at.camFwd, -backX, -backY, -backZ)
      gl.uniform3f(at.camRight, rightX, 0, rightZ)
      gl.uniform3f(at.camUp, upX, upY, upZ)
      gl.uniform4f(at.lens, (FOCAL * fit) / aspect, FOCAL * fit, shift, lift)
      gl.uniform3f(at.eye, eyeX, eyeY, eyeZ)
      gl.uniform3f(at.key, light.direction[0], light.direction[1], light.direction[2])
      gl.uniform3f(at.keyColor, light.colour[0], light.colour[1], light.colour[2])
      gl.uniform3f(at.ambient, light.ambient[0], light.ambient[1], light.ambient[2])
      gl.uniform3f(at.fill, light.fill[0], light.fill[1], light.fill[2])
      gl.uniform4f(at.frame, 1 / canvas.width, 1 / canvas.height, wide, light.floor)
      gl.uniform1f(at.bend, bend)
      gl.uniform4fv(at.leaf, planes)

      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)

      // Floor first, blended and unsorted; then the opaque spine and curved leaves against depth.
      gl.disable(gl.DEPTH_TEST)
      gl.depthMask(false)
      gl.enable(gl.BLEND)
      gl.drawArrays(gl.TRIANGLES, 0, FLOOR_VERTICES)
      gl.enable(gl.DEPTH_TEST)
      gl.depthMask(true)
      gl.disable(gl.BLEND)
      gl.drawArrays(gl.TRIANGLES, FLOOR_VERTICES, SPINE_VERTICES + LEAVES * LEAF_VERTICES)

      canvas.dataset.ready = ''
      cue.dataset.ready = ''

      const settling =
        Math.abs(target.x - look.x) +
          Math.abs(target.y - look.y) +
          Math.abs((drag || trackDrag ? 0 : breathTarget) - breath) +
          Math.abs(breathCenterTarget - breathCenter) * (breath > 0.01 ? 1 : 0) +
          Math.abs(scrolled - leafed) +
          Math.abs(turnTarget - turn) >
          0.0012 ||
        Math.abs(turnVel) > 0.002 ||
        Math.abs(bend - MAX_BEND) > 0.0008 ||
        velocity !== 0 ||
        needsSnap
      if (!still && (settling || left > 0)) requestDraw()
      else previous = 0
    }

    const updateSurfaceLook = (clientX: number, clientY: number) => {
      if (!fine.matches) return
      const rect = surface.getBoundingClientRect()
      target.x = Math.max(-1, Math.min(1, ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1))
      target.y = Math.max(-1, Math.min(1, ((clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1))

      // If the pointer is over the standing book, softly part the leaves right under it.
      const bookRect = control.getBoundingClientRect()
      const pad = 18
      const overBook =
        bookRect.width > 0 &&
        clientX >= bookRect.left - pad &&
        clientX <= bookRect.right + pad &&
        clientY >= bookRect.top - pad &&
        clientY <= bookRect.bottom + pad
      if (overBook) {
        const bx = ((clientX - bookRect.left) / Math.max(1, bookRect.width)) * 2 - 1
        // Screen left (-1) maps to +HALF_SPAN in fan coordinates, screen right (+1) to -HALF_SPAN.
        breathCenterTarget = Math.max(-0.78, Math.min(0.78, -bx * 0.85))
        breathTarget = 1
      } else {
        breathTarget = 0
      }

      requestDraw()
    }

    const onSurfacePointer = (event: PointerEvent) => {
      if (reduced.matches || drag || trackDrag) return
      updateSurfaceLook(event.clientX, event.clientY)
    }

    const onControlPointer = (event: PointerEvent) => {
      if (reduced.matches) return
      if (drag?.id === event.pointerId) {
        const dx = event.clientX - drag.lastX
        const dt = Math.max(8, event.timeStamp - drag.time)
        const instant = Math.max(-0.016, Math.min(0.016, ((-dx / drag.width) * 8.5) / dt))
        velocity = velocity * 0.4 + instant * 0.6
        turnTarget = drag.phase - ((event.clientX - drag.x) / drag.width) * 8.5
        drag.lastX = event.clientX
        drag.time = event.timeStamp
        if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 6) {
          suppressClick = true
          markInteracted()
        }
        requestDraw()
      }
    }

    const resetPointer = () => {
      if (drag || trackDrag) return
      target.x = 0
      target.y = 0
      breathTarget = 0
      requestDraw()
    }

    const onDown = (event: PointerEvent) => {
      if (reduced.matches || event.button !== 0 || !event.isPrimary || drag) return
      drag = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        phase: turnTarget,
        width: Math.max(1, control.getBoundingClientRect().width),
        lastX: event.clientX,
        time: event.timeStamp
      }
      velocity = 0
      needsSnap = false
      suppressClick = false
      control.dataset.dragging = ''
      control.setPointerCapture(event.pointerId)
    }

    const onUp = (event: PointerEvent) => {
      if (drag?.id !== event.pointerId) return
      if (event.type !== 'pointerup' || event.timeStamp - drag.time > 100) velocity = 0
      if (suppressClick && Math.abs(velocity) < 0.00018) {
        velocity = 0
        needsSnap = true
      }
      const id = drag.id
      drag = null
      delete control.dataset.dragging
      if (control.hasPointerCapture(id)) control.releasePointerCapture(id)
      if (fine.matches && event.type === 'pointerup') updateSurfaceLook(event.clientX, event.clientY)
      else resetPointer()
      requestDraw()
    }

    const step = (direction: number) => {
      markInteracted()
      velocity = 0
      needsSnap = false
      turnTarget = Math.round(turnTarget) + direction
      requestDraw()
    }

    const onStep = (event: MouseEvent) => {
      if (reduced.matches) return
      step(Number((event.currentTarget as HTMLButtonElement).dataset.step))
    }

    const onClick = (event: MouseEvent) => {
      if (reduced.matches) return
      const dragged = suppressClick
      suppressClick = false
      // Keyboard activation has no click count, including after a cancelled touch gesture.
      if (dragged && event.detail !== 0) return
      if (event.detail !== 0) {
        const rect = control.getBoundingClientRect()
        const onLeftHalf = event.clientX < rect.left + rect.width * 0.5
        step(onLeftHalf ? -1 : 1)
      } else {
        step(1)
      }
    }

    const onKey = (event: KeyboardEvent) => {
      if (reduced.matches || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
      event.preventDefault()
      step(event.key === 'ArrowLeft' ? -1 : 1)
    }

    const onWheel = (event: WheelEvent) => {
      if (reduced.matches || drag || trackDrag) return
      // Respond only to clear horizontal trackpad/wheel gestures; never touch vertical page scroll.
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.6 || Math.abs(event.deltaX) < 1.5) return
      event.preventDefault()
      markInteracted()
      velocity = 0
      needsSnap = false
      turnTarget += Math.max(-2.5, Math.min(2.5, event.deltaX * 0.011))
      if (wheelSnapTimer) clearTimeout(wheelSnapTimer)
      wheelSnapTimer = setTimeout(() => {
        wheelSnapTimer = null
        needsSnap = true
        requestDraw()
      }, 140)
      requestDraw()
    }

    const scrubTo = (clientX: number) => {
      if (!trackDrag) return
      const fraction = Math.max(0, Math.min(1, (clientX - trackDrag.left) / Math.max(1, trackDrag.width)))
      turnTarget = trackDrag.cycleBase + fraction * (LEAVES - 1)
      requestDraw()
    }

    const onTrackDown = (event: PointerEvent) => {
      if (reduced.matches || event.button !== 0 || !event.isPrimary || drag || trackDrag) return
      const rect = track.getBoundingClientRect()
      trackDrag = {
        id: event.pointerId,
        cycleBase: Math.floor(Math.round(turnTarget) / LEAVES) * LEAVES,
        left: rect.left,
        width: rect.width
      }
      velocity = 0
      needsSnap = false
      markInteracted()
      track.dataset.scrubbing = ''
      track.setPointerCapture(event.pointerId)
      scrubTo(event.clientX)
    }

    const onTrackMove = (event: PointerEvent) => {
      if (trackDrag?.id !== event.pointerId) return
      scrubTo(event.clientX)
    }

    const onTrackUp = (event: PointerEvent) => {
      if (trackDrag?.id !== event.pointerId) return
      const id = trackDrag.id
      trackDrag = null
      delete track.dataset.scrubbing
      if (track.hasPointerCapture(id)) track.releasePointerCapture(id)
      needsSnap = true
      requestDraw()
    }

    const cancelInteraction = () => {
      const id = drag?.id
      const trackId = trackDrag?.id
      drag = null
      trackDrag = null
      if (wheelSnapTimer) {
        clearTimeout(wheelSnapTimer)
        wheelSnapTimer = null
      }
      velocity = 0
      needsSnap = false
      suppressClick = false
      delete control.dataset.dragging
      delete track.dataset.scrubbing
      if (id !== undefined && control.hasPointerCapture(id)) control.releasePointerCapture(id)
      if (trackId !== undefined && track.hasPointerCapture(trackId)) track.releasePointerCapture(trackId)
      resetPointer()
    }

    const onVisibility = () => {
      if (document.hidden || isSkyPaused()) {
        cancelInteraction()
        stop()
      } else requestDraw()
    }

    const onScroll = () => {
      if (!reduced.matches) requestDraw()
    }

    const onContextLost = (event: Event) => {
      event.preventDefault()
      lost = true
      cancelInteraction()
      stop()
      delete canvas.dataset.ready
      control.hidden = true
      cue.hidden = true
    }

    const resize = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === cue) cueWidth = entry.contentRect.width
        else sizeDirty = true
      }
      requestDraw()
    })
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) requestDraw()
      else {
        cancelInteraction()
        stop()
      }
    })
    const pauseObserver = new MutationObserver(onVisibility)

    resize.observe(canvas)
    resize.observe(cue)
    if (topBoundary) resize.observe(topBoundary)
    if (bottomBoundary) resize.observe(bottomBoundary)
    intersection.observe(canvas)
    pauseObserver.observe(document.documentElement, { attributes: true, attributeFilter: [SKY_PAUSED_ATTRIBUTE] })
    surface.addEventListener('pointermove', onSurfacePointer, { passive: true })
    surface.addEventListener('pointerleave', resetPointer)
    control.addEventListener('pointermove', onControlPointer, { passive: true })
    control.addEventListener('pointerdown', onDown)
    control.addEventListener('pointerup', onUp)
    control.addEventListener('pointercancel', onUp)
    control.addEventListener('lostpointercapture', onUp)
    control.addEventListener('click', onClick)
    control.addEventListener('keydown', onKey)
    control.addEventListener('wheel', onWheel, { passive: false })
    cue.addEventListener('keydown', onKey)
    track.addEventListener('pointerdown', onTrackDown)
    track.addEventListener('pointermove', onTrackMove, { passive: true })
    track.addEventListener('pointerup', onTrackUp)
    track.addEventListener('pointercancel', onTrackUp)
    track.addEventListener('lostpointercapture', onTrackUp)
    for (const button of stepButtons) button.addEventListener('click', onStep)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    reduced.addEventListener('change', cancelInteraction)
    canvas.addEventListener('webglcontextlost', onContextLost)

    return () => {
      stop()
      resize.disconnect()
      intersection.disconnect()
      pauseObserver.disconnect()
      surface.removeEventListener('pointermove', onSurfacePointer)
      surface.removeEventListener('pointerleave', resetPointer)
      control.removeEventListener('pointermove', onControlPointer)
      control.removeEventListener('pointerdown', onDown)
      control.removeEventListener('pointerup', onUp)
      control.removeEventListener('pointercancel', onUp)
      control.removeEventListener('lostpointercapture', onUp)
      control.removeEventListener('click', onClick)
      control.removeEventListener('keydown', onKey)
      control.removeEventListener('wheel', onWheel)
      cue.removeEventListener('keydown', onKey)
      track.removeEventListener('pointerdown', onTrackDown)
      track.removeEventListener('pointermove', onTrackMove)
      track.removeEventListener('pointerup', onTrackUp)
      track.removeEventListener('pointercancel', onTrackUp)
      track.removeEventListener('lostpointercapture', onTrackUp)
      if (wheelSnapTimer) clearTimeout(wheelSnapTimer)
      for (const button of stepButtons) button.removeEventListener('click', onStep)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisibility)
      reduced.removeEventListener('change', cancelInteraction)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [])

  return (
    <>
      <canvas aria-hidden="true" className={className} ref={canvasRef} />
      <button
        aria-label="Turn the folio pages. Drag sideways, tap left or right, or use the left and right arrow keys."
        className="folio-control"
        hidden
        ref={controlRef}
        type="button"
      />
      <div aria-label="Folio pages" className="folio-cue" hidden ref={cueRef} role="group">
        <button aria-label="Previous page" className="folio-cue-arrow" data-step="-1" type="button">
          ‹
        </button>
        <span aria-hidden="true" className="folio-cue-count" ref={sheetLabelRef}>
          01 / {LEAVES}
        </span>
        <button aria-label="Next page" className="folio-cue-arrow" data-step="1" type="button">
          ›
        </button>
        <span aria-hidden="true" className="folio-cue-track" ref={trackRef}>
          <span className="folio-cue-rail">
            <span className="folio-cue-fill" ref={progressFillRef} />
          </span>
        </span>
        <span aria-hidden="true" className="folio-cue-hint">
          Drag to leaf
        </span>
      </div>
    </>
  )
}
