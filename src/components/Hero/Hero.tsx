import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile'
import ParticleField from './ParticleField'

const CTA_HINT_DURATION_MS = 3000

function Hero() {
  const [showHint, setShowHint] = useState(false)
  const hintTimerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => {
      window.clearTimeout(hintTimerRef.current)
    }
  }, [])

  const handleCtaClick = () => {
    // 重复点击先清除上一次定时器，保证始终只有一条提示并重新计时
    window.clearTimeout(hintTimerRef.current)
    setShowHint(true)
    hintTimerRef.current = window.setTimeout(() => {
      setShowHint(false)
    }, CTA_HINT_DURATION_MS)
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-16 text-center supports-[height:100dvh]:min-h-dvh"
    >
      {/* 背景层 1：CSS 渐变底 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-br from-[var(--hero-from)] via-[var(--hero-via)] to-[var(--hero-to)]"
      />
      {/* 背景层 2：主题光晕 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_15%_10%,var(--hero-glow-a),transparent_60%),radial-gradient(ellipse_70%_60%_at_85%_90%,var(--hero-glow-b),transparent_60%)]"
      />
      {/* 背景层 3：Canvas 静态粒子 */}
      <ParticleField />
      {/* 背景层 4：遮罩 scrim，保证文本对比度 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,var(--hero-scrim),transparent_100%)]"
      />

      {/* 内容层 */}
      <div className="relative z-10 flex max-w-3xl flex-col items-center gap-6">
        <h1 className="text-4xl font-bold tracking-tight break-words text-slate-900 sm:text-6xl lg:text-7xl dark:text-slate-100">
          {profile.name}
        </h1>
        <p className="text-xl font-medium break-words text-cyan-800 sm:text-2xl dark:text-cyan-300">
          {profile.title}
        </p>
        <p className="text-base break-words text-slate-700 sm:text-lg dark:text-slate-300">
          {profile.tagline}
        </p>

        <div className="mt-2 flex flex-col items-center">
          <button
            type="button"
            onClick={handleCtaClick}
            className="rounded-lg bg-cyan-700 px-6 py-3 font-medium text-white hover:bg-cyan-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"
          >
            {profile.ctaLabel}
          </button>
          {/* 固定高度区域：提示出现/消失不引起布局跳动 */}
          <p
            role="status"
            aria-live="polite"
            className="min-h-6 pt-2 text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            {showHint ? profile.ctaHint : ''}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
