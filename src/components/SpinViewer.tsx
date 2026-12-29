import { useEffect, useRef, useState } from 'react'

interface SpinViewerProps {
  // Photos in walking order. They don't have to make a full circle: the ends just stop.
  frames: string[]
  label: string
}

// Share of the viewer's width you drag to go from the first photo to the last.
const FULL_DRAG = 0.9

// A walk-around you spin by dragging, or with the slider (which also gives keyboard and
// screen reader control). Only the first photo loads until the viewer is on screen.
function SpinViewer({ frames, label }: SpinViewerProps) {
  const [index, setIndex] = useState(0)
  const [loadAll, setLoadAll] = useState(false)
  const [loaded, setLoaded] = useState<number[]>([0])
  const boxRef = useRef<HTMLDivElement | null>(null)
  const dragRef = useRef<{ x: number; index: number } | null>(null)
  const last = frames.length - 1
  // on a slow connection, show the closest photo that has arrived instead of a gap
  const shown = loaded.reduce((a, b) => (Math.abs(b - index) < Math.abs(a - index) ? b : a))

  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setLoadAll(true)
      observer.disconnect()
    })
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current = { x: e.clientX, index }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return
    const moved = (e.clientX - dragRef.current.x) / (e.currentTarget.clientWidth * FULL_DRAG)
    // dragging right pulls the near side of the car right, which is walking backwards
    const next = Math.round(dragRef.current.index - moved * last)
    setIndex(Math.min(last, Math.max(0, next)))
  }

  function handlePointerEnd() {
    dragRef.current = null
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      {/* pan-y keeps vertical swipes scrolling the page on phones */}
      <div
        ref={boxRef}
        role="img"
        aria-label={label}
        className="relative aspect-4/3 cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        {/* every photo stays mounted, so spinning never waits on a download or decode */}
        {frames.map((src, i) =>
          loadAll || i === 0 ? (
            <img
              key={src}
              src={src}
              alt=""
              draggable={false}
              onLoad={() => setLoaded((current) => [...current, i])}
              className={`absolute inset-0 h-full w-full ${i === shown ? '' : 'opacity-0'}`}
            />
          ) : null,
        )}
      </div>
      <label className="mx-auto flex max-w-sm flex-col items-center gap-2">
        <span className="font-scrawl text-2xl">drag to spin</span>
        <input
          type="range"
          className="range range-primary range-xs"
          min={0}
          max={last}
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
        />
      </label>
    </div>
  )
}

export default SpinViewer
