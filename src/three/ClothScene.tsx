// Signature moment: the hero's swatch tags drawn as hanging cloth that sways with scroll speed.
// Lazy chunk. Lays itself over the DOM tags it replaces, using their measured positions.
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { Colourway } from '../theme/colourways'
import type { TagSpec } from '../components/HangingTags'
import { clothFrag, clothVert } from './clothShader'

const PAD = 32 // canvas bleeds past the group so swaying cloth never clips
type Rect = { x: number; y: number; w: number; h: number }

const cssVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim()

function useLace() {
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  useEffect(() => {
    const i = new Image()
    i.onload = () => setImg(i)
    i.src = '/lace.svg'
  }, [])
  return img
}

/** Tone fill + lace pattern, as the DOM placeholder draws it. */
function baseCanvas(
  r: Rect,
  tone: string,
  laceInk: string,
  lace: HTMLImageElement | null,
  s: number,
) {
  const c = document.createElement('canvas')
  c.width = r.w * s
  c.height = r.h * s
  const g = c.getContext('2d')!
  g.fillStyle = tone
  g.fillRect(0, 0, c.width, c.height)
  if (lace) {
    const tile = document.createElement('canvas')
    tile.width = tile.height = 64 * s
    const t = tile.getContext('2d')!
    t.drawImage(lace, 0, 0, tile.width, tile.height)
    t.globalCompositeOperation = 'source-in'
    t.fillStyle = laceInk
    t.fillRect(0, 0, tile.width, tile.height)
    g.globalAlpha = 0.3
    g.fillStyle = g.createPattern(tile, 'repeat')!
    g.fillRect(0, 0, c.width, c.height)
    g.globalAlpha = 1
  }
  return c
}

/** Paper label + eyelet on a transparent layer, matching the DOM figcaption. */
function labelCanvas(r: Rect, text: string, paper: string, ink: string, ground: string, s: number) {
  const c = document.createElement('canvas')
  c.width = r.w * s
  c.height = r.h * s
  const g = c.getContext('2d')!
  g.scale(s, s)

  g.font = "600 13px 'Hanken Grotesk', system-ui, sans-serif"
  const inset = 10
  const maxW = r.w - inset * 2 - 20
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word
    if (g.measureText(next).width > maxW && line) {
      lines.push(line)
      line = word
    } else line = next
  }
  if (line) lines.push(line)
  const boxH = lines.length * 18 + 16
  g.fillStyle = paper
  g.beginPath()
  g.roundRect(inset, r.h - inset - boxH, r.w - inset * 2, boxH, 2)
  g.fill()
  g.fillStyle = ink
  g.textBaseline = 'top'
  lines.forEach((l, i) => g.fillText(l, inset + 10, r.h - inset - boxH + 9 + i * 18))

  g.beginPath()
  g.arc(r.w / 2, 19, 6, 0, Math.PI * 2)
  g.fillStyle = ground
  g.fill()
  g.lineWidth = 2
  g.strokeStyle = paper
  g.stroke()
  return c
}

function Tag({
  spec,
  rect,
  colourway,
  lace,
  index,
  swayRef,
  active,
}: {
  spec: TagSpec
  rect: Rect
  colourway: Colourway
  lace: HTMLImageElement | null
  index: number
  swayRef: RefObject<number>
  active: boolean
}) {
  const dpr = Math.min(window.devicePixelRatio, 2)

  const video = useMemo(() => {
    if (!spec.reel) return null
    const v = document.createElement('video')
    Object.assign(v, { muted: true, loop: true, playsInline: true, crossOrigin: 'anonymous' })
    v.src = spec.reel.mp4
    return v
  }, [spec.reel])

  const textures = useMemo(() => {
    void colourway // tokens are read from the live <html data-colourway>
    const tone = cssVar(`--cw-${spec.tone}`)
    const laceInk = spec.tone === 'ink' ? cssVar('--cw-lace') : cssVar('--cw-ink')
    const base = video
      ? new THREE.VideoTexture(video)
      : new THREE.CanvasTexture(baseCanvas(rect, tone, laceInk, lace, dpr))
    const label = new THREE.CanvasTexture(
      labelCanvas(
        rect,
        spec.reel?.title ?? spec.label,
        cssVar('--cw-paper'),
        cssVar('--cw-ink'),
        cssVar('--cw-ground'),
        dpr,
      ),
    )
    return { base, label }
  }, [colourway, rect, lace, spec, video, dpr])

  useEffect(
    () => () => {
      textures.base.dispose()
      textures.label.dispose()
    },
    [textures],
  )

  useEffect(() => {
    if (!video) return
    if (active) video.play().catch(() => {})
    else video.pause()
  }, [active, video])

  useEffect(() => () => video?.removeAttribute('src'), [video])

  const uniforms = useMemo(
    () => ({
      uBase: { value: textures.base },
      uLabel: { value: textures.label },
      uTime: { value: 0 },
      uSway: { value: 0 },
      uSeed: { value: index * 1.7 },
      uSize: { value: new THREE.Vector2(rect.w, rect.h) },
    }),
    [textures, index, rect],
  )

  const material = useRef<THREE.ShaderMaterial>(null)
  useFrame((state) => {
    const u = material.current?.uniforms
    if (!u) return
    u.uTime!.value = state.clock.elapsedTime
    u.uSway!.value = swayRef.current ?? 0
  })

  const { size } = useThree()
  // Pin = top-centre of the DOM panel, in an orthographic, pixel-unit, y-up frame.
  const pinX = rect.x + rect.w / 2 - size.width / 2
  const pinY = size.height / 2 - rect.y

  return (
    <group position={[pinX, pinY, 0]} rotation={[0, 0, THREE.MathUtils.degToRad(-spec.tilt)]}>
      <mesh position={[0, 20, -1]}>
        <planeGeometry args={[1, 40]} />
        <meshBasicMaterial color={cssVar('--cw-paper')} transparent opacity={0.7} />
      </mesh>
      <mesh position={[0, -rect.h / 2, 0]}>
        <planeGeometry args={[rect.w, rect.h, 24, 40]} />
        <shaderMaterial
          ref={material}
          vertexShader={clothVert}
          fragmentShader={clothFrag}
          uniforms={uniforms}
          transparent
        />
      </mesh>
    </group>
  )
}

function Rig({ onReady, swayRef }: { onReady: () => void; swayRef: RefObject<number> }) {
  const last = useRef<number | null>(null)
  const ready = useRef(false)
  useFrame(() => {
    const y = window.scrollY
    const v = last.current === null ? 0 : y - last.current
    last.current = y
    const target = THREE.MathUtils.clamp(v * 0.025, -1, 1)
    swayRef.current = (swayRef.current ?? 0) + (target - (swayRef.current ?? 0)) * 0.06
    if (!ready.current) {
      ready.current = true
      onReady()
    }
  })
  return null
}

type Props = {
  container: RefObject<HTMLDivElement | null>
  tags: TagSpec[]
  colourway: Colourway
  onReady: () => void
  onLost: () => void
}

export default function ClothScene({ container, tags, colourway, onReady, onLost }: Props) {
  const [rects, setRects] = useState<Rect[]>([])
  const [active, setActive] = useState(true)
  const swayRef = useRef(0)
  const lace = useLace()

  useEffect(() => {
    const el = container.current
    if (!el) return
    const measure = () => {
      const figs = el.querySelectorAll<HTMLElement>('figure.swatch')
      setRects(
        Array.from(figs, (f) => {
          const panel = f.querySelector('div')!
          return {
            x: f.offsetLeft + PAD,
            y: f.offsetTop + PAD,
            w: f.offsetWidth,
            h: panel.offsetHeight,
          }
        }),
      )
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => setActive(Boolean(e?.isIntersecting)))
    io.observe(el)
    return () => {
      ro.disconnect()
      io.disconnect()
    }
  }, [container])

  if (rects.length !== tags.length) return null

  return (
    <Canvas
      aria-hidden
      orthographic
      linear
      flat
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ zoom: 1, position: [0, 0, 500], near: 1, far: 1000 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      onCreated={({ gl }) =>
        gl.domElement.addEventListener('webglcontextlost', onLost, { once: true })
      }
      style={{
        position: 'absolute',
        top: -PAD,
        left: -PAD,
        width: `calc(100% + ${PAD * 2}px)`,
        height: `calc(100% + ${PAD * 2}px)`,
        pointerEvents: 'none',
      }}
    >
      <Rig onReady={onReady} swayRef={swayRef} />
      {tags.map((t, i) => (
        <Tag
          key={t.label}
          spec={t}
          rect={rects[i]!}
          colourway={colourway}
          lace={lace}
          index={i}
          swayRef={swayRef}
          active={active}
        />
      ))}
    </Canvas>
  )
}
