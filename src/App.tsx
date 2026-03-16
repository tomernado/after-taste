import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Menus from './components/Menus'
import Booking from './components/Booking'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-zinc-950 min-h-screen">
      <Navbar />
      <Hero />
      <Experience />
      <Menus />
      <Booking />
      <Footer />
    </div>
  )
}
