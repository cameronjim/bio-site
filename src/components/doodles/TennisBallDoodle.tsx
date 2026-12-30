import Doodle, { type DoodleProps } from '../sketch/Doodle'

function TennisBallDoodle(props: DoodleProps) {
  return (
    <Doodle viewBox="0 0 36 36" {...props}>
      <circle pathLength="1" cx="18" cy="18" r="15" />
      <path pathLength="1" d="M8 7 Q18 17 9 30" strokeWidth="1.8" />
      <path pathLength="1" d="M28 7 Q18 19 27 30" strokeWidth="1.8" />
    </Doodle>
  )
}

export default TennisBallDoodle
