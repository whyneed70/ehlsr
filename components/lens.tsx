'use client'

// 커서 렌즈 효과: 이미지와 배경에만 적용 (글자는 건드리지 않음).
// premotio 히어로의 bend 렌즈 값: reach 45px, smear 18px, split 12px, 커서 속도 보정 .35
// 커서가 지나간 자리에 짧은 꼬리가 남고, 그 자리의 이미지가 밀리며 빨강·하늘색으로 갈라졌다가 돌아옴.
import { useEffect, useRef, useState } from 'react'

const BEND = { reach: 45, smear: 18, split: 12 }
const EASE = 0.35 // 커서 속도 보정
const BACK = 0.18 // 한 프레임(60fps)마다 꼬리가 사라지는 비율
const MAX_PTS = 24
const SPEED_FULL = 1200 // px/s, 이 속도 이상이면 효과 최대

type Pt = { x: number; y: number; ux: number; uy: number; k: number }
const trail: Pt[] = []
const P = { x: 0, y: 0, vx: 0, vy: 0, lx: NaN, ly: NaN, on: false }
const lenses = new Set<Lens>()
let raf = 0
let lastT = 0
let idleFrames = 0

const canRun = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

function kick() {
  if (!raf) {
    lastT = performance.now()
    raf = requestAnimationFrame(tick)
  }
}

function tick(now: number) {
  const dt = Math.min(0.1, (now - lastT) / 1000) || 1 / 60
  lastT = now
  const rvx = Number.isNaN(P.lx) ? 0 : (P.x - P.lx) / dt
  const rvy = Number.isNaN(P.ly) ? 0 : (P.y - P.ly) / dt
  P.lx = P.x
  P.ly = P.y
  P.vx += (rvx - P.vx) * EASE
  P.vy += (rvy - P.vy) * EASE
  const sp = Math.hypot(P.vx, P.vy)
  const power = P.on ? Math.min(1, sp / SPEED_FULL) : 0
  // 꼬리 줄이기 (프레임 속도와 무관하게 같은 빠르기)
  const decay = Math.pow(1 - BACK, dt * 60)
  for (const p of trail) p.k *= decay
  while (trail.length && trail[0].k < 0.01) trail.shift()
  if (power > 0.02) {
    trail.push({ x: P.x, y: P.y, ux: P.vx / sp, uy: P.vy / sp, k: power })
    if (trail.length > MAX_PTS) trail.shift()
  }
  for (const l of lenses) l.draw()
  idleFrames = trail.length ? 0 : idleFrames + 1
  raf = idleFrames > 2 ? 0 : requestAnimationFrame(tick)
}

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return
      P.x = e.clientX
      P.y = e.clientY
      if (!P.on) {
        P.lx = P.x
        P.ly = P.y
      }
      P.on = true
      if (lenses.size) kick()
    },
    { passive: true },
  )
  document.addEventListener('pointerleave', () => (P.on = false))
  window.addEventListener('scroll', () => lenses.size && kick(), { passive: true })
}

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`
const FRAG = `precision highp float;
uniform sampler2D tex;
uniform vec2 size;      // 캔버스 CSS px
uniform float dpr;
uniform vec4 map;       // 이미지가 놓인 위치/크기 (x, y, w, h) CSS px
uniform vec4 pts[${MAX_PTS}]; // x, y, ux*k, uy*k
uniform int count;
uniform vec3 bend;      // reach, smear, split
vec4 at(vec2 p){
  vec2 uv=(p-map.xy)/map.zw;
  if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.) return vec4(0.);
  return texture2D(tex,uv);
}
void main(){
  vec2 p=vec2(gl_FragCoord.x, size.y*dpr-gl_FragCoord.y)/dpr;
  vec2 d=vec2(0.);
  for(int i=0;i<${MAX_PTS};i++){
    if(i>=count) break;
    float t=max(0.,1.-distance(p,pts[i].xy)/bend.x);
    d+=pts[i].zw*t*t*(3.-2.*t);
  }
  float m=length(d);
  if(m>1.) d/=m;
  vec2 q=p-d*bend.y;
  vec2 s=d*bend.z*.5;
  vec4 r=at(q+s);
  vec4 g=at(q);
  vec4 b=at(q-s);
  gl_FragColor=vec4(r.r,g.g,b.b,max(max(r.a,g.a),b.a));
}`

class Lens {
  gl: WebGLRenderingContext
  prog: WebGLProgram
  u: Record<string, WebGLUniformLocation | null> = {}
  canvas: HTMLCanvasElement
  img: HTMLImageElement
  fit: 'cover' | 'fill'
  visible = true
  dirty = true
  buf = new Float32Array(MAX_PTS * 4)
  ro: ResizeObserver
  io: IntersectionObserver
  constructor(canvas: HTMLCanvasElement, img: HTMLImageElement, fit: 'cover' | 'fill') {
    this.canvas = canvas
    this.img = img
    this.fit = fit
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false })
    if (!gl) throw new Error('no webgl')
    this.gl = gl
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader')
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)
    this.prog = prog
    for (const n of ['tex', 'size', 'dpr', 'map', 'pts', 'count', 'bend']) this.u[n] = gl.getUniformLocation(prog, n)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const a = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(a)
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.uniform1i(this.u.tex, 0)
    gl.uniform3f(this.u.bend, BEND.reach, BEND.smear, BEND.split)
    this.ro = new ResizeObserver(() => {
      this.dirty = true
      this.draw(true)
    })
    this.ro.observe(canvas)
    this.io = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting))
    this.io.observe(canvas)
  }
  resize() {
    const r = this.canvas.getBoundingClientRect()
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const w = this.canvas.offsetWidth || r.width
    const h = this.canvas.offsetHeight || r.height
    this.canvas.width = Math.max(1, Math.round(w * dpr))
    this.canvas.height = Math.max(1, Math.round(h * dpr))
    const gl = this.gl
    gl.viewport(0, 0, this.canvas.width, this.canvas.height)
    gl.uniform2f(this.u.size, w, h)
    gl.uniform1f(this.u.dpr, this.canvas.width / w)
    const iw = this.img.naturalWidth
    const ih = this.img.naturalHeight
    if (this.fit === 'cover') {
      const s = Math.max(w / iw, h / ih)
      gl.uniform4f(this.u.map, (w - iw * s) / 2, (h - ih * s) / 2, iw * s, ih * s)
    } else gl.uniform4f(this.u.map, 0, 0, w, h)
    this.dirty = false
  }
  draw(force = false) {
    if (!this.visible && !force) return
    if (this.dirty) this.resize()
    const r = this.canvas.getBoundingClientRect()
    // 화면 좌표의 꼬리를 캔버스 좌표로 (rotate/translate 없는 요소 기준, 크기 비율 보정)
    const sx = this.canvas.offsetWidth ? r.width / this.canvas.offsetWidth : 1
    const sy = this.canvas.offsetHeight ? r.height / this.canvas.offsetHeight : 1
    let n = 0
    for (const p of trail) {
      const x = (p.x - r.left) / sx
      const y = (p.y - r.top) / sy
      if (x < -BEND.reach || y < -BEND.reach || x > r.width / sx + BEND.reach || y > r.height / sy + BEND.reach) continue
      this.buf.set([x, y, p.ux * p.k, p.uy * p.k], n * 4)
      n++
    }
    const gl = this.gl
    gl.uniform4fv(this.u.pts, this.buf)
    gl.uniform1i(this.u.count, n)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }
  destroy() {
    this.ro.disconnect()
    this.io.disconnect()
    lenses.delete(this)
    this.gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}

/** 이미지 하나. 데스크톱(마우스)에서는 같은 자리에 WebGL 캔버스를 겹쳐 렌즈 효과를 그림. */
export function LensImage({ src, className = '', alt = '', fit = 'fill', ratio }: { src: string; className?: string; alt?: string; fit?: 'cover' | 'fill'; ratio?: number }) {
  const img = useRef<HTMLImageElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)
  // 서버 화면과 첫 화면을 같게 두고, 브라우저에서 확인한 뒤 켬
  const [use, setUse] = useState(false)
  useEffect(() => setUse(canRun()), [])

  useEffect(() => {
    if (!use) return
    const el = img.current!
    let lens: Lens | null = null
    let cancelled = false
    const start = () => {
      if (cancelled || !canvas.current) return
      try {
        lens = new Lens(canvas.current, el, fit)
        lenses.add(lens)
        lens.draw(true)
        setReady(true)
      } catch {
        setReady(false)
      }
    }
    if (el.complete && el.naturalWidth) start()
    else el.addEventListener('load', start, { once: true })
    return () => {
      cancelled = true
      lens?.destroy()
    }
  }, [use, fit])

  return (
    <>
      <img ref={img} src={src} alt={alt} className={`lens-src ${className} ${ready ? 'is-covered' : ''}`} decoding="async" />
      {use && <canvas ref={canvas} aria-hidden="true" className={`lens-canvas ${className} ${ready ? 'is-ready' : ''}`} style={ratio ? { aspectRatio: String(ratio), height: 'auto' } : undefined} />}
    </>
  )
}
