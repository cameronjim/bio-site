import SiteLayout from '../components/sketch/SiteLayout'
import Hero from '../components/home/Hero'
import CarFeature from '../components/home/CarFeature'
import EmulatorFeature from '../components/home/EmulatorFeature'
import ExperienceStrip from '../components/home/ExperienceStrip'

// The public home page: who I am and what I'm looking for, the car, the emulator, then
// work. Token links (/t/:token, /:token) render this same page after validation, so
// every visitor sees one site.
function Home() {
  return (
    <SiteLayout>
      <Hero />
      <CarFeature />
      <EmulatorFeature />
      <ExperienceStrip />
    </SiteLayout>
  )
}

export default Home
