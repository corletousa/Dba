"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useImages } from "@/lib/images-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ImageIcon, RefreshCw, Save } from "lucide-react"
import { useState } from "react"

export default function AdminPage() {
  const router = useRouter()
  const { isAuthenticated, isAdmin } = useAuth()
  const { images, updateImage, resetToDefaults } = useImages()
  const [tempImages, setTempImages] = useState(images)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      router.push("/")
    }
  }, [isAuthenticated, isAdmin, router])

  useEffect(() => {
    setTempImages(images)
  }, [images])

  const handleSave = () => {
    Object.entries(tempImages).forEach(([key, value]) => {
      updateImage(key as keyof typeof images, value)
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleReset = () => {
    if (confirm("Tem certeza que deseja restaurar as imagens padrão?")) {
      resetToDefaults()
      setTempImages(images)
    }
  }

  if (!isAuthenticated || !isAdmin) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
              Painel Administrativo
            </h1>
            <p className="text-gray-600">Gerencie as imagens do site DBA Auto Repair</p>
          </div>

          <Tabs defaultValue="images" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="images">Gerenciar Imagens</TabsTrigger>
              <TabsTrigger value="preview">Pré-visualização</TabsTrigger>
            </TabsList>

            <TabsContent value="images" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ImageIcon className="w-5 h-5" />
                    Logo da Empresa
                  </CardTitle>
                  <CardDescription>URL da logo que aparece no cabeçalho e rodapé do site</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="logo">URL da Logo</Label>
                    <Input
                      id="logo"
                      value={tempImages.logo}
                      onChange={(e) => setTempImages({ ...tempImages, logo: e.target.value })}
                      placeholder="https://example.com/logo.jpg"
                    />
                  </div>
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <p className="text-sm text-gray-600 mb-2">Pré-visualização:</p>
                    <img
                      src={tempImages.logo || "/placeholder.svg"}
                      alt="Logo Preview"
                      className="h-24 w-auto object-contain"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ImageIcon className="w-5 h-5" />
                    Imagem da Promoção Hero
                  </CardTitle>
                  <CardDescription>Imagem principal da promoção de troca de óleo no topo do site</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="heroPromo">URL da Imagem</Label>
                    <Input
                      id="heroPromo"
                      value={tempImages.heroPromo}
                      onChange={(e) => setTempImages({ ...tempImages, heroPromo: e.target.value })}
                      placeholder="https://example.com/hero-promo.jpg"
                    />
                  </div>
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <p className="text-sm text-gray-600 mb-2">Pré-visualização:</p>
                    <img
                      src={tempImages.heroPromo || "/placeholder.svg"}
                      alt="Hero Promo Preview"
                      className="w-full h-48 object-cover rounded"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ImageIcon className="w-5 h-5" />
                    Imagens dos Serviços
                  </CardTitle>
                  <CardDescription>Imagens que aparecem nos cards de cada serviço</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="serviceOilChange">Troca de Óleo</Label>
                      <Input
                        id="serviceOilChange"
                        value={tempImages.serviceOilChange}
                        onChange={(e) => setTempImages({ ...tempImages, serviceOilChange: e.target.value })}
                        placeholder="https://example.com/oil-change.jpg"
                      />
                      <div className="border rounded-lg p-2 bg-gray-50">
                        <img
                          src={tempImages.serviceOilChange || "/placeholder.svg"}
                          alt="Oil Change Preview"
                          className="w-full h-32 object-cover rounded"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="serviceBrakePads">Troca de Pastilhas de Freio</Label>
                      <Input
                        id="serviceBrakePads"
                        value={tempImages.serviceBrakePads}
                        onChange={(e) => setTempImages({ ...tempImages, serviceBrakePads: e.target.value })}
                        placeholder="https://example.com/brake-pads.jpg"
                      />
                      <div className="border rounded-lg p-2 bg-gray-50">
                        <img
                          src={tempImages.serviceBrakePads || "/placeholder.svg"}
                          alt="Brake Pads Preview"
                          className="w-full h-32 object-cover rounded"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="serviceBrakeDiscs">Troca de Discos de Freio</Label>
                      <Input
                        id="serviceBrakeDiscs"
                        value={tempImages.serviceBrakeDiscs}
                        onChange={(e) => setTempImages({ ...tempImages, serviceBrakeDiscs: e.target.value })}
                        placeholder="https://example.com/brake-discs.jpg"
                      />
                      <div className="border rounded-lg p-2 bg-gray-50">
                        <img
                          src={tempImages.serviceBrakeDiscs || "/placeholder.svg"}
                          alt="Brake Discs Preview"
                          className="w-full h-32 object-cover rounded"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="serviceBattery">Troca de Bateria</Label>
                      <Input
                        id="serviceBattery"
                        value={tempImages.serviceBattery}
                        onChange={(e) => setTempImages({ ...tempImages, serviceBattery: e.target.value })}
                        placeholder="https://example.com/battery.jpg"
                      />
                      <div className="border rounded-lg p-2 bg-gray-50">
                        <img
                          src={tempImages.serviceBattery || "/placeholder.svg"}
                          alt="Battery Preview"
                          className="w-full h-32 object-cover rounded"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-4">
                <Button onClick={handleSave} size="lg" className="flex-1">
                  <Save className="w-4 h-4 mr-2" />
                  {saved ? "Salvo com Sucesso!" : "Salvar Alterações"}
                </Button>
                <Button onClick={handleReset} variant="outline" size="lg">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Restaurar Padrão
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="preview">
              <Card>
                <CardHeader>
                  <CardTitle>Pré-visualização das Imagens</CardTitle>
                  <CardDescription>Veja como as imagens aparecem no site</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">Logo (Cabeçalho/Rodapé)</h3>
                    <div className="border rounded-lg p-4 bg-white">
                      <img
                        src={tempImages.logo || "/placeholder.svg"}
                        alt="Logo"
                        className="h-32 w-auto object-contain"
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Promoção Hero</h3>
                    <div className="border rounded-lg overflow-hidden">
                      <img
                        src={tempImages.heroPromo || "/placeholder.svg"}
                        alt="Hero Promo"
                        className="w-full h-64 object-cover"
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Serviços</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="border rounded-lg overflow-hidden">
                        <img
                          src={tempImages.serviceOilChange || "/placeholder.svg"}
                          alt="Oil Change"
                          className="w-full h-48 object-cover"
                        />
                        <p className="p-2 text-sm text-center">Troca de Óleo</p>
                      </div>
                      <div className="border rounded-lg overflow-hidden">
                        <img
                          src={tempImages.serviceBrakePads || "/placeholder.svg"}
                          alt="Brake Pads"
                          className="w-full h-48 object-cover"
                        />
                        <p className="p-2 text-sm text-center">Pastilhas de Freio</p>
                      </div>
                      <div className="border rounded-lg overflow-hidden">
                        <img
                          src={tempImages.serviceBrakeDiscs || "/placeholder.svg"}
                          alt="Brake Discs"
                          className="w-full h-48 object-cover"
                        />
                        <p className="p-2 text-sm text-center">Discos de Freio</p>
                      </div>
                      <div className="border rounded-lg overflow-hidden">
                        <img
                          src={tempImages.serviceBattery || "/placeholder.svg"}
                          alt="Battery"
                          className="w-full h-48 object-cover"
                        />
                        <p className="p-2 text-sm text-center">Bateria</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
