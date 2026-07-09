/**
 * ScrollProgress — thin animated bar at the very top of the page
 * that fills as the user scrolls down.
 */
import { useScroll, useSpring, motion } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[200] origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #00B4FF, #F5C542, #00B4FF)',
      }}
    />
  )
}
