"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/19788474792?text=Olá! Gostaria de agendar um serviço.", "_blank")
  }

  return (
    <Button
      onClick={handleWhatsApp}
      size="lg"
      className="fixed bottom-6 right-6 z-50 rounded-full w-16 h-16 shadow-2xl hover:scale-110 transition-transform bg-[#25D366] hover:bg-[#20BA5A]"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
    </Button>
  )
}
