import { useEffect, useRef } from 'react'

const PARTICLE_COUNT_DESKTOP = 36
const PARTICLE_COUNT_MOBILE = 16

export default function AmbientBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf
    let particles = []
    let w = 0
    let h = 0
    let tick = 0
    let running = true

    const isMobile = () => window.matchMedia('(max-width: 767px)').matches

    const resize = () => {
      // Cap DPR harder on mobile — 1x is plenty for soft ambient particles
      // and avoids pushing 3-4x the pixels through the canvas on high-DPR phones.
      const cap = isMobile() ? 1 : 1.5
      const dpr = Math.min(window.devicePixelRatio || 1, cap)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const init = () => {
      const count = isMobile() ? PARTICLE_COUNT_MOBILE : PARTICLE_COUNT_DESKTOP
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.2 + 0.3,
        vy: Math.random() * 0.22 + 0.05,
        vx: (Math.random() - 0.5) * 0.08,
        o: Math.random() * 0.5 + 0.15,
        glow: Math.random() > 0.6,
      }))
    }

    const draw = () => {
      if (!running) return
      tick += 0.008
      ctx.clearRect(0, 0, w, h)
      particles.forEach((p) => {
        p.y -= p.vy
        p.x += p.vx + Math.sin(tick + p.x * 0.01) * 0.02
        if (p.y < -10) {
          p.y = h + 10
          p.x = Math.random() * w
        }
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10

        if (p.glow) {
          const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4)
          grd.addColorStop(0, `rgba(255, 0, 51, ${p.o * 0.8})`)
          grd.addColorStop(1, 'rgba(255, 0, 51, 0)')
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2)
          ctx.fillStyle = grd
          ctx.fill()
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, ${p.glow ? 20 : 40}, ${p.glow ? 60 : 80}, ${p.o})`
        ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }

    resize()
    init()
    draw()

    const onResize = () => {
      resize()
      init()
    }
    // Pause the rAF loop entirely when the tab is backgrounded — no point
    // burning battery/CPU on an invisible canvas, and it removes a source
    // of jank when the tab regains focus with a huge backlog of frames.
    const onVisibility = () => {
      running = !document.hidden
      if (running) {
        raf = requestAnimationFrame(draw)
      } else {
        cancelAnimationFrame(raf)
      }
    }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="fixed inset-0 -z-30 overflow-hidden bg-[#000000]" aria-hidden="true">
      {/* Layer 0 — pure OLED void */}
      <div className="absolute inset-0 bg-[#000000]" />

      {/* Layer 1 — deep crimson horizon wash from below (studio floor light) */}
      <div className="absolute inset-x-0 bottom-0 h-[65vh] bg-[radial-gradient(ellipse_120%_80%_at_50%_100%,rgba(196,0,43,0.22)_0%,rgba(110,0,24,0.08)_35%,transparent_70%)]" />

      {/* Layer 2 — top-center spotlight cone */}
      <div className="absolute inset-x-0 top-0 h-[55vh] bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(255,0,51,0.14)_0%,rgba(255,0,51,0.04)_30%,transparent_65%)]" />

      {/* Layer 3 — anamorphic horizontal lens flare (signature cinematic streak) */}
      <div className="anim-amb-flare-thin gpu-anim absolute left-[-10%] top-[28%] h-[3px] w-[120%] bg-flare-streak blur-[2px]" />
      <div className="anim-amb-flare-wide gpu-anim absolute left-[-5%] top-[28.5%] h-[8px] w-[110%] bg-flare-streak blur-[12px]" />

      {/* Layer 4 — ultra-faint perspective floor grid (barely visible; hidden
          on mobile since it contributes almost nothing visually but still
          costs a full 3D transform layer) */}
      <div
        className="absolute inset-x-0 bottom-0 hidden h-[48vh] bg-grid-lines bg-grid opacity-[0.018] sm:block"
        style={{
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 75%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 75%)',
          transform: 'perspective(600px) rotateX(62deg)',
          transformOrigin: 'bottom',
        }}
      />

      {/* Layer 5 — reflective studio floor */}
      <div className="absolute inset-x-0 bottom-0 h-[28vh] bg-floor-reflect opacity-80" />
      <div className="anim-amb-floor-glow gpu-anim absolute inset-x-[10%] bottom-0 h-[18vh] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(255,0,51,0.25)_0%,transparent_70%)] amb-blur-100 blur-[30px]" />

      {/* Layer 6 — cinematic light beams (slow drift) */}
      <div className="anim-amb-beam-left gpu-anim absolute left-[5%] top-[-5%] h-[150%] w-[220px] origin-top rotate-[12deg] bg-gradient-to-b from-[rgba(255,0,51,0.22)] via-[rgba(196,0,43,0.04)] to-transparent amb-blur-110 blur-[55px]" />
      <div className="anim-amb-beam-right gpu-anim absolute right-[8%] top-[-5%] h-[150%] w-[180px] origin-top -rotate-[8deg] bg-gradient-to-b from-[rgba(255,0,51,0.18)] via-[rgba(196,0,43,0.03)] to-transparent amb-blur-100 blur-[50px]" />

      {/* Layer 7 — large ambient depth orbs */}
      <div className="anim-amb-orb-left gpu-anim absolute -left-[10%] top-[5%] h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle,rgba(255,0,51,0.18)_0%,transparent_70%)] amb-blur-120 blur-[120px]" />
      <div className="anim-amb-orb-right gpu-anim absolute -right-[8%] top-[25%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,0,51,0.15)_0%,transparent_70%)] amb-blur-110 blur-[110px]" />
      <div className="anim-amb-orb-bottom gpu-anim absolute left-[20%] bottom-[5%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(196,0,43,0.12)_0%,transparent_70%)] amb-blur-100 blur-[100px]" />

      {/* Layer 8 — hot neon accent points */}
      <div className="anim-amb-hot-left gpu-anim absolute left-[3%] top-[12%] h-[280px] w-[280px] rounded-full bg-[rgba(255,0,51,0.45)] amb-blur-100 blur-[100px]" />
      <div className="anim-amb-hot-right gpu-anim absolute right-[4%] top-[38%] h-[320px] w-[320px] rounded-full bg-[rgba(255,10,46,0.38)] amb-blur-110 blur-[110px]" />
      <div className="anim-amb-hot-bottom gpu-anim absolute left-[35%] bottom-[12%] h-[300px] w-[300px] rounded-full bg-[rgba(255,0,51,0.32)] amb-blur-100 blur-[105px]" />

      {/* Layer 9 — auto-drifting light sweep (no mouse tracking) */}
      <div
        className="anim-amb-sweep gpu-anim absolute -inset-y-1/3 -inset-x-1/2 opacity-[0.04]"
        style={{
          background:
            'linear-gradient(105deg, transparent 38%, rgba(255,255,255,0.95) 50%, transparent 62%)',
        }}
      />

      {/* Layer 10 — premium floating particles */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Layer 11 — film grain */}
      <div className="noise-overlay absolute inset-0 mix-blend-overlay opacity-[0.28]" />

      {/* Layer 12 — cinematic vignette (deep edge falloff) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_45%,transparent_20%,rgba(0,0,0,0.95)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.7)_0%,transparent_15%,transparent_75%,rgba(0,0,0,0.85)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.55)_0%,transparent_12%,transparent_88%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  )
}
