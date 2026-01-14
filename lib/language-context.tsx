"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "pt" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  pt: {
    services: "Serviços",
    booking: "Agendamento",
    about: "Sobre Nós",
    bookNow: "Agendar Agora",
    ourServices: "Nossos Serviços",
    promotion: "PROMOÇÃO",
    addToCart: "Adicionar ao Carrinho",
    duration: "Duração",
    startingFrom: "A partir de",
    scheduleYourTime: "Agende seu Horário",
    chooseDate: "Escolha a Data",
    availableTimes: "Horários Disponíveis",
    yourInfo: "Suas Informações",
    fullName: "Nome Completo",
    phone: "Telefone",
    email: "Email",
    carModel: "Modelo do Carro",
    confirmBooking: "Confirmar Agendamento",
    address: "Endereço",
    openingHours: "Horário de Funcionamento",
    mondayToSaturday: "Segunda a Sábado",
    adminPanel: "Painel Administrativo",
    login: "Login",
    logout: "Sair",
    whyChooseUs: "Por que escolher a DBA?",
    viewMap: "Ver no Mapa",
    cart: "Carrinho",
    total: "Total",
    checkout: "Finalizar Pagamento",
    receivePromos: "Desejo receber promoções por SMS",
  },
  en: {
    services: "Services",
    booking: "Booking",
    about: "About Us",
    bookNow: "Book Now",
    ourServices: "Our Services",
    promotion: "PROMOTION",
    addToCart: "Add to Cart",
    duration: "Duration",
    startingFrom: "Starting from",
    scheduleYourTime: "Schedule Your Time",
    chooseDate: "Choose Date",
    availableTimes: "Available Times",
    yourInfo: "Your Information",
    fullName: "Full Name",
    phone: "Phone",
    email: "Email",
    carModel: "Car Model",
    confirmBooking: "Confirm Booking",
    address: "Address",
    openingHours: "Opening Hours",
    mondayToSaturday: "Monday to Saturday",
    adminPanel: "Admin Panel",
    login: "Login",
    logout: "Logout",
    whyChooseUs: "Why choose DBA?",
    viewMap: "View on Map",
    cart: "Cart",
    total: "Total",
    checkout: "Checkout",
    receivePromos: "I want to receive promotions via SMS",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("pt")

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.pt] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
