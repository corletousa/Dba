"use client"

import { Mail, Phone, MapPin, Clock } from "lucide-react"

export function Footer() {
  const handleMapClick = () => {
    window.open("https://www.google.com/maps/search/?api=1&query=1317+Middlesex+St+Lowell+MA+01851", "_blank")
  }

  return (
    <footer className="bg-secondary/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="/images/api-attachments-eywz2rufjq4tthnvdzvfy.jpg"
                alt="DBA Auto Repair"
                className="h-24 w-auto drop-shadow-lg"
              />
            </div>
            <p className="text-muted-foreground">Seu parceiro de confiança para manutenção automotiva desde 2009.</p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Serviços</h3>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>Troca de Óleo</li>
              <li>Sistema de Freios</li>
              <li>Troca de Bateria</li>
              <li>Alinhamento</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Contato</h3>
            <ul className="space-y-3 text-muted-foreground text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <a href="tel:+19788474792" className="hover:text-primary">
                  +1 (978) 847-4792
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Diegosalomao05@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <button onClick={handleMapClick} className="hover:text-primary text-left">
                  1317 Middlesex St
                  <br />
                  Lowell, MA 01851
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Horário de Atendimento</h3>
            <div className="space-y-2 text-muted-foreground text-sm">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Segunda a Sábado</p>
                  <p>17:30 - 21:30</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-muted-foreground text-sm">
          <p>&copy; 2026 DBA Auto Repair. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
