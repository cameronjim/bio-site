import { Link } from 'react-router-dom'
import { PLAY_URL, findProject } from '../../config/projects'
import GameBoyDoodle from '../doodles/GameBoyDoodle'
import SketchButton from '../sketch/SketchButton'

const EMULATOR = findProject('gameboy-emulator')

// The second project, kept smaller than the car on purpose.
function EmulatorFeature() {
  if (!EMULATOR) return null
  const shot = EMULATOR.screenshots?.find(({ caption }) => caption === 'Super Mario Bros')

  return (
    <section id="emulator" className="mx-auto max-w-5xl scroll-mt-20 px-6 pb-28">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_1.8fr]">
        <Link
          to={PLAY_URL}
          className="relative mx-auto block w-44 -rotate-3 transition-transform hover:rotate-0"
          aria-label="Play the emulator in your browser"
        >
          {/* screen window, positioned over the doodle's screen (31,29 → 89,75 of 120×190) */}
          <span className="absolute top-[15.3%] left-[25.8%] h-[24.2%] w-[48.3%] overflow-hidden bg-base-300">
            {shot && (
              <img
                src={shot.src}
                alt={`${shot.caption} running in the emulator`}
                className="h-full w-full object-cover [image-rendering:pixelated]"
              />
            )}
          </span>
          <GameBoyDoodle className="relative w-full text-base-content" />
        </Link>
        <div>
          <p className="font-scrawl text-2xl text-primary">{EMULATOR.note}</p>
          <h2 className="font-hand text-3xl font-extrabold tracking-tight">{EMULATOR.title}</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-base-content/80">
            {EMULATOR.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <SketchButton href={PLAY_URL}>play it</SketchButton>
            <SketchButton href={`/projects/${EMULATOR.slug}`}>how the emulator works</SketchButton>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EmulatorFeature
