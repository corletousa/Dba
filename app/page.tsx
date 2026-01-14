"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { BookingSection } from "@/components/booking-section"
import { LocationMap } from "@/components/location-map"
import { StatsSection } from "@/components/stats-section"
import { Footer } from "@/components/footer"
import { CartSidebar } from "@/components/cart-sidebar"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { AdminPanel } from "@/components/admin-panel"
import { useAuth } from "@/lib/auth-context"

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { isAdmin } = useAuth()

  if (isAdmin) {
    return <AdminPanel />
  }

  return (
    <div className="min-h-screen">
      <Header onCartClick={() => setIsCartOpen(true)} />
      <HeroSection />
      <ServicesSection />
      <BookingSection />
      <LocationMap />
      <StatsSection />
      <Footer />
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WhatsAppButton />
    </div>
  )
}
