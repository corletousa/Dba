"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Menu, X, LogIn } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"
import { useImages } from "@/lib/images-context"
import { LoginDialog } from "@/components/login-dialog"

interface HeaderProps {
  onCartClick: () => void
}

export function Header({ onCartClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const { getCartCount } = useCart()
  const { isAuthenticated, user, logout } = useAuth()
  const { images } = useImages()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/98 backdrop-blur-lg shadow-lg border-b border-blue-100"
            : "bg-white/95 backdrop-blur-md"
        }`}
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 cursor-pointer" onClick={() => scrollToSection("home")}>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl blur-md opacity-30 group-hover:opacity-50 transition duration-300"></div>
                <img
                  src={images.logo || "/placeholder.svg"}
                  alt="DBA Auto Repair Logo"
                  className="relative h-32 w-auto object-contain drop-shadow-xl"
                />
              </div>
              <div className="hidden lg:block">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
                  DBA Auto Repair
                </div>
                <div className="text-sm text-gray-600 font-medium">Excelência em Mecânica Automotiva</div>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection("services")} className="hover:text-primary transition-colors">
                Serviços
              </button>
              <button onClick={() => scrollToSection("booking")} className="hover:text-primary transition-colors">
                Agendamento
              </button>
              <button onClick={() => scrollToSection("about")} className="hover:text-primary transition-colors">
                Sobre Nós
              </button>
            </nav>

            <div className="flex items-center space-x-2 md:space-x-4">
              {isAuthenticated && user ? (
                <div className="hidden md:flex items-center gap-2">
                  <span className="text-sm">{user.name}</span>
                  <Button variant="ghost" size="sm" onClick={logout}>
                    Sair
                  </Button>
                </div>
              ) : (
                <Button variant="ghost" size="sm" onClick={() => setShowLogin(true)} className="hidden md:flex">
                  <LogIn className="h-4 w-4 mr-1" />
                  Entrar
                </Button>
              )}

              <Button variant="ghost" size="icon" className="relative" onClick={onCartClick}>
                <ShoppingCart className="h-5 w-5" />
                {getCartCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {getCartCount()}
                  </span>
                )}
              </Button>

              <Button onClick={() => scrollToSection("booking")} className="hidden md:inline-flex" size="sm">
                Agendar Agora
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t">
              <nav className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-left hover:text-primary transition-colors"
                >
                  Serviços
                </button>
                <button
                  onClick={() => scrollToSection("booking")}
                  className="text-left hover:text-primary transition-colors"
                >
                  Agendamento
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-left hover:text-primary transition-colors"
                >
                  Sobre Nós
                </button>
                {!isAuthenticated && (
                  <Button onClick={() => setShowLogin(true)} variant="outline" className="w-full">
                    <LogIn className="h-4 w-4 mr-2" />
                    Entrar
                  </Button>
                )}
                <Button onClick={() => scrollToSection("booking")} className="w-full">
                  Agendar Agora
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <LoginDialog open={showLogin} onOpenChange={setShowLogin} />
    </>
  )
}
