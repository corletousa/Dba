"use client"

import { Button } from "@/components/ui/button"
import { X, Trash2, ShoppingCart, CreditCard } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useLanguage } from "@/lib/language-context"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

interface CartSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { cart, removeFromCart, updateQuantity, getTotal } = useCart()
  const { language, t } = useLanguage()
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    name: "",
  })

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert(language === "pt" ? "Seu carrinho está vazio" : "Your cart is empty")
      return
    }

    if (!paymentInfo.cardNumber || !paymentInfo.expiry || !paymentInfo.cvv || !paymentInfo.name) {
      alert(language === "pt" ? "Por favor, preencha todos os dados do cartão" : "Please fill in all card information")
      return
    }

    setIsCheckingOut(true)

    setTimeout(() => {
      const total = getTotal()

      alert(
        language === "pt"
          ? `💳 Pagamento Processado!\n\n💰 Total: $${total.toFixed(2)}\n🔢 Cartão: ****${paymentInfo.cardNumber.slice(-4)}\n\n✅ Agora você pode agendar seu horário!`
          : `💳 Payment Processed!\n\n💰 Total: $${total.toFixed(2)}\n🔢 Card: ****${paymentInfo.cardNumber.slice(-4)}\n\n✅ Now you can schedule your appointment!`,
      )

      setIsCheckingOut(false)
      setPaymentInfo({ cardNumber: "", expiry: "", cvv: "", name: "" })
      onClose()

      setTimeout(() => {
        const element = document.getElementById("booking")
        if (element) {
          element.scrollIntoView({ behavior: "smooth" })
        }
      }, 500)
    }, 2000)
  }

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-50 transition-opacity" onClick={onClose} />}
      <div
        className={`fixed right-0 top-0 h-full w-full md:w-[500px] bg-background shadow-2xl z-50 transform transition-transform duration-300 overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col min-h-full">
          <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-background z-10">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <ShoppingCart className="w-6 h-6" />
              {t("cart")}
            </h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-6 h-6" />
            </Button>
          </div>

          <div className="flex-1 p-6">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground font-medium">
                  {language === "pt" ? "Seu carrinho está vazio" : "Your cart is empty"}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-3">
                  {cart.map((item) => (
                    <Card key={item.id} className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="font-bold text-base">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.duration}</p>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          >
                            -
                          </Button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </Button>
                        </div>
                        <span className="font-bold text-lg text-primary">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </Card>
                  ))}
                </div>

                <Card className="p-4 bg-secondary/30">
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    {language === "pt" ? "Informações de Pagamento" : "Payment Information"}
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="cardNumber">{language === "pt" ? "Número do Cartão" : "Card Number"} *</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        value={paymentInfo.cardNumber}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, "")
                          setPaymentInfo({ ...paymentInfo, cardNumber: value })
                        }}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Label htmlFor="expiry">{language === "pt" ? "Validade" : "Expiry"} *</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          maxLength={5}
                          value={paymentInfo.expiry}
                          onChange={(e) => setPaymentInfo({ ...paymentInfo, expiry: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV *</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          maxLength={4}
                          value={paymentInfo.cvv}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "")
                            setPaymentInfo({ ...paymentInfo, cvv: value })
                          }}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="cardName">{language === "pt" ? "Nome no Cartão" : "Name on Card"} *</Label>
                      <Input
                        id="cardName"
                        placeholder={language === "pt" ? "Nome Completo" : "Full Name"}
                        value={paymentInfo.name}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, name: e.target.value })}
                      />
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t p-6 space-y-4 bg-background">
              <div className="flex justify-between items-center text-2xl font-bold">
                <span>{t("total")}:</span>
                <span className="text-primary">${getTotal().toFixed(2)}</span>
              </div>
              <Button className="w-full" size="lg" onClick={handleCheckout} disabled={isCheckingOut}>
                {isCheckingOut ? (language === "pt" ? "Processando..." : "Processing...") : t("checkout")}
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
