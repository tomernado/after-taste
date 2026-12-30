import { MessageCircle, Phone } from 'lucide-react'

// Fixed contact buttons in the bottom-left corner: "talk to us" (WhatsApp),
// plus a call button on mobile, where the navbar has no room for one.
export default function ContactButtons() {
  return (
    <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2">
      <a
        href="tel:+972502313602"
        className="md:hidden w-11 h-11 flex items-center justify-center rounded-full bg-brand-olive text-white shadow-lg shadow-black/40"
        aria-label="שיחה"
      >
        <Phone size={20} />
      </a>
      <a
        href="https://wa.me/972502313602"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 rounded-full bg-brand-olive text-white font-semibold px-4 py-3 shadow-lg shadow-black/40 text-sm"
      >
        <MessageCircle size={20} />
        דברו איתנו
      </a>
    </div>
  )
}
