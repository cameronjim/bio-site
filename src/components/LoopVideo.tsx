import { useEffect, useRef, useState } from 'react'

interface LoopVideoProps {
  src: string
  poster?: string
  label: string
}

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

// A silent looping portrait (phone) clip that plays while it's on screen. Moving content that starts by
// itself needs a way to stop it (WCAG 2.2.2), so there is always a pause button, and it
// stays paused for visitors who ask for reduced motion.
function LoopVideo({ src, poster, label }: LoopVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [wanted, setWanted] = useState(() => !prefersReducedMotion())

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (!wanted) {
      video.pause()
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      // play() rejects when the browser blocks autoplay; the poster stays up instead
      if (entry.isIntersecting) video.play().catch(() => setWanted(false))
      else video.pause()
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [wanted, src])

  return (
    <div className="relative">
      <video
        ref={videoRef}
        className="block aspect-9/16 w-full bg-neutral object-cover"
        src={src}
        poster={poster}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
      />
      <button
        type="button"
        onClick={() => setWanted((current) => !current)}
        className="absolute right-3 bottom-3 bg-base-100 px-3 py-1 font-hand text-sm text-base-content"
      >
        {wanted ? 'pause' : 'play'}
      </button>
    </div>
  )
}

export default LoopVideo
