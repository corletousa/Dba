"use client"

import { Button } from "@/components/ui/button"
import { Printer, Download } from "lucide-react"
import type { Booking } from "@/lib/booking-context"

interface ServiceOrderPDFProps {
  booking: Booking
}

export function ServiceOrderPDF({ booking }: ServiceOrderPDFProps) {
  const handlePrint = () => {
    const printWindow = window.open("", "_blank")
    if (!printWindow) return

    const content = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Service Order #${booking.id}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; }
          .header { text-align: center; margin-bottom: 40px; }
          .header h1 { color: #2563eb; }
          .section { margin-bottom: 30px; }
          .section h2 { border-bottom: 2px solid #2563eb; padding-bottom: 10px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
          .total { font-size: 20px; font-weight: bold; text-align: right; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>DBA Auto Repair</h1>
          <p>1317 Middlesex St, Lowell, MA 01851</p>
          <p>Phone: +1 (978) 847-4792</p>
        </div>
        
        <div class="section">
          <h2>Service Order #${booking.id}</h2>
          <p><strong>Date:</strong> ${booking.date}</p>
          <p><strong>Time:</strong> ${booking.time}</p>
          <p><strong>Status:</strong> ${booking.status}</p>
        </div>

        <div class="section">
          <h2>Customer Information</h2>
          <p><strong>Name:</strong> ${booking.customer.name}</p>
          <p><strong>Phone:</strong> ${booking.customer.phone}</p>
          <p><strong>Email:</strong> ${booking.customer.email}</p>
          <p><strong>Vehicle:</strong> ${booking.customer.carModel || "N/A"}</p>
        </div>

        <div class="section">
          <h2>Services</h2>
          <table>
            <thead>
              <tr>
                <th>Service</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              ${booking.services
                .map(
                  (service) => `
                <tr>
                  <td>${service.name}</td>
                  <td>$${service.price.toFixed(2)}</td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>
          <div class="total">Total: $${booking.total.toFixed(2)}</div>
        </div>

        <div class="section">
          <p style="text-align: center; margin-top: 60px;">
            Thank you for choosing DBA Auto Repair!
          </p>
        </div>
      </body>
      </html>
    `

    printWindow.document.write(content)
    printWindow.document.close()
    printWindow.print()
  }

  const handleDownloadPDF = () => {
    // For a real PDF export, you would use a library like jsPDF or react-pdf
    // This is a simple implementation
    alert("PDF download feature: Install jsPDF library for full PDF export functionality")
  }

  return (
    <div className="flex gap-2">
      <Button size="sm" variant="outline" onClick={handlePrint}>
        <Printer className="w-4 h-4 mr-1" />
        Print
      </Button>
      <Button size="sm" variant="outline" onClick={handleDownloadPDF}>
        <Download className="w-4 h-4 mr-1" />
        PDF
      </Button>
    </div>
  )
}
