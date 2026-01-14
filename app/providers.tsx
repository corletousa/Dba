"use client"

import type React from "react"
import { CartProvider } from "@/lib/cart-context"
import { AuthProvider } from "@/lib/auth-context"
import { LanguageProvider } from "@/lib/language-context"
import { BookingProvider } from "@/lib/booking-context"
import { ImagesProvider } from "@/lib/images-context"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <AuthProvider>
        <ImagesProvider>
          <BookingProvider>
            <CartProvider>{children}</CartProvider>
          </BookingProvider>
        </ImagesProvider>
      </AuthProvider>
    </LanguageProvider>
  )
}
