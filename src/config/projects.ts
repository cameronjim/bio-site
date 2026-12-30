// Project data shared by the home page and the /projects/:slug pages. `art` picks the
// hand-drawn doodle (see components/ProjectArt). Demo videos go in S3 behind CloudFront;
// set `video` (and optionally `poster`) to their URLs once uploaded.
// The car and the emulator are the public projects. `unlisted` ones aren't linked from
// anywhere on the site, but their pages stay up because the résumé names them.

import carBackPlate from '../assets/projects/car-parts/back-base-plate.webp'
import carCsiHolder from '../assets/projects/car-parts/csi-camera-holder.webp'
import carMainPlate from '../assets/projects/car-parts/main-base-plate.webp'
import carStud from '../assets/projects/car-parts/stud.webp'
import carUsbHolder from '../assets/projects/car-parts/usb-camera-holder.webp'
import carOverviewSchematic from '../assets/projects/car-overview-schematic.webp'
import carSafetySchematic from '../assets/projects/car-safety-schematic.png'
import hawkeyePortrait from '../assets/projects/hawkeye-portrait.jpg'
import nbaIqStats from '../assets/projects/nba-iq-stats.jpg'
import thisSiteHome from '../assets/projects/this-site-home.jpg'

// Walk-around photos of the car, named in order (00.webp, 01.webp, …).
const CAR_SPIN = Object.entries(
  import.meta.glob<string>('../assets/projects/car-spin/*.webp', {
    eager: true,
    import: 'default',
    query: '?url',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url)

export type ProjectArt =
  | 'car'
  | 'eye'
  | 'gameboy'
  | 'basketball'
  | 'browser'

export interface Screenshot {
  src: string
  caption: string
}

// A diagram or photo under a section. Leave `src` out while the real one is on its way and
// the page shows a labelled placeholder instead.
export interface SectionFigure {
  src?: string
  caption: string
}

// One headed part of a project page: short text, then an optional full-width figure.
export interface ProjectSection {
  title: string
  body: string[]
  figure?: SectionFigure
  // Small captioned pictures in a grid, such as CAD parts.
  gallery?: Screenshot[]
}

export interface ProjectStat {
  value: string
  label: string
}

export interface Project {
  slug: string
  title: string
  // Handwritten margin note shown above the title.
  note: string
  // One or two sentences: what it is. Used on the home page and under the page title.
  summary: string
  // The project page is either headed `sections` or, for unlisted projects, plain paragraphs.
  sections?: ProjectSection[]
  writeup?: string[]
  stats?: ProjectStat[]
  // Shorter take on `stats` for the home page, where people skim.
  homeStats?: ProjectStat[]
  stack: string[]
  art: ProjectArt
  repo?: string
  live?: string
  liveLabel?: string
  video?: string
  poster?: string
  // Short silent portrait clip for the home page, looped with a pause button.
  loop?: string
  loopPoster?: string
  // Walk-around photos in order, shown as a drag-to-spin view.
  spin?: string[]
  screenshots?: Screenshot[]
  // A still for the top of the project page when there is no video.
  thumbnail?: string
  unlisted?: boolean
}

// The emulator lives at /play (the build is in public/play/, see scripts/update-emulator.sh).
export const PLAY_URL = '/play'

export interface PlayGame {
  rom: string
  title: string
}

export const PLAY_GAMES: PlayGame[] = [
  { rom: 'crossy.gb', title: 'Crossy Road' },
  { rom: 'flappy.gb', title: 'Flappy Bird' },
  { rom: 'tetris.gb', title: 'Tetris' },
  { rom: 'mario.gbc', title: 'Super Mario Bros' },
]

export const PROJECTS: Project[] = [
  {
    slug: 'race-car',
    title: 'Autonomous racing car',
    note: 'Designed and constructed by me',
    summary:
      'This is a fully self-driving 1/10-scale race car that I designed, assembled, and wrote software for. It uses LiDAR scans as well as computer vision inputs for both learned and heuristic algorithms.',
    stats: [
      {
        value: 'Hardware',
        label:
          'I designed the electrical architecture and the CAD models for custom mounts. I also built a safety system using a Raspberry Pi Pico, with firmware that cuts signals from reaching the motor and servo when the safety latch is active or the Jetson crashes.',
      },
      {
        value: 'Software',
        label:
          'A Jetson runs my ROS 2 stack in C++ and Python. I created a complex machine learning policy that utilizes 2 neural networks to output optimal speed and steering based on physics. This policy also includes a separate lap optimizer that decreases lap time.',
      },
      {
        value: 'Testing',
        label:
          'I checked the wiring with a multimeter and verified signals between systems. Software policies are always tested in simulation before they physically run. 6000+ automated tests catch regression issues before every new iteration.',
      },
    ],
    homeStats: [
      {
        value: 'Hardware',
        label:
          'I designed the electronics and custom CAD mounts, and built a Raspberry Pi Pico safety board that cuts the motor and steering signals.',
      },
      {
        value: 'Software',
        label:
          'Consists of a ROS 2 stack in C++ and Python. An ML policy uses 2 neural networks to choose physics-optimized speed and steering, plus a lap optimizer that brings lap times down.',
      },
      {
        value: 'Testing',
        label:
          'I did multimeter and digital signal verification. I also have a pipeline with 6000+ automated tests.',
      },
    ],
    sections: [
      {
        title: 'How it fits together',
        body: [
          'A Jetson Orin Nano reads the LiDAR and cameras and decides how to steer and how fast to go. Every command then passes through a separate safety board before it reaches the motor or the steering.',
        ],
        figure: { src: carOverviewSchematic, caption: 'Power in red, signals in blue' },
      },
      {
        title: 'The kill switch',
        body: [
          'I can stop the car by radio even if the Jetson has crashed. A Raspberry Pi Pico sits between the Jetson and the motor, and only passes commands through while my radio says go and the Jetson is still sending a heartbeat.',
          'I tested it with the wheels off the ground: once by hitting the radio kill with the motor spinning, and once by stopping the heartbeat mid-turn. The board cut the Jetson off both times.',
        ],
        figure: { src: carSafetySchematic, caption: 'The safety board, soldered on perfboard' },
      },
      {
        title: 'Power and electronics',
        body: [
          'One 3S battery feeds three separate supplies: the motor runs straight from the pack, the Jetson gets a steady 12 V, and the safety board has its own 5 V. A dip on one is less likely to take down the others.',
        ],
        figure: { caption: 'Full electrical schematic (KiCad)' },
      },
      {
        title: 'The parts I designed',
        body: [
          'I used Onshape to design the platform that carries the electronics. Two plates lock together with dovetail joints, studs fit into the square holes, and each camera gets its own hinged holder.',
        ],
        gallery: [
          { src: carMainPlate, caption: 'Main base plate' },
          { src: carBackPlate, caption: 'Back base plate' },
          { src: carStud, caption: 'Stud' },
          { src: carCsiHolder, caption: 'CSI camera holder' },
          { src: carUsbHolder, caption: 'USB camera holder' },
        ],
      },
      {
        title: 'The driving software',
        body: [
          'I started with classic methods in C++: gap following, wall following and pure pursuit, plus a safety node that brakes when a crash is close. Gap following drove the first working laps.',
          'Now I am adding learning on top, one swappable part at a time, so I can measure what each one is worth. A trained network finds the track from LiDAR scans, and a lap-by-lap step raises the speed after clean laps. A learned model of how the car moves is still in testing.',
        ],
      },
      {
        title: 'What went wrong',
        body: [
          'On the first power-up, nothing moved. The safety board said the heartbeat had never arrived, but Linux insisted the pin was switching. A multimeter read 0 V: the Jetson boots with that pin’s output turned off, and software cannot see it. I fixed it in the device tree, and now I check pins with a meter first.',
          'Later, the motor ran away at what should have been neutral. In the controller mode I had picked, the neutral signal means half throttle. I changed the mode and lined up its centre with the pulse the car actually sends.',
        ],
      },
      {
        title: 'What I made and what I bought',
        body: [
          'I made the safety board and its firmware, the wiring and power layout, the platform and camera holders, and the ROS 2 packages. I bought the Traxxas Slash 4x4 chassis, motor, VESC motor controller, Jetson, LiDAR and cameras.',
        ],
      },
    ],
    stack: [
      'ROS 2 Humble, C++, Python',
      'PyTorch, YOLOv8, MPPI planner',
      'Jetson Orin Nano, VESC, RPLIDAR C1, Raspberry Pi Pico',
    ],
    art: 'car',
    video: '/media/car-laps.mp4',
    poster: '/media/car-laps.jpg',
    loop: '/media/car-lap.mp4',
    loopPoster: '/media/car-lap.jpg',
    spin: CAR_SPIN,
    repo: 'https://github.com/cameronjim/fast-car',
  },
  {
    slug: 'gameboy-emulator',
    title: 'Game Boy Color emulator',
    note: 'written from scratch in C++',
    summary:
      'Purely for learning, I created a Game Boy Color emulator in software, written in C++. It runs on Windows, Mac and Linux, and I reverse engineered 4 games, written in C.',
    sections: [
      {
        title: 'The emulator',
        body: [
          'I wrote the CPU, memory, graphics, timers and audio in C++, with support for MBC1, MBC3 and MBC5 cartridges. The browser version is the same code, built with Emscripten on every push.',
        ],
      },
      {
        title: 'How I know it works',
        body: [
          'It is checked against 27 test ROMs from the blargg, Mooneye and acid2 suites. For the acid2 graphics tests, the picture has to match the reference image pixel for pixel.',
        ],
      },
      {
        title: 'The games',
        body: [
          'To have something to play, I wrote my own versions of Crossy Road, Flappy Bird, Tetris and Super Mario Bros in C with gbdk-2020. Mario took the longest: four levels, powerups and a boss fight.',
        ],
      },
    ],
    stack: ['C++, CMake, SDL2', 'C and gbdk-2020 for the games', 'Emscripten for the browser build'],
    art: 'gameboy',
    video: '/media/gbemu-demo.mp4',
    poster: '/media/gbemu-demo-poster.jpg',
    repo: 'https://github.com/cameronjim/gbemu',
    live: PLAY_URL,
    liveLabel: 'play it in your browser',
    screenshots: [
      { src: '/projects/gbemu/crossy-road.png', caption: 'Crossy Road' },
      { src: '/projects/gbemu/flappy-bird.png', caption: 'Flappy Bird' },
      { src: '/projects/gbemu/tetris.png', caption: 'Tetris' },
      { src: '/projects/gbemu/mario.png', caption: 'Super Mario Bros' },
    ],
  },
  {
    slug: 'hawkeye',
    title: 'Hawkeye',
    note: '3D game in Unreal Engine 5',
    summary:
      "A third-person action game I'm making in Unreal Engine 5 and C++, in the style of Insomniac's Spider-Man games. You play as Kate Bishop with a bow, and the game focuses on hand to hand combat, archery, and traversal via a grapple arrow.",
    writeup: [
      "Hawkeye is a third-person action game I'm building solo in Unreal Engine 5 with C++. I've always wanted to learn how games like Insomniac's Spider-Man are made, so I'm making one in that style. I designed it, wrote the story, and built the gameplay. You play as Kate Bishop, with a bow, a grapple arrow, and a dog in a sweater.",
      "Kate doesn't have webs to swing with, so she gets around with parkour and a grapple arrow. Both run on a custom movement component, which means every zip and vault is movement with real velocity. You keep your speed going into a zip, and you land running.",
      'Combat is built around groups of thugs, like in Spider-Man. An attack token system decides who is allowed to swing, so two enemies never hit you from the same side at once, and there is always a parry or a dodge that gets you out of it.',
      'The city is NOT hand-built. A Python pipeline reads OpenStreetMap data for the blocks around Tompkins Square Park in New York and generates the buildings, ledges, fire escapes, and grapple points. As a result, every street-facing roof can be reached with the grapple from the street.',
      "Currently it's still a prototype: one district and one chapter, with stand-in characters and mostly flat colours. That is on purpose, since I'm focusing on traversal and combat feeling right before anything else. I work with Claude Code as a pair on this project. I set the design and the story, play every build, and decide what changes, and about 500 automated tests run on every change.",
      'This is a fan project. It is not affiliated with Marvel, Disney, or Insomniac Games, and nothing here is for sale.',
    ],
    stack: [
      'Unreal Engine 5, C++',
      'Python city generator using OpenStreetMap data',
      'About 500 automated tests, run in CI',
    ],
    art: 'eye',
    unlisted: true,
    repo: 'https://github.com/cameronjim/hawkeye',
    thumbnail: hawkeyePortrait,
    video: '/media/hawkeye-demo.mp4',
    poster: '/media/hawkeye-demo-poster.jpg',
  },
  {
    slug: 'nba-iq',
    title: 'NBA IQ',
    note: 'built for my fantasy leagues',
    summary:
      'A machine learning NBA analytics platform I built for my fantasy leagues. Currently its player stat predictions are 16% more accurate than a season-average baseline.',
    writeup: [
      'I built NBA IQ for my own fantasy NBA leagues. It is a full-stack analytics platform with machine learning at the centre: a scraping pipeline feeds box scores, odds, stats, and injuries into PostgreSQL, and the models run on top of that.',
      "Player production is split into 3 separate predictors, trained on over 170,000 player-games. As a result, its player stat predictions are 16% more accurate than a season-average baseline. There is also an AI assistant that reads your roster and suggests trades and waiver moves.",
    ],
    stack: [
      'Python, LightGBM, pandas',
      'React, TypeScript, Vite, Tailwind CSS, daisyUI',
      'Node.js, Express, PostgreSQL, Neon',
      'AWS Lambda, API Gateway, S3, CloudFront, CI/CD',
      'Vitest, Playwright, pytest',
    ],
    art: 'basketball',
    unlisted: true,
    thumbnail: nbaIqStats,
    repo: 'https://github.com/cameronjim/nba-iq',
    live: 'https://nbaiq.cameronjim.com',
    liveLabel: 'open the app',
  },
  {
    slug: 'this-site',
    title: 'This website',
    note: 'drawn in code',
    summary:
      'Hand-drawn SVG art on React, served from S3 and CloudFront.',
    writeup: [
      'Every drawing on this site is hand-tuned SVG, wobbled with a displacement filter and inked in on scroll. It is written in React and TypeScript with Tailwind and daisyUI.',
      'It runs on AWS: S3 and CloudFront for the site, and Lambda, API Gateway and DynamoDB for tailored, tracked links I send with applications. A GitHub Actions workflow deploys on merge to main using OIDC credentials.',
    ],
    stack: [
      'React, TypeScript, Vite, Tailwind CSS, daisyUI',
      'AWS Lambda, API Gateway, DynamoDB, CloudFront, S3',
      'GitHub Actions, OIDC',
    ],
    art: 'browser',
    unlisted: true,
    thumbnail: thisSiteHome,
    repo: 'https://github.com/cameronjim/bio-site',
  },
]

export function findProject(slug: string | undefined) {
  return PROJECTS.find((project) => project.slug === slug)
}
