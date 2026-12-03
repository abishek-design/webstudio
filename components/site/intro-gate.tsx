"use client"

import { useEffect, useState } from "react"

export function IntroGate() {
  const [visible, setVisible] = useState(true)
  const [closing, setClosing] = useState(false)
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reducedMotion) {
      setVisible(false)
      return
    }

    document.body.style.overflow = "hidden"
    const animationDuration = 1500
    let animationFrameId = 0
    let animationStart = 0

    function updateProgress(timestamp: number) {
      if (!animationStart) animationStart = timestamp
      const fraction = Math.min((timestamp - animationStart) / animationDuration, 1)
      setProgress(Math.max(1, Math.ceil(fraction * 100)))

      if (fraction < 1) animationFrameId = window.requestAnimationFrame(updateProgress)
    }

    animationFrameId = window.requestAnimationFrame(updateProgress)
    const closeTimer = window.setTimeout(() => setClosing(true), animationDuration)
    const removeTimer = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow
      setVisible(false)
    }, 2200)

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      window.clearTimeout(closeTimer)
      window.clearTimeout(removeTimer)
      document.body.style.overflow = previousOverflow
    }
  }, [])

  if (!visible) return null

  return (
    <div className={`intro-gate${closing ? " is-closing" : ""}`} aria-hidden="true">
      <span className="intro-gate-shutter intro-gate-shutter-left" />
      <span className="intro-gate-shutter intro-gate-shutter-right" />
      <div className="intro-gate-content">
        <span className="intro-gate-mark">WB</span>
        <span className="intro-gate-name">Welcome to <span>webStudio</span></span>
        <span className="intro-gate-caption">A thoughtful digital studio</span>
        <div className="intro-gate-progress-row">
          <span className="intro-gate-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </span>
          <span className="intro-gate-progress-value">{progress}%</span>
        </div>
      </div>
    </div>
  )
}
