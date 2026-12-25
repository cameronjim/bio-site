import type { ProjectArt as ProjectArtKind } from '../config/projects'
import SketchBorder from './sketch/SketchBorder'
import ProjectArt from './ProjectArt'

interface PlaceholderFrameProps {
  art: ProjectArtKind
  label: string
}

// A hatched, labelled box that holds the space for a video or diagram still to come.
function PlaceholderFrame({ art, label }: PlaceholderFrameProps) {
  return (
    <div className="relative flex aspect-video flex-col items-center justify-center gap-4">
      <span className="sketch-hatch sketch-clip absolute inset-0 bg-base-100" />
      <SketchBorder />
      <ProjectArt art={art} draw="none" className="relative h-1/3 w-auto text-base-content/40" />
      <p className="relative px-4 text-center font-scrawl text-2xl text-base-content/70">{label}</p>
    </div>
  )
}

export default PlaceholderFrame
