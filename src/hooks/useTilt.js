import { useRef, useCallback } from 'react'

/**
 * useTilt — gives a ref and event handlers that apply a real-time
 * CSS 3D perspective tilt to the element on mouse move.
 *
 * Usage:
 *   const { ref, onMouseMove, onMouseLeave } = useTilt()
 *   <div ref={ref} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}>
 */
export function useTilt(options = {}) {
  const { intensity = 12, scale = 1.04, glare = true } = options
  const ref = useRef(null)
  const glareRef = useRef(null)

  const onMouseMove = useCallback(
    (e) => {
      const el = ref.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left   // px from left
      const y = e.clientY - rect.top    // px from top
      const cx = rect.width / 2
      const cy = rect.height / 2

      // Normalise to -1 … +1
      const nx = (x - cx) / cx
      const ny = (y - cy) / cy

      const rotateX = -ny * intensity
      const rotateY = nx * intensity

      el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale},${scale},${scale})`
      el.style.transition = 'transform 0.05s linear'

      // Glare
      if (glare && glareRef.current) {
        const angle = Math.atan2(ny, nx) * (180 / Math.PI)
        glareRef.current.style.background = `linear-gradient(${angle}deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 60%)`
        glareRef.current.style.opacity = '1'
      }
    },
    [intensity, scale, glare]
  )

  const onMouseLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
    el.style.transition = 'transform 0.5s ease'
    if (glare && glareRef.current) {
      glareRef.current.style.opacity = '0'
    }
  }, [glare])

  return { ref, glareRef, onMouseMove, onMouseLeave }
}
