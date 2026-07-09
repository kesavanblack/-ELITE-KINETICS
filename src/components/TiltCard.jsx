/**
 * TiltCard — wraps any children in a 3D mouse-tracking tilt container.
 * Drop-in replacement for any card wrapper div.
 */
import { useTilt } from '../hooks/useTilt'

export default function TiltCard({ children, className = '', intensity = 10, scale = 1.04 }) {
  const { ref, glareRef, onMouseMove, onMouseLeave } = useTilt({ intensity, scale })

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`relative ${className}`}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
    >
      {/* Glare overlay */}
      <div
        ref={glareRef}
        className="absolute inset-0 rounded-[inherit] pointer-events-none z-10 opacity-0 transition-opacity duration-300"
        style={{ borderRadius: 'inherit' }}
      />
      {children}
    </div>
  )
}
