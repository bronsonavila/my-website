'use client'

import { useEffect, useRef } from 'react'

// A small sculpture of document leaves, curved into a shared horizon. Real surfaces,
// not particles: one static mesh, analytic normals and a grazing light. It only renders
// while the pointer settles; there is no perpetual animation or render loop at rest.
const LEAVES = 14
const SEGMENTS = 48

const VERT = `
attribute vec3 a_page;
uniform float u_aspect;
uniform mediump vec2 u_look;
varying vec3 v_normal;
varying vec3 v_position;
varying vec2 v_uv;
varying float v_leaf;

mat3 rotateY(float a) {
  return mat3(cos(a), 0., -sin(a), 0., 1., 0., sin(a), 0., cos(a));
}
mat3 rotateX(float a) {
  return mat3(1., 0., 0., 0., cos(a), sin(a), 0., -sin(a), cos(a));
}

void main() {
  float leaf = a_page.z;
  float x = a_page.x * 2.7;
  float z = a_page.y * .65;
  // Each leaf has the same cylindrical bend. A small fore-edge offset reveals
  // the individual sheets without turning them into an undulating wave.
  vec3 p = vec3(x + leaf * .28, leaf * .95 + .075 * x * x, z);
  vec3 n = normalize(vec3(-.15 * x, 1., 0.));
  mat3 turn = rotateX(.08 + u_look.y * .025) * rotateY(-.52 + u_look.x * .12);
  p = turn * p;
  n = turn * n;
  float depth = 14. - p.z;
  float scale = min(u_aspect * 4., 4.5);
  vec2 projected = p.xy * scale / depth;
  projected.x /= u_aspect;
  // The wide composition sits to the right of the introduction; on a phone,
  // the object is centered in its own reserved space above the text.
  float wide = smoothstep(.85, 1.5, u_aspect);
  projected += vec2(.24 * wide, .12);
  gl_Position = vec4(projected * depth, depth * 1.002 - .2002, depth);
  v_normal = n;
  v_position = p;
  v_uv = a_page.xy;
  v_leaf = leaf;
}
`

const FRAG = `
precision mediump float;
uniform vec2 u_look;
varying vec3 v_normal;
varying vec3 v_position;
varying vec2 v_uv;
varying float v_leaf;

void main() {
  vec3 n = normalize(v_normal) * (gl_FrontFacing ? 1. : -1.);
  vec3 light = normalize(vec3(-3. + u_look.x * 1.8, 4., 3.));
  vec3 eye = normalize(vec3(0., 0., 14.) - v_position);
  float diffuse = max(dot(n, light), 0.);
  float sheen = pow(max(dot(n, normalize(light + eye)), 0.), 42.);
  float edge = smoothstep(.977, .998, max(abs(v_uv.x), abs(v_uv.y)));
  // Restrained ink rules and a single margin, visible only on a second look.
  float rule = 1. - smoothstep(.018, .045, abs(fract((v_uv.y + 1.) * 9.) - .5));
  float inset = (1. - smoothstep(.76, .79, abs(v_uv.x))) * (1. - smoothstep(.8, .83, abs(v_uv.y)));
  float margin = 1. - smoothstep(.004, .014, abs(v_uv.x + .66));
  float ink = max(rule * inset * .12, margin * inset * .2);
  float separation = .75 + .25 * (v_leaf * .5 + .5);
  vec3 paper = vec3(.65, .63, .57);
  vec3 color = paper * (.19 + .64 * diffuse) * separation * (1. - ink);
  color += vec3(.24, .22, .17) * sheen;
  color = mix(color, vec3(.76, .73, .65) * (.35 + .5 * diffuse), edge * .65);
  gl_FragColor = vec4(color, 1.);
}
`

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader
  gl.deleteShader(shader)
  return null
}

export function Folio({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' })
    if (!gl) return

    const vertex = compile(gl, gl.VERTEX_SHADER, VERT)
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAG)
    const program = gl.createProgram()
    if (!vertex || !fragment || !program) {
      if (vertex) gl.deleteShader(vertex)
      if (fragment) gl.deleteShader(fragment)
      if (program) gl.deleteProgram(program)
      return
    }
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    gl.deleteShader(vertex)
    gl.deleteShader(fragment)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      return
    }

    const vertices: number[] = []
    for (let leaf = 0; leaf < LEAVES; leaf++) {
      const y = (leaf / (LEAVES - 1)) * 2 - 1
      for (let segment = 0; segment < SEGMENTS; segment++) {
        const x0 = (segment / SEGMENTS) * 2 - 1
        const x1 = ((segment + 1) / SEGMENTS) * 2 - 1
        vertices.push(x0, -1, y, x1, 1, y, x1, -1, y, x0, -1, y, x0, 1, y, x1, 1, y)
      }
    }
    const buffer = gl.createBuffer()
    if (!buffer) {
      gl.deleteProgram(program)
      return
    }
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW)
    const attribute = gl.getAttribLocation(program, 'a_page')
    gl.enableVertexAttribArray(attribute)
    gl.vertexAttribPointer(attribute, 3, gl.FLOAT, false, 0, 0)
    gl.enable(gl.DEPTH_TEST)
    gl.clearColor(0, 0, 0, 0)
    const aspect = gl.getUniformLocation(program, 'u_aspect')
    const lookUniform = gl.getUniformLocation(program, 'u_look')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const target = { x: 0, y: 0 }
    const look = { x: 0, y: 0 }
    let visible = false
    let lost = false
    let frame = 0
    let previous = 0
    let sizeDirty = true

    function stop() {
      cancelAnimationFrame(frame)
      frame = 0
      previous = 0
    }

    function requestDraw() {
      if (!frame && visible && !document.hidden && !lost) frame = requestAnimationFrame(draw)
    }

    function draw(now: number) {
      frame = 0
      if (!visible || document.hidden || lost) return
      if (sizeDirty) {
        const { width, height } = canvas!.getBoundingClientRect()
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        canvas!.width = Math.max(1, Math.round(width * dpr))
        canvas!.height = Math.max(1, Math.round(height * dpr))
        gl!.viewport(0, 0, canvas!.width, canvas!.height)
        gl!.uniform1f(aspect, width / Math.max(1, height))
        sizeDirty = false
      }
      const ease = 1 - Math.exp(-Math.min(previous ? now - previous : 16, 64) / 150)
      previous = now
      look.x = reduced.matches ? 0 : look.x + (target.x - look.x) * ease
      look.y = reduced.matches ? 0 : look.y + (target.y - look.y) * ease
      gl!.uniform2f(lookUniform, look.x, look.y)
      gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT)
      gl!.drawArrays(gl!.TRIANGLES, 0, vertices.length / 3)
      canvas!.dataset.ready = ''
      if (!reduced.matches && Math.abs(target.x - look.x) + Math.abs(target.y - look.y) > 0.001) requestDraw()
      else previous = 0
    }

    function onPointer(event: PointerEvent) {
      if (reduced.matches || !fine.matches) return
      const rect = canvas!.getBoundingClientRect()
      target.x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1))
      target.y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1))
      requestDraw()
    }

    function reset() {
      target.x = target.y = 0
      requestDraw()
    }

    function visibility() {
      if (document.hidden) stop()
      else requestDraw()
    }

    function contextLost(event: Event) {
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
    const surface = canvas.parentElement!
    resize.observe(canvas)
    intersection.observe(canvas)
    surface.addEventListener('pointermove', onPointer, { passive: true })
    surface.addEventListener('pointerleave', reset)
    document.addEventListener('visibilitychange', visibility)
    reduced.addEventListener('change', reset)
    canvas.addEventListener('webglcontextlost', contextLost)

    return () => {
      stop()
      resize.disconnect()
      intersection.disconnect()
      surface.removeEventListener('pointermove', onPointer)
      surface.removeEventListener('pointerleave', reset)
      document.removeEventListener('visibilitychange', visibility)
      reduced.removeEventListener('change', reset)
      canvas.removeEventListener('webglcontextlost', contextLost)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [])

  return <canvas aria-hidden="true" className={className} ref={canvasRef} />
}
