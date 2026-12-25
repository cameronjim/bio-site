import SiteLayout from '../components/sketch/SiteLayout'
import ExperienceSection from '../components/home/ExperienceSection'

function ExperiencePage() {
  return (
    <SiteLayout title="Experience">
      <div className="pt-12">
        <ExperienceSection level={1} />
      </div>
    </SiteLayout>
  )
}

export default ExperiencePage
