import { Link } from 'react-router-dom'
import { JOBS } from '../../config/jobs'
import SectionHeading from '../sketch/SectionHeading'

// The jobs at a glance, one line each; the details live on /experience.
function ExperienceStrip() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-28">
      <SectionHeading note="where I've worked">Experience</SectionHeading>
      <ul className="space-y-6">
        {JOBS.map((job) => (
          <li key={job.company} className="grid gap-x-8 sm:grid-cols-[9rem_1fr]">
            <p className="font-scrawl text-2xl leading-tight text-primary">{job.period}</p>
            <div>
              <h3 className="font-hand text-xl font-extrabold">
                {job.role}, {job.company}
              </h3>
              <p className="leading-relaxed text-base-content/75">{job.summary}</p>
            </div>
          </li>
        ))}
      </ul>
      <Link
        to="/experience"
        className="mt-8 inline-block font-hand text-lg font-semibold text-primary decoration-wavy underline-offset-4 hover:underline"
      >
        full experience →
      </Link>
    </section>
  )
}

export default ExperienceStrip
