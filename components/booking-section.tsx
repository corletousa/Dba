"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import { useCart } from "@/lib/cart-context"
import { useBooking } from "@/lib/booking-context"
import { useLanguage } from "@/lib/language-context"
import { CalendarIcon, Clock, User, Phone, Mail } from "lucide-react"
import { format } from "date-fns"
import { ptBR, enUS } from "date-fns/locale"

const closedTimeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"]
const openTimeSlots = ["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"]
const allTimeSlots = [...closedTimeSlots, ...openTimeSlots]

export function BookingSection() {
  const [date, setDate] = useState<Date>(new Date())
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    email: "",
    carModel: "",
    receivePromotions: false,
  })
  const { cart } = useCart()
  const { addBooking, getTimeSlotStatus } = useBooking()
  const { language, t } = useLanguage()

  useEffect(() => {
    const today = new Date()
    const day = today.getDay()
    if (day === 0) {
      const tomorrow = new Date(today)
      tomorrow.setDate(today.getDate() + 1)
      setDate(tomorrow)
    } else {
      setDate(today)
    }
  }, [])

  const handleBooking = () => {
    if (!date || !selectedTime || !customerInfo.name || !customerInfo.phone || !customerInfo.email) {
      alert(
        language === "pt" ? "Por favor, preencha todos os campos obrigatórios" : "Please fill in all required fields",
      )
      return
    }

    if (cart.length === 0) {
      alert(
        language === "pt"
          ? "Por favor, adicione serviços ao carrinho antes de agendar"
          : "Please add services to cart before booking",
      )
      return
    }

    const bookingData = {
      date: format(date, "dd/MM/yyyy", { locale: language === "pt" ? ptBR : enUS }),
      time: selectedTime,
      customer: customerInfo,
      services: cart,
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }

    addBooking(bookingData)

    alert(
      language === "pt"
        ? `Agendamento realizado com sucesso!\n\nData: ${bookingData.date}\nHorário: ${bookingData.time}\n\nConfirmação enviada por email e SMS.`
        : `Booking confirmed!\n\nDate: ${bookingData.date}\nTime: ${bookingData.time}\n\nConfirmation sent via email and SMS.`,
    )
  }

  const getTimeSlotButtonClass = (time: string) => {
    if (!date) return "bg-gray-300 hover:bg-gray-300 cursor-not-allowed"

    const status = getTimeSlotStatus(date, time)

    if (status === "available") {
      return selectedTime === time
        ? "bg-green-600 hover:bg-green-700 text-white"
        : "bg-green-500 hover:bg-green-600 text-white"
    }

    if (status === "booked" || status === "closed") {
      return "bg-red-500 hover:bg-red-500 text-white cursor-not-allowed"
    }

    if (status === "outside-hours") {
      return "bg-gray-900 hover:bg-gray-900 text-white cursor-not-allowed"
    }

    return "bg-gray-300 hover:bg-gray-300 cursor-not-allowed"
  }

  const isTimeSlotDisabled = (time: string) => {
    if (!date) return true
    const status = getTimeSlotStatus(date, time)
    return status !== "available"
  }

  return (
    <section id="booking" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t("scheduleYourTime")}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {language === "pt"
              ? "Escolha a data e horário que melhor se encaixa na sua agenda"
              : "Choose the date and time that best fits your schedule"}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            {t("openingHours")}: {t("mondayToSaturday")} 17:30 - 21:30
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5" />
                  {t("chooseDate")}
                </CardTitle>
                <CardDescription>
                  {language === "pt"
                    ? "Selecione um dia disponível para seu serviço"
                    : "Select an available day for your service"}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(selectedDate) => selectedDate && setDate(selectedDate)}
                  disabled={(date) => {
                    const day = date.getDay()
                    return day === 0 || date < new Date()
                  }}
                  className="rounded-md border"
                  locale={language === "pt" ? ptBR : enUS}
                />
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    {t("availableTimes")}
                  </CardTitle>
                  <CardDescription>
                    {language === "pt"
                      ? "Verde: disponível | Vermelho: fechado/ocupado"
                      : "Green: available | Red: closed/booked"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2">
                    {allTimeSlots.map((time) => (
                      <Button
                        key={time}
                        onClick={() => !isTimeSlotDisabled(time) && setSelectedTime(time)}
                        disabled={isTimeSlotDisabled(time)}
                        className={`w-full ${getTimeSlotButtonClass(time)}`}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    {t("yourInfo")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">{t("fullName")} *</Label>
                    <Input
                      id="name"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">{t("phone")} *</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        placeholder="(XXX) XXX-XXXX"
                        className="pl-10"
                        value={customerInfo.phone}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">{t("email")} *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        className="pl-10"
                        value={customerInfo.email}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="carModel">{t("carModel")}</Label>
                    <Input
                      id="carModel"
                      placeholder="Ex: Honda Civic 2020"
                      value={customerInfo.carModel}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, carModel: e.target.value })}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="promos"
                      checked={customerInfo.receivePromotions}
                      onCheckedChange={(checked) =>
                        setCustomerInfo({ ...customerInfo, receivePromotions: checked as boolean })
                      }
                    />
                    <Label htmlFor="promos" className="text-sm cursor-pointer">
                      {t("receivePromos")}
                    </Label>
                  </div>
                  <Button className="w-full" size="lg" onClick={handleBooking}>
                    {t("confirmBooking")}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
