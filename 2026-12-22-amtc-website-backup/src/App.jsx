import NavBar from './sections/NavBar.jsx'
import Hero from './sections/Hero.jsx'
import WhyAmtc from './sections/WhyAmtc.jsx'
import CoreObjectives from './sections/CoreObjectives.jsx'
import PlannedCare from './sections/PlannedCare.jsx'
import HowItWorks from './sections/HowItWorks.jsx'
import Board from './sections/Board.jsx'
import Hospitals from './sections/Hospitals.jsx'
import PartnerHotels from './sections/PartnerHotels.jsx'
import Faq from './sections/Faq.jsx'
import Enquiry from './sections/Enquiry.jsx'

export default function App() {
  return (
    <div className="min-w-[1024px] overflow-clip">
      <NavBar />
      <main>
        <Hero />
        <WhyAmtc />
        <CoreObjectives />
        <PlannedCare />
        <HowItWorks />
        <Board />
        <Hospitals />
        <PartnerHotels />
        <Faq />
        <Enquiry />
      </main>
    </div>
  )
}
