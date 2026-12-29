import { findProject } from '../../config/projects'
import LoopVideo from '../LoopVideo'
import PlaceholderFrame from '../PlaceholderFrame'
import SpinViewer from '../SpinViewer'
import ProjectStats from '../ProjectStats'
import SectionHeading from '../sketch/SectionHeading'
import SketchBorder from '../sketch/SketchBorder'
import SketchButton from '../sketch/SketchButton'
import Tape from '../sketch/Tape'

const CAR = findProject('race-car')

// The main event: the car, full width, with its results underneath.
function CarFeature() {
  if (!CAR) return null

  return (
    <section id="car" className="mx-auto max-w-5xl scroll-mt-20 px-6 pb-28">
      <SectionHeading note={CAR.note}>{CAR.title}</SectionHeading>
      {CAR.loop ? (
        <div className="relative bg-base-100 p-3">
          <Tape className="-top-3 -left-3 -rotate-12" />
          <Tape className="-top-3 -right-3 rotate-12" />
          <SketchBorder />
          <LoopVideo src={CAR.loop} poster={CAR.loopPoster} label="The car driving itself" />
        </div>
      ) : CAR.spin ? (
        <SpinViewer frames={CAR.spin} label="Photos of the car from around it" />
      ) : (
        <PlaceholderFrame art={CAR.art} label="video of the car driving, coming soon" />
      )}
      <p className="mt-10 max-w-2xl text-xl leading-relaxed text-base-content/80">{CAR.summary}</p>
      {CAR.stats && (
        <div className="mt-8">
          <ProjectStats stats={CAR.stats} />
        </div>
      )}
      <div className="mt-10 flex flex-wrap gap-4">
        <SketchButton href={`/projects/${CAR.slug}`} primary>
          how the car works
        </SketchButton>
        {CAR.repo && (
          <SketchButton href={CAR.repo} external>
            car code ↗
          </SketchButton>
        )}
      </div>
    </section>
  )
}

export default CarFeature
