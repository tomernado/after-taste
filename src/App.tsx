import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Menus from './components/Menus'
import RawBar from './components/RawBar'
import Gallery from './components/Gallery'
import Booking from './components/Booking'
import Footer from './components/Footer'
import ContactButtons from './components/ContactButtons'

export interface BookingPreset {
  menuType: string
  level: string
}

export default function App() {
  const [bookingPreset, setBookingPreset] = useState<BookingPreset | null>(null)

  return (
    <div className="bg-zinc-950 min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Menus onPresetBooking={setBookingPreset} />
      <RawBar />
      <Booking preset={bookingPreset} />
      <Gallery />
      <Footer />
      <ContactButtons />
    </div>
  )
}
