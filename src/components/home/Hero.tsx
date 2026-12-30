import headshot from '../../assets/headshot.jpeg'
import SketchButton from '../sketch/SketchButton'
import Tape from '../sketch/Tape'
import RaceCarDoodle from '../doodles/RaceCarDoodle'
import RubiksCubeDoodle from '../doodles/RubiksCubeDoodle'
import TennisBallDoodle from '../doodles/TennisBallDoodle'
import TennisRacketDoodle from '../doodles/TennisRacketDoodle'

const LINK_CLASS = 'decoration-primary decoration-wavy underline-offset-4 hover:underline'

function HeroPhoto() {
  return (
    <div className="relative mx-auto flex w-full max-w-sm flex-col items-start gap-10 text-base-content xl:-mr-28 xl:ml-0 xl:w-auto xl:max-w-none">
      <figure className="relative w-48 shrink-0 rotate-3 bg-base-100 p-3 shadow-md lg:w-60">
        <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-6" />
        <img
          src={headshot}
          alt="Cameron Jim"
          width={618}
          height={640}
          className="aspect-square w-full object-cover"
        />
        <figcaption className="mt-2 text-center font-scrawl text-xl">
          UBC men&apos;s tennis captain
        </figcaption>
      </figure>
      <RaceCarDoodle draw="load" className="ml-2 hidden w-64 [--draw-delay:0.3s] md:block" />
      {/* scattered by hand: uneven gaps and tilts, like doodles in a margin */}
      <TennisRacketDoodle
        draw="load"
        className="absolute -top-2 right-0 w-20 rotate-12 [--draw-delay:0.2s] md:w-16 lg:w-24 xl:right-4 xl:w-32"
      />
      <TennisBallDoodle
        draw="load"
        className="absolute top-36 right-20 w-7 -rotate-12 [--draw-delay:0.5s] md:right-12 lg:top-44 lg:right-24 lg:w-8 xl:top-60 xl:right-44 xl:w-10"
      />
      <RubiksCubeDoodle
        draw="load"
        className="absolute top-52 right-1 w-16 -rotate-6 [--draw-delay:0.7s] lg:top-64 lg:w-20 xl:top-80 xl:right-0 xl:w-24"
      />
    </div>
  )
}

function Hero() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-5xl items-center gap-12 px-6 pt-8 pb-16 md:grid-cols-[1.3fr_1fr] md:pt-16"
    >
      <div>
        <p className="-rotate-2 font-scrawl text-3xl text-primary">hi, I&apos;m</p>
        <h1 className="mt-1 font-hand text-6xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl">
          Cameron{' '}
          <span className="relative inline-block">
            <svg
              className="draw-on absolute -bottom-1 -left-[8%] h-1/2 w-[116%] text-secondary [--draw-delay:0.6s]"
              viewBox="0 0 200 40"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                pathLength="1"
                d="M6 26 C 50 17, 120 31, 194 18"
                stroke="currentColor"
                strokeWidth="24"
                strokeLinecap="round"
                opacity="0.8"
              />
            </svg>
            <span className="relative">Jim</span>
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-xl leading-relaxed text-base-content/80">
          I&apos;m a senior computer engineering student-athlete at UBC, planning on graduating in
          May 2028. I&apos;ve had 2 previous Co-op experiences in software engineering. I&apos;m the
          captain of the UBC Men&apos;s Tennis Team, coming off a 2026 Nationals title.
        </p>
        <p className="mt-3 max-w-xl text-xl leading-relaxed font-semibold">
          I&apos;m looking for co-ops and internships for 2027–2028, especially in robotics.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <SketchButton href="#car" primary>
            see the car
          </SketchButton>
          <SketchButton href="/resume.pdf">résumé</SketchButton>
          <SketchButton href="#contact">contact</SketchButton>
          <div className="flex gap-4 font-scrawl text-2xl">
            <a
              href="https://github.com/cameronjim"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              github
            </a>
            <a
              href="https://www.linkedin.com/in/cameron-jim/"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              linkedin
            </a>
          </div>
        </div>
      </div>
      <HeroPhoto />
    </section>
  )
}

export default Hero
