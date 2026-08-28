import Nav from './components/Nav'
import Hero from './components/Hero'
import Ritual from './components/Ritual'
import Story from './components/Story'
import Gallery from './components/Gallery'
import Visit from './components/Visit'
import Footer from './components/Footer'
import CaravanDivider from './components/CaravanDivider'
import { useScrollProgress } from './hooks/useScrollProgress'

export default function App() {
  const progress = useScrollProgress()

  return (
    <div className="bg-grain">
      <Nav />
      <main>
        <Hero />
        <CaravanDivider progress={progress} leg={0.15} label="Leg One" />
        <Ritual />
        <Story />
        <CaravanDivider progress={progress} leg={0.55} label="Leg Two" />
        <Gallery />
        <CaravanDivider progress={progress} leg={0.85} label="Almost There" />
        <Visit />
      </main>
      <Footer />
    </div>
  )
}
