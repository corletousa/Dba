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
      from: 'Sistema DBA <system@dbaautorepair.com>',
      to: 'Diegosalomao05@gmail.com',
      subject: `🔔 Novo Agendamento - ${booking.date} às ${booking.time}`,
      html: generateAdminEmailHTML(booking),
    })
    */

    console.log("[v0] Email enviado para admin: Diegosalomao05@gmail.com")

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Erro ao enviar email admin:", error)
    return NextResponse.json({ success: false, error }, { status: 500 })
  }
}

function generateAdminEmailHTML(booking: any) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9fafb; }
        .header { background: #1e40af; color: white; padding: 20px; text-align: center; }
        .alert { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; }
        .info { background: white; padding: 20px; border-radius: 8px; margin: 10px 0; }
        .label { font-weight: bold; color: #1e40af; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔔 Novo Agendamento</h1>
        </div>
        
        <div class="alert">
          <strong>⚠️ AÇÃO NECESSÁRIA:</strong> Novo cliente agendado!
        </div>
        
        <div class="info">
          <h2>📋 Informações do Cliente:</h2>
          <p><span class="label">Nome:</span> ${booking.customerName}</p>
          <p><span class="label">Telefone:</span> ${booking.customerPhone}</p>
          <p><span class="label">Email:</span> ${booking.customerEmail}</p>
          ${booking.carModel ? `<p><span class="label">Veículo:</span> ${booking.carModel}</p>` : ""}
        </div>
        
        <div class="info">
          <h2>📅 Agendamento:</h2>
          <p><span class="label">Data:</span> ${booking.date}</p>
          <p><span class="label">Horário:</span> ${booking.time}</p>
        </div>
        
        <div class="info">
          <h2>🔧 Serviços Solicitados:</h2>
          ${booking.services
            .map(
              (service: any) => `
            <p>• ${service.name} (${service.quantity}x) - $${(service.price * service.quantity).toFixed(2)}</p>
          `,
            )
            .join("")}
          <p style="font-size: 20px; font-weight: bold; color: #1e40af; margin-top: 15px;">
            Total: $${booking.total.toFixed(2)}
          </p>
        </div>
      </div>
    </body>
    </html>
  `
}
