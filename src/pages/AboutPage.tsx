import tennis2026 from '../assets/athletics/tennis-2026.jpg'
import SiteLayout from '../components/sketch/SiteLayout'
import SectionHeading from '../components/sketch/SectionHeading'
import Tape from '../components/sketch/Tape'

const LINK_CLASS = 'text-primary decoration-wavy underline-offset-4 hover:underline'

function AboutPage() {
  return (
    <SiteLayout title="About">
      <section className="mx-auto max-w-5xl px-6 pt-12 pb-28">
        <SectionHeading note="the person behind the projects" level={1}>
          About me
        </SectionHeading>
        <div className="grid items-start gap-12 md:grid-cols-[1.5fr_1fr]">
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-base-content/80">
            <p>
              I&apos;m Cameron, a computer engineering student at UBC in Vancouver. I like building
              things to find out how they work, and most of my spare time goes into my race car.
            </p>
            <h2 className="pt-4 font-hand text-2xl font-extrabold text-base-content">Tennis</h2>
            <p>
              I captain the UBC men&apos;s varsity team. We won the U SPORTS national title in 2024
              and 2026. I&apos;ve competed since I was 9, and was once ranked 9th in Canada. Being
              captain has taught me how to lead a team of very different people.
            </p>
            <h2 className="pt-4 font-hand text-2xl font-extrabold text-base-content">Also</h2>
            <ul className="space-y-3">
              <li>
                <strong>Valorant:</strong> captained my high-school team to two provincial titles,
                and was MVP in both.
              </li>
              <li>
                <strong>Speedcubing:</strong> 8.16 seconds is my best official 3x3 solve (
                <a
                  href="https://www.worldcubeassociation.org/persons/2018JIMC01"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                >
                  WCA profile ↗
                </a>
                ).
              </li>
            </ul>
          </div>
          <figure className="relative mx-auto w-full max-w-xs rotate-2 bg-base-100 p-3 shadow-md">
            <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
            <img
              src={tennis2026}
              alt="The UBC men's tennis team with the 2026 national championship"
              width={1600}
              height={2000}
              className="w-full"
            />
            <figcaption className="mt-2 text-center font-scrawl text-xl">
              national champions, 2026
            </figcaption>
          </figure>
        </div>
      </section>
    </SiteLayout>
  )
}

export default AboutPage
