"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Clock, CheckCircle2 } from "lucide-react"
import { useImages } from "@/lib/images-context"

export function HeroSection() {
  const [timeLeft, setTimeLeft] = useState(30 * 60)
  const { images } = useImages()

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const scrollToBooking = () => {
    const element = document.getElementById("booking")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20 bg-gradient-to-br from-blue-50 via-white to-slate-50"
    >
      <div className="absolute inset-0 bg-dba-pattern opacity-30"></div>
      <div className="absolute top-20 right-10 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20 animate-float"></div>
      <div
        className="absolute bottom-20 left-10 w-80 h-80 bg-slate-200 rounded-full blur-3xl opacity-20 animate-float"
        style={{ animationDelay: "3s" }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl p-6 md:p-10 mb-16 shadow-2xl border-2 border-blue-200 shine-effect">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl group">
                <img
                  src={images.heroPromo || "/placeholder.svg"}
                  alt="Mecânico DBA Auto Repair trocando óleo de motor com uniforme azul e logo DBA"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-2 shadow-xl">
                  <img src={images.logo || "/placeholder.svg"} alt="DBA Logo" className="h-14 w-auto" />
                </div>
              </div>

              <div>
                <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-red-600 to-red-500 text-white px-6 py-3 rounded-full mb-6 shadow-xl animate-pulse">
                  <Clock className="w-5 h-5" />
                  <span className="text-sm font-bold">
                    OFERTA EXPIRA EM: {minutes.toString().padStart(2, "0")}:{seconds.toString().padStart(2, "0")}
                  </span>
                </div>

                <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
                  Troca de Óleo
                </h2>

                <div className="mb-6">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                      $79.90
                    </span>
                    <span className="text-2xl text-gray-400 line-through">$114</span>
                  </div>
                  <p className="text-xl text-gray-700 font-medium mb-2">Com Filtro Incluso</p>
                  <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-lg text-green-700 font-bold">Economize 30%!</span>
                  </div>
                </div>

                <Button
                  size="lg"
                  onClick={scrollToBooking}
                  className="shadow-2xl text-xl px-12 py-7 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 shine-effect"
                >
                  Agendar Agora
                  <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h1 className="text-6xl md:text-8xl font-bold mb-8 text-balance leading-tight">
              <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 bg-clip-text text-transparent">
                Seu carro merece
              </span>
              <br />
              <span className="text-gray-900">o melhor cuidado</span>
            </h1>

            <p className="text-2xl md:text-3xl text-gray-600 mb-12 text-pretty max-w-4xl mx-auto leading-relaxed">
              Serviços profissionais de mecânica automotiva em Lowell, MA. Agende online em minutos.
            </p>

            <Button
              size="lg"
              onClick={scrollToBooking}
              className="text-xl px-14 py-8 shadow-2xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 shine-effect"
            >
              Agendar Agora
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
