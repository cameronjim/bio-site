import Doodle, { type DoodleProps } from '../sketch/Doodle'

function TennisDoodle(props: DoodleProps) {
  return (
    <Doodle viewBox="0 0 110 172" {...props}>
      <g transform="rotate(18 55 90)">
        <ellipse pathLength="1" cx="55" cy="50" rx="32" ry="42" />
        <path
          pathLength="1"
          d="M39 14 V86 M50 9 V91 M61 9 V91 M72 15 V85 M28 28 H82 M24 43 H86 M24 58 H86 M28 73 H82"
          strokeWidth="1.4"
        />
        <path pathLength="1" d="M36 84 Q47 101 49 118" />
        <path pathLength="1" d="M74 84 Q63 101 61 118" />
        <path pathLength="1" d="M48 118 H62 V163 H48 Z" />
        <path
          pathLength="1"
          d="M48 131 L62 125 M48 143 L62 137 M48 155 L62 149"
          strokeWidth="1.8"
        />
      </g>
      <circle pathLength="1" cx="84" cy="142" r="15" />
      <path pathLength="1" d="M74 131 Q84 141 75 154" strokeWidth="1.8" />
      <path pathLength="1" d="M94 131 Q84 143 93 154" strokeWidth="1.8" />
    </Doodle>
  )
}

export default TennisDoodle
