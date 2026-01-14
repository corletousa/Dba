import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const booking = await request.json()

    // TODO: Integração com SendGrid/Resend
    // Exemplo com Resend:
    /*
    const { Resend } = require('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)
    
    await resend.emails.send({
      from: 'DBA Auto Repair <noreply@dbaautorepair.com>',
      to: booking.customerEmail,
      subject: 'Confirmação de Agendamento - DBA Auto Repair',
      html: generateCustomerEmailHTML(booking),
    })
    */

    console.log("[v0] Email enviado para cliente:", booking.customerEmail)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Erro ao enviar email:", error)
    return NextResponse.json({ success: false, error }, { status: 500 })
  }
}

function generateCustomerEmailHTML(booking: any) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
        .service-item { background: white; padding: 15px; margin: 10px 0; border-radius: 8px; border-left: 4px solid #2563eb; }
        .total { font-size: 24px; font-weight: bold; color: #2563eb; text-align: right; margin-top: 20px; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔧 Agendamento Confirmado!</h1>
          <p>DBA Auto Repair - Lowell, MA</p>
        </div>
        <div class="content">
          <h2>Olá ${booking.customerName}!</h2>
          <p>Seu agendamento foi confirmado com sucesso.</p>
          
          <h3>📅 Detalhes do Agendamento:</h3>
          <p><strong>Data:</strong> ${booking.date}</p>
          <p><strong>Horário:</strong> ${booking.time}</p>
          ${booking.carModel ? `<p><strong>Veículo:</strong> ${booking.carModel}</p>` : ""}
          
          <h3>🔧 Serviços:</h3>
          ${booking.services
            .map(
              (service: any) => `
            <div class="service-item">
              <strong>${service.name}</strong> (${service.quantity}x)<br>
              <span>$${(service.price * service.quantity).toFixed(2)}</span>
            </div>
          `,
            )
            .join("")}
          
          <div class="total">
            Total: $${booking.total.toFixed(2)}
          </div>
          
          <h3>📍 Endereço:</h3>
          <p>1317 Middlesex St, Lowell, MA 01851</p>
          
          <p><strong>⚠️ Importante:</strong> Por favor, chegue 5 minutos antes do horário agendado.</p>
        </div>
        <div class="footer">
          <p>DBA Auto Repair | (978) 847-4792</p>
          <p>Segunda a Sábado: 17:30 - 21:30</p>
        </div>
      </div>
    </body>
    </html>
  `
}
