// Work history shared by the home page strip and the experience page. Matches the résumé.

export interface Job {
  company: string
  location: string
  role: string
  period: string
  // One line for the home page.
  summary: string
  stack: string[]
  highlights: string[]
}

export const JOBS: Job[] = [
  {
    company: 'Ursa Care Ride',
    location: 'Vancouver, BC',
    role: 'Technical Cofounder',
    period: 'now',
    summary: 'Engineering lead on a transportation software platform designed for foster children.',
    stack: ['React', 'React Native', 'AWS'],
    highlights: [
      'Sole engineer on a full-stack transport platform for foster children, with a live web beta and a mobile app in prototype',
      'Built with security and privacy in mind, since it holds sensitive data and is being piloted with government workers',
    ],
  },
  {
    company: 'BC Maritime Employers Association',
    location: 'Vancouver, BC',
    role: 'QA Software Engineer (Co-op)',
    period: 'May – Dec 2026',
    summary: 'Designed performance, end-to-end, API, and manual test suites.',
    stack: ['k6', 'Playwright', 'C#', 'JavaScript'],
    highlights: [
      'Built k6 performance testing suites to catch latency and throughput regressions before they reach production',
      'Developed E2E Playwright automation covering critical B2B workflows and regression scenarios',
      'Built REST API test suites in C# with NUnit for validating endpoint logic',
    ],
  },
  {
    company: 'Sitewise Analytics',
    location: 'Vancouver, BC',
    role: 'Software Engineer (Co-op)',
    period: 'May – Sept 2025',
    summary:
      'Developed features for a geographical platform in React. Created and managed a CI/CD pipeline.',
    stack: ['React', 'TypeScript', 'Redux Toolkit'],
    highlights: [
      'Shipped features for an enterprise B2B SaaS application in React and TypeScript, wiring backend APIs to the Google Maps API for geospatial visualizations',
      'Migrated the front-end build to CI/CD with automatic PR builds, preview deploys, and coverage checks',
    ],
  },
]
