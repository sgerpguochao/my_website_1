import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  radius: number
}

const MAX_DPR = 2
const MIN_PARTICLES = 30
const MAX_PARTICLES = 70
const PARTICLE_AREA_PER_UNIT = 18000
const LINK_DISTANCE = 120
const RESIZE_DEBOUNCE_MS = 150
const PARTICLE_SEED = 20261227

const FALLBACK_PARTICLE_COLOR = 'rgba(8, 145, 178, 0.55)'
const FALLBACK_LINE_COLOR = 'rgba(8, 145, 178, 0.22)'

/** 可复现的伪随机数生成器（mulberry32），保证同一尺寸下主题切换重绘时粒子位置不跳动 */
function createRandom(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function readCssColor(name: string, fallback: string): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return value || fallback
}

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current
      if (!canvas) return

      const { width, height } = canvas.getBoundingClientRect()
      if (width === 0 || height === 0) return

      let ctx: CanvasRenderingContext2D | null = null
      try {
        ctx = canvas.getContext('2d')
      } catch {
        ctx = null
      }
      // Canvas 不可用：直接跳过绘制，由底层 CSS 渐变兜底
      if (!ctx) return

      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const particleColor = readCssColor('--particle-color', FALLBACK_PARTICLE_COLOR)
      const lineColor = readCssColor('--particle-line', FALLBACK_LINE_COLOR)

      const count = Math.min(
        MAX_PARTICLES,
        Math.max(MIN_PARTICLES, Math.round((width * height) / PARTICLE_AREA_PER_UNIT)),
      )
      const random = createRandom(PARTICLE_SEED)
      const particles: Particle[] = Array.from({ length: count }, () => ({
        x: random() * width,
        y: random() * height,
        radius: 1 + random() * 1.4,
      }))

      // 一次性绘制连线与粒子，不启动任何动画循环
      ctx.lineWidth = 1
      ctx.strokeStyle = lineColor
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          if (dx * dx + dy * dy <= LINK_DISTANCE * LINK_DISTANCE) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      ctx.fillStyle = particleColor
      for (const particle of particles) {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    let resizeTimer: number | undefined
    const handleResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(draw, RESIZE_DEBOUNCE_MS)
    }

    draw()
    window.addEventListener('resize', handleResize)

    // 主题切换会修改 <html> 的 class，此时按新主题色重绘一次
    const observer = new MutationObserver(draw)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    return () => {
      window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', handleResize)
      observer.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}

export default ParticleField
