import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  PROJECTS,
  findProject,
  type Project,
  type ProjectSection,
  type Screenshot,
  type SectionFigure,
} from '../config/projects'
import SiteLayout from '../components/sketch/SiteLayout'
import SketchBorder from '../components/sketch/SketchBorder'
import SketchButton from '../components/sketch/SketchButton'
import Tape from '../components/sketch/Tape'
import PlaceholderFrame from '../components/PlaceholderFrame'
import ProjectArt from '../components/ProjectArt'
import ProjectStats from '../components/ProjectStats'
import SpinViewer from '../components/SpinViewer'

const LINK_CLASS = 'decoration-wavy underline-offset-4 hover:underline'

// Widescreen until the video reports its real shape.
const DEFAULT_ASPECT = 16 / 9

interface DemoVideoProps {
  src: string
  poster?: string
}

// The demo player takes each video's own shape (a 16:9 game capture stays wide, a Game Boy
// recording comes out nearly square) instead of letterboxing everything into 16:9. Height
// is capped so a tall video still fits on screen.
function DemoVideo({ src, poster }: DemoVideoProps) {
  const [aspect, setAspect] = useState(DEFAULT_ASPECT)

  function handleMetadata(e: React.SyntheticEvent<HTMLVideoElement>) {
    const { videoWidth, videoHeight } = e.currentTarget
    if (videoWidth && videoHeight) setAspect(videoWidth / videoHeight)
  }

  return (
    <div
      className="relative mx-auto max-w-full bg-base-100 p-3"
      style={{ width: `min(100%, calc(75vh * ${aspect} + 1.5rem))` }}
    >
      <Tape className="-top-3 -left-3 -rotate-12" />
      <Tape className="-top-3 -right-3 rotate-12" />
      <SketchBorder />
      <video
        className="relative block w-full bg-neutral"
        style={{ aspectRatio: aspect }}
        src={src}
        poster={poster}
        controls
        playsInline
        preload="metadata"
        onLoadedMetadata={handleMetadata}
      />
    </div>
  )
}

interface FigureProps {
  figure: SectionFigure
  art: Project['art']
}

// Full width, since the diagrams are full of small labels. Clicking opens the original,
// because those labels are still too small to read on a phone.
function Figure({ figure, art }: FigureProps) {
  if (!figure.src) {
    return (
      <div className="mt-8">
        <PlaceholderFrame art={art} label={`${figure.caption}, coming soon`} />
      </div>
    )
  }
  return (
    <figure className="relative mt-8 bg-base-100 p-3">
      <SketchBorder />
      <a href={figure.src} target="_blank" rel="noopener noreferrer" className="relative block">
        <img src={figure.src} alt={figure.caption} loading="lazy" className="w-full" />
      </a>
      <figcaption className="relative mt-2 text-center font-hand text-base-content/75">
        {figure.caption} · tap to enlarge
      </figcaption>
    </figure>
  )
}

interface GalleryProps {
  shots: Screenshot[]
}

function Gallery({ shots }: GalleryProps) {
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-6">
      {shots.map((shot) => (
        <figure
          key={shot.src}
          className="flex w-[calc(50%-0.75rem)] flex-col bg-base-100 p-4 shadow-sm sm:w-[calc(33.333%-1rem)]"
        >
          <img
            src={shot.src}
            alt={shot.caption}
            loading="lazy"
            className="aspect-4/3 w-full object-contain"
          />
          <figcaption className="mt-3 text-center font-scrawl text-xl">{shot.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

interface SectionProps {
  section: ProjectSection
  art: Project['art']
}

function Section({ section, art }: SectionProps) {
  return (
    <section>
      <h2 className="font-hand text-2xl font-extrabold sm:text-3xl">{section.title}</h2>
      <div className="mt-3 max-w-2xl space-y-4 text-lg leading-relaxed text-base-content/80">
        {section.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {section.gallery && <Gallery shots={section.gallery} />}
      {section.figure && <Figure figure={section.figure} art={art} />}
    </section>
  )
}

interface ProjectLinksProps {
  project: Project
}

function ProjectLinks({ project }: ProjectLinksProps) {
  return (
    <div className="mt-10 flex flex-wrap gap-4">
      {project.live && (
        <SketchButton href={project.live} primary>
          {project.liveLabel ?? 'live'}
        </SketchButton>
      )}
      {project.repo && (
        <SketchButton href={project.repo} external>
          view the code ↗
        </SketchButton>
      )}
    </div>
  )
}

// One page per project at /projects/:slug — the link to send someone for a demo: what it
// is, the video, measured results, then short headed sections.
function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = findProject(slug)

  if (!project) {
    return (
      <SiteLayout title="Not found">
        <section className="mx-auto max-w-3xl px-6 py-24 text-center">
          <p className="font-scrawl text-3xl text-primary">hmm…</p>
          <h1 className="font-hand text-4xl font-extrabold">That project isn&apos;t here</h1>
          <Link to="/" className={`mt-6 inline-block font-hand text-lg text-primary ${LINK_CLASS}`}>
            ← back to the notebook
          </Link>
        </section>
      </SiteLayout>
    )
  }

  const spinLabel = `Photos of the ${project.title.toLowerCase()} from around it`
  const next = PROJECTS.find((p) => !p.unlisted && p !== project)

  return (
    <SiteLayout title={project.title}>
      <article className="mx-auto max-w-4xl px-6 pt-10 pb-24">
        <Link to="/" className={`font-hand text-base-content/70 ${LINK_CLASS}`}>
          ← home
        </Link>
        <header className="mt-6 flex items-end justify-between gap-6">
          <div>
            <p className="font-scrawl text-3xl text-primary">{project.note}</p>
            <h1 className="font-hand text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            {project.sections && (
              <p className="mt-4 max-w-2xl text-xl leading-relaxed text-base-content/80">
                {project.summary}
              </p>
            )}
          </div>
          <ProjectArt
            art={project.art}
            draw="load"
            className="hidden h-24 w-auto shrink-0 -rotate-6 text-base-content sm:block"
          />
        </header>

        <div className="mt-10">
          {project.video ? (
            <DemoVideo src={project.video} poster={project.poster} />
          ) : project.thumbnail ? (
            <div className="relative bg-base-100 p-3">
              <SketchBorder />
              <img src={project.thumbnail} alt={`${project.title} screenshot`} className="w-full" />
            </div>
          ) : project.spin ? (
            <SpinViewer frames={project.spin} label={spinLabel} />
          ) : (
            <PlaceholderFrame art={project.art} label="demo video, coming soon" />
          )}
        </div>

        {project.sections && <ProjectLinks project={project} />}

        {/* once there is a video up top, the spin view moves down here */}
        {project.video && project.spin && (
          <div className="mt-12">
            <SpinViewer frames={project.spin} label={spinLabel} />
          </div>
        )}

        {project.stats && (
          <div className="mt-12">
            <ProjectStats stats={project.stats} />
          </div>
        )}

        {project.sections && (
          <div className="mt-16 space-y-16">
            {project.sections.map((section) => (
              <Section key={section.title} section={section} art={project.art} />
            ))}
          </div>
        )}

        {project.screenshots && (
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {project.screenshots.map((shot, i) => (
              <figure
                key={shot.src}
                className={`bg-base-100 p-2 shadow-sm ${i % 2 === 0 ? '-rotate-2' : 'rotate-2'}`}
              >
                <img
                  src={shot.src}
                  alt={shot.caption}
                  loading="lazy"
                  className="w-full [image-rendering:pixelated]"
                />
                <figcaption className="mt-1 text-center font-scrawl text-lg">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className={`mt-14 grid gap-12 ${project.writeup ? 'md:grid-cols-[1.6fr_1fr]' : ''}`}>
          {project.writeup && (
            <div className="space-y-5 text-lg leading-relaxed text-base-content/80">
              {project.writeup.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          )}
          {project.stack.length > 0 && (
            <aside className="relative rotate-1 self-start bg-secondary/25 p-6 shadow-sm">
              <Tape className="-top-3 left-1/2 w-16 -translate-x-1/2" />
              <h2 className="font-hand text-xl font-extrabold">Built with</h2>
              <ul className="mt-3 space-y-2 font-hand text-base-content/80">
                {project.stack.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </aside>
          )}
        </div>

        {!project.sections && <ProjectLinks project={project} />}

        {next && (
          <Link
            to={`/projects/${next.slug}`}
            className="group mt-20 flex items-center justify-end gap-4 text-right"
          >
            <div>
              <p className="font-scrawl text-xl text-primary">next up</p>
              <p className={`font-hand text-2xl font-extrabold ${LINK_CLASS} group-hover:underline`}>
                {next.title} →
              </p>
            </div>
            <ProjectArt art={next.art} draw="none" className="h-14 w-auto text-base-content" />
          </Link>
        )}
      </article>
    </SiteLayout>
  )
}

export default ProjectPage
