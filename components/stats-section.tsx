"use client"

import { Users, Award, Star } from "lucide-react"

export function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary/5 to-primary/10">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nossa Experiência em Números</h2>
            <p className="text-xl text-muted-foreground">Anos de dedicação e excelência em serviços automotivos</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-card rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-primary" />
              </div>
              <div className="text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-lg text-muted-foreground">Clientes Satisfeitos</div>
            </div>

            <div className="text-center p-8 bg-card rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-primary" />
              </div>
              <div className="text-5xl font-bold text-primary mb-2">15+</div>
              <div className="text-lg text-muted-foreground">Anos de Experiência</div>
            </div>

            <div className="text-center p-8 bg-card rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-primary" />
              </div>
              <div className="text-5xl font-bold text-primary mb-2">98%</div>
              <div className="text-lg text-muted-foreground">Taxa de Satisfação</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
