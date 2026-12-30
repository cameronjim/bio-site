import Doodle, { type DoodleProps } from '../sketch/Doodle'

function RubiksCubeDoodle(props: DoodleProps) {
  return (
    <Doodle viewBox="0 0 100 108" {...props}>
      <path pathLength="1" d="M50 8 L90 30 V78 L50 100 L10 78 V30 Z" />
      <path pathLength="1" d="M10 30 L50 52 L90 30 M50 52 V100" />
      {/* top face */}
      <path
        pathLength="1"
        d="M23.3 22.7 L63.3 44.7 M36.7 15.3 L76.7 37.3 M23.3 37.3 L63.3 15.3 M36.7 44.7 L76.7 22.7"
        strokeWidth="1.8"
      />
      {/* side faces */}
      <path pathLength="1" d="M10 46 L50 68 L90 46 M10 62 L50 84 L90 62" strokeWidth="1.8" />
      <path
        pathLength="1"
        d="M23.3 37.3 V85.3 M36.7 44.7 V92.7 M63.3 44.7 V92.7 M76.7 37.3 V85.3"
        strokeWidth="1.8"
      />
    </Doodle>
  )
}

export default RubiksCubeDoodle
