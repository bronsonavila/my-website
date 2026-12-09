'use client'

import { useEffect, useRef } from 'react'

// A night swell drawn as points: a fixed world grid displaced by a few travelling waves, lit by a
// low light on the horizon so a path of brighter points shimmers toward the viewer. Plain WebGL,
// no library. It pauses off screen and in background tabs and draws one still frame for reduced motion.

const COLS = 320
const ROWS = 170
const NEAR = 1.2
const FAR = 60

const VERT = `
attribute vec2 a_grid;
uniform float u_time;
uniform float u_aspect;
uniform float u_dpr;
uniform vec2 u_look;
varying float v_alpha;

// Each wave: direction (xy), frequency, speed; amplitudes below.
const vec4 W1 = vec4(0.94, 0.34, 0.38, 0.55);
const vec4 W2 = vec4(-0.52, 0.85, 0.71, 0.80);
const vec4 W3 = vec4(0.25, 0.97, 1.37, 1.15);
const vec4 W4 = vec4(-0.88, 0.47, 2.30, 1.60);

void wave(vec4 w, float amp, vec2 p, inout float h, inout vec2 d) {
  float k = w.z;
  float ph = dot(w.xy, p) * k + u_time * w.w;
  h += amp * sin(ph);
  d += amp * k * cos(ph) * w.xy;
}

void main() {
  // Rows are spaced logarithmically in depth so they land evenly on screen.
  float z = ${NEAR.toFixed(1)} * pow(${(FAR / NEAR).toFixed(1)}, a_grid.y);
  // Alternate rows shift half a column so the columns do not read as converging lines.
  float x = (a_grid.x + mod(floor(a_grid.y * ${ROWS - 1}.0 + 0.5), 2.0) * ${(1 / (COLS - 1)).toFixed(6)}) * 26.0;
  vec2 p = vec2(x, z);

  float h = 0.0;
  vec2 d = vec2(0.0);
  wave(W1, 0.42, p, h, d);
  wave(W2, 0.2, p, h, d);
  wave(W3, 0.07, p, h, d);
  wave(W4, 0.03, p, h, d);

  vec3 n = normalize(vec3(-d.x, 1.0, -d.y));

  // Camera: a little above the water, tilted down, steered gently by the pointer.
  vec3 cam = vec3(u_look.x * 0.6, 1.55 + u_look.y * 0.12, 0.0);
  vec3 wp = vec3(x, h, z) - cam;
  float yaw = u_look.x * 0.05;
  float pitch = -0.1 + u_look.y * 0.02;
  wp.xz = mat2(cos(yaw), -sin(yaw), sin(yaw), cos(yaw)) * wp.xz;
  wp.yz = mat2(cos(pitch), sin(pitch), -sin(pitch), cos(pitch)) * wp.yz;

  float f = 1.0 / tan(radians(24.0));
  gl_Position = vec4(wp.x * f / u_aspect, wp.y * f, wp.z * 1.0001 - 0.2, wp.z);

  // Light low on the horizon, straight ahead; the reflection makes a glinting path.
  vec3 toLight = normalize(vec3(0.0, 0.11, 1.0));
  vec3 r = reflect(-toLight, n);
  float glint = pow(max(dot(r, normalize(cam - vec3(x, h, z))), 0.0), 7.0);
  float shade = 0.5 + 0.5 * dot(n, normalize(vec3(0.3, 1.0, 0.6)));

  float depth = a_grid.y;
  float fog = smoothstep(1.0, 0.45, depth) * 0.85 + 0.15 * smoothstep(1.0, 0.8, depth);
  float nearFade = smoothstep(0.02, 0.3, depth);
  float edge = smoothstep(1.0, 0.7, abs(a_grid.x));

  v_alpha = (0.14 + 0.34 * shade) * fog * nearFade * edge + 1.5 * glint * edge * fog * smoothstep(0.0, 0.2, depth);
  gl_PointSize = clamp(6.5 / wp.z, 1.0, 3.6) * (1.0 + 0.9 * glint * fog) * u_dpr;
}
`

const FRAG = `
precision mediump float;
uniform vec3 u_color;
varying float v_alpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float m = smoothstep(0.5, 0.2, length(c));
  gl_FragColor = vec4(u_color, 1.0) * (m * min(v_alpha, 1.0));
}
`

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)

  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)

  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
}

export function Swell({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas?.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true })

    if (!canvas || !gl) return

    const vs = compile(gl, gl.VERTEX_SHADER, VERT)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
    const program = gl.createProgram()

    if (!vs || !fs || !program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)

    const grid = new Float32Array(COLS * ROWS * 2)

    for (let row = 0, i = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        grid[i++] = (col / (COLS - 1)) * 2 - 1
        grid[i++] = row / (ROWS - 1)
      }
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, grid, gl.STATIC_DRAW)
    const aGrid = gl.getAttribLocation(program, 'a_grid')
    gl.enableVertexAttribArray(aGrid)
    gl.vertexAttribPointer(aGrid, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(program, 'u_time')
    const uAspect = gl.getUniformLocation(program, 'u_aspect')
    const uDpr = gl.getUniformLocation(program, 'u_dpr')
    const uLook = gl.getUniformLocation(program, 'u_look')
    gl.uniform3f(gl.getUniformLocation(program, 'u_color'), 0.93, 0.91, 0.87)

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.clearColor(0, 0, 0, 0)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const target = { x: 0, y: 0 }
    const look = { x: 0, y: 0 }
    let visible = true
    let frame = 0
    let start = 0
    let shown = false

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = canvas!.getBoundingClientRect()

      canvas!.width = Math.max(1, Math.round(width * dpr))
      canvas!.height = Math.max(1, Math.round(height * dpr))
      gl!.viewport(0, 0, canvas!.width, canvas!.height)
      gl!.uniform1f(uAspect, width / Math.max(height, 1))
      gl!.uniform1f(uDpr, dpr)
    }

    function draw(seconds: number) {
      look.x += (target.x - look.x) * 0.035
      look.y += (target.y - look.y) * 0.035
      gl!.uniform1f(uTime, seconds)
      gl!.uniform2f(uLook, look.x, look.y)
      gl!.clear(gl!.COLOR_BUFFER_BIT)
      gl!.drawArrays(gl!.POINTS, 0, COLS * ROWS)

      if (!shown) {
        shown = true
        canvas!.dataset.ready = ''
      }
    }

    function tick(now: number) {
      if (!start) start = now
      draw(12 + (now - start) / 1000)
      frame = visible && !document.hidden && !reduced.matches ? requestAnimationFrame(tick) : 0
    }

    function play() {
      if (reduced.matches) draw(12)
      else if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick)
    }

    function onPointer(event: PointerEvent) {
      if (!fine.matches) return
      target.x = (event.clientX / window.innerWidth) * 2 - 1
      target.y = (event.clientY / window.innerHeight) * 2 - 1
    }

    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (reduced.matches || !frame) draw(12 + (start ? (performance.now() - start) / 1000 : 0))
    })
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      play()
    })

    resize()
    resizeObserver.observe(canvas)
    intersection.observe(canvas)
    document.addEventListener('visibilitychange', play)
    reduced.addEventListener('change', play)
    window.addEventListener('pointermove', onPointer, { passive: true })
    play()

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersection.disconnect()
      document.removeEventListener('visibilitychange', play)
      reduced.removeEventListener('change', play)
      window.removeEventListener('pointermove', onPointer)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [])

  return <canvas aria-hidden="true" className={className} ref={canvasRef} />
}
