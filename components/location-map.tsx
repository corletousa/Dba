"use client"

import { MapPin, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LocationMap() {
  const handleMapClick = () => {
    window.open("https://www.google.com/maps/search/?api=1&query=1317+Middlesex+St+Lowell+MA+01851", "_blank")
  }

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nossa Localização</h2>
            <p className="text-xl text-muted-foreground">
              Visite-nos em Lowell, MA - Estacionamento gratuito disponível
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Endereço</h3>
                  <p className="text-muted-foreground">
                    1317 Middlesex St
                    <br />
                    Lowell, MA 01851
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Navigation className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Horário de Atendimento</h3>
                  <p className="text-muted-foreground">
                    Segunda a Sábado
                    <br />
                    17:30 - 21:30
                  </p>
                </div>
              </div>

              <Button size="lg" onClick={handleMapClick} className="w-full md:w-auto">
                <MapPin className="w-5 h-5 mr-2" />
                Ver Rotas no Google Maps
              </Button>
            </div>

            <div
              className="relative h-96 rounded-xl overflow-hidden shadow-2xl cursor-pointer hover:shadow-3xl transition-shadow group"
              onClick={handleMapClick}
            >
              <img
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/57373d63-6d53-4a48-be49-0416778872ee.png"
                alt="Mapa do Google mostrando localização DBA Auto Repair em 1317 Middlesex St, Lowell, MA 01851"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full group-hover:scale-110 transition-transform">
                  <p className="text-primary font-bold flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Clique para abrir no Google Maps
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
