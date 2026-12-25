import type { ProjectStat } from '../config/projects'

interface ProjectStatsProps {
  stats: ProjectStat[]
}

// Three or so measured results in a row, big number first.
function ProjectStats({ stats }: ProjectStatsProps) {
  return (
    <dl className="grid gap-6 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 leading-snug text-base-content/75">{stat.label}</dt>
          <dd className="font-hand text-3xl font-extrabold">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default ProjectStats
