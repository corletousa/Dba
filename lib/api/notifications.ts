interface BookingNotification {
  customerName: string
  customerEmail: string
  customerPhone: string
  date: string
  time: string
  services: string[]
  total: number
  carModel?: string
}

export async function sendBookingNotifications(booking: BookingNotification) {
  try {
    // Enviar email para cliente
    await sendEmailToCustomer(booking)

    // Enviar email para administrador
    await sendEmailToAdmin(booking)

    // Enviar SMS para administrador
    await sendSMSToAdmin(booking)

    return { success: true }
  } catch (error) {
    console.error("[v0] Erro ao enviar notificações:", error)
    return { success: false, error }
  }
}

async function sendEmailToCustomer(booking: BookingNotification) {
  const response = await fetch("/api/notifications/email-customer", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking),
  })

  if (!response.ok) throw new Error("Falha ao enviar email para cliente")
  return response.json()
}

async function sendEmailToAdmin(booking: BookingNotification) {
  const response = await fetch("/api/notifications/email-admin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking),
  })

  if (!response.ok) throw new Error("Falha ao enviar email para admin")
  return response.json()
}

async function sendSMSToAdmin(booking: BookingNotification) {
  const response = await fetch("/api/notifications/sms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking),
  })

  if (!response.ok) throw new Error("Falha ao enviar SMS")
  return response.json()
}
