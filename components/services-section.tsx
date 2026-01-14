"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Star } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useImages } from "@/lib/images-context"

export function ServicesSection() {
  const { addToCart } = useCart()
  const { images } = useImages()

  const services = [
    {
      id: "oil-change",
      name: "Troca de Óleo",
      description: "Troca completa de óleo com filtro incluso. Mantém o motor saudável e eficiente.",
      price: 79.9,
      originalPrice: 114.14,
      image: images.serviceOilChange,
      duration: "1 hora",
      isPromo: true,
    },
    {
      id: "brake-pads",
      name: "Troca de Pastilhas de Freio",
      description: "Substituição de pastilhas de freio dianteiras ou traseiras para máxima segurança.",
      price: 139.3,
      originalPrice: 199.0,
      image: images.serviceBrakePads,
      duration: "1 hora",
      isPromo: false,
    },
    {
      id: "brake-discs",
      name: "Troca de Discos de Freio",
      description: "Troca completa de discos de freio com inspeção do sistema de frenagem.",
      price: 279.3,
      originalPrice: 399.0,
      image: images.serviceBrakeDiscs,
      duration: "1 hora",
      isPromo: false,
    },
    {
      id: "battery",
      name: "Troca de Bateria",
      description: "Instalação de bateria nova com teste elétrico completo do veículo.",
      price: 174.3,
      originalPrice: 249.0,
      image: images.serviceBattery,
      duration: "1 hora",
      isPromo: false,
    },
  ]

  return (
    <section
      id="services"
      className="py-28 bg-gradient-to-b from-white via-blue-50/30 to-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-dba-pattern opacity-20"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-100 px-6 py-2 rounded-full mb-6">
            <Star className="w-5 h-5 text-blue-600 fill-blue-600" />
            <span className="text-blue-700 font-semibold">Serviços Premium</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
              Nossos Serviços
            </span>
          </h2>
          <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Serviços profissionais de mecânica automotiva com preços transparentes e garantia de qualidade
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => {
            return (
              <Card
                key={service.id}
                className="relative overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-2 border-blue-100 bg-gradient-to-br from-white to-blue-50/30 shine-effect group"
              >
                {service.isPromo && (
                  <Badge className="absolute top-6 right-6 bg-gradient-to-r from-red-600 to-red-500 text-white z-10 text-sm px-5 py-2 shadow-xl animate-pulse">
                    PROMOÇÃO
                  </Badge>
                )}
                <CardContent className="p-0">
                  <div className="relative h-64 w-full overflow-hidden">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={`${service.name} - Mecânico DBA Auto Repair`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-2 shadow-xl">
                      <img src={images.logo || "/placeholder.svg"} alt="DBA" className="h-10 w-auto" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-3 text-gray-900">{service.name}</h3>
                    <p className="text-base text-gray-600 mb-6 min-h-[60px] leading-relaxed">{service.description}</p>

                    <div className="mb-4">
                      <span className="text-sm text-gray-500 font-medium block mb-2">A partir de</span>
                      <div className="flex items-center gap-3">
                        {service.originalPrice && (
                          <span className="text-base text-gray-400 line-through">
                            ${service.originalPrice.toFixed(2)}
                          </span>
                        )}
                        <span className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                          ${service.price.toFixed(2)}
                        </span>
                      </div>
                      <span className="text-sm text-green-600 font-semibold">Economia de 30%</span>
                    </div>

                    <div className="text-sm text-gray-500 mb-6 font-medium flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      Duração: {service.duration}
                    </div>

                    <Button
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-lg py-6 shadow-lg shine-effect"
                      onClick={() => addToCart(service)}
                    >
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Adicionar ao Carrinho
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
