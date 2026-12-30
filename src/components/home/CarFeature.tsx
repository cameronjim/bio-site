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

// The main event: the car driving, with its results beside it.
function CarFeature() {
  if (!CAR) return null
  const stats = CAR.homeStats ?? CAR.stats

  return (
    <section id="car" className="mx-auto max-w-5xl scroll-mt-20 px-6 pb-28">
      <SectionHeading note={CAR.note}>{CAR.title}</SectionHeading>
      {/* the clip is filmed upright on a phone; shown whole, so the track around the car is
          visible, with the text beside it */}
      <div className={CAR.loop ? 'grid items-center gap-12 md:grid-cols-[22rem_1fr]' : 'space-y-10'}>
        {CAR.loop ? (
          <div className="relative mx-auto w-full max-w-88 bg-base-100 p-3">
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
        <div>
          <p className="max-w-2xl text-xl leading-relaxed text-base-content/80">{CAR.summary}</p>
          {stats && (
            <div className="mt-8">
              <ProjectStats stats={stats} stacked={Boolean(CAR.loop)} />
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
        </div>
      </div>
    </section>
  )
}

export default CarFeature
