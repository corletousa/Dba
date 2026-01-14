"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { format } from "date-fns"

export interface Booking {
  id: string
  date: string
  time: string
  customer: {
    name: string
    phone: string
    email: string
    carModel: string
    receivePromotions: boolean
  }
  services: Array<{
    id: string
    name: string
    price: number
  }>
  total: number
  status: "pending" | "confirmed" | "completed" | "cancelled"
  createdAt: string
}

interface BookingContextType {
  bookings: Booking[]
  addBooking: (booking: Omit<Booking, "id" | "createdAt" | "status">) => void
  getBookingsForDate: (date: Date) => Booking[]
  getTimeSlotStatus: (date: Date, time: string) => "available" | "booked" | "closed" | "outside-hours"
}

const BookingContext = createContext<BookingContextType | undefined>(undefined)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("bookings")
      return saved ? JSON.parse(saved) : []
    }
    return []
  })

  const addBooking = (booking: Omit<Booking, "id" | "createdAt" | "status">) => {
    const newBooking: Booking = {
      ...booking,
      id: `BK${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: "pending",
    }

    const updated = [...bookings, newBooking]
    setBookings(updated)
    localStorage.setItem("bookings", JSON.stringify(updated))

    sendNotifications(newBooking)
  }

  const sendNotifications = async (booking: Booking) => {
    // TODO: Implement real SMS and Email sending
    console.log("[v0] Sending SMS to +1 (978) 847-4792")
    console.log("[v0] Sending email to:", booking.customer.email)
    console.log("[v0] Sending email to: Diegosalomao05@gmail.com")
    console.log("[v0] Booking details:", booking)
  }

  const getBookingsForDate = (date: Date) => {
    const dateStr = format(date, "dd/MM/yyyy")
    return bookings.filter((b) => b.date === dateStr)
  }

  const getTimeSlotStatus = (date: Date, time: string): "available" | "booked" | "closed" | "outside-hours" => {
    const [hours, minutes] = time.split(":").map(Number)
    const timeInHours = hours + minutes / 60

    // Horários de 8:00 às 17:00 são considerados fechados (vermelho)
    if (timeInHours >= 8 && timeInHours <= 17) {
      return "closed"
    }

    // Horários de 17:30 às 21:30 são horários de atendimento
    if (timeInHours >= 17.5 && timeInHours <= 21.5) {
      // Verificar se está reservado
      const dateStr = format(date, "dd/MM/yyyy")
      const isBooked = bookings.some((b) => b.date === dateStr && b.time === time)
      return isBooked ? "booked" : "available"
    }

    // Qualquer outro horário está fora do expediente
    return "outside-hours"
  }

  return (
    <BookingContext.Provider value={{ bookings, addBooking, getBookingsForDate, getTimeSlotStatus }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error("useBooking must be used within BookingProvider")
  }
  return context
}
