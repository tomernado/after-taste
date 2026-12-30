import { MessageCircle } from 'lucide-react'

// Fixed "talk to us" WhatsApp button in the bottom corner.
export default function ContactButtons() {
  return (
    <a
      href="https://wa.me/972502313602"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-full bg-[#25D366] text-white font-semibold px-4 py-3 shadow-lg shadow-black/40 text-sm"
    >
      <MessageCircle size={20} />
      דברו איתנו
    </a>
  )
}
