"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Shield, Clock, Award, DollarSign } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const features = [
  {
    icon: Shield,
    titlePt: "Garantia de Qualidade",
    titleEn: "Quality Guarantee",
    descriptionPt: "90 dias de garantia em todos os serviços realizados",
    descriptionEn: "90-day warranty on all services performed",
  },
  {
    icon: Clock,
    titlePt: "Agendamento Rápido",
    titleEn: "Quick Booking",
    descriptionPt: "Reserve online em minutos e escolha o melhor horário",
    descriptionEn: "Book online in minutes and choose the best time",
  },
  {
    icon: Award,
    titlePt: "Mecânicos Certificados",
    titleEn: "Certified Mechanics",
    descriptionPt: "Equipe experiente e treinada com certificações oficiais",
    descriptionEn: "Experienced and trained team with official certifications",
  },
  {
    icon: DollarSign,
    titlePt: "Preços Justos",
    titleEn: "Fair Prices",
    descriptionPt: "Orçamento transparente sem taxas ocultas",
    descriptionEn: "Transparent pricing with no hidden fees",
  },
]

export function WhyChooseUs() {
  const { language, t } = useLanguage()

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t("whyChooseUs")}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {language === "pt"
              ? "Compromisso com excelência e satisfação do cliente"
              : "Commitment to excellence and customer satisfaction"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{language === "pt" ? feature.titlePt : feature.titleEn}</h3>
                  <p className="text-muted-foreground">
                    {language === "pt" ? feature.descriptionPt : feature.descriptionEn}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
